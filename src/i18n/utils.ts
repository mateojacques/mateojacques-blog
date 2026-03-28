import { ui, defaultLang, type Lang } from './ui';

/** Extract language code from a URL pathname. */
export const getLangFromUrl = (url: URL): Lang => {
  const [, maybeLang] = url.pathname.split('/');
  if (maybeLang in ui) return maybeLang as Lang;
  return defaultLang;
};

/** Return a translation function bound to a specific language. */
export const useTranslations = (lang: Lang) => {
  return (key: keyof (typeof ui)[typeof defaultLang]): string => {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
};

/** Build a path with the correct locale prefix. */
export const localePath = (lang: Lang, path: string): string => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return `/${lang}${clean}`;
};

/** Extract lang prefix from a content collection entry id (e.g. "en/hello-world" → "en"). */
export const getLangFromId = (id: string): Lang => {
  const prefix = id.split('/')[0];
  if (prefix in ui) return prefix as Lang;
  return defaultLang;
};

/** Strip the lang prefix from a content collection entry id (e.g. "en/hello-world" → "hello-world"). */
export const getSlugFromId = (id: string): string => {
  const parts = id.split('/');
  if (parts[0] in ui) return parts.slice(1).join('/');
  return id;
};
