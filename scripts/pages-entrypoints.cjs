// GitHub Pages serves directory indexes and a custom 404, but has no SPA rewrite.
const { copyFileSync, mkdirSync } = require('node:fs');
const path = require('node:path');
const routes = require('../src/route-manifest.json');
const posts = require('../src/content/posts.json');

const build = path.resolve(__dirname, '../build');
const index = path.join(build, 'index.html');
const paths = [
  ...routes.map(route => route.path),
  ...posts.filter(post => post.status === 'published').map(post => '/blog/' + post.slug)
];

for (const route of paths) {
  if (!/^\/(?:[\w-]+\/)*[\w-]+$/.test(route)) {
    throw new Error('Invalid GitHub Pages route: ' + route);
  }
  const directory = path.join(build, route.slice(1));
  mkdirSync(directory, { recursive: true });
  copyFileSync(index, path.join(directory, 'index.html'));
}
copyFileSync(index, path.join(build, '404.html'));
