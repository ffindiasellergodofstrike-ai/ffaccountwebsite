import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const pathname = location.pathname.replace(/(\/index\.html|\/+)$|^\/shop\/rare-accounts$/g, '') || '/';
const root = document.getElementById('root')!;
const app = <App pathname={pathname} search={location.search}/>;
if (root.hasChildNodes() && !location.search) hydrateRoot(root, app);
else createRoot(root).render(app);
