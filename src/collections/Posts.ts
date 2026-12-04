import type { CollectionConfig } from "payload";
import { hasReadableContent } from "../lib/rich-content";

function normalizeSlug(value: string) {
  return value
    .trim()
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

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
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (!data) return data;

        const title = typeof data.title === "string" ? data.title : "";
        const submittedSlug = typeof data.slug === "string" ? data.slug : "";
        const slugSource = submittedSlug.trim() || (operation === "create" ? title : "");
        if (!slugSource) return data;

        const slug = normalizeSlug(slugSource);
        return slug ? { ...data, slug } : data;
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
      admin: {
        description: "Champ traduit : choisissez Français ou Deutsch dans le sélecteur de langue en haut de l’admin.",
      },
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
      admin: {
        description: "Champ traduit : choisissez Français ou Deutsch en haut de l’admin. Le résumé est facultatif.",
      },
    },
    {
      name: "content",
      type: "richText",
      localized: true,
      required: true,
      validate: (value, { siblingData }) => {
        if ((siblingData as { _status?: string })._status !== "published") return true;
        return hasReadableContent(value)
          ? true
          : "Ajoutez du texte ou une image avant de publier cette version linguistique.";
      },
      admin: {
        description: "Champ traduit : choisissez Français ou Deutsch en haut de l’admin. Pour publier, ajoutez au moins un paragraphe, un bloc de code ou une image.",
      },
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
        { label: "React", value: "react" },
        { label: "DevOps", value: "devops" },
        { label: "Linux", value: "linux" },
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
