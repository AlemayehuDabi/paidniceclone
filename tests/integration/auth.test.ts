import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";

import { db } from "@/db";
import { account, member, user } from "@/db/schema";

import { createBrowser } from "./auth-api";

const password = "correct-horse-battery";

async function signUp(email: string) {
  const browser = createBrowser();
  const response = await browser.post("/sign-up/email", {
    name: "Test User",
    email,
    password,
  });
  expect(response.status).toBe(200);
  return { browser, userId: response.data.user.id as string };
}

afterAll(async () => {
  await db.$client.end();
});

describe("sign up", () => {
  it("creates an unverified user and stores only a password hash", async () => {
    const { userId } = await signUp("signup@example.com");

    const [created] = await db.select().from(user).where(eq(user.id, userId));
    expect(created.emailVerified).toBe(false);

    const [credential] = await db
      .select()
      .from(account)
      .where(eq(account.userId, userId));
    expect(credential.password).toBeTruthy();
    expect(credential.password).not.toContain(password);
  });

  it("refuses an email that is already registered", async () => {
    await signUp("twice@example.com");

    const again = await createBrowser().post("/sign-up/email", {
      name: "Test User",
      email: "twice@example.com",
      password,
    });
    expect(again.status).toBe(422);
  });
});

describe("log in and log out", () => {
  it("gives a session for the right password", async () => {
    await signUp("login@example.com");
    const browser = createBrowser();

    const response = await browser.post("/sign-in/email", {
      email: "login@example.com",
      password,
    });
    expect(response.status).toBe(200);

    const session = await browser.get("/get-session");
    expect(session.data.user.email).toBe("login@example.com");
  });

  it("refuses a wrong password", async () => {
    await signUp("wrong@example.com");
    const browser = createBrowser();

    const response = await browser.post("/sign-in/email", {
      email: "wrong@example.com",
      password: "not-the-password",
    });
    expect(response.status).toBe(401);
    expect((await browser.get("/get-session")).data).toBeNull();
  });

  it("ends the session on the server at log out", async () => {
    const { browser } = await signUp("logout@example.com");
    const copiedBeforeLogOut = browser.clone();

    expect((await browser.post("/sign-out")).status).toBe(200);

    expect((await browser.get("/get-session")).data).toBeNull();
    expect((await copiedBeforeLogOut.get("/get-session")).data).toBeNull();
  });
});

describe("create a business", () => {
  it("makes the creator its owner and selects it", async () => {
    const { browser, userId } = await signUp("owner@example.com");

    const response = await browser.post("/organization/create", {
      name: "Acme",
      slug: "acme",
    });
    expect(response.status).toBe(200);

    const members = await db
      .select()
      .from(member)
      .where(eq(member.organizationId, response.data.id));
    expect(members).toMatchObject([{ userId, role: "owner" }]);

    const session = await browser.get("/get-session");
    expect(session.data.session.activeOrganizationId).toBe(response.data.id);
  });

  it("refuses someone who is not logged in", async () => {
    const response = await createBrowser().post("/organization/create", {
      name: "Nobody",
      slug: "nobody",
    });
    expect(response.status).toBe(401);
  });
});
