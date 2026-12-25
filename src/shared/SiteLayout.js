import { updateHead } from "../seo";
import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import ThemePicker from './ThemePicker';
import { profile } from '../content/profile';

function Navigation({ routes }) {
  return <nav aria-label="Main navigation">{routes.filter(route => route.label).map(route =>
    <NavLink key={route.path} to={route.path}>{route.label}</NavLink>
  )}</nav>;
}

export default function SiteLayout({ routes }) {
  const { pathname } = useLocation();
  useEffect(() => updateHead(pathname), [pathname]);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return <div className="site-shell">
    <header className="site-header">
      <Link className="wordmark" to="/">{profile.name}</Link>
      <Navigation routes={routes}/>
      <ThemePicker/>
    </header>
    <main><Outlet/></main>
    <footer>© {new Date().getFullYear()} {profile.name}</footer>
  </div>;
}
