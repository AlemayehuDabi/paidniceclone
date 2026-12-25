import { GET, POST } from "@/app/api/auth/[...all]/route";

const ORIGIN = "http://localhost:3000";

/** Calls the real route handler and keeps cookies, like a browser would. */
export function createBrowser() {
  const cookies = new Map<string, string>();

  async function request(path: string, body?: unknown) {
    const headers = new Headers({ origin: ORIGIN });
    if (body !== undefined) headers.set("content-type", "application/json");
    if (cookies.size > 0) {
      headers.set(
        "cookie",
        [...cookies].map(([name, value]) => `${name}=${value}`).join("; "),
      );
    }

    const handler = body === undefined ? GET : POST;
    const response = await handler(
      new Request(`${ORIGIN}/api/auth${path}`, {
        method: body === undefined ? "GET" : "POST",
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      }),
    );

    for (const cookie of response.headers.getSetCookie()) {
      const [pair] = cookie.split(";");
      const at = pair.indexOf("=");
      const name = pair.slice(0, at);
      const value = pair.slice(at + 1);
      if (value) cookies.set(name, value);
      else cookies.delete(name);
    }

    const text = await response.text();
    return { status: response.status, data: text ? JSON.parse(text) : null };
  }

  return {
    get: (path: string) => request(path),
    post: (path: string, body: unknown = {}) => request(path, body),
    /** A second browser holding a copy of these cookies. */
    clone() {
      const copy = createBrowser();
      copy.cookies.clear();
      for (const [name, value] of cookies) copy.cookies.set(name, value);
      return copy;
    },
    cookies,
  };
}
