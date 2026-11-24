import { getPayload } from "payload";
import config from "@payload-config";

export type PublicComment = {
  id: number;
  name: string;
  comment: string;
  createdAt: string;
};

export async function getVisibleComments(postId: number, locale: "fr" | "de") {
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: "comments",
    depth: 0,
    limit: 100,
    overrideAccess: true,
    select: {
      name: true,
      comment: true,
      createdAt: true,
    },
    sort: "createdAt",
    where: {
      and: [
        { post: { equals: postId } },
        { locale: { equals: locale } },
        {
          or: [
            { visible: { equals: true } },
            {
              and: [
                { visible: { exists: false } },
                { status: { equals: "approved" } },
              ],
            },
          ],
        },
      ],
    },
  });

  return result.docs as PublicComment[];
}
