import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { initScrollAnimations, initHeaderScroll } from './animations';

function AppWithAnimations() {
  useEffect(() => {
    initScrollAnimations();
    initHeaderScroll();
  }, []);

  return <App />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppWithAnimations />
  </StrictMode>
);
