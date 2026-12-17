import { useEffect } from 'react';

/**
 * Adds subtle scroll-triggered reveal animations to elements with `.reveal`.
 * Respects `prefers-reduced-motion` and reveals sections immediately on hash navigation.
 */
export default function useReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!nodes.length) return;

    if (prefersReduced) {
      nodes.forEach((el) => el.classList.add('show'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        root: null,
        threshold: 0.04,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('show');
      } else {
        observer.observe(el);
      }
    });

    const revealHashSection = () => {
      const id = window.location.hash.replace('#', '');
      if (!id) return;
      const sec = document.getElementById(id);
      if (!sec) return;
      sec.querySelectorAll<HTMLElement>('.reveal').forEach((el) => el.classList.add('show'));
    };

    revealHashSection();
    window.addEventListener('hashchange', revealHashSection);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', revealHashSection);
    };
  }, []);
}
