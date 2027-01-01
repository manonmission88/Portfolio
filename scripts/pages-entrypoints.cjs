const fs = require('node:fs');
const path = require('node:path');
const babel = require('@babel/core');
const routes = require('../src/route-manifest.json');
const build = path.resolve(__dirname, '../build');
const assets = require('../build/asset-manifest.json').files;
const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');

// Render the same JSX as CRA, resolving imports to the emitted asset URLs.
process.env.NODE_ENV = 'production';
process.env.PUBLIC_URL = assets['main.js'].split('/static/js/')[0];
const loadJS = require.extensions['.js'];
require.extensions['.js'] = (module, file) => {
  if (!file.startsWith(path.resolve(__dirname, '../src') + path.sep)) return loadJS(module, file);
  const { code } = babel.transformFileSync(file, { presets: [[require.resolve('babel-preset-react-app'), { runtime: 'automatic' }]] });
  module._compile(code, file);
};
require.extensions['.css'] = () => {};
function loadAsset(module, file) {
  const key = 'static/media/' + path.basename(file);
  if (!assets[key]) throw new Error('Missing asset ' + key);
  module.exports = assets[key];
}
require.extensions['.jpg'] = loadAsset;
require.extensions['.pdf'] = loadAsset;

const { pages, domain } = require('../src/seo');
const { renderPage } = require('../src/prerender');

function isValidRoute(route) {
  return /^\/(?:[\w-]+(?:\/[\w-]+)*)?$/.test(route);
}

function write(route, html) {
  if (!isValidRoute(route)) throw new Error('Invalid path ' + route);
  const directory = path.join(build, route);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), html);
}

function escapeAttribute(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function jsonScript(attributes, data) {
  return '<script ' + attributes + '>' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
}

function readLocalPost(slug) {
  if (typeof slug !== 'string' || !/^[\w-]+$/.test(slug)) {
    throw new Error('Invalid local post slug: ' + slug);
  }

  const markdownPath = path.join(build, 'posts', slug + '.md');
  try {
    return { slug, body: fs.readFileSync(markdownPath, 'utf8') };
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    throw new Error('Missing Markdown file for local post "' + slug + '": ' + markdownPath, { cause: error });
  }
}

const urls = new Set();
for (const page of pages) {
  if (urls.has(page.path)) throw new Error('Duplicate route ' + page.path);
  urls.add(page.path);
  const initial = page.post && !page.post.externalUrl ? readLocalPost(page.post.slug) : null;
  const { head, body, location } = renderPage(page, initial);
  const schema = page.person ? jsonScript('data-seo type="application/ld+json"', page.person) : '';
  const data = initial ? jsonScript('id="initial-post" type="application/json"', initial) : '';
  write(page.path, template
    .replace(/<title>.*?<\/title>/, () => head + schema)
    .replace('<div id="root"></div>', () => '<div id="root" data-path="' + escapeAttribute(location) + '">' + body + '</div>' + data));
}

const aliases = routes.filter(route => route.redirect);
for (const route of aliases) {
  if (!isValidRoute(route.redirect)) throw new Error('Invalid redirect target ' + route.redirect);
  const canonical = escapeAttribute(domain + route.redirect);
  const target = escapeAttribute(process.env.PUBLIC_URL + route.redirect);
  write(route.path, template.replace('</head>', '<link rel="canonical" href="' + canonical +
    '"><meta http-equiv="refresh" content="0;url=' + target + '"></head>'));
}
fs.writeFileSync(path.join(build, '404.html'), template.replace('</head>', '<meta name="robots" content="noindex"></head>'));
const entries = Array.from(urls, route => '<url><loc>' + domain + route + '</loc></url>');
fs.writeFileSync(path.join(build, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join('\n') + '\n</urlset>\n');
fs.appendFileSync(path.join(build, 'robots.txt'), 'Sitemap: ' + domain + '/sitemap.xml\n');
const redirects = [
  'https://manishniure.netlify.app/* ' + domain + '/:splat 301!',
  ...aliases.map(route => route.path + ' ' + route.redirect + ' 301!')
];
fs.writeFileSync(path.join(build, '_redirects'), redirects.join('\n') + '\n' + fs.readFileSync(path.join(build, '_redirects')));
