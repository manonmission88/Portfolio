import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { routes } from './routes';
import SiteLayout from './shared/SiteLayout';
import Page from './shared/Page';
import './styles/site.css';

export default function App() {
  return <BrowserRouter basename={process.env.PUBLIC_URL || "/"}>
    <Routes>
      <Route element={<SiteLayout routes={routes}/>}>
        <Route index element={<Navigate replace to="/about"/>}/>
        {routes.map(({ path, Page: Component }) =>
          <Route key={path} path={path} element={<Component/>}/>
        )}
        <Route path="*" element={<Page title="Page not found"><Link to="/about">Return to About</Link></Page>}/>
      </Route>
    </Routes>
  </BrowserRouter>;
}
