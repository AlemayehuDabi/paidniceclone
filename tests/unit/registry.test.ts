import { existsSync, readdirSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { createRegistry } from "@/core/registry";
import { registry } from "@/modules/registry";

const folders = readdirSync("src/modules", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

describe("module registration", () => {
  it("registers every module folder under its own name", () => {
    expect(registry.modules.map((m) => m.id).sort()).toEqual(folders.sort());
  });

  it("registers every module schema in src/db/schema.ts", () => {
    const barrel = readFileSync("src/db/schema.ts", "utf8");

    for (const name of folders) {
      if (!existsSync(`src/modules/${name}/schema.ts`)) continue;
      expect(barrel).toContain(`"../modules/${name}/schema"`);
    }
  });

  it("rejects duplicates and missing dependencies", () => {
    expect(() => createRegistry([{ id: "a" }, { id: "a" }])).toThrow("twice");
    expect(() => createRegistry([{ id: "b", dependsOn: ["a"] }])).toThrow(
      'needs "a"',
    );
  });
});
