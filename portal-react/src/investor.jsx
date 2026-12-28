import { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../brand/tokens.css';
import './studio.css';
import { Brand, Home, Demo, Guide } from './public';
import { Dashboard, routes } from './showcase';
function Walkthrough() {
  const route = () => location.hash.slice(1);
  const [page, setPage] = useState(route);
  const [session, setSession] = useState({
    step: 0,
    created: false,
    selected: null,
    refunds: {},
  });
  const [demo, update] = useState({ stage: 0, attempt: 0 });
  useEffect(() => {
    const change = () => setPage(route());
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector('h1')?.focus({ preventScroll: true });
  }, [page]);
  const home = !['demo', ...routes, 'docs'].includes(page);
  return (
    <>
      <header className="wrap top" data-landing={home}>
        <Brand />
        <nav>
          <a href="#demo">Interactive demo</a>
          <a href="#docs">API guide</a>
        </nav>
        <a className="btn" href={page === 'merchant' ? '#demo' : '#merchant'}>
          {page === 'merchant' ? 'View demo' : 'Merchant view'}
        </a>
      </header>
      {home ? (
        <Home showcase />
      ) : page === 'demo' ? (
        <Demo demo={demo} update={update} showcase />
      ) : page === 'docs' ? (
        <Guide showcase />
      ) : (
        <Dashboard {...{ page, demo, update, session, setSession }} />
      )}
    </>
  );
}
createRoot(document.getElementById('root')).render(<Walkthrough />);
