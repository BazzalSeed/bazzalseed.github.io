/** Switch theme; when an origin point is given, the new theme spreads out from it. */
export function setTheme(to: 'light' | 'dark', x?: number, y?: number) {
  const root = document.documentElement;
  if (root.dataset.theme === to) return;
  const apply = () => { root.dataset.theme = to; };
  if (x == null || y == null || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.dataset.themeAnim = '';
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
    { duration: 600, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
  )).catch(() => {});
  vt.finished.finally(() => { delete root.dataset.themeAnim; });
}
export const otherTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
