import { ISARET } from "@/lib/isaret/contact";
import { services } from "@/lib/isaret/services";
import { districts, districtPath } from "@/lib/isaret/districts";

export const dynamic = "force-static";

export function GET() {
  const now = new Date().toISOString().slice(0, 10);
  const paths = [
    ["/", "1.0"],
    ["/hizmetler", "0.8"],
    ...services.map((s) => [`/${s.slug}`, "0.9"]),
    ["/istanbul", "0.8"],
    ...districts.map((x) => [districtPath(x), "0.7"]),
    ["/hakkimizda", "0.5"],
    ["/iletisim", "0.6"],
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map(([p, pr]) => `  <url><loc>${ISARET.url}${p === "/" ? "/" : p}</loc><lastmod>${now}</lastmod><priority>${pr}</priority></url>`)
    .join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
