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

export const routes = [
  { path: '/about', label: 'About', Page: About },
  { path: '/experience', label: 'Experiences', Page: Experience },
  { path: '/projects', label: 'Projects', Page: Projects },
  { path: '/publications', label: 'Publications', Page: Publications },
  { path: '/research', Page: () => <Navigate replace to="/publications"/> },
  { path: '/blog', label: 'Blog', Page: Archive },
  { path: '/activities', label: 'Activities', Page: Activities },
  { path: '/cv', label: 'CV', Page: CV },
  { path: '/contact', label: 'Contact', Page: Contact },
  { path: postPath, Page: PostPage }
];
