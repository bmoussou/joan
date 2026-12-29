// Contador anónimo de contactos (Worker aparte: relleu-contador).
// Solo suma totales por día. No usa cookies ni guarda IP, navegador ni ningún identificador.

interface Env {
  DB: {
    prepare(sql: string): { bind(...values: unknown[]): { run(): Promise<unknown> } };
  };
}

const WEBS = ["https://relleupsicologia.com", "https://www.relleupsicologia.com"];
const EVENTOS = ["entrada", "whatsapp", "formulario", "email"];
const ORIGENES = ["anuncio", "anuncio-opositores", "anuncio-ansiedad", "otro"];
const PAGINAS = ["/", "/precios", "/quien-soy", "/como-funciona"];

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST") return new Response("Contador de Relleu", { status: 405 });
    if (!WEBS.includes(request.headers.get("Origin") ?? "")) return new Response(null, { status: 403 });

    // Formato: "evento|origen|página". Solo se aceptan valores conocidos.
    const partes = (await request.text()).slice(0, 100).split("|");
    const [evento, origen, pagina] = partes;
    if (
      partes.length !== 3 ||
      !EVENTOS.includes(evento) ||
      !ORIGENES.includes(origen) ||
      !PAGINAS.includes(pagina)
    ) {
      return new Response(null, { status: 400 });
    }

    const dia = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
    await env.DB.prepare(
      `INSERT INTO totales (dia, evento, origen, pagina, n) VALUES (?, ?, ?, ?, 1)
       ON CONFLICT (dia, evento, origen, pagina) DO UPDATE SET n = n + 1`
    )
      .bind(dia, evento, origen, pagina)
      .run();
    return new Response(null, { status: 204 });
  },
};
