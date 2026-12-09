import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    if (pathname === '/') {
      document.body.classList.remove('is-ivory-surface');
    } else {
      document.body.classList.add('is-ivory-surface');
    }
  }, [pathname]);

  return null;
}
