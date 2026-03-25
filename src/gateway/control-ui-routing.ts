import path from "path";
import fs from "fs";
import {
  getControlUIAssetsPath,
  controlUIAssetsExist,
} from "../infra/control-ui-assets";

/**
 * Middleware-style handler that serves the Control UI dashboard.
 *
 * When a request hits the gateway root (`/`), this module checks
 * whether the built assets exist and either serves `index.html`
 * or returns the "Control UI assets not found" error page.
 */

export interface GatewayRequest {
  url: string;
  method: string;
}

export interface GatewayResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

export function handleControlUIRequest(req: GatewayRequest): GatewayResponse {
  const assetsPath = getControlUIAssetsPath();

  if (!controlUIAssetsExist()) {
    return {
      status: 404,
      headers: { "Content-Type": "text/html; charset=utf-8" },
      body: buildNotFoundPage(assetsPath),
    };
  }

  // Determine which file to serve
  const urlPath = req.url === "/" ? "/index.html" : req.url;
  const filePath = path.join(assetsPath, urlPath);

  // Prevent directory traversal
  if (!filePath.startsWith(assetsPath)) {
    return {
      status: 403,
      headers: { "Content-Type": "text/plain" },
      body: "Forbidden",
    };
  }

  try {
    const content = fs.readFileSync(filePath, "utf-8");
    return {
      status: 200,
      headers: {
        "Content-Type": guessContentType(filePath),
      },
      body: content,
    };
  } catch {
    return {
      status: 404,
      headers: { "Content-Type": "text/plain" },
      body: "File not found",
    };
  }
}

function guessContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const types: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".ico": "image/x-icon",
  };
  return types[ext] ?? "application/octet-stream";
}

function buildNotFoundPage(resolvedPath: string): string {
  return `<!DOCTYPE html>
<html>
<head><title>OpenClaw Dashboard</title></head>
<body style="font-family: system-ui; padding: 2rem; max-width: 600px; margin: auto;">
  <h1>Control UI assets not found</h1>
  <p>The gateway could not locate the built dashboard assets.</p>
  <pre>Looked in: ${resolvedPath}</pre>
  <p>Run <code>pnpm ui:build</code> and restart the gateway.</p>
</body>
</html>`;
}
