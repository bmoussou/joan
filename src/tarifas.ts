/** Las tres tarifas, compartidas por la portada y la página de precios. */
export const renderTarifas = (contacto = "/#contacto") => `
        <div class="precios-grid reveal">

          <a class="precio-card precio-card-oferta" href="${contacto}">
            <div class="precio-oferta-top">
              <p class="eyebrow">Para empezar</p>
              <span class="precio-dto"><span class="sr-only">Descuento del 25%</span><span aria-hidden="true">−25%</span></span>
            </div>
            <div class="precio-card-price">
              <span class="precio-big">45€</span>
              <span class="precio-lado">
                <s class="precio-antes"><span class="sr-only">en lugar de </span>60€</s>
                <span class="precio-per">/ sesión</span>
              </span>
            </div>
            <span class="precio-save">Te ahorras 15€</span>
            <h3>Primera sesión</h3>
            <p>Un primer espacio para conocernos, entender tu momento y valorar con calma si este acompañamiento es para ti.</p>
          </a>

          <a class="precio-card" href="${contacto}">
            <p class="eyebrow">Sesión a sesión</p>
            <div class="precio-card-price">
              <span class="precio-big">60€</span>
              <span class="precio-per">/ sesión</span>
            </div>
            <h3>Sesión individual</h3>
            <p>Un espacio centrado en ti, en lo que necesitas ahora y en cómo acompañarte en este momento.</p>
          </a>

          <a class="precio-card precio-card-featured" href="${contacto}">
            <div class="precio-card-badge">Más popular</div>
            <p class="eyebrow">Pack</p>
            <div class="precio-card-price">
              <span class="precio-big">180€</span>
              <span class="precio-lado">
                <s class="precio-antes"><span class="sr-only">en lugar de </span>240€</s>
                <span class="precio-per">/ 4 sesiones</span>
              </span>
            </div>
            <span class="precio-save">Te ahorras 60€</span>
            <h3>Pack de 4 sesiones</h3>
            <p>4 sesiones para dar continuidad al proceso, profundizar en lo importante y avanzar con mayor estabilidad.</p>
          </a>

        </div>`;
