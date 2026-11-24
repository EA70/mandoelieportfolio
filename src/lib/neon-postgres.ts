import { Pool as NeonPool, neonConfig } from "@neondatabase/serverless";
import type { PostgresAdapterArgs } from "@payloadcms/db-postgres";
import ws from "ws";

// The local network blocks outbound PostgreSQL TCP (5432), but allows WSS (443).
// NeonPool speaks PostgreSQL over Neon's secure WebSocket proxy.
neonConfig.webSocketConstructor = ws;

export const neonPostgresDriver = {
  Pool: NeonPool,
} as unknown as NonNullable<PostgresAdapterArgs["pg"]>;
