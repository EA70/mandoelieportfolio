import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { BlocksFeature, CodeBlock, lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";
import { buildConfig } from "payload";
import { Media } from "./collections/Media";
import { Comments } from "./collections/Comments";
import { Posts } from "./collections/Posts";
import { Users } from "./collections/Users";
import { neonPostgresDriver } from "./lib/neon-postgres";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname, "app/(payload)"),
    },
  },
  collections: [Users, Posts, Media, Comments],
  db: postgresAdapter({
    pg: neonPostgresDriver,
    pool: {
      connectionString: process.env.DATABASE_URL || "",
      connectionTimeoutMillis: 15000,
      max: 5,
    },
  }),
  editor: lexicalEditor({
    features: ({ defaultFeatures }) => [
      ...defaultFeatures,
      BlocksFeature({
        blocks: [
          CodeBlock({
            defaultLanguage: "bash",
            languages: {
              bash: "Bash",
              javascript: "JavaScript",
              typescript: "TypeScript",
              json: "JSON",
              html: "HTML",
              css: "CSS",
              sql: "SQL",
              shell: "Shell",
              plaintext: "Plain Text",
            },
          }),
        ],
      }),
    ],
  }),
  localization: {
    locales: [
      { label: "Français", code: "fr" },
      { label: "Deutsch", code: "de" },
    ],
    defaultLocale: "fr",
    fallback: false,
  },
  secret: process.env.PAYLOAD_SECRET || "",
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
