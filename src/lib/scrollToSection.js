/**
 * Scroll halus ke section target tanpa menambahkan #hash ke URL browser.
 */
export function scrollToSection(href, event) {
  if (!href || !href.startsWith('#')) return;

  event?.preventDefault();
  const id = href.slice(1);
  const target = document.getElementById(id);

  if (target) {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  }

  if (window.location.hash) {
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search
    );
  }
}
