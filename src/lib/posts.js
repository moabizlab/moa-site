// 인사이트 글 목록. 글 머리말에 draft: true 가 있으면 사이트에 나오지 않습니다.
export const posts = Object.values(import.meta.glob('../content/news/*.md', { eager: true }))
  .filter((p) => !p.frontmatter.draft)
  .map((p) => ({ ...p.frontmatter, slug: p.file.split('/').pop().replace(/\.md$/, '') }))
  .sort((a, b) => String(b.date).localeCompare(String(a.date)));
