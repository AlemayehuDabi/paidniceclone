import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client, Pool } from "pg";

import { testDatabaseUrl } from "./test-database";

/** Once per test run: recreate the test database and apply every migration. */
export default async function setup() {
  const target = new URL(testDatabaseUrl());
  const name = target.pathname.slice(1);

  const maintenance = new URL(target);
  maintenance.pathname = "/postgres";

  const admin = new Client({ connectionString: maintenance.toString() });
  try {
    await admin.connect();
  } catch (cause) {
    throw new Error("Cannot reach the test database. Run `pnpm db:up` first.", {
      cause,
    });
  }
  await admin.query(`DROP DATABASE IF EXISTS "${name}" WITH (FORCE)`);
  await admin.query(`CREATE DATABASE "${name}"`);
  await admin.end();

  const pool = new Pool({ connectionString: target.toString() });
  await migrate(drizzle({ client: pool }), {
    migrationsFolder: "src/db/migrations",
  });
  await pool.end();
}
