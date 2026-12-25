import "server-only";

import { headers } from "next/headers";
import { cache } from "react";

import { auth } from "./server";

/**
 * The current session, or null. Read once per request.
 * Cache Components is on, so call this inside a <Suspense> boundary.
 */
export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);
