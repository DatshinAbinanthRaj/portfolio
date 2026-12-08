const files = import.meta.glob('../content/projects/*.md', { eager: true }) as Record<string, any>;
export const projects = Object.entries(files)
  .filter(([path]) => !path.split('/').pop()!.startsWith('_'))
  .map(([path, mod]) => ({ slug: path.split('/').pop()!.replace(/\.md$/, ''), frontmatter: mod.frontmatter, Content: mod.Content }))
  .filter((p) => p.frontmatter.status === 'published')
  .sort((a, b) => a.frontmatter.order - b.frontmatter.order);
