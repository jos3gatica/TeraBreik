import '../assets/style.css';
import { siteContent } from './core/content.js';
import { createScene } from './core/scene.js';
import { setupUI } from './core/ui.js';
import { hydrateHero } from './sections/hero.js';

hydrateHero(siteContent);
setupUI();
createScene(document.querySelector('#bg-canvas'));