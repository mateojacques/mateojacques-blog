import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const allPosts = await getCollection('blog');
  const posts = allPosts.filter((post) => post.id.startsWith('en/'));

  return rss({
    title: 'Mateo Jacques',
    description: 'Personal blog by Mateo Jacques',
    site: context.site,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => ({
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/en/blog/${post.id.replace(/^en\//, '')}/`,
        categories: post.data.tags,
      })),
    customData: '<language>en</language>',
  });
}
