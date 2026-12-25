import type { ModuleManifest } from "./module";

/** Throws on a duplicate id, or a dependency not registered earlier (so no cycles). */
export function createRegistry(modules: readonly ModuleManifest[]) {
  const byId = new Map<string, ModuleManifest>();

  for (const manifest of modules) {
    if (byId.has(manifest.id)) {
      throw new Error(`Module "${manifest.id}" is registered twice`);
    }
    for (const dependency of manifest.dependsOn ?? []) {
      if (!byId.has(dependency)) {
        throw new Error(
          `Module "${manifest.id}" needs "${dependency}" registered before it`,
        );
      }
    }
    byId.set(manifest.id, manifest);
  }

  return {
    modules,
    get: (id: string) => byId.get(id),
    nav: modules.flatMap((manifest) => manifest.nav ?? []),
  };
}
