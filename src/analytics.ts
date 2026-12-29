// Medición anónima, sin cookies ni aviso de consentimiento.
// Solo suma totales por día en el Worker relleu-contador (worker/contador.ts):
// no guarda nada en el navegador ni envía identificadores. Ver totales: npm run metricas

const CONTADOR_URL = "https://relleu-contador.joanagudo99.workers.dev/";

type Evento = "entrada" | "whatsapp" | "formulario" | "email";

const ORIGENES = ["anuncio", "anuncio-opositores", "anuncio-ansiedad"];

/** De dónde viene la visita, según la URL: ?o=… lo ponen los anuncios (y Google añade gclid). */
function getOrigen(): string {
  const params = new URLSearchParams(location.search);
  const o = params.get("o");
  if (o && ORIGENES.includes(o)) return o;
  return ["gclid", "gbraid", "wbraid"].some((p) => params.has(p)) ? "anuncio" : "otro";
}

// Se calcula en initAnalytics: este archivo también se importa al compilar, sin navegador
let origen = "otro";

export function contar(evento: Evento) {
  // En local no se cuenta nada
  if (!location.hostname.endsWith("relleupsicologia.com")) return;
  const pagina = location.pathname.replace(/(index)?\.html$/, "").replace(/(.)\/$/, "$1");
  try {
    // sendBeacon se envía aunque la persona salga hacia WhatsApp
    navigator.sendBeacon(CONTADOR_URL, `${evento}|${origen}|${pagina}`);
  } catch { /* medir nunca debe romper la web */ }
}

/** Conserva el origen al cambiar de página pasándolo en los enlaces internos. */
function propagarOrigen() {
  document.querySelectorAll<HTMLAnchorElement>("a[href^='/']").forEach((a) => {
    const url = new URL(a.href);
    if (url.pathname === location.pathname) {
      // Misma página: ir directo a la sección, sin recargar
      if (url.hash) a.setAttribute("href", url.hash);
      return;
    }
    url.searchParams.set("o", origen);
    a.setAttribute("href", url.pathname + url.search + url.hash);
  });

  // El mensaje de WhatsApp menciona el anuncio, para que Joan sepa de dónde viene
  document.querySelectorAll<HTMLAnchorElement>("a[href*='wa.me/']").forEach((a) => {
    const url = new URL(a.href);
    const texto = url.searchParams.get("text") ?? "";
    a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(
      texto.replace("Hola, Joan.", "Hola, Joan. He visto tu anuncio en Google.")
    )}`;
  });
}

/** Borra lo que dejó la antigua etiqueta de Google a quien la aceptó en su día. */
function limpiarRastroAntiguo() {
  try {
    for (const k of ["relleu-cookies-v1", "_gcl_ls"]) localStorage.removeItem(k);
    for (const dominio of ["", `; domain=.${location.hostname.replace(/^www\./, "")}`]) {
      document.cookie = `_gcl_au=; Max-Age=0; path=/${dominio}`;
    }
  } catch { /* sin almacenamiento disponible */ }
}

export function initAnalytics() {
  limpiarRastroAntiguo();
  origen = getOrigen();
  if (origen !== "otro") propagarOrigen();

  // Una entrada = alguien que llega desde fuera de la web
  const desdeFuera = !document.referrer || new URL(document.referrer).host !== location.host;
  if (desdeFuera) contar("entrada");

  document.addEventListener("click", (e) => {
    const a = (e.target as Element | null)?.closest?.("a");
    if (!a) return;
    if (a.href.includes("wa.me/")) contar("whatsapp");
    else if (a.href.startsWith("mailto:")) contar("email");
  });
}
