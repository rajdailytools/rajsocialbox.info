import { useEffect } from 'react';
import { SITE_CONFIG } from '../content/siteConfig';

export interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  nofollow?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noindex = false,
  nofollow = false,
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_CONFIG.url}${cleanPath}`;
    const robotsValue = `${noindex ? 'noindex' : 'index'}, ${nofollow ? 'nofollow' : 'follow'}`;

    document.title = title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robotsValue);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.name);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    // Replace dynamic JSON-LD nodes managed by SeoHead
    const existingScripts = document.head.querySelectorAll('script[data-rsb-jsonld="true"]');
    existingScripts.forEach((node) => node.remove());

    if (jsonLd) {
      const payloads = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      for (const payload of payloads) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-rsb-jsonld', 'true');
        script.textContent = JSON.stringify(payload);
        document.head.appendChild(script);
      }
    }

    return () => {
      const dynamicScripts = document.head.querySelectorAll('script[data-rsb-jsonld="true"]');
      dynamicScripts.forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogType, noindex, nofollow, jsonLd]);

  return null;
}
