/* Coach Social — lógica compartida del funnel */

// Casos reales (carpeta "Casos de éxito" del Drive). Orden pedido por Matías (devolución v1):
// 1) gerentes y directores · 2) mujeres · 3) dueños de negocio · 4) Harold, Miguel A. de la Torre y Efraín · 5) resto con cargo.
// Fuera a pedido del cliente: Carmen Molina, Oscar Vega, Camilo Poma, Erick Flores, Manuel Vizcarra, Marco Pezzini, Alexis Galván
// y los perfiles técnicos sin gente a cargo (Eduardo Hoyos, Diana Guerra, Johan Neyra, Daisy Montoya, Diego Recabarren).
// Cargo y resultado copiados de la portada de cada video. img = portada, vid = video completo.
// PRODUCCIÓN: re-subir imágenes/videos al hosting de la página (GHL / Panda); las URLs de Drive son para preview.
const CASES = [
  {n:'Iván Bulgarelli', r:'Gerente general', t:'Fortaleció su comunicación para liderar con confianza', img:'1rAysS4jf9O7a9cNDSChExUdPcfr0uTan', vid:'1B_-E5Y6qCqFIFADmHj6ER6vCscbKrMI_'},
  {n:'Daniel Rodríguez', r:'Director de compras de organismos multilaterales', t:'Elevó su liderazgo para convertir conflictos en colaboración', img:'1xrTLbWTK1G7JVR-QrMb-pbN6rUqQUzU0', vid:'19Y1T0zcB585gJ4WerdxBP1QT2afU5f9Y'},
  {n:'Yonathan Gheiler', r:'Gerente ejecutivo', t:'Elevó su carisma y mejoró su comunicación profesional en menos de 60 días', img:'1AZ8Tx8t2IINCGf8xuZ7N7TtTIg9J_cEN', vid:'13RQcag4L1tPB_KTDHrQan61wvQ6EsPU9'},
  {n:'Miguel Caballero', r:'Gerente de postventa', t:'Elevó su carisma en reuniones de equipo y de junta directiva', img:'1ay79Rp0VOaj2rnhh3CZfiYPRwXJ_dp6C', vid:'1ii82dzWYqmXIWnGF2e9yYZDmlgNuutjx'},
  {n:'Erich Schultz', r:'Gerente comercial · Jefe de ventas', t:'Aprendió a cautivar a su audiencia en 60 días', img:'17bqxpRJpb2T1mZOVRpdb2SsscjzxTD-3', vid:'1U_JOZkXhmlgX5_xkm7VTYYFKB9eBHYiR'},
  {n:'Rafael Buelvas', r:'Gerente de producto', t:'Aumentó su visibilidad y confianza profesional en 60 días', img:'13Vll3n3ZAcGjUsrteyqYkgO5PB4J_eSy', vid:'1xZjoSQYASi5M81i_AKIWerhxdDb3Lc1b'},
  {n:'Roberto Cordero', r:'Gerente', t:'Desarrolló su liderazgo en proyectos grandes en 60 días', img:'10j8N-xbS6_ryEVPFIMIjcRkgWM1EL3Ch', vid:'1GO5jREf05X1k4o5DFjcer-ksd5ttZvLt'},
  {n:'Evelina Rodríguez', r:'Directora de IT', t:'Pasó de directora técnica a líder más influyente y carismática en 60 días', img:'1lAIFi4kA5-ARWMtkG9FnXfLLtiXEorYo', vid:'1-TpToaD-XIT4U4aFJF51GFSFTdoMm7YR'},
  {n:'Daniela Sánchez', r:'Directora creativa', t:'Aumentó su círculo social y su red de contactos profesionales', img:'1mRgWT6E9TCF-wTHU1xqS-tag_8zAWcKV', vid:'1MhTLb48nN5uvHiobXadDkldmZmzp19DB'},
  {n:'Sianny Corrales', r:'Gerente de asuntos regulatorios', t:'Disparó su confianza en el trabajo en menos de 60 días', img:'18XtqmVlrNvAtaz81DQQOiBSMHqPLlxGM', vid:'1GfxxQKqPouZLrwm2_zUEHkPrvsfrd-3S'},
  {n:'Bertha Castañeda', r:'Ingeniera civil', t:'Aumentó su confianza y asertividad en reuniones profesionales', img:'1k1x9P0-I2lI-1_543cnOKB1oQ2Xkhq6n', vid:'1fHGwmrnR7W6h27KkG9Meun6MgAtO-65m'},
  {n:'Miguel Herrada', r:'Socio de empresa de transporte', t:'Potenció su comunicación para construir relaciones de negocio más sólidas', img:'1-YYQjja2uBsrtSXU7RzvQRpyO9gAHgZa', vid:'1JXcYC46BijCL0c_DKoeiv_UNR_A_xR9t'},
  {n:'Francisco Ventura', r:'Chef y administrador', t:'Venció su timidez y ganó autoridad en su trabajo', img:'1D0dKP5Ofcc8P4p48joTTVERgC07GOJEW', vid:'1WqbIFQq2d-Gpxkf8l8ajGeLRHtUZYRTr'},
  {n:'Harold Franco', r:'Jefe de marca', t:'Desarrolló su liderazgo carismático en 60 días', img:'1roAXAodBSbw4hvvp1dTNkBQCjs1OT2kn', vid:'1CBNgm-aXme_n_Szxi89_UfAQ4-Pti8sb'},
  {n:'Miguel A. de la Torre', r:'Líder de tribu', t:'Aprendió a conectar con sus superiores en 2 meses', img:'13OhBV44vGmmZQzzP_CSe_HGQaYbbqu9X', vid:'1Q7kphA6OpMQsRqGCOdaP5VnwzS9Ne77f'},
  {n:'Efraín Ortega', r:'Especialista en distribución minera', t:'De inseguro y silencioso a visible e influyente', img:'10lWcy9wqR57LXHykEU1Vni423jMz_UAy', vid:'1f9CYIONxzczUStIUKuAuRx3cc9-DWnus'},
  {n:'Julieta Fernández', r:'Directora de operaciones', t:'Aumentó su círculo social y su red de contactos profesionales', img:'1xzHrKA9gj_wBOCL75-SBetOmI8ISE7WR', vid:'1km1e5uiK7ops05ko5pKVCifidQbdwN-x'},
  {n:'Etoile Silveira', r:'Medicina estética', t:'+3.000 USD adicionales al mes gracias a su nueva marca personal', img:'1MaRtcGaS0igq1yfbq2WfsO6PAiidKoTF', vid:'1HYuEMH_8ly-E8rmF7SUAHA-FUa0kmb-Y'},
  {n:'Ali Alderete', r:'Gestor de cuentas corporativas', t:'Aumentó su visibilidad estratégica en 60 días', img:'1DWR67QgZ8gSlxYGeOHzzPvycF5PCQle3', vid:'1edDbsVgx3JgjCkdi_4tads4FhBTqR8e8'},
  {n:'Omar Ochoa', r:'Gerente de ventas de cuentas estratégicas', t:'Aumentó su círculo social y profesional en 60 días', img:'1c0J1ljLgLFVCSthKgx2RFE7vYckCPuvQ', vid:'1qmH_n1ksycqufQp3n4fBN5b7D59SrpNu'},
  {n:'Paolo Bonamigo', r:'Gerente de exportaciones', t:'Mejoró su comunicación profesional en 60 días', img:'1fv0TFQUF_PBs9gKXhzApdCMkdz-pQuSh', vid:'1iEwJK8KUpu94SQ5tKc-G2VCeIhyed0kN'},
  {n:'Mauricio Cabrera', r:'Auditor interno y catedrático', t:'Aumentó su carisma y su comunicación profesional', img:'1NKbaHs7jlvag9MvkJxjXuMqLub357LNy', vid:'1G8DM-RAnmz6N958g76gLcy76R5VTQ0tb'},
  {n:'Carlos Mantilla', r:'Emprendedor digital', t:'Lanzó con éxito su programa de IA gracias a su nueva red de contactos', img:'1CrKmKVpX1kxQOrlOveNdHRtFb4NhqjN5', vid:'1Gp2a5cVDhc5mQREbCXqSYXEnpnbksVmW'},
  {n:'Felipe López', r:'Consultor de organizaciones', t:'Aumentó su red de contactos y su círculo social en 60 días', img:'1iC6DJ32eoDQ6KQVUkgJMxicsML-DyiFg', vid:'1LyPD-z8ybYAwtDeLnOLq1m4rZarbbfV4'}
];

