const DEFAULT_URL = "postgres://postgres:postgres@127.0.0.1:54329/app_test";

/**
 * The database the tests are allowed to wipe. Deliberately ignores
 * DATABASE_URL, and refuses anything that is not a local "_test" database.
 */
export function testDatabaseUrl(): string {
  const url = new URL(process.env.TEST_DATABASE_URL ?? DEFAULT_URL);
  const isLocal = ["127.0.0.1", "localhost"].includes(url.hostname);

  // A "host" query parameter would override the hostname checked above.
  if (!isLocal || url.searchParams.has("host") || !/^\/\w+_test$/.test(url.pathname)) {
    throw new Error(
      "TEST_DATABASE_URL must be a database on this machine whose name ends in _test",
    );
  }
  return url.toString();
}
