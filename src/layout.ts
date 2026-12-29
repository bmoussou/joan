import { initAnalytics } from "./analytics";

/** WhatsApp de Joan con el primer mensaje ya escrito, para que escribir cueste menos. */
export const WHATSAPP_URL = `https://wa.me/34619781400?text=${encodeURIComponent(
  "Hola, Joan. Estoy opositando y me gustaría información sobre el acompañamiento."
)}`;

type Page = "main" | "sobre" | "como" | "precios";

export function renderHeader(page: Page) {
  return `
  <div class="bg-orb bg-orb-1" aria-hidden="true"></div>
  <div class="bg-orb bg-orb-2" aria-hidden="true"></div>
  <div class="bg-orb bg-orb-3" aria-hidden="true"></div>

  <header class="site-header" id="site-header">
    <a class="brand brand-logo" href="/">
      <img src="/logo-relleu-sm.png" alt="Relleu · Psicología online para opositores" class="brand-img" width="140" height="96" />
    </a>
    <nav id="main-nav" aria-label="Navegación principal">
      <a href="/"${page === "main" ? ' class="active"' : ""}>Inicio</a>
      <a href="${page === "main" ? "#sobre-mi" : "/#sobre-mi"}"${page === "sobre" ? ' class="active"' : ""}>Sobre mí</a>
      <a href="${page === "main" ? "#como-funciona" : "/#como-funciona"}"${page === "como" ? ' class="active"' : ""}>Cómo funciona</a>
      <a href="/precios"${page === "precios" ? ' class="active"' : ""}>Precios</a>
      <a href="${page === "main" ? "#contacto" : "/#contacto"}">Contacto</a>
    </nav>
    <div class="header-actions">
      <a class="btn btn-small" href="${page === "main" ? "#contacto" : "/#contacto"}" aria-label="Primera sesión con 25% de descuento"><span class="cta-largo">Primera sesión con 25% de descuento</span><span class="cta-corto">1.ª sesión −25%</span></a>
    </div>
    <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menú">
      <span></span><span></span><span></span>
    </button>
  </header>
  `;
}

export const renderFooter = `
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <a class="brand footer-brand-link" href="/">
          <img src="/logo-relleu-sm.png" alt="Relleu" class="brand-img brand-img-footer" width="140" height="96" loading="lazy" />
        </a>
        <p class="footer-sub">Psicología online para opositores</p>
      </div>
      <nav class="footer-nav" aria-label="Navegación pie">
        <a href="/">Inicio</a>
        <a href="/quien-soy">Sobre mí</a>
        <a href="/como-funciona">Cómo funciona</a>
        <a href="/precios">Precios</a>
        <a href="/#contacto">Contacto</a>
      </nav>
      <div class="footer-contact">
        <a href="${WHATSAPP_URL}" target="_blank" rel="noreferrer">WhatsApp</a>
        <a href="mailto:relleupsicologia@gmail.com">Email</a>
      </div>
    </div>
    <div class="footer-copy">
      <div class="container">
        <p>&copy; ${new Date().getFullYear()} Joan Agudo Ramon &middot; Relleu</p>
      </div>
    </div>
  </footer>

  <div class="mobile-cta" id="mobile-cta">
    <a class="btn btn-ghost" href="${WHATSAPP_URL}" target="_blank" rel="noreferrer">WhatsApp</a>
    <a class="btn" href="/#contacto">Pedir primera sesión</a>
  </div>
`;

export function initSharedJS() {
  initAnalytics();

  const revealEls = document.querySelectorAll<HTMLElement>(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const siteHeader = document.querySelector<HTMLElement>("#site-header");
  window.addEventListener(
    "scroll",
    () => siteHeader?.classList.toggle("scrolled", window.scrollY > 60),
    { passive: true }
  );

  // Barra de contacto en móvil: aparece al bajar y se esconde al llegar al formulario
  const mobileCta = document.querySelector<HTMLElement>("#mobile-cta");
  if (mobileCta) {
    const contacto = document.querySelector<HTMLElement>("#contacto");
    const updateCta = () => {
      const enFormulario =
        !!contacto && contacto.getBoundingClientRect().top < window.innerHeight * 0.75;
      mobileCta.classList.toggle("visible", window.scrollY > 500 && !enFormulario);
    };
    window.addEventListener("scroll", updateCta, { passive: true });
    updateCta();
  }

  const menuToggle = document.querySelector<HTMLButtonElement>("#menu-toggle");
  const mainNav = document.querySelector<HTMLElement>("#main-nav");

  function openMenu() {
    // Mover el nav fuera del header para que no quede atrapado por su backdrop-filter
    document.body.appendChild(mainNav!);
    mainNav?.classList.add("nav-open");
    menuToggle?.classList.add("open");
    menuToggle?.setAttribute("aria-label", "Cerrar menú");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    if (!mainNav?.classList.contains("nav-open")) return;
    mainNav?.classList.remove("nav-open");
    menuToggle?.classList.remove("open");
    menuToggle?.setAttribute("aria-label", "Abrir menú");
    document.body.style.overflow = "";
    // Devolver el nav a su sitio, entre el logo y el botón
    siteHeader?.insertBefore(mainNav!, siteHeader.querySelector(".header-actions"));
  }

  menuToggle?.addEventListener("click", () => {
    if (mainNav?.classList.contains("nav-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mainNav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
}