const thumb = id => `https://drive.google.com/thumbnail?id=${id}&sz=w800`;

function renderCases(el, {limit = 6} = {}) {
  if (!el) return;
  const list = CASES;
  el.innerHTML = list.map((c, i) => `
    <button class="t-card ${i >= limit ? 'hidden extra' : ''}" data-vid="${c.vid}" aria-label="Ver testimonio de ${c.n}">
      <div class="t-thumb" style="background-image:url('${thumb(c.img)}')"></div>
      <div class="t-body"><b>${c.n}</b><span>${c.r}</span><p>${c.t}</p></div>
    </button>`).join('');
  const more = document.querySelector('[data-more]');
  if (more) more.addEventListener('click', () => {
    el.querySelectorAll('.extra').forEach(x => x.classList.remove('hidden'));
    more.remove();
    track('ver_mas_casos');
  });
}

function setupModal() {
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = '<div class="box"><button class="close" aria-label="Cerrar">×</button><iframe allow="autoplay; fullscreen" allowfullscreen></iframe></div>';
  document.body.appendChild(m);
  const frame = m.querySelector('iframe');
  const close = () => { m.classList.remove('open'); frame.src = ''; };
  document.addEventListener('click', e => {
    const card = e.target.closest('[data-vid]');
    if (card) { frame.src = `https://drive.google.com/file/d/${card.dataset.vid}/preview`; m.classList.add('open'); track('ver_testimonio', {id: card.dataset.vid}); }
    if (e.target === m || e.target.closest('.close')) close();
  });
  document.addEventListener('keydown', e => e.key === 'Escape' && close());
}

