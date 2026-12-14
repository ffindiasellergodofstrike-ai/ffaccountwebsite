import { isUidCategory } from '../data/catalog';
import { FAQ_DESCRIPTION, FAQ_GROUPS, FAQ_PATH, FAQ_TITLE } from '../data/faq';
import { STORE_URL } from '../data/policies';
import type { CategoryMeta, PolicyDocument, ShopItem } from '../types';

const DEFAULT_TITLE = 'Free Fire Account Market | India Server Listings';
const DEFAULT_DESCRIPTION =
  'Free Fire Account Market is an independent Free Fire India store for Diamond top-ups, memberships, rare bundles, emotes, and account listings.';
const DEFAULT_IMAGE = `${STORE_URL}/assets/store/hero.webp`;
const DEFAULT_IMAGE_ALT = 'Free Fire Account Market Free Fire digital store banner';

type RouteOptions = {
  pathname: string;
  category?: CategoryMeta | false;
  product?: ShopItem | false;
  policy?: PolicyDocument | false;
};

export function getRouteSeo({ pathname, category, product, policy }: RouteOptions) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = STORE_URL + cleanPath;
  const indexable = cleanPath === '/' || cleanPath === FAQ_PATH || Boolean(
    policy || (category && !isUidCategory(category.id)) || (product && !product.requiresUid),
  );

  let title = DEFAULT_TITLE;
  let description = DEFAULT_DESCRIPTION;
  let imageUrl = DEFAULT_IMAGE;
  let imageAlt = DEFAULT_IMAGE_ALT;
  let schema: Record<string, unknown> | null = null;
  const schemaContext = { '@context': 'https://schema.org', url: canonicalUrl };

  if (cleanPath === FAQ_PATH) {
    title = `${FAQ_TITLE} | Free Fire Account Market`;
    description = FAQ_DESCRIPTION;
    schema = {
      ...schemaContext,
      '@type': 'FAQPage',
      name: FAQ_TITLE,
      inLanguage: 'en-IN',
      mainEntity: FAQ_GROUPS.flatMap(group => group.questions.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      }))),
    };
  } else if (cleanPath === '/verify-uid') {
    title = 'Verify your UID | Free Fire Account Market';
    description = 'Verify your Free Fire UID for the India server.';
  } else if (cleanPath === '/profile') {
    title = 'Player profile | Free Fire Account Market';
    description = 'View your verified Free Fire player profile.';
  } else if (cleanPath.startsWith('/checkout/')) {
    title = 'UPI checkout | Free Fire Account Market';
    description = 'Review the payment status of your Free Fire Account Market order.';
  } else if (product) {
    title = `${product.name} (₹${product.priceInr.toLocaleString('en-IN')}) | Free Fire Account Market`;
    description = `${product.name}. ${product.subtitle}. ${product.description}`.slice(0, 158);
    const art = product.thumbnailUrl ?? product.imageUrl;
    if (art) {
      imageUrl = new URL(art, STORE_URL).href;
      imageAlt = product.name;
    }
    if (indexable) {
      schema = {
        ...schemaContext,
        '@type': 'Product',
        name: product.name,
        description: product.description,
        sku: product.id,
        ...(art ? { image: imageUrl } : {}),
      };
    }
  } else if (category) {
    title = `${category.name} – Free Fire India Store | Free Fire Account Market`;
    description = `${category.tagline}. ${category.description}`.slice(0, 158);
    if (category.imageUrl) {
      imageUrl = new URL(category.imageUrl, STORE_URL).href;
      imageAlt = category.imageAlt;
    }
    if (indexable) schema = { ...schemaContext, '@type': 'CollectionPage', name: category.name, description };
  } else if (policy) {
    title = `${policy.title} | Free Fire Account Market`;
    description = policy.summary.slice(0, 158);
    schema = { ...schemaContext, '@type': 'WebPage', name: policy.title, description };
  }

  return { title, description, imageUrl, imageAlt, indexable, canonicalUrl, schema };
}

export function serializeRouteSchema(schema: Record<string, unknown>) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function routeMetaTags(seo: ReturnType<typeof getRouteSeo>) {
  return [
    { name: 'description', content: seo.description },
    { name: 'robots', content: seo.indexable ? 'index, follow' : 'noindex, nofollow' },
    { property: 'og:title', content: seo.title },
    { property: 'og:description', content: seo.description },
    { property: 'og:url', content: seo.canonicalUrl },
    { property: 'og:image', content: seo.imageUrl },
    { property: 'og:image:alt', content: seo.imageAlt },
    { name: 'twitter:title', content: seo.title },
    { name: 'twitter:description', content: seo.description },
    { name: 'twitter:image', content: seo.imageUrl },
  ];
}

export function syncRouteSeo(options: RouteOptions) {
  const seo = getRouteSeo(options);
  document.title = seo.title;

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!seo.indexable) canonical?.remove();
  else {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonicalUrl;
  }

  for (const meta of routeMetaTags(seo)) {
    const attribute = meta.name ? 'name' : 'property';
    const value = meta.name ?? meta.property;
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${value}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attribute, value);
      document.head.appendChild(tag);
    }
    tag.content = meta.content;
  }

  const existing = document.head.querySelector<HTMLScriptElement>('#route-schema');
  if (!seo.schema) existing?.remove();
  else {
    const script = existing ?? document.createElement('script');
    script.id = 'route-schema';
    script.type = 'application/ld+json';
    script.textContent = serializeRouteSchema(seo.schema);
    if (!existing) document.head.appendChild(script);
  }
}
