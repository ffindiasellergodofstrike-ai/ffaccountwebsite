import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from '../src/App';
import { ACCOUNT_ITEMS } from '../src/data/accountItems';
import { FAQ_PATH } from '../src/data/faq';
import { POLICY_DOCUMENTS } from '../src/data/policies';
import { getRouteSeo, routeMetaTags, serializeRouteSchema } from '../src/utils/seo';

type Page = {
  pathname: string;
  seo: ReturnType<typeof getRouteSeo>;
};

function renderPage(template: string, { pathname, seo }: Page) {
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
  const body = renderToString(<App pathname={pathname}/>);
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
    ...['/', FAQ_PATH, '/proof'].map(pathname => ({pathname, seo: getRouteSeo({pathname})})),
    ...ACCOUNT_ITEMS.map(product => {
      const pathname = '/product/' + product.id;
      return { pathname, seo: getRouteSeo({ pathname, product }) };
    }),
    ...ACCOUNT_ITEMS.map(purchase => {
      const pathname = '/buy/' + purchase.id;
      return { pathname, seo: getRouteSeo({ pathname, purchase }) };
    }),
    ...POLICY_DOCUMENTS.map(policy => {
      const pathname = '/policy/' + policy.id;
      return { pathname, seo: getRouteSeo({ pathname, policy }) };
    }),
  ];
  for (const page of pages) {
    const destination = join(dist, page.pathname.slice(1), 'index.html');
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, renderPage(template, page));
  }
  await writeFile(join(dist, 'accounts.json'), JSON.stringify(ACCOUNT_ITEMS));
  const indexable = pages.filter(page => page.seo.indexable);
  const entries = indexable.map(page => `  <url><loc>${page.seo.canonicalUrl}</loc></url>`).join('\n');
  await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`);
  console.log(`Built ${pages.length} storefront routes and a sitemap with ${indexable.length} public URLs.`);
}
