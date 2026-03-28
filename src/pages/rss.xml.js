import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const allPosts = await getCollection('blog');
  const posts = allPosts.filter((post) => post.id.startsWith('es/'));

  return rss({
    title: 'Mateo Jacques',
    description: 'Blog personal de Mateo Jacques',
    site: context.site,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/blog/${post.id.replace(/^es\//, '')}/`,
        categories: post.data.tags,
      })),
    customData: '<language>es</language>',
  });
}
