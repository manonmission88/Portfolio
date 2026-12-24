import metadata from '../../content/posts.json';

export const published = metadata
  .filter(post => post.status === 'published')
  .sort((a, b) => b.date.localeCompare(a.date));

export const categories = [...new Set([
  'Learning Notes', 'Reflections', 'Poetry', ...published.map(post => post.category)
])];

export function searchPosts(query, category) {
  const term = query.trim().toLowerCase();
  return published.filter(post => {
    const fields = [post.title, post.excerpt, post.author, post.category, ...(post.tags || [])];
    return (!category || post.category === category) &&
      fields.some(value => value?.toLowerCase().includes(term));
  });
}
