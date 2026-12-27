import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Icon from './components/Icon';
import Search from './components/Search';
import Sidebar from './components/Sidebar';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

const isMobile = () => window.matchMedia('(max-width: 860px)').matches;

function Shell() {
  const [collapsed, setCollapsed] = useState(false); // desktop: sidebar tucked away
  const [drawerOpen, setDrawerOpen] = useState(false); // mobile: sidebar slides over
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const toggleSidebar = () => {
    if (isMobile()) setDrawerOpen(!drawerOpen);
    else setCollapsed(!collapsed);
  };

  return (
    <div className={`app${collapsed ? ' collapsed' : ''}${drawerOpen ? ' drawer-open' : ''}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <button type="button" className="bar-button" onClick={toggleSidebar} aria-label="Toggle navigation" aria-controls="sidebar">
          <Icon name="menu" />
        </button>
        <Link to="/" className="brand">
          <img src="/favicon.svg" alt="" width="26" height="26" />
          <span>Jonathan Savastano</span>
        </Link>
        <Search />
        <ThemeToggle />
      </header>
      <Sidebar onNavigate={() => setDrawerOpen(false)} />
      <div className="scrim" onClick={() => setDrawerOpen(false)} />
      <main id="main" className="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* This project moved; keep old links working */}
          <Route path="/web-projects/devops-resume" element={<Navigate to="/devops-projects/devops-resume" replace />} />
          <Route path="/web-projects/:slug?" element={<Projects area="web" />} />
          <Route path="/devops-projects/:slug?" element={<Projects area="devops" />} />
          <Route path="/game-projects/:slug?" element={<Projects area="game" />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Shell />
    </Router>
  );
}

export default App;
