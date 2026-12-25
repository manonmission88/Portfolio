import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import { Navigate } from 'react-router-dom';
import Publications from './pages/Publications';
import Activities from './pages/Activities';
import CV from './pages/CV';
import Contact from './pages/Contact';
import Archive from './features/blog/Archive';
import PostPage from './features/blog/PostPage';
import { postPath } from './paths';

import routeManifest from './route-manifest.json';

const pages = {
  about: About,
  experience: Experience,
  projects: Projects,
  publications: Publications,

  blog: Archive,
  activities: Activities,
  cv: CV,
  contact: Contact
};

export const routes = [
  ...routeManifest.map(route => ({ ...route, Page: route.redirect ? () => <Navigate replace to={route.redirect}/> : pages[route.id] })),
  { path: postPath, Page: PostPage }
];
