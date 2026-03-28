export const languages = {
  es: 'ES',
  en: 'EN',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'es';

export const ui = {
  es: {
    'site.title': 'Mateo Jacques',
    'site.description': 'Blog personal de Mateo Jacques',
    'post.minRead': 'min de lectura',
    'tag.heading': 'posts con tag',
    'rss.description': 'Blog personal de Mateo Jacques',
    'footer.rights': 'Mateo Jacques',
  },
  en: {
    'site.title': 'Mateo Jacques',
    'site.description': 'Personal blog by Mateo Jacques',
    'post.minRead': 'min read',
    'tag.heading': 'posts tagged',
    'rss.description': 'Personal blog by Mateo Jacques',
    'footer.rights': 'Mateo Jacques',
  },
} as const;
