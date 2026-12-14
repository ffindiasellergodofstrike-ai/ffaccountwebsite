import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CategoryDetailView } from '../src/components/CategoryDetailView';
import { FaqPage } from '../src/components/FaqPage';
import { Footer } from '../src/components/Footer';
import { HomeView } from '../src/components/HomeView';
import { Navbar } from '../src/components/Navbar';
import { PolicyPageView } from '../src/components/PolicyPageView';
import { ProductDetailView } from '../src/components/ProductDetailView';
import { CATALOG_ITEMS, CATEGORIES, isUidCategory } from '../src/data/catalog';
import { FAQ_PATH } from '../src/data/faq';
import { POLICY_DOCUMENTS } from '../src/data/policies';
import { getRouteSeo, routeMetaTags, serializeRouteSchema } from '../src/utils/seo';

type Page = {
  pathname: string;
  content?: ReactNode;
  seo: ReturnType<typeof getRouteSeo>;
};

function publicPage(pathname: string, content: ReactNode): Page {
  return { pathname, content, seo: getRouteSeo({ pathname }) };
}

function renderPage(template: string, { content, seo }: Page) {
  const head = renderToStaticMarkup(
    <>
      <title>{seo.title}</title>
      {routeMetaTags(seo).map(({ name, property, content: value }) => (
        <meta key={name ?? property} name={name} property={property} content={value} />
      ))}
      {seo.indexable && <link rel="canonical" href={seo.canonicalUrl} />}
      {seo.schema && <script id="route-schema" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeRouteSchema(seo.schema) }} />}
    </>,
  );
  const body = content ? renderToStaticMarkup(
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar player={null} sessionStatus="ready" onRetrySession={() => {}} onVerifyPlayer={() => {}} />
      <div className="flex-1">{content}</div>
      <Footer />
    </div>,
  ) : '';

  return template
    .replace(/<!-- route-meta:start -->[\s\S]*?<!-- route-meta:end -->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

export async function buildStorefront() {
  const dist = resolve('dist');
  const template = await readFile(join(dist, 'index.html'), 'utf8');
  if (!template.includes('<!-- route-meta:start -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('The storefront template is missing its rendering placeholders.');
  }

  const pages: Page[] = [
    publicPage('/', <HomeView />),
    publicPage(FAQ_PATH, <FaqPage />),
    ...CATEGORIES.map(category => {
      const pathname = `/shop/${category.id}`;
      return {
        pathname,
        content: isUidCategory(category.id) ? undefined : <CategoryDetailView categoryId={category.id} />,
        seo: getRouteSeo({ pathname, category }),
      };
    }),
    ...CATALOG_ITEMS.map(product => {
      const pathname = `/product/${product.id}`;
      return {
        pathname,
        content: product.requiresUid ? undefined : <ProductDetailView item={product} player={null} onCheckout={() => {}} />,
        seo: getRouteSeo({ pathname, product }),
      };
    }),
    ...POLICY_DOCUMENTS.map(policy => {
      const pathname = `/policy/${policy.id}`;
      return { pathname, content: <PolicyPageView policy={policy} />, seo: getRouteSeo({ pathname, policy }) };
    }),
  ];

  for (const page of pages) {
    const destination = join(dist, page.pathname.slice(1), 'index.html');
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, renderPage(template, page));
  }
  const appShell = { pathname: '/app', seo: getRouteSeo({ pathname: '/app' }) };
  await writeFile(join(dist, 'app.html'), renderPage(template, appShell));

  await writeFile(join(dist, "accounts.json"), JSON.stringify(CATALOG_ITEMS.filter(item => item.categoryId === "rare-accounts")));
  const indexable = pages.filter(page => page.seo.indexable);
  const entries = indexable.map(page => `  <url><loc>${page.seo.canonicalUrl}</loc></url>`).join('\n');
  await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`);
  console.log(`Built ${pages.length} storefront routes and a sitemap with ${indexable.length} public URLs.`);
}
