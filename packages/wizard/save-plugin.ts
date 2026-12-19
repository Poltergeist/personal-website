// Dev-server endpoints the wizard uses to read and write @site/tokens.
import fs from "node:fs/promises";
import type { ServerResponse } from "node:http";
import { createRequire } from "node:module";
import path from "node:path";
import type { Plugin } from "vite";

const require = createRequire(import.meta.url);
/** Directory of the @site/tokens workspace package. */
export const tokensDir = path.dirname(require.resolve("@site/tokens/package.json"));

const json = (res: ServerResponse, status: number, body: unknown) => {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.setHeader("cache-control", "no-store");
  res.end(typeof body === "string" ? body : JSON.stringify(body));
};

/** True when the fonts chosen in tokens.json differ from the self-hosted ones (run `pnpm fonts`). */
async function fontsStale(fonts: Record<string, string> | undefined): Promise<boolean> {
  if (!fonts) return false;
  try {
    const manifest = JSON.parse(await fs.readFile(path.join(tokensDir, "fonts", "manifest.json"), "utf8"));
    const wanted = new Set(Object.values(fonts));
    const built = new Set<string>(manifest.families);
    return wanted.size !== built.size || [...wanted].some((f) => !built.has(f));
  } catch {
    return true;
  }
}

export default function tokenWizard(): Plugin {
  return {
    name: "token-wizard",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__token-wizard/load", async (_req, res) => {
        try {
          json(res, 200, await fs.readFile(path.join(tokensDir, "tokens.json"), "utf8"));
        } catch {
          json(res, 404, { ok: false, error: "No saved tokens yet" });
        }
      });

      server.middlewares.use("/__token-wizard/save", async (req, res) => {
        if (req.method !== "POST") return json(res, 405, { ok: false, error: "POST only" });
        try {
          let body = "";
          for await (const chunk of req) body += chunk;
          const { css, json: data } = JSON.parse(body) as { css?: unknown; json?: unknown };
          if (typeof css !== "string" || typeof data !== "string") throw new Error("Bad payload");
          JSON.parse(data); // validate before writing
          await fs.writeFile(path.join(tokensDir, "tokens.css"), css);
          await fs.writeFile(path.join(tokensDir, "tokens.json"), data);
          json(res, 200, {
            ok: true,
            files: ["packages/tokens/tokens.css", "packages/tokens/tokens.json"],
            fontsStale: await fontsStale(JSON.parse(data).decisions?.fonts),
          });
        } catch (err) {
          json(res, 400, { ok: false, error: err instanceof Error ? err.message : String(err) });
        }
      });
    },
  };
}
