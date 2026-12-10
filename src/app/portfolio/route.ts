import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

export async function GET() {
  // The portfolio page ships its own translation system (/portfolio/i18n.js),
  // so nothing is injected here any more.
  const html = await readFile(
    join(process.cwd(), "public", "portfolio", "index.html"),
    "utf8",
  );

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
