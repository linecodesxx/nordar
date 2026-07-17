export const siteConfig = {
  siteName: "NorDár",
  defaultTitle: "NorDár | Премиальная одежда и каталог бренда",
  titleTemplate: "%s | NorDár",
  description:
    "NorDár — каталог премиальной одежды: футболки, худи, зипки и спортивные костюмы. Армянский бренд с акцентом на качество, стиль и комфорт.",
  locale: "ru_RU",
  language: "ru",
  countryLanguage: "ru-RU",
  telegramUrl: "https://t.me/nordar_am",
  defaultOgImage: "/logo.svg",
  themeColor: "#f5f0e8",
};

const configuredSiteUrl = import.meta.env.PUBLIC_SITE_URL?.trim();

export function getSiteUrl() {
  if (!configuredSiteUrl) {
    return undefined;
  }

  return configuredSiteUrl.endsWith("/")
    ? configuredSiteUrl.slice(0, -1)
    : configuredSiteUrl;
}

export function toAbsoluteUrl(pathname: string) {
  const siteUrl = getSiteUrl();
  if (!siteUrl) {
    return undefined;
  }

  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return new URL(normalizedPath, `${siteUrl}/`).toString();
}