// Revela los CTA después de N segundos (data-reveal en <body>). ?preview=1 los muestra siempre.
function setupReveal() {
  const secs = Number(document.body.dataset.reveal || 0);
  const locked = document.querySelectorAll('.is-locked');
  const show = () => { locked.forEach(x => x.classList.remove('is-locked')); document.querySelector('.sticky')?.classList.add('show'); };
  if (!secs || new URLSearchParams(location.search).has('preview')) return show();
  const key = 'cs_reveal_' + location.pathname;
  try { if (localStorage.getItem(key)) return show(); } catch (e) {}
  setTimeout(() => { show(); try { localStorage.setItem(key, 1); } catch (e) {} }, secs * 1000);
}

// Titulares alternativos para testear dentro de una variante: ?h=2, ?h=3 (ver data-h2 / data-h3 en el <h1>).
function setupHeadline() {
  const h = new URLSearchParams(location.search).get('h');
  const el = document.querySelector('h1[data-h2]');
  if (!h || !el || !el.dataset['h' + h]) return;
  el.innerHTML = el.dataset['h' + h];
  document.body.dataset.variant += h;
}

// Mantiene UTMs + variante en todos los links internos del funnel (atribución por variante).
function carryParams() {
  const p = new URLSearchParams(location.search);
  const v = document.body.dataset.variant;
  if (v && !p.has('v')) p.set('v', v);
  p.delete('preview');
  const qs = p.toString();
  if (!qs) return;
  document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(a => {
    const [base, hash] = a.getAttribute('href').split('#');
    a.setAttribute('href', base + (base.includes('?') ? '&' : '?') + qs + (hash ? '#' + hash : ''));
  });
}

// Punto único de medición: reemplazar por fbq / gtag / GHL según stack.
function track(event, data = {}) {
  const payload = {event, variant: document.body.dataset.variant || new URLSearchParams(location.search).get('v') || 'na', ...data};
  (window.dataLayer = window.dataLayer || []).push(payload);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCases(document.querySelector('[data-cases]'), {
    limit: Number(document.querySelector('[data-cases]')?.dataset.limit || 6)
  });
  setupHeadline();
  setupModal();
  setupReveal();
  carryParams();
  document.querySelectorAll('[data-track]').forEach(el => el.addEventListener('click', () => track(el.dataset.track)));
  track('page_view', {page: location.pathname.split('/').pop()});
});

// Barra de revisión: solo para la propuesta (permite volver al índice desde cada prototipo).
document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.noreview !== undefined) return;
  const bar = document.createElement('a');
  bar.href = './';
  bar.textContent = '← Volver a la propuesta · Prototipo';
  bar.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:60;background:#123F3D;color:#fff;font:600 13px/1 Inter,sans-serif;padding:10px 14px;border-radius:999px;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,.25)';
  const fit = () => bar.style.bottom = window.innerWidth < 760 ? '86px' : '14px';
  fit(); window.addEventListener('resize', fit);
  document.body.appendChild(bar);
});
