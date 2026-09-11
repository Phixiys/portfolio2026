'use client';

import styles from './ThemeToggle.module.css';

/**
 * Light/dark switch.
 *
 * Deliberately stateless: the current theme lives on <html data-theme>, and
 * which icon shows is decided in CSS via --toggle-sun / --toggle-moon. That
 * keeps the button correct on the very first paint (including for visitors
 * whose OS is dark and who have no stored choice) and avoids any
 * server/client hydration mismatch.
 *
 * With no stored choice the site follows the OS; the first click writes an
 * explicit preference that then wins on every visit.
 */
export default function ThemeToggle({ label, className }: { label: string; className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const explicit = root.getAttribute('data-theme');
    const current =
      explicit === 'dark' || explicit === 'light'
        ? explicit
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
    const next = current === 'dark' ? 'light' : 'dark';

    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private mode or blocked storage: the theme still applies for this page.
    }
  };

  return (
    <button
      type="button"
      className={`${styles.toggle} ${className ?? ''}`}
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <svg
        className={styles.moon}
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg
        className={styles.sun}
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
