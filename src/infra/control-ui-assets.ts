import path from "path";
import fs from "fs";

/**
 * Resolves the path to the built Control UI assets directory.
 *
 * After `pnpm ui:build`, the compiled frontend assets land in
 * <project-root>/dist/control-ui/.  This helper is consumed by
 * the gateway to serve those files.
 */

// At runtime this file lives at `dist/infra/control-ui-assets.js`.
// Navigate up one level to `dist/`, then into `control-ui/`.
const CONTROL_UI_DIR = path.join(__dirname, "..", "control-ui");

export function getControlUIAssetsPath(): string {
  return CONTROL_UI_DIR;
}

export function controlUIAssetsExist(): boolean {
  try {
    return (
      fs.existsSync(CONTROL_UI_DIR) &&
      fs.existsSync(path.join(CONTROL_UI_DIR, "index.html"))
    );
  } catch {
    return false;
  }
}
