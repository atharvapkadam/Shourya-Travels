import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/Auth.jsx';
import { trackPageView } from './utils/analytics.js';
import './styles.css';
import { load } from './hooks/useRows.js';

// Wake the server and save data before the visitor opens these pages
if (!location.pathname.startsWith('/admin')) ['/vehicles', '/services', '/gallery'].forEach(p => load(p).catch(() => {}));

/**
 * RouteTracker — fires a GA4 page_view on every React Router navigation.
 * Must be a child of <BrowserRouter> to access useLocation.
 */
function RouteTracker() {
  const location = useLocation();

  React.useEffect(() => {
    // Small delay so document.title is updated by useSEO before we read it
    const timer = setTimeout(() => {
      trackPageView(location.pathname + location.search, document.title);
    }, 100);
    return () => clearTimeout(timer);
  }, [location]);

  return null;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RouteTracker />
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);