import { ISARET } from "@/lib/isaret/contact";

export const dynamic = "force-static";

export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${ISARET.url}/sitemap.xml\nHost: ${ISARET.url}\n`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
