import { useCallback, useEffect, useState } from 'react';

const KEY = 'sps-theme';

// Reads what the inline script in index.html already applied, so React never
// disagrees with the painted page.
const currentTheme = () =>
  document.documentElement.dataset.theme ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export default function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  // Keep following the OS until the visitor picks a side themselves.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (localStorage.getItem(KEY)) return;
      const next = e.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(KEY, next);
      } catch {
        // Private browsing; the choice just will not persist.
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
