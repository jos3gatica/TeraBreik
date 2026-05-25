export function renderSections(sections) {
  const main = document.querySelector('#content');

  main.innerHTML = `
    <section id="hero" class="section hero grid">
      <div class="hero-copy">
        <p class="eyebrow reveal">THREE.JS / WEBGL / INTERACTIVE ART</p>
        <h1 class="reveal">Una onepage que no se mira,<br>se atraviesa.</h1>
        <p class="lead reveal">
          Un manifiesto inmersivo con partículas, parallax, cards 3D y una arquitectura modular para cambiar contenido,
          bloques y escenas sin romper el proyecto.
        </p>
        <div class="hero-actions reveal">
          <a class="pill-button" href="#dimensions">Explorar</a>
          <button class="ghost-button" data-scroll="#system">Ver arquitectura</button>
        </div>
      </div>

      <div class="hero-orbit glass reveal" aria-label="Indicadores visuales del sistema">
        <div class="orbit-ring orbit-ring-a"></div>
        <div class="orbit-ring orbit-ring-b"></div>
        <div class="orbit-core"></div>
        <div class="orbit-stat orbit-stat-a">
          <span>FPS Mood</span>
          <strong data-meter="fps">Realtime</strong>
        </div>
        <div class="orbit-stat orbit-stat-b">
          <span>Depth</span>
          <strong data-meter="depth">9 Layers</strong>
        </div>
        <div class="orbit-stat orbit-stat-c">
          <span>Modules</span>
          <strong data-meter="modules">Composable</strong>
        </div>
      </div>
    </section>

    <section id="manifesto" class="section split grid reveal">
      <div>
        <p class="eyebrow">${sections.manifesto.eyebrow}</p>
        <h2>${sections.manifesto.title}</h2>
      </div>
      <div>
        <p>${sections.manifesto.text}</p>
      </div>
    </section>

    <section id="dimensions" class="section cards grid">
      ${sections.features
        .map(
          (item) => `
            <article class="feature-card glass reveal" data-tilt>
              <span class="card-index">${item.index}</span>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
            </article>
          `
        )
        .join('')}
    </section>

    <section id="system" class="section system grid reveal">
      <div class="system-copy">
        <p class="eyebrow">${sections.system.eyebrow}</p>
        <h2>${sections.system.title}</h2>
        <p>${sections.system.text}</p>
      </div>

      <div class="system-stack glass">
        <div>
          <span>src/core/scene.js</span>
          <strong>Renderer, cámara, partículas, resize</strong>
        </div>
        <div>
          <span>src/core/content.js</span>
          <strong>Textos, métricas y navegación editable</strong>
        </div>
        <div>
          <span>src/core/ui.js</span>
          <strong>Reveal, tilt, theme toggle, scroll links</strong>
        </div>
        <div>
          <span>src/sections/*.js</span>
          <strong>Bloques futuros desacoplados</strong>
        </div>
      </div>
    </section>

    <section id="contact" class="section contact grid reveal">
      <div>
        <p class="eyebrow">${sections.contact.eyebrow}</p>
        <h2>${sections.contact.title}</h2>
      </div>
      <a class="mega-cta" href="mailto:hola@demo.dev">Activar siguiente versión</a>
    </section>
  `;
}