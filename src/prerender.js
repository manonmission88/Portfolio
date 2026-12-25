import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from './App';
import { InitialPost } from './features/blog/PostPage';
import { domain, metadata } from './seo';

export function renderPage(page, initial) {
  const basename = process.env.PUBLIC_URL || '/';
  const location = (process.env.PUBLIC_URL || '') + page.path;
  const body = renderToString(
    <StaticRouter basename={basename} location={location}>
      <InitialPost.Provider value={initial}><AppRoutes/></InitialPost.Provider>
    </StaticRouter>
  );
  const head = renderToStaticMarkup(<>
    <title>{page.title}</title>
    <link data-seo="" rel="canonical" href={domain + page.path}/>
    {Object.entries(metadata(page)).map(([key, content]) =>
      <meta data-seo="" key={key} {...(key.startsWith('og:') ? { property: key } : { name: key })} content={content}/>
    )}
  </>);
  return { head, body, location };
}
