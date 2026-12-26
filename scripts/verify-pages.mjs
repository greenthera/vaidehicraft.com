import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const base = process.env.PAGES_BASE_PATH ?? '';
const origin = process.env.PAGES_ORIGIN || 'https://vaidehicraft.com';
const products = JSON.parse(fs.readFileSync('src/data/products.json', 'utf8'));
const articles = JSON.parse(fs.readFileSync('src/data/journal.json', 'utf8'));
const eventSlugs = JSON.parse(fs.readFileSync('src/data/infinity-4-products.json', 'utf8'));
const eventRoot = '/events/infinity-4/products';
const lianaCollection = JSON.parse(fs.readFileSync('src/data/liana-collection.json', 'utf8'));
const lianaLinks = new Set(lianaCollection.products.map(product => `${base}${eventRoot}/${product.slug}/`));
const lianaDetails = JSON.parse(fs.readFileSync('src/data/liana-product-details.json', 'utf8'));
const insightsRoot = '/events/infinity-4/insights';
assert.equal(new Set(eventSlugs).size, eventSlugs.length, 'Event selection must have unique products');
assert(eventSlugs.length >= 15 && eventSlugs.length <= 20, 'Event selection must contain 15–20 products');
for (const slug of eventSlugs) assert(products.some(product => product.slug === slug), `Unknown event product: ${slug}`);
const insightDetail = `${insightsRoot}/what-coral-reefs-can-teach-us-about-furniture-design`;
const livingRoomInsight = JSON.parse(fs.readFileSync('src/data/infinity-4-living-room-insight.json', 'utf8'));
const livingRoomDetail = `${insightsRoot}/${livingRoomInsight.slug}`;
const bendingInsight = JSON.parse(fs.readFileSync("src/data/infinity-4-bending-insight.json", "utf8"));
const bendingDetail = `${insightsRoot}/${bendingInsight.slug}`;
const threeLooksInsight = JSON.parse(fs.readFileSync("src/data/infinity-4-three-looks-insight.json", "utf8"));
const threeLooksDetail = `${insightsRoot}/${threeLooksInsight.slug}`;
const routes = [threeLooksDetail, bendingDetail, livingRoomDetail, insightDetail, insightsRoot, eventRoot, ...lianaDetails.flatMap(product => [`${eventRoot}/${product.slug}`, `/make-an-inquiry/${product.slug}`]), ...eventSlugs.map(slug => `${eventRoot}/${slug}`), '/events/infinity-4/invite', '/', '/contact', '/blog', '/privacy-policy', '/cookie-policy', '/thank-you', '/make-an-inquiry', ...['chairs','sofas','tables','swings'].map(c=>`/furniture/${c}`), ...products.flatMap(p=>[p.path,p.quotePath]), ...articles.map(a=>`/blog/${a.slug}`)];
function checkSchemaPageUrls(value) {
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    if (['url', 'item', 'mainEntityOfPage'].includes(key) && typeof child === 'string' && child.startsWith(`${origin}${base}`)) {
      assert(child.endsWith('/'), `Schema page URL must match static routing: ${child}`);
    }
    if (child && typeof child === 'object') checkSchemaPageUrls(child);
  }
}
for (const route of routes) {
  const file = path.join('out', route, 'index.html');
  assert(fs.existsSync(file), `Missing static page: ${route}`);
  const html = fs.readFileSync(file, 'utf8');
  assert.match(html, /<h1[\s>]/, `Missing visible page content: ${route}`);
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) checkSchemaPageUrls(JSON.parse(match[1]));
  for (const property of ['og:title', 'og:description', 'og:image', 'og:url']) assert(html.includes(`property="${property}"`), `Missing ${property}: ${route}`);
  for (const property of ['twitter:title', 'twitter:description', 'twitter:image']) assert(html.includes(`name="${property}"`), `Missing ${property}: ${route}`);
  const product = products.find((item) => item.path === route);
  const canonicalPath = product?.canonicalPath || route;
  const canonicalUrl = `${origin}${base}${canonicalPath === '/' ? '/' : `${canonicalPath}/`}`;
  assert(html.includes(`rel="canonical" href="${canonicalUrl}"`), `Incorrect canonical: ${route}`);
  const pageUrl = `${origin}${base}${route === '/' ? '/' : `${route}/`}`;
  assert(html.includes(`property="og:url" content="${pageUrl}"`), `Incorrect Open Graph URL: ${route}`);
  if (!base && origin === 'https://vaidehicraft.com') assert(!/greenthera\.shivantra\.com|vaidehicraft\.vercel\.app|["']\/vaidehicraft\.com\//.test(html), `Staging URL leaked into production: ${route}`);
  if (route === '/make-an-inquiry' || route.startsWith('/make-an-inquiry/')) {
    assert.match(html, /<title>Make an inquiry/, `Incorrect inquiry title: ${route}`);
    assert.match(html, /<h1\b[^>]*>Make an inquiry<\/h1>/, `Incorrect inquiry heading: ${route}`);
    assert(html.includes('aria-current="page">Make an inquiry'), `Incorrect inquiry breadcrumb: ${route}`);
    const lianaInquiry = lianaDetails.some(product => route === `/make-an-inquiry/${product.slug}`);
    assert.match(html, lianaInquiry ? /name="robots" content="[^"]*noindex/ : /name="robots" content="index, follow"/, `Incorrect inquiry indexing directive: ${route}`);
  }
  if (route === insightDetail) {
    assert(html.includes('data-infinity-insight-story'), 'Missing insight detail');
    for (let chapter = 1; chapter <= 7; chapter++) assert(html.includes(`id="chapter-${chapter}"`), `Missing article chapter ${chapter}`);
    assert(html.includes('Article') && html.includes('BreadcrumbList'), 'Missing article structured data');
    assert(!html.includes('Vaidehi to confirm'), 'Unfinished editorial placeholder must not be published');
    assert.match(html, /name="robots" content="index, follow"/, 'Insight article must be indexable');
  }
  if (route === livingRoomDetail) {
    assert(html.includes('data-infinity-insight-story'), 'Missing second insight detail');
    assert(html.includes(livingRoomInsight.title), 'Second insight must have its own title');
    for (let chapter = 1; chapter <= 7; chapter++) assert(html.includes(`id="chapter-${chapter}"`), `Missing second insight chapter ${chapter}`);
    assert(html.includes('Article') && html.includes('BreadcrumbList'), 'Missing second insight structured data');
    assert.match(html, /name="robots" content="index, follow"/, 'Second insight must be indexable');
    assert(!fs.existsSync('out/images/events/infinity-4/Vaidehi-Craft_Blog-2_HD-Images'), 'Uncompressed second insight uploads must not ship');
    const images = JSON.parse(fs.readFileSync('src/data/infinity-4-living-room-images.json', 'utf8'));
    for (const image of Object.values(images)) assert(html.includes(`${base}${image.src}`), `Missing second insight artwork: ${image.src}`);
    assert(livingRoomInsight.patterns.length === 4 && livingRoomInsight.notes.length === 6, 'Incomplete second insight sections');
    for (const item of [...livingRoomInsight.patterns, ...livingRoomInsight.notes, ...livingRoomInsight.process]) assert(item.title && item.text, 'Empty second insight content');
  }
  if (route === bendingDetail) {
    assert(html.includes('data-cane-bending-story'), 'Missing third insight');
    for (let chapter = 1; chapter <= 7; chapter++) assert(html.includes(`id="chapter-${chapter}"`), `Missing third insight chapter ${chapter}`);
    assert(html.includes('Article') && html.includes('BreadcrumbList'), 'Missing third article schema');
    assert.match(html, /name="robots" content="index, follow"/, 'Third insight must be indexable');
    assert(html.includes(`<title>${bendingInsight.metaTitle}</title>`), 'Third insight metadata must use supplied title exactly');
    assert(html.includes(`name="description" content="${bendingInsight.description.replaceAll("'", '&#x27;')}"`) || html.includes(`name="description" content="${bendingInsight.description}"`), 'Third insight must preserve the supplied description');
    for (const image of Object.values(JSON.parse(fs.readFileSync('src/data/infinity-4-bending-images.json', 'utf8')))) assert(html.includes(`${base}${image.src}`), `Missing third insight image ${image.src}`);
    assert(html.includes('Google AI Mode') && html.includes('Perplexity'), 'Missing AI summary links');
  }
  if (route === threeLooksDetail) {
    assert(html.includes('data-three-looks-story'), 'Missing fourth insight');
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Fourth insight must have one H1');
    for (let chapter = 1; chapter <= 7; chapter++) assert(html.includes(`id="chapter-${chapter}"`), `Missing fourth insight chapter ${chapter}`);
    assert(html.includes('Article') && html.includes('BreadcrumbList'), 'Missing fourth insight structured data');
    assert.match(html, /name="robots" content="index, follow"/, 'Fourth insight must be indexable');
    assert(html.includes(`<title>${threeLooksInsight.metaTitle}</title>`), 'Fourth insight title must match the supplied metadata exactly');
    assert(html.includes(threeLooksInsight.description.replaceAll("'", '&#x27;')) || html.includes(threeLooksInsight.description), 'Fourth insight description must match the supplied metadata');
    for (const image of Object.values(JSON.parse(fs.readFileSync('src/data/infinity-4-three-looks-images.json', 'utf8')))) assert(html.includes(`${base}${image.src}`), `Missing fourth insight artwork ${image.src}`);
    for (const name of ['ChatGPT', 'Perplexity', 'Claude', 'Google AI Mode', 'Grok']) assert(html.includes(name), `Missing fourth insight AI summary: ${name}`);
    assert(threeLooksInsight.studies.length === 3 && threeLooksInsight.details.length === 5 && threeLooksInsight.notes.length === 6, 'Incomplete fourth insight sections');
  }
  if (route === insightsRoot) {
    assert(html.includes('data-infinity-insights'), 'Missing insights listing');
    assert.match(html, /name="robots" content="index, follow"/, 'Insights listing must be indexable');
    assert(!/<a\b[^>]*href="[^"]*\.pdf(?:[#?][^"]*)?"/i.test(html), 'Insights listing must not depend on PDF links');
    assert(!html.includes('Preview in journal'), 'Article sections must not appear as additional listing entries');
    assert(html.includes(`${insightsRoot}/what-coral-reefs-can-teach-us-about-furniture-design`), 'Published insight must link to the article');
    assert(html.includes('aria-label="Insights"'), 'Insights article grid is missing');
    assert(html.indexOf(`href="${base}${threeLooksDetail}/"`) < html.indexOf(`href="${base}${bendingDetail}/"`), 'Fourth insight must appear first in the listing');
    assert(html.includes(`${livingRoomDetail}/`), 'Listing must link to the second insight');
    assert(html.indexOf(`href="${base}${livingRoomDetail}/"`) < html.indexOf(`href="${base}${insightDetail}/"`), 'Newest insight must appear first');
    assert(!html.includes('aria-label="Insights pagination"'), 'Insights listing must display all articles without pagination');
    assert(!html.includes('Explore the insights') && !html.includes('From ideas to objects'), 'Removed insights sections must not reappear');
  }
  if (route === eventRoot || route.startsWith(`${eventRoot}/`)) {
    assert.match(html, /name="robots" content="[^"]*noindex/, `Event page should remain outside search: ${route}`);
    assert(!/class="[^"]*object-cover/.test(html), `Event photographs must show the full product without cropping: ${route}`);
    for (const link of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
      const href = link[1].split(/[?#]/)[0];
      if (href.startsWith(`${base}${eventRoot}/`)) assert(fs.existsSync(path.join('out', href.slice(base.length), 'index.html')), `Missing event link destination: ${href}`);
    }
    if (route === eventRoot) {
      assert(html.includes('data-liana-collection'), 'Missing LIANA collection page');
      assert.equal((html.match(/<h1\b[^>]*id="event-collection-title"/g) || []).length, 1, 'LIANA content must have one collection H1');
      assert.equal(lianaCollection.products.length, 13, 'LIANA collection must contain thirteen designs');
      assert.equal(lianaLinks.size, 13, 'LIANA product slugs must be unique');
      assert(html.includes(`<title>${lianaCollection.metaTitle}</title>`), 'LIANA metadata must use the PDF title');
      assert(html.includes('CollectionPage'), 'Missing collection structured data');
      for (const product of lianaCollection.products) assert(html.includes(`href="${base}${eventRoot}/${product.slug}/"`), `Missing LIANA link: ${product.slug}`);
      for (const filter of ['All designs', 'Lighting', 'Seating', 'Swings', 'Décor', 'Tables']) assert(html.includes(`>${filter}</button>`), `Missing LIANA filter: ${filter}`);
      for (const image of Object.values(JSON.parse(fs.readFileSync('src/data/liana-event-images.json', 'utf8')))) assert(html.includes(`${base}${image.src}`), `Missing LIANA image: ${image.src}`);
    }
    if (route !== eventRoot) {
      const slug = route.split('/').pop();
      const detail = lianaDetails.find(product => product.slug === slug);
      const selected = products.find(product => product.slug === slug);
      const inquiryPath = detail ? `/make-an-inquiry/${slug}` : selected.quotePath;
      assert(html.includes(`href="${base}${inquiryPath}/"`), `Missing product inquiry: ${route}`);
      if (detail) {
        assert(html.includes(`data-liana-product="${slug}"`), `Missing LIANA detail content: ${route}`);
        const imageKey = lianaCollection.products.find(product => product.slug === slug).image;
        const eventImages = JSON.parse(fs.readFileSync('src/data/liana-event-images.json', 'utf8'));
        const galleryImages = JSON.parse(fs.readFileSync('src/data/liana-product-galleries.json', 'utf8'));
        for (const image of [eventImages[imageKey], ...galleryImages[imageKey]]) {
          assert(fs.existsSync(path.join('public', image.src)), `Missing LIANA photo file: ${image.src}`);
          assert(html.includes(`${base}${image.src}`), `Missing assigned LIANA photo on ${slug}: ${image.src}`);
        }

        assert(html.includes(`<title>${detail.metaTitle}</title>`), `Wrong LIANA product metadata: ${route}`);
        const productLd = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1])).find(item => item['@type'] === 'Product');
        assert(productLd && productLd.name && productLd.description === detail.metaDescription && productLd.brand?.name === 'Vaidehi Craft' && productLd.url === `${origin}${base}${route}/` && productLd.image?.length, `LIANA page must have complete Product structured data: ${route}`);
        // Link previews use the small 1200×630 JPG made for this piece, not the full-size WebP photo.
        const shareImage = `/images/events/infinity-4/liana/share/${imageKey}.jpg`;
        assert(html.includes(`property="og:image" content="${origin}${base}${shareImage}"`), `LIANA page must use its share image: ${route}`);
        assert(html.includes('property="og:image:width" content="1200"') && html.includes('property="og:image:height" content="630"'), `LIANA share image size missing: ${route}`);
        const shareFile = path.join('out', shareImage);
        assert(fs.existsSync(shareFile) && fs.statSync(shareFile).size <= 200 * 1024, `LIANA share image missing or over 200 KB: ${shareImage}`);
        assert(!html.includes('Standard size: L __') && !html.includes('Catalogue shoot image'), `Draft placeholders must not appear: ${route}`);
        assert(html.includes('data-liana-gallery') && html.includes('Gallery views of '), `Missing LIANA thumbnail gallery: ${route}`);
        assert((html.match(/aria-pressed="(?:true|false)"/g) || []).length >= 2, `LIANA gallery must offer selectable views: ${route}`);
        for (const text of ['liana-details-title', 'liana-gallery-title', 'liana-related-title']) assert(html.includes(`id="${text}"`), `Missing LIANA section ${text}: ${route}`);
      }
      assert(html.includes('wa.me/919824177913'), `Missing event WhatsApp action: ${route}`);
    }
  }
  // The Infinity 4 collection is public: no page may carry the old password screen.
  assert(!html.includes('data-event-access') && !html.includes('name="collection-password"'), `Password screen found on: ${route}`);
  for (const match of html.matchAll(/<a\b[^>]*aria-label="View [^"]+ details"[^>]*>/g)) {
    const href = match[0].match(/\bhref="([^"]+)"/)?.[1];
    assert(href?.startsWith(`${base}/furniture/`) && href.endsWith('/'), `Invalid product destination in ${route}: ${href}`);
    assert(fs.existsSync(path.join('out', href.slice(base.length), 'index.html')), `Missing product destination: ${href}`);
  }
  for (const match of html.matchAll(/(?:srcset|imagesrcset)="([^"]+)"/gi)) {
    for (const candidate of match[1].split(',')) {
      const asset = candidate.trim().split(/\s+/)[0];
      if (!asset.startsWith('/') || asset.startsWith('//')) continue;
      assert(asset.startsWith(`${base}/`), `Unprefixed responsive asset ${asset} in ${route}`);
      assert(fs.existsSync(path.join('out', decodeURIComponent(asset.slice(base.length)))), `Missing responsive asset ${asset}`);
    }
  }
  for (const match of html.matchAll(/(?:src|poster)="(\/(?!\/)[^"?]+)(?:\?[^"\s]*)?"/g)) {
    const asset = match[1];
    assert(asset.startsWith(`${base}/`), `Unprefixed asset ${asset} in ${route}`);
    assert(fs.existsSync(path.join('out', decodeURIComponent(asset.slice(base.length)))), `Missing asset ${asset}`);
  }
}
const home = fs.readFileSync('out/index.html', 'utf8');
assert(home.includes(`${threeLooksDetail}/`) && home.includes(`${bendingDetail}/`), 'Home must link to the two latest insights');
assert(!home.includes(`${livingRoomDetail}/`), 'Home must no longer show the older second insight');
assert(!home.includes(`${insightDetail}/`), 'Home journal must only show two latest insights');
for (const redirect of JSON.parse(fs.readFileSync('src/data/legacy-redirects.json', 'utf8'))) {
  const html = fs.readFileSync(path.join('out', redirect.source, 'index.html'), 'utf8');
  assert(html.includes(`content="0;url=${base}${redirect.destination.replace(/\/+$/, "")}/"`), `Incorrect static redirect: ${redirect.source}`);
  assert(fs.existsSync(path.join('out', redirect.destination, 'index.html')), `Missing redirect destination: ${redirect.destination}`);
}
assert(home.includes(`href="${origin}${base}/"`), 'Home canonical is wrong');
assert(!home.includes('/_next/image?'), 'Static build must not use the Next.js image API');
assert(fs.existsSync('out/.nojekyll'));
if (!base && !new URL(origin).hostname.endsWith('.github.io')) {
  assert.equal(fs.readFileSync('out/CNAME', 'utf8').trim(), new URL(origin).hostname, 'Incorrect custom domain');
} else assert(!fs.existsSync('out/CNAME'), 'Subpath previews must not configure a custom domain');
assert(fs.existsSync('out/404.html'));
const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8');
assert(sitemap.includes(`${origin}${base}${bendingDetail}/`), 'Third insight missing from sitemap');
assert(sitemap.includes(`${origin}${base}${threeLooksDetail}/`), 'Fourth insight missing from sitemap');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Duplicate sitemap URLs');
assert(sitemapUrls.includes(`${origin}${base}/make-an-inquiry/`), 'Main inquiry page must appear in sitemap');
for (const product of products) assert(sitemapUrls.includes(`${origin}${base}${product.quotePath}/`), `Missing product inquiry in sitemap: ${product.quotePath}`);
for (const url of sitemapUrls) {
  assert(url.startsWith(`${origin}${base}/`), `Wrong sitemap origin or base path: ${url}`);
  assert(!/\/(?:request-quote|thank-you)(?:\/|$)/.test(new URL(url).pathname), `Non-indexable sitemap URL: ${url}`);
  assert(fs.existsSync(path.join('out', new URL(url).pathname.slice(base.length), 'index.html')), `Missing sitemap page: ${url}`);
  const html = fs.readFileSync(path.join('out', new URL(url).pathname.slice(base.length), 'index.html'), 'utf8');
  assert(html.includes(`rel="canonical" href="${url}"`), `Sitemap URL differs from canonical: ${url}`);
  assert(!/name="robots" content="[^"]*noindex/.test(html), `Noindex page in sitemap: ${url}`);
}
for (const product of products.filter((item) => item.includeInSitemap)) assert(sitemap.includes(`${origin}${base}${product.path}`));
assert(fs.readFileSync('out/robots.txt', 'utf8').includes(`${origin}${base}/sitemap.xml`));
const robots = fs.readFileSync('out/robots.txt', 'utf8');
assert(!robots.includes('/events/infinity-4/invite'), 'Invitation must not be blocked');
for (const route of ['/events/infinity-4/invite', insightsRoot, insightDetail]) assert(sitemapUrls.includes(`${origin}${base}${route}/`), `Missing from sitemap: ${route}`);
assert(sitemapUrls.includes(`${origin}${base}${livingRoomDetail}/`), 'Second insight must appear in sitemap');
assert(!sitemap.includes(eventRoot), 'Password-protected products must not appear in sitemap');
assert.match(fs.readFileSync('out/events/infinity-4/invite/index.html', 'utf8'), /name="robots" content="index, follow"/, 'Invitation must be indexable');
assert(robots.includes(`Disallow: ${base}/api/`), 'API must be excluded from crawling');
assert(!/Disallow:.*(?:make-an-inquiry|request-quote|_next|images|media|fonts)/.test(robots), 'Noindex forms and public resources must stay crawlable');
assert(!fs.existsSync('out/api/enquiries/index.html'));
let css = '';
let js = '';
function walk(dir) { for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())walk(file);else if(file.endsWith('.css'))css+=fs.readFileSync(file,'utf8');else if(file.endsWith('.js'))js+=fs.readFileSync(file,'utf8');} }
walk('out/_next');
assert(css.includes(`${base}/fonts/`));
assert(js.includes('docs.google.com/forms/d/e/'), 'Pages forms must post to the Google Form');
assert(!js.includes('/api/enquiries'), 'Pages forms must not depend on a server route');
if (base) assert(!/url\(["']?\/fonts\//.test(css));
console.log(`Verified ${routes.length} pre-rendered pages, public assets, metadata, fonts, sitemap, robots and 404. No browser or external submissions used.`);
