import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '../brand/tokens.css';
import './studio.css';
import { Home, Demo, Guide, Header } from './public';
import { Account, Workspace, Review } from './workspace';

function App() {
  const [page, setPage] = useState(location.hash.slice(1) || 'home');
  const [account, setAccount] = useState(null);
  const [demo, setDemo] = useState({ stage: 0, attempt: 0 });
  useEffect(() => {
    const expired = () => {
      setAccount(null);
      location.hash = 'login';
    };
    window.addEventListener('expired', expired);
    return () => window.removeEventListener('expired', expired);
  }, []);
  useEffect(() => {
    const route = () => {
      setPage(location.hash.slice(1) || 'home');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, []);
  useEffect(() => {
    document.title =
      'LEWAM · ' +
      (page === 'home'
        ? 'Recurring payments for Ethiopia'
        : page.replaceAll('-', ' '));
    document.querySelector('h1')?.focus({ preventScroll: true });
  }, [page]);
  const shared = { account, setAccount, page };
  if (page === 'review') return <Review />;
  if (['signup', 'login'].includes(page))
    return <Account key={page} {...shared} />;
  if (['home', 'demo', 'docs'].includes(page))
    return (
      <>
        <Header account={account} page={page} />
        {page === 'demo' ? (
          <Demo demo={demo} update={setDemo} account={account} />
        ) : page === 'docs' ? (
          <Guide />
        ) : (
          <Home account={account} />
        )}
        <footer className="wrap row">
          <span>LEWAM · ልዋም</span>
          <a href="#docs">Developer guide</a>
          <a href="#demo">Sandbox demo</a>
          <a href="#review">Review preview</a>
        </footer>
      </>
    );
  return <Workspace {...shared} />;
}
createRoot(document.getElementById('root')).render(<App />);
