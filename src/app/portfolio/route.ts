import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-dynamic";

export async function GET() {
  const file = await readFile(join(process.cwd(), "public", "portfolio", "index.html"), "utf8");
  const html = file.replace(
    "</head>",
    '  <script defer src="/portfolio/translate.js"></script>\n</head>',
  );

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
