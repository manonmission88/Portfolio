import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { routes } from './routes';
import SiteLayout from './shared/SiteLayout';
import Page from './shared/Page';
import './styles/site.css';

export default function App() {
  return <BrowserRouter basename={process.env.PUBLIC_URL || "/"}><AppRoutes/></BrowserRouter>
}

export function AppRoutes() {
  return <Routes>
      <Route element={<SiteLayout routes={routes}/>}>
        {routes.map(({ path, Page: Component }) =>
          <Route key={path} path={path} element={<Component/>}/>
        )}
        <Route path="*" element={<Page title="Page not found"><Link to="/">Return to About</Link></Page>}/>
      </Route>
    </Routes>;
}
