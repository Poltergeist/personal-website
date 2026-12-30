import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import tokens from "@site/tokens/tokens.json";
import satori from "satori";

// The image renderer cannot read the site's variable WOFF2 fonts, so it uses static copies of the
// same families from @fontsource. If the fonts change in the wizard, change them here as well.
const require = createRequire(join(process.cwd(), "package.json"));
const font = (file: string) => readFile(require.resolve(`@fontsource/${file}`));

const { paper, ink, muted, line, primary } = tokens.semantic.light;

export interface PreviewImage {
  /** Small line above the title. */
  kicker: string;
  title: string;
  text: string;
}

/** Draws the 1200×630 image shown when a page is shared. */
export async function drawPreviewImage({ kicker, title, text }: PreviewImage): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(
    <div
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: paper.hex,
        color: ink.hex,
        fontFamily: "Body",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 28, color: primary.hex, letterSpacing: 3, textTransform: "uppercase" }}>{kicker}</div>
        <div style={{ marginTop: 20, fontFamily: "Heading", fontSize: title.length > 45 ? 72 : 92, lineHeight: 1.05 }}>{title}</div>
        <div style={{ marginTop: 28, fontSize: 34, lineHeight: 1.4, color: muted.hex, fontStyle: "italic" }}>{text}</div>
      </div>
      <div style={{ display: "flex", borderTop: `2px solid ${line.hex}`, paddingTop: 24, fontFamily: "Heading", fontSize: 36 }}>
        Sp3c1
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Heading", data: await font("dm-serif-display/files/dm-serif-display-latin-400-normal.woff"), weight: 400, style: "normal" },
        { name: "Body", data: await font("literata/files/literata-latin-400-normal.woff"), weight: 400, style: "normal" },
        { name: "Body", data: await font("literata/files/literata-latin-400-italic.woff"), weight: 400, style: "italic" },
      ],
    },
  );
  return new Uint8Array(new Resvg(svg).render().asPng());
}
