// src/utils/seo.js

export const SITE = "https://www.upiknurrohman.my.id";

export const DEFAULT_SEO = {
  title: "Lutfi Nur Rohman — Portfolio",
  description:
    "Welcome to my digital space. I'm passionate about technology, creativity, and building things.",
  image: `${SITE}/og-image.png`,
  url: `${SITE}/`,
};

/** Set or update a <meta> tag by attribute (e.g. "name", "property"). */
export function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Set or update a <link> tag by rel (e.g. "canonical"). */
export function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/** Apply full SEO + Open Graph + Twitter card metadata for a route. */
export function applySeo(seo = {}) {
  const data = { ...DEFAULT_SEO, ...seo };

  document.title = data.title;

  setMeta("name", "description", data.description);
  setLink("canonical", data.url);

  // Open Graph
  setMeta("property", "og:type", "website");
  setMeta("property", "og:site_name", "Lutfi Nur Rohman");
  setMeta("property", "og:url", data.url);
  setMeta("property", "og:title", data.title);
  setMeta("property", "og:description", data.description);
  setMeta("property", "og:image", data.image);
  setMeta("property", "og:image:width", "1200");
  setMeta("property", "og:image:height", "630");
  setMeta("property", "og:image:alt", data.title);
  setMeta("property", "og:locale", "en_US");

  // Twitter / X
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", data.title);
  setMeta("name", "twitter:description", data.description);
  setMeta("name", "twitter:image", data.image);
  setMeta("name", "twitter:image:alt", data.title);
}

/**
 * Build a route SEO object.
 * @param {string} category - "game" | "web" | "network"
 * @param {string} [sub] - optional sub-route: "about", "experience", "education", "skill", "project", "contact"
 * @param {object} meta - { title, description }
 */
export function routeSeo(category, sub, meta) {
  const path = sub ? `/${category}/${sub}` : `/${category}`;
  return {
    title: meta.title,
    description: meta.description,
    image: `${SITE}/og/${category}.png`,
    url: `${SITE}${path}`,
  };
}
