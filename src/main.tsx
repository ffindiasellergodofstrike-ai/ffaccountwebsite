import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const pathname = location.pathname.replace(/(\/index\.html|\/+)$|^\/shop\/rare-accounts$/g, '') || '/';
createRoot(document.getElementById('root')!).render(<App pathname={pathname} search={location.search}/>);
