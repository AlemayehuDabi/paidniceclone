export type NavItem = {
  label: string;
  path: string;
};

/**
 * What a module tells the rest of the app about itself. Manifests are plain data
 * so they are safe to import anywhere, including client components.
 */
export type ModuleManifest = {
  /** Must match the folder name under src/modules. */
  id: string;
  /** Modules that must be registered before this one. */
  dependsOn?: readonly string[];
  nav?: readonly NavItem[];
};

export function defineModule(manifest: ModuleManifest): ModuleManifest {
  return manifest;
}
