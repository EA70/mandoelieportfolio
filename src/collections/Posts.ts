import type { CollectionConfig } from "payload";

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "publishedAt", "updatedAt"],
  },
  access: {
    read: ({ req }) =>
      req.user ? true : { _status: { equals: "published" } },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
    },
    {
      name: "content",
      type: "richText",
      localized: true,
    },
    {
      name: "coverImage",
      type: "relationship",
      relationTo: "media",
    },
    {
      name: "coverImageURL",
      type: "text",
      admin: {
        description: "Use an existing public image path, for example /nextjs.png.",
      },
    },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Software", value: "software" },
        { label: "Next.js", value: "nextjs" },
      ],
    },
    {
      name: "publishedAt",
      type: "date",
    },
    {
      name: "readingMinutes",
      type: "number",
      min: 1,
    },
  ],
};
