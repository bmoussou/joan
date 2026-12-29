import { renderHeader, renderFooter } from "../layout";
import { renderTarifas } from "../tarifas";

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

        ${renderTarifas()}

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
