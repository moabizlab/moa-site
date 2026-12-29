// 검색 엔진용 사이트맵. 숨긴 페이지(수행실적)는 넣지 않습니다.
import site from '../data/site.json';
export async function GET({ site: base }) {
  const paths = ['/', '/ko/', '/ko/about/', '/ko/services/', '/ko/approach/', '/ko/education/', '/ko/news/', '/ko/contact/', '/ko/privacy/', '/en/'];
  if (site.showCases) paths.push('/ko/cases/');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${new URL(p, base).href}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
