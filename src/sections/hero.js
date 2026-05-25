export function hydrateHero(content) {
  document.title = content.title;
  document.querySelector('[data-meter="fps"]').textContent = content.metrics.fps;
  document.querySelector('[data-meter="depth"]').textContent = content.metrics.depth;
  document.querySelector('[data-meter="modules"]').textContent = content.metrics.modules;
}