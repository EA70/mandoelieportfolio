import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { getPublishedBlogPost } from "@/lib/blog";

const MAX_NAME_LENGTH = 100;
const MAX_COMMENT_LENGTH = 3000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 3;

function getIpHash(request: Request, secret: string) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return createHmac("sha256", secret).update(ip).digest("hex");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const comment = typeof body.comment === "string" ? body.comment.trim() : "";
    const slug = typeof body.slug === "string" ? body.slug.trim() : "";
    const locale = body.locale;

    // Honeypot: accept silently but don't store automated submissions.
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ success: true }, { status: 202 });
    }

    if (
      name.length < 1 ||
      name.length > MAX_NAME_LENGTH ||
      comment.length < 3 ||
      comment.length > MAX_COMMENT_LENGTH ||
      !slug ||
      (locale !== "fr" && locale !== "de")
    ) {
      return NextResponse.json({ error: "Invalid comment" }, { status: 400 });
    }

    const secret = process.env.PAYLOAD_SECRET;
    if (!secret) {
      return NextResponse.json({ error: "Comments are unavailable" }, { status: 503 });
    }

    const post = await getPublishedBlogPost(slug, locale);
    if (!post) {
      return NextResponse.json({ error: "Article not found" }, { status: 404 });
    }

    const payload = await getPayload({ config });
    const ipHash = getIpHash(request, secret);
    const cutoff = new Date(Date.now() - RATE_WINDOW_MS).toISOString();

    // Expire old rate-limit hashes while keeping only the comment itself.
    await payload.update({
      collection: "comments",
      overrideAccess: true,
      where: {
        createdAt: { less_than: cutoff },
      },
      data: { ipHash: "" },
    });

    const recentComments = await payload.find({
      collection: "comments",
      depth: 0,
      limit: RATE_LIMIT,
      overrideAccess: true,
      where: {
        and: [
          { ipHash: { equals: ipHash } },
          { createdAt: { greater_than: cutoff } },
        ],
      },
    });

    if (recentComments.docs.length >= RATE_LIMIT) {
      return NextResponse.json({ error: "Too many comments" }, { status: 429 });
    }

    await payload.create({
      collection: "comments",
      overrideAccess: true,
      data: {
        name,
        comment,
        post: post.id,
        locale,
        status: "pending",
        visible: true,
        ipHash,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to submit comment" }, { status: 500 });
  }
}
