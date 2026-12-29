import { renderHeader, renderFooter } from "../layout";

export const html = `
  ${renderHeader("precios")}

  <main>

    <!-- PAGE HERO -->
    <section class="page-hero">
      <div class="container page-hero-inner reveal">
        <p class="eyebrow">Tarifas</p>
        <h1>Precios</h1>
        <p class="page-hero-sub">Sesiones de psicología online para opositores de toda España.</p>
      </div>
    </section>

    <!-- TARIFAS -->
    <section class="section" id="tarifas">
      <div class="container">

        <div class="precios-grid reveal">

          <div class="precio-card">
            <p class="eyebrow">Primera sesión con 25% de descuento</p>
            <div class="precio-card-price" style="display: flex; align-items: baseline; gap: 0.5rem;">
              <span class="precio-big">45€</span>
              <span style="font-size: 0.95rem; color: var(--muted); text-decoration: line-through;">60€</span>
            </div>
            <h3>Primera sesión</h3>
            <p>Un primer espacio para conocernos, entender tu momento y valorar con calma si este acompañamiento es para ti.</p>
            <a class="btn btn-ghost" href="/#contacto" style="margin-top: auto">Reservar ahora</a>
          </div>

          <div class="precio-card">
            <p class="eyebrow">Sesión individual</p>
            <div class="precio-card-price">
              <span class="precio-big">60€</span>
              <span class="precio-per">/ sesión</span>
            </div>
            <h3>Sesión individual</h3>
            <p>Un espacio centrado en ti, en lo que necesitas ahora y en cómo acompañarte en este momento.</p>
            <a class="btn btn-ghost" href="/#contacto" style="margin-top: auto">Reservar ahora</a>
          </div>

          <div class="precio-card precio-card-featured">
            <div class="precio-card-badge">Más popular</div>
            <p class="eyebrow" style="color: var(--brand-light)">Pack</p>
            <div class="precio-card-price">
              <span class="precio-big">180€</span>
              <span class="precio-per">/ 4 sesiones</span>
            </div>
            <span class="precio-save">Te ahorras 60€</span>
            <h3>Pack de 4 sesiones</h3>
            <p>4 sesiones para dar continuidad al proceso, profundizar en lo importante y avanzar con mayor estabilidad.</p>
            <a class="btn" href="/#contacto" style="margin-top: auto">Reservar ahora</a>
          </div>

        </div>

        <div class="precio-referral reveal">
          <div class="precio-referral-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/>
            </svg>
          </div>
          <div>
            <h3>¡Pásale el Relleu a alguien!</h3>
            <p>Si traes a alguien nuevo a Relleu, la siguiente sesión será con un <strong>25% de descuento para ambos</strong>.</p>
          </div>
        </div>

      </div>
    </section>

  </main>

  ${renderFooter}
`;
