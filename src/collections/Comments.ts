import type { CollectionConfig } from "payload";

export const Comments: CollectionConfig = {
  slug: "comments",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "post", "locale", "visible", "createdAt"],
  },
  defaultSort: "-createdAt",
  access: {
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      maxLength: 100,
    },
    {
      name: "comment",
      type: "textarea",
      required: true,
      minLength: 3,
      maxLength: 3000,
    },
    {
      name: "post",
      type: "relationship",
      relationTo: "posts",
      required: false,
      index: true,
      admin: {
        description: "A comment may be left without a post when its original article is deleted.",
      },
    },
    {
      name: "locale",
      type: "select",
      required: true,
      options: [
        { label: "Français", value: "fr" },
        { label: "Deutsch", value: "de" },
      ],
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "pending",
      admin: { hidden: true },
      options: [
        { label: "En attente", value: "pending" },
        { label: "Approuvé", value: "approved" },
        { label: "Refusé", value: "rejected" },
      ],
    },
    {
      name: "visible",
      type: "checkbox",
      label: "Visible sur le site",
    },
    {
      name: "ipHash",
      type: "text",
      required: true,
      admin: { hidden: true, readOnly: true },
    },
  ],
};
