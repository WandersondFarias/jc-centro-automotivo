/* =========================================================
   AutoPro — Sistema de Gestão para Oficina Mecânica
   HTML + CSS + JavaScript puro · dados salvos no navegador
   ========================================================= */
'use strict';

/* ---------------------- Utilidades ---------------------- */
const $ = (s, e = document) => e.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const n2 = v => { const x = parseFloat(String(v).replace(',', '.')); return isNaN(x) ? 0 : x; };
const hoje = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const fdata = s => s ? s.slice(0, 10).split('-').reverse().join('/') : '—';
const addDias = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const mesKey = s => (s || '').slice(0, 7);
const inicioMes = () => hoje().slice(0, 8) + '01';
const MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
const ultimosMeses = q => { const r = []; const d = new Date(); d.setDate(1); for (let i = q - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); r.push(`${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`); } return r; };
const nomeMes = k => MESES[+k.slice(5, 7) - 1] + '/' + k.slice(2, 4);
const iniciais = n => (n || '?').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join('').toUpperCase();
const hue = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const avatar = (nome, cls = '') => `<span class="avatar ${cls}" style="--h:${hue(nome)}">${esc(iniciais(nome))}</span>`;
const numDoc = n => '#' + String(n || 0).padStart(4, '0');
const soma = (arr, f) => arr.reduce((s, x) => s + (Number(f(x)) || 0), 0);

/* ---------------------- SHA-256 (sem dependências) ---------------------- */
const K256 = [], H256 = [];
(() => { let n = 2, c = 0; const primo = x => { for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
  while (c < 64) { if (primo(n)) { if (c < 8) H256[c] = (Math.pow(n, 1 / 2) % 1) * 4294967296 | 0; K256[c] = (Math.pow(n, 1 / 3) % 1) * 4294967296 | 0; c++; } n++; } })();
function sha256(msg) {
  const b = new TextEncoder().encode(msg), l = b.length;
  const buf = new Uint8Array(((l + 9 + 63) >> 6) << 6); buf.set(b); buf[l] = 0x80;
  const dv = new DataView(buf.buffer); const bits = l * 8;
  dv.setUint32(buf.length - 4, bits >>> 0); dv.setUint32(buf.length - 8, Math.floor(bits / 4294967296));
  const h = H256.slice(), w = new Int32Array(64);
  for (let i = 0; i < buf.length; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = dv.getInt32(i + t * 4);
    for (let t = 16; t < 64; t++) { const a = w[t - 15], c = w[t - 2];
      const s0 = (a >>> 7 | a << 25) ^ (a >>> 18 | a << 14) ^ (a >>> 3);
      const s1 = (c >>> 17 | c << 15) ^ (c >>> 19 | c << 13) ^ (c >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0; }
    let [A, B, C, D, E, F, G, H] = h;
    for (let t = 0; t < 64; t++) {
      const S1 = (E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7);
      const t1 = (H + S1 + ((E & F) ^ (~E & G)) + K256[t] + w[t]) | 0;
      const S0 = (A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10);
      const t2 = (S0 + ((A & B) ^ (A & C) ^ (B & C))) | 0;
      H = G; G = F; F = E; E = (D + t1) | 0; D = C; C = B; B = A; A = (t1 + t2) | 0; }
    h[0] = h[0] + A | 0; h[1] = h[1] + B | 0; h[2] = h[2] + C | 0; h[3] = h[3] + D | 0;
    h[4] = h[4] + E | 0; h[5] = h[5] + F | 0; h[6] = h[6] + G | 0; h[7] = h[7] + H | 0;
  }
  return h.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}

/* ---------------------- Ícones ---------------------- */
const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  hardhat: '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5M4 15v-3a6 6 0 0 1 6-6M14 6a6 6 0 0 1 6 6v3"/>',
  box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  wallet: '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><circle cx="16" cy="14" r="1.5"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  whatsapp: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M9 9.2c0 3.2 2.6 5.8 5.8 5.8l1-1.3-1.9-.9-.8.7a4 4 0 0 1-2.5-2.5l.7-.8-.9-1.9z"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  dollar: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  trend: '<path d="m23 6-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
  down: '<path d="m23 18-9.5-9.5-5 5L1 6"/><path d="M17 18h6v-6"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  store: '<path d="M3 9 4.5 4h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24">${ICONS[n] || ''}</svg>`;
const LOGO = `<img class="logo-img" src="img/logo256.png" alt="JC Centro Automotivo">`;

/* ---------------------- Dados fixos da oficina (rodapé) ---------------------- */
const JC = {
  nome: 'JC Centro Automotivo',
  endereco: 'R. Joaquim Cândido Guillobel, 5551 — Vila Santa Terezinha, Franca - SP, 14409-264',
  enderecoMapa: 'Joaquim Cândido Guillobel 5551, Vila Santa Terezinha, Franca - SP, 14409-264, Brasil',
  telefone: '(16) 99105-0350', fone: '5516991050350',
  instagram: 'jc.centro.automotivo',
  // 0 = domingo ... 6 = sábado  →  [abre, fecha] em minutos, null = fechado
  horarios: [null, [480, 1050], [480, 1050], [480, 1050], [480, 1050], [480, 1050], [480, 720]],
};
const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const hm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
function statusAberto() {
  const d = new Date(), dia = d.getDay(), min = d.getHours() * 60 + d.getMinutes(), h = JC.horarios[dia];
  if (h && min >= h[0] && min < h[1]) return { aberto: true, txt: `Aberto agora · fecha às ${hm(h[1])}` };
  for (let i = 0; i < 8; i++) { const k = (dia + i) % 7, x = JC.horarios[k]; if (!x) continue; if (i === 0 && min >= x[0]) continue;
    return { aberto: false, txt: `Fechado · abre ${i === 0 ? 'hoje' : i === 1 ? 'amanhã' : DIAS[k].toLowerCase()} às ${hm(x[0])}` }; }
  return { aberto: false, txt: 'Fechado' };
}
function rodapeHTML() {
  const st = statusAberto(), hojeD = new Date().getDay(), ordem = [1, 2, 3, 4, 5, 6, 0];
  const q = encodeURIComponent(JC.enderecoMapa);
  const wpp = `https://wa.me/${JC.fone}?text=${encodeURIComponent('Olá! Gostaria de agendar um serviço na JC Centro Automotivo.')}`;
  const insta = `https://www.instagram.com/${JC.instagram}/`, mapa = `https://www.google.com/maps/search/?api=1&query=${q}`, rota = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  const ext = 'target="_blank" rel="noopener"';
  return `<div class="rf-wrap">
    <div class="rf-cta">
      <div><span class="rf-kicker">Atendimento JC</span><h3>Agende sua revisão com quem entende do seu carro.</h3><p>Orçamento sem compromisso pelo WhatsApp · Franca - SP</p></div>
      <div class="rf-cta-btns"><a class="rf-btn rf-btn-wpp" href="${wpp}" ${ext}>${ic('whatsapp')} Agendar pelo WhatsApp</a><a class="rf-btn rf-btn-out" href="tel:+${JC.fone}">${ic('phone')} ${JC.telefone}</a></div>
    </div>
    <div class="rf-main">
      <div class="rf-col rf-sobre">
        <div class="rf-brand"><img src="img/logo256.png" alt="Logo JC Centro Automotivo"><div><b>${JC.nome}</b><small>Desde a revisão até o reparo completo</small></div></div>
        <p>Mecânica geral, injeção eletrônica, suspensão, freios e revisões preventivas, com transparência e qualidade em cada serviço.</p>
        <span class="rf-status ${st.aberto ? 'on' : 'off'}"><i></i>${st.txt}</span>
        <div class="rf-social"><a href="${wpp}" ${ext} aria-label="WhatsApp" title="WhatsApp">${ic('whatsapp')}</a><a href="${insta}" ${ext} aria-label="Instagram" title="Instagram">${ic('instagram')}</a><a href="${mapa}" ${ext} aria-label="Google Maps" title="Google Maps">${ic('pin')}</a></div>
      </div>
      <div class="rf-col">
        <h4>Contato</h4>
        <a class="rf-item" href="${mapa}" ${ext}><span class="rf-ic">${ic('pin')}</span><span><small>Endereço</small>R. Joaquim Cândido Guillobel, 5551<br>Vila Santa Terezinha · Franca - SP<br>CEP 14409-264</span></a>
        <a class="rf-item" href="${wpp}" ${ext}><span class="rf-ic">${ic('whatsapp')}</span><span><small>WhatsApp e telefone</small>${JC.telefone}</span></a>
        <a class="rf-item" href="${insta}" ${ext}><span class="rf-ic">${ic('instagram')}</span><span><small>Instagram</small>@${JC.instagram}</span></a>
      </div>
      <div class="rf-col">
        <h4>Horário de funcionamento</h4>
        <ul class="rf-horas">${ordem.map(k => { const x = JC.horarios[k]; return `<li class="${k === hojeD ? 'hoje' : ''} ${x ? '' : 'fechado'}"><span>${DIAS[k]}${k === hojeD ? ' <em>hoje</em>' : ''}</span><span>${x ? hm(x[0]) + ' – ' + hm(x[1]) : 'Fechado'}</span></li>`; }).join('')}</ul>
      </div>
      <div class="rf-col">
        <h4>Localização</h4>
        <div class="rf-mapa"><iframe title="Mapa da JC Centro Automotivo" src="https://maps.google.com/maps?q=${q}&z=16&hl=pt-BR&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          <a class="rf-mapa-btn" href="${rota}" ${ext}>${ic('pin')} Traçar rota</a></div>
      </div>
    </div>
    <div class="rf-base"><span>© ${new Date().getFullYear()} ${JC.nome}. Todos os direitos reservados.</span>
      <nav><a href="${wpp}" ${ext}>WhatsApp</a><a href="${insta}" ${ext}>Instagram</a><a href="${rota}" ${ext}>Como chegar</a></nav></div>
  </div>`;
}

/* ---------------------- Armazenamento (localStorage) ---------------------- */
const Store = {
  key: 'autopro_dados_v1',
  data: null,
  ok: true,
  vazio() {
    return { oficina: { nome: 'JC Centro Automotivo', cnpj: '', telefone: '(16) 99105-0350', endereco: 'R. Joaquim Cândido Guillobel, 5551 — Vila Santa Terezinha, Franca - SP, 14409-264', email: '' },
      clientes: [], veiculos: [], mecanicos: [], pecas: [], orcamentos: [], os: [], contas: [], seq: { orc: 0, os: 0 } };
  },
  load() {
    try { this.data = JSON.parse(localStorage.getItem(this.key)); } catch (e) { this.ok = false; }
    this.normalizar();
  },
  normalizar() {
    if (!this.data || typeof this.data !== 'object') this.data = this.vazio();
    const v = this.vazio(); for (const k in v) if (this.data[k] === undefined) this.data[k] = v[k];
    // atualiza dados antigos de exemplo para os dados da JC
    if (['Minha Oficina', 'AutoPro Centro Automotivo'].includes(this.data.oficina.nome)) { this.data.oficina = v.oficina; try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) {} }
  },
  save() {
    this.data._salvoEm = Date.now();
    const json = JSON.stringify(this.data);
    let ok = true;
    try { localStorage.setItem(this.key, json); } catch (e) { ok = false; }
    IDB.set('dados', json);                       // 2ª cópia: banco interno do navegador
    Arquivo.agendar();                            // 3ª cópia: arquivo no computador (se ativado)
    if (!ok && !IDB.db) toast('Não foi possível salvar no navegador (armazenamento bloqueado ou cheio).', 'red', 'alert');
    indicadorSalvo();
  },
};
const D = () => Store.data;
const find = (col, id) => D()[col].find(x => x.id === id);

/* ---------------------- Salvamento reforçado ---------------------- */
// Cópia 2: IndexedDB (banco interno do navegador, mais resistente que o localStorage)
const IDB = {
  db: null,
  open() { return new Promise(res => { try { const r = indexedDB.open('jc_oficina_db', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => res(null); r.onblocked = () => res(null);
    setTimeout(() => res(this.db), 2500); } catch (e) { res(null); } }); },
  get(k) { return new Promise(res => { if (!this.db) return res(null); try { const q = this.db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result ?? null); q.onerror = () => res(null); } catch (e) { res(null); } }); },
  set(k, v) { if (!this.db) return; try { this.db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch (e) {} },
  del(k) { if (!this.db) return; try { this.db.transaction('kv', 'readwrite').objectStore('kv').delete(k); } catch (e) {} },
};
// Cópia 3: arquivo .json no computador, gravado automaticamente (Chrome / Edge)
const Arquivo = {
  handle: null, ok: false, ultimo: null, t: null, erro: '',
  suportado: typeof window.showSaveFilePicker === 'function',
  tipos: [{ description: 'Dados do sistema JC', accept: { 'application/json': ['.json'] } }],
  async iniciar() {
    if (!this.suportado) return;
    this.handle = await IDB.get('arqHandle');
    if (this.handle) { try { this.ok = (await this.handle.queryPermission({ mode: 'readwrite' })) === 'granted'; } catch (e) { this.ok = false; } }
    this.ultimo = await IDB.get('arqUltimo');
  },
  pacote() { return JSON.stringify({ app: 'JC Centro Automotivo', versao: 1, gerado: new Date().toISOString(), dados: D(), auth: Auth.get() }); },
  async escolher() {
    try {
      const h = await window.showSaveFilePicker({ suggestedName: 'dados-jc-centro-automotivo.json', types: this.tipos });
      this.handle = h; this.ok = true; IDB.set('arqHandle', h); await this.gravar();
      toast('Salvamento automático no arquivo ativado!', 'green', 'check'); render();
    } catch (e) { if (e.name !== 'AbortError') toast('Não foi possível usar este arquivo: ' + e.message, 'red', 'alert'); }
  },
  async reconectar() {
    if (!this.handle) return;
    try { this.ok = (await this.handle.requestPermission({ mode: 'readwrite' })) === 'granted'; } catch (e) { this.ok = false; }
    if (this.ok) { await this.gravar(); toast('Arquivo reconectado. Salvamento automático ativo.', 'green', 'check'); }
    else toast('Permissão negada. Os dados continuam salvos no navegador.', 'amber', 'alert');
    render();
  },
  agendar() { if (!this.ok || !this.handle) return; clearTimeout(this.t); this.t = setTimeout(() => this.gravar(), 700); },
  async gravar() {
    if (!this.handle || !this.ok) return;
    try { const w = await this.handle.createWritable(); await w.write(this.pacote()); await w.close();
      this.ultimo = new Date().toLocaleString('pt-BR'); this.erro = ''; IDB.set('arqUltimo', this.ultimo); indicadorSalvo();
    } catch (e) { this.ok = false; this.erro = e.message; indicadorSalvo(); }
  },
  desativar() { this.handle = null; this.ok = false; this.ultimo = null; IDB.del('arqHandle'); IDB.del('arqUltimo'); render(); toast('Salvamento em arquivo desativado. Os dados continuam no navegador.', 'blue', 'info'); },
};
// Restaura dados de um arquivo (.json) — funciona em qualquer navegador, inclusive na tela de login
function restaurarPacote(texto, depois) {
  let j; try { j = JSON.parse(texto); } catch (e) { return toast('Arquivo inválido.', 'red', 'alert'); }
  const dados = j.dados || j;
  if (!dados || !Array.isArray(dados.clientes) || !Array.isArray(dados.os)) return toast('Este arquivo não contém dados do sistema.', 'red', 'alert');
  Store.data = dados; Store.normalizar(); Store.save();
  if (j.auth && Array.isArray(j.auth.users) && j.auth.users.length) Auth.set({ users: j.auth.users, falhas: 0, bloqueio: 0 });
  toast(`Dados restaurados: ${dados.clientes.length} clientes, ${dados.os.length} ordens de serviço.`, 'green', 'check');
  depois && depois();
}
function indicadorSalvo() {
  const el = document.getElementById('save-chip'); if (!el) return;
  const pend = Arquivo.handle && !Arquivo.ok;
  el.className = 'save-chip ' + (pend ? 'warn' : 'ok');
  el.innerHTML = pend ? `${ic('alert')}<span>Reativar arquivo</span>` : `${ic('check')}<span>Salvo${Arquivo.ok ? ' + arquivo' : ''}</span>`;
  el.title = pend ? 'Clique para permitir que o sistema volte a gravar no arquivo do computador' : 'Tudo salvo automaticamente' + (Arquivo.ultimo ? ' · arquivo atualizado em ' + Arquivo.ultimo : '');
}
const abertoDoZip = () => location.protocol === 'file:' && /\.zip|\/(temp|tmp)\/|appdata\/local\/temp|7z[a-z0-9]{4,}/i.test(decodeURIComponent(location.pathname));

/* ---------------------- Segurança / Autenticação ---------------------- */
const TIMEOUT = 20 * 60 * 1000; // 20 minutos sem uso
const Auth = {
  key: 'autopro_auth_v1', skey: 'autopro_sessao',
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || { users: [], falhas: 0, bloqueio: 0 }; } catch (e) { return { users: [], falhas: 0, bloqueio: 0 }; } },
  set(a) { const j = JSON.stringify(a); try { localStorage.setItem(this.key, j); } catch (e) {} IDB.set('auth', j); Arquivo.agendar(); },
  hash(senha, salt) { let h = sha256(salt + ':' + senha); for (let i = 0; i < 3000; i++) h = sha256(h + salt); return h; },
  novo(nome, usuario, senha, perfil) { const salt = uid() + uid(); return { id: uid(), nome: nome.trim(), usuario: usuario.trim().toLowerCase(), salt, hash: this.hash(senha, salt), perfil, criado: hoje() }; },
  login(usuario, senha) {
    const a = this.get(), agora = Date.now();
    if (a.bloqueio > agora) return { erro: `Acesso bloqueado por segurança. Aguarde ${Math.ceil((a.bloqueio - agora) / 1000)} segundos.` };
    const u = a.users.find(x => x.usuario === usuario.trim().toLowerCase());
    if (u && this.hash(senha, u.salt) === u.hash) { a.falhas = 0; a.bloqueio = 0; u.ultimoAcesso = new Date().toLocaleString('pt-BR'); this.set(a); this.iniciar(u); return { ok: u }; }
    a.falhas = (a.falhas || 0) + 1; let msg;
    if (a.falhas >= 5) { a.bloqueio = agora + 60000; a.falhas = 0; msg = '5 tentativas incorretas. Acesso bloqueado por 60 segundos.'; }
    else msg = `Usuário ou senha inválidos. Tentativa ${a.falhas} de 5.`;
    this.set(a); return { erro: msg };
  },
  iniciar(u) { try { sessionStorage.setItem(this.skey, JSON.stringify({ uid: u.id, ult: Date.now() })); } catch (e) { this._mem = { uid: u.id, ult: Date.now() }; } },
  sessao() { try { return JSON.parse(sessionStorage.getItem(this.skey)) || this._mem || null; } catch (e) { return this._mem || null; } },
  atual() { const s = this.sessao(); if (!s || Date.now() - s.ult > TIMEOUT) return null; return this.get().users.find(u => u.id === s.uid) || null; },
  tocar() { const s = this.sessao(); if (!s) return; s.ult = Date.now(); try { sessionStorage.setItem(this.skey, JSON.stringify(s)); } catch (e) { this._mem = s; } },
  sair() { try { sessionStorage.removeItem(this.skey); } catch (e) {} this._mem = null; },
};
const forca = s => { let p = 0; if (s.length >= 6) p++; if (s.length >= 10) p++; if (/[A-Z]/.test(s) && /[a-z]/.test(s)) p++; if (/\d/.test(s)) p++; if (/[^A-Za-z0-9]/.test(s)) p++; return p; };
const senhaValida = s => s.length >= 6 && /[A-Za-z]/.test(s) && /\d/.test(s);

/* ---------------------- Estado da interface ---------------------- */
const state = { page: 'dashboard', busca: {}, filtroOS: 'Todas', filtroOrc: 'Todos', finTab: 'receber', finFiltro: 'todas', histVeic: null, histBusca: '', rel: { de: null, ate: null }, doc: null, charts: [], user: null };

/* ---------------------- Constantes de negócio ---------------------- */
const ST_OS = { 'Aberta': 'c-blue', 'Em andamento': 'c-amber', 'Aguardando peça': 'c-purple', 'Concluída': 'c-green', 'Entregue': 'c-teal', 'Cancelada': 'c-red' };
const ST_ORC = { 'Pendente': 'c-amber', 'Aprovado': 'c-green', 'Recusado': 'c-red', 'Convertido': 'c-blue' };
const FECH = ['Concluída', 'Entregue'];
const ABERTAS = ['Aberta', 'Em andamento', 'Aguardando peça'];
const PAGAMENTOS = ['PIX', 'Dinheiro', 'Cartão de débito', 'Cartão de crédito', 'Boleto', 'Transferência'];
const CAT_REC = ['Serviços', 'Venda de peças', 'Outros'];
const CAT_PAG = ['Fornecedor de peças', 'Aluguel', 'Energia / Água', 'Salários', 'Impostos', 'Ferramentas', 'Marketing', 'Outros'];
const COMBUST = ['Flex', 'Gasolina', 'Etanol', 'Diesel', 'GNV', 'Elétrico', 'Híbrido'];
const MARCAS = ['Chevrolet', 'Fiat', 'Volkswagen', 'Ford', 'Toyota', 'Honda', 'Hyundai', 'Renault', 'Jeep', 'Nissan', 'Peugeot', 'Citroën', 'Mitsubishi', 'BYD', 'BMW', 'Mercedes-Benz'];
const ESPECIALIDADES = ['Mecânica geral', 'Motor e câmbio', 'Suspensão e freios', 'Elétrica e injeção', 'Ar-condicionado', 'Funilaria e pintura', 'Alinhamento e balanceamento'];
const CAT_PECAS = ['Motor', 'Freios', 'Suspensão', 'Filtros', 'Lubrificantes', 'Elétrica', 'Arrefecimento', 'Transmissão', 'Pneus', 'Acessórios'];
const SERVICOS = [['Troca de óleo e filtro', 80], ['Alinhamento', 90], ['Balanceamento (4 rodas)', 80], ['Revisão completa', 350], ['Troca de pastilhas de freio', 120], ['Troca de discos de freio', 150], ['Diagnóstico eletrônico (scanner)', 150], ['Limpeza de bicos injetores', 180], ['Troca de correia dentada', 280], ['Troca de amortecedores (par)', 220], ['Higienização do ar-condicionado', 150], ['Carga de gás do ar-condicionado', 250], ['Troca de embreagem', 450], ['Troca de velas', 90], ['Mão de obra (hora)', 120]];

const totalItens = (d, tipo) => soma(d.itens.filter(i => !tipo || i.tipo === tipo), i => n2(i.qtd) * n2(i.valor));
const totalDoc = d => Math.max(0, totalItens(d) - n2(d.desconto));
const nomeCli = id => (find('clientes', id) || {}).nome || '—';
const veicTxt = id => { const v = find('veiculos', id); return v ? `${v.marca} ${v.modelo}` : '—'; };
const placa = id => (find('veiculos', id) || {}).placa || '';
const plateHTML = p => `<span class="plate"><span>${esc(p || '-------')}</span></span>`;
const estoqueBaixo = () => D().pecas.filter(p => n2(p.qtd) <= n2(p.minimo));
const statusConta = c => c.pago ? ['Pago', 'c-green'] : (c.vencimento < hoje() ? ['Vencida', 'c-red'] : (c.vencimento === hoje() ? ['Vence hoje', 'c-orange'] : ['A vencer', 'c-amber']));

/* ---------------------- Toast / Modal / Confirmação ---------------------- */
function toast(msg, cor = 'green', icone = 'check') {
  const el = document.createElement('div');
  el.className = `toast c-${cor}`;
  el.innerHTML = `<span class="t-ic">${ic(icone)}</span><div>${esc(msg)}</div>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3400);
}
function abrirModal(titulo, corpo, rodape, { tamanho = '', icone = 'edit' } = {}) {
  $('#modal-root').innerHTML = `<div class="modal-back" onmousedown="if(event.target===this)App.fechar()">
    <div class="modal ${tamanho}" role="dialog" aria-modal="true">
      <div class="modal-h"><span class="m-ic">${ic(icone)}</span><h3>${titulo}</h3><button class="icon-btn" onclick="App.fechar()" aria-label="Fechar">${ic('x')}</button></div>
      <div class="modal-b">${corpo}</div>
      ${rodape ? `<div class="modal-f">${rodape}</div>` : ''}
    </div></div>`;
  setTimeout(() => { const f = $('#modal-root .modal-b input:not([type=hidden]):not([disabled]), #modal-root .modal-b select'); if (f && window.innerWidth > 720) f.focus(); }, 60);
}
function fecharModal() { $('#modal-root').innerHTML = ''; state.doc = null; }
function confirmar(titulo, msg, onOk, txtOk = 'Excluir') {
  state._confirm = onOk;
  abrirModal('Confirmação', `<div style="text-align:center"><div class="confirm-ic">${ic('alert')}</div><h3 style="margin-bottom:6px">${titulo}</h3><p class="muted">${msg}</p></div>`,
    `<button class="btn ghost" onclick="App.fechar()">Cancelar</button><button class="btn danger" onclick="App.okConfirm()">${ic('trash')} ${txtOk}</button>`, { tamanho: 'sm', icone: 'alert' });
}

/* ---------------------- Máscaras de campos ---------------------- */
const MASK = {
  tel: v => { v = v.replace(/\D/g, '').slice(0, 11); if (v.length > 10) return v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3'); if (v.length > 6) return v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3'); if (v.length > 2) return v.replace(/(\d{2})(\d+)/, '($1) $2'); return v; },
  doc: v => { v = v.replace(/\D/g, '').slice(0, 14); if (v.length <= 11) return v.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'); return v.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2'); },
  placa: v => v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7),
};
document.addEventListener('input', e => { const m = e.target.dataset && e.target.dataset.mask; if (m && MASK[m]) e.target.value = MASK[m](e.target.value); });

/* ---------------------- Campos de formulário genéricos ---------------------- */
function campo(c, val) {
  const id = 'f_' + c.k, req = c.req ? '<em>*</em>' : '';
  const span = c.span === 2 ? 'span2' : (c.span === 'all' ? 'spanall' : '');
  let inp;
  if (c.t === 'select') {
    const ops = (typeof c.opts === 'function' ? c.opts() : c.opts) || [];
    inp = `<select id="${id}">${c.vazio === false ? '' : '<option value="">Selecione...</option>'}${ops.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(val ?? '') ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  } else if (c.t === 'textarea') {
    inp = `<textarea id="${id}" rows="3" placeholder="${esc(c.ph || '')}">${esc(val)}</textarea>`;
  } else {
    const t = c.t === 'money' ? 'number' : (c.t || 'text');
    const extra = c.t === 'money' ? 'step="0.01" min="0"' : (c.t === 'number' ? 'step="any" min="0"' : '');
    inp = `<input id="${id}" type="${t}" ${extra} value="${esc(val)}" ${c.mask ? `data-mask="${c.mask}"` : ''} ${c.list ? `list="dl_${c.k}"` : ''} placeholder="${esc(c.ph || '')}" autocomplete="off">` +
      (c.list ? `<datalist id="dl_${c.k}">${c.list.map(x => `<option value="${esc(x)}">`).join('')}</datalist>` : '');
  }
  return `<label class="fld ${span}" data-k="${c.k}"><span>${c.l} ${req}</span>${inp}</label>`;
}
function lerCampos(campos) {
  const r = {}; let ok = true;
  campos.forEach(c => {
    if (c.sec) return;
    const el = $('#f_' + c.k); if (!el) return;
    let v = el.value.trim();
    if (c.t === 'number' || c.t === 'money') v = v === '' ? (c.req ? '' : 0) : n2(v);
    r[c.k] = v;
    const fld = el.closest('.fld');
    if (c.req && (v === '' || v === null)) { ok = false; fld.classList.add('err'); } else fld.classList.remove('err');
  });
  return ok ? r : null;
}

/* ---------------------- Cadastros (configuração) ---------------------- */
const ENT = {
  clientes: {
    titulo: 'Clientes', singular: 'cliente', sub: 'Cadastro de clientes e contatos', icone: 'users',
    campos: [
      { k: 'nome', l: 'Nome / Razão social', req: 1, span: 2 },
      { k: 'doc', l: 'CPF / CNPJ', mask: 'doc', ph: '000.000.000-00' },
      { k: 'telefone', l: 'Telefone / WhatsApp', mask: 'tel', req: 1, ph: '(00) 00000-0000' },
      { k: 'email', l: 'E-mail', t: 'email', ph: 'cliente@email.com' },
      { k: 'nascimento', l: 'Data de nascimento', t: 'date' },
      { k: 'endereco', l: 'Endereço', span: 2, ph: 'Rua, número, bairro, cidade' },
      { k: 'obs', l: 'Observações', t: 'textarea', span: 2 },
    ],
    busca: r => [r.nome, r.doc, r.telefone, r.email].join(' '),
    cols: [
      { l: 'Cliente', first: 1, v: r => `<div class="cell-main">${avatar(r.nome)}<div><b>${esc(r.nome)}</b><small>${esc(r.doc || 'Sem documento')}</small></div></div>` },
      { l: 'Contato', v: r => `${esc(r.telefone)}<small class="d">${esc(r.email || '')}</small>` },
      { l: 'Veículos', v: r => `<span class="badge c-blue">${D().veiculos.filter(v => v.clienteId === r.id).length}</span>` },
      { l: 'Total gasto', cls: 'money', v: r => brl(soma(D().os.filter(o => o.clienteId === r.id && FECH.includes(o.status)), totalDoc)) },
    ],
    extra: r => `<button class="icon-btn" title="Adicionar veículo" onclick="App.form('veiculos',null,{clienteId:'${r.id}'})">${ic('car')}</button>`,
    bloqueio: r => D().veiculos.some(v => v.clienteId === r.id) ? 'Este cliente possui veículos cadastrados. Exclua ou transfira os veículos primeiro.' : (D().os.some(o => o.clienteId === r.id) || D().orcamentos.some(o => o.clienteId === r.id) ? 'Este cliente possui orçamentos/ordens de serviço no histórico.' : ''),
  },
  veiculos: {
    titulo: 'Veículos', singular: 'veículo', sub: 'Frota de veículos dos clientes', icone: 'car',
    campos: [
      { k: 'clienteId', l: 'Proprietário', t: 'select', req: 1, span: 2, opts: () => [...D().clientes].sort((a, b) => a.nome.localeCompare(b.nome)).map(c => [c.id, c.nome]) },
      { k: 'placa', l: 'Placa', mask: 'placa', req: 1, unico: 1, ph: 'ABC1D23' },
      { k: 'marca', l: 'Marca', req: 1, list: MARCAS },
      { k: 'modelo', l: 'Modelo', req: 1, ph: 'Ex.: Onix 1.0 LT' },
      { k: 'ano', l: 'Ano', t: 'number', ph: '2020' },
      { k: 'cor', l: 'Cor' },
      { k: 'km', l: 'Quilometragem atual', t: 'number' },
      { k: 'combustivel', l: 'Combustível', t: 'select', opts: COMBUST.map(x => [x, x]) },
      { k: 'chassi', l: 'Chassi', ph: 'Opcional' },
      { k: 'obs', l: 'Observações', t: 'textarea', span: 2 },
    ],
    busca: r => [r.placa, r.marca, r.modelo, nomeCli(r.clienteId)].join(' '),
    ordem: (a, b) => (a.placa || '').localeCompare(b.placa || ''),
    cols: [
      { l: 'Placa', first: 1, v: r => plateHTML(r.placa) },
      { l: 'Veículo', v: r => `<b>${esc(r.marca)} ${esc(r.modelo)}</b><small class="d">${esc(r.ano || '')} ${r.cor ? '· ' + esc(r.cor) : ''} ${r.combustivel ? '· ' + esc(r.combustivel) : ''}</small>` },
      { l: 'Proprietário', v: r => esc(nomeCli(r.clienteId)) },
      { l: 'KM', v: r => r.km ? Number(r.km).toLocaleString('pt-BR') + ' km' : '—' },
      { l: 'Última visita', v: r => { const o = D().os.filter(x => x.veiculoId === r.id).sort((a, b) => b.data.localeCompare(a.data))[0]; return o ? fdata(o.data) : '<span class="d">Nunca</span>'; } },
    ],
    extra: r => `<button class="icon-btn" title="Histórico de manutenção" onclick="App.verHistorico('${r.id}')">${ic('clock')}</button>`,
    bloqueio: r => D().os.some(o => o.veiculoId === r.id) || D().orcamentos.some(o => o.veiculoId === r.id) ? 'Este veículo possui histórico de orçamentos/ordens de serviço.' : '',
  },
  mecanicos: {
    titulo: 'Mecânicos', singular: 'mecânico', sub: 'Equipe técnica e comissões', icone: 'hardhat',
    campos: [
      { k: 'nome', l: 'Nome completo', req: 1, span: 2 },
      { k: 'especialidade', l: 'Especialidade', list: ESPECIALIDADES, req: 1 },
      { k: 'telefone', l: 'Telefone', mask: 'tel' },
      { k: 'admissao', l: 'Data de admissão', t: 'date' },
      { k: 'comissao', l: 'Comissão sobre serviços (%)', t: 'number' },
      { k: 'status', l: 'Situação', t: 'select', vazio: false, opts: [['Ativo', 'Ativo'], ['Inativo', 'Inativo'], ['Férias', 'Férias']] },
    ],
    padrao: () => ({ status: 'Ativo', comissao: 10 }),
    busca: r => [r.nome, r.especialidade, r.telefone].join(' '),
    cols: [
      { l: 'Mecânico', first: 1, v: r => `<div class="cell-main">${avatar(r.nome)}<div><b>${esc(r.nome)}</b><small>${esc(r.especialidade || '')}</small></div></div>` },
      { l: 'Telefone', v: r => esc(r.telefone || '—') },
      { l: 'OS em aberto', v: r => `<span class="badge c-amber">${D().os.filter(o => o.mecanicoId === r.id && ABERTAS.includes(o.status)).length}</span>` },
      { l: 'OS concluídas', v: r => D().os.filter(o => o.mecanicoId === r.id && FECH.includes(o.status)).length },
      { l: 'Comissão', v: r => (n2(r.comissao)) + '%' },
      { l: 'Situação', v: r => `<span class="badge ${r.status === 'Ativo' ? 'c-green' : r.status === 'Férias' ? 'c-blue' : 'c-gray'}">${esc(r.status || 'Ativo')}</span>` },
    ],
    bloqueio: r => D().os.some(o => o.mecanicoId === r.id) ? 'Este mecânico possui ordens de serviço. Altere a situação para "Inativo" em vez de excluir.' : '',
  },
  pecas: {
    titulo: 'Estoque de Peças', singular: 'peça', sub: 'Controle de peças, custos e preços', icone: 'box',
    campos: [
      { k: 'codigo', l: 'Código', req: 1, unico: 1, ph: 'Ex.: FO-001' },
      { k: 'nome', l: 'Descrição da peça', req: 1 },
      { k: 'marca', l: 'Marca / Fabricante' },
      { k: 'categoria', l: 'Categoria', list: CAT_PECAS },
      { k: 'qtd', l: 'Quantidade em estoque', t: 'number', req: 1 },
      { k: 'minimo', l: 'Estoque mínimo (alerta)', t: 'number' },
      { k: 'custo', l: 'Preço de custo (R$)', t: 'money' },
      { k: 'preco', l: 'Preço de venda (R$)', t: 'money', req: 1 },
      { k: 'local', l: 'Localização (prateleira)', ph: 'Ex.: A-03' },
      { k: 'fornecedor', l: 'Fornecedor' },
    ],
    padrao: () => ({ qtd: 0, minimo: 2 }),
    busca: r => [r.codigo, r.nome, r.marca, r.categoria, r.fornecedor].join(' '),
    cols: [
      { l: 'Peça', first: 1, v: r => `<b>${esc(r.nome)}</b><small class="d">${esc(r.codigo)} ${r.marca ? '· ' + esc(r.marca) : ''}</small>` },
      { l: 'Categoria', v: r => r.categoria ? `<span class="badge nodot c-gray">${esc(r.categoria)}</span>` : '—' },
      { l: 'Estoque', v: r => { const q = n2(r.qtd), m = n2(r.minimo); const c = q <= 0 ? 'c-red' : q <= m ? 'c-amber' : 'c-green'; const pct = Math.min(100, m ? q / (m * 3) * 100 : 100);
          return `<div style="min-width:120px"><span class="badge ${c}">${q} un.${q <= m ? ' · baixo' : ''}</span><div class="bar ${c}" style="margin-top:6px"><i style="width:${pct}%"></i></div></div>`; } },
      { l: 'Custo', cls: 'money', v: r => brl(r.custo) },
      { l: 'Venda', cls: 'money', v: r => brl(r.preco) },
      { l: 'Margem', v: r => { const c = n2(r.custo), p = n2(r.preco); return c ? `<span class="badge nodot c-teal">${Math.round((p - c) / c * 100)}%</span>` : '—'; } },
    ],
    extra: r => `<button class="icon-btn ok" title="Entrada de estoque" onclick="App.entrada('${r.id}')">${ic('plus')}</button>`,
    bloqueio: () => '',
  },
};

/* ---------------------- Menu / navegação ---------------------- */
const MENU = [
  ['Principal'], ['dashboard', 'Painel', 'grid'],
  ['Atendimento'], ['os', 'Ordens de Serviço', 'wrench'], ['orcamentos', 'Orçamentos', 'file'], ['historico', 'Histórico', 'clock'],
  ['Cadastros'], ['clientes', 'Clientes', 'users'], ['veiculos', 'Veículos', 'car'], ['mecanicos', 'Mecânicos', 'hardhat'], ['pecas', 'Estoque de Peças', 'box'],
  ['Gestão'], ['financeiro', 'Contas', 'wallet'], ['relatorios', 'Relatórios', 'chart'], ['config', 'Configurações', 'settings'],
];
const TITULOS = Object.fromEntries(MENU.filter(m => m.length > 1).map(m => [m[0], m[1]]));

function montarMenu() {
  const osAb = D().os.filter(o => ABERTAS.includes(o.status)).length;
  const orcP = D().orcamentos.filter(o => o.status === 'Pendente').length;
  const baixo = estoqueBaixo().length;
  const venc = D().contas.filter(c => !c.pago && c.vencimento < hoje()).length;
  const cnt = { os: [osAb, 'c-blue'], orcamentos: [orcP, 'c-amber'], pecas: [baixo, 'c-red'], financeiro: [venc, 'c-red'] };
  $('#nav').innerHTML = MENU.map(m => m.length === 1 ? `<div class="nav-group">${m[0]}</div>` :
    `<a class="${state.page === m[0] ? 'on' : ''}" onclick="App.ir('${m[0]}')">${ic(m[2])}<span>${m[1]}</span>${cnt[m[0]] && cnt[m[0]][0] ? `<span class="cnt ${cnt[m[0]][1]}">${cnt[m[0]][0]}</span>` : ''}</a>`).join('');
}

/* ---------------------- Login ---------------------- */
function telaLogin(msgExtra) {
  $('#app').classList.add('hidden');
  const L = $('#login'); L.classList.remove('hidden');
  const setup = !Auth.get().users.length;
  const temDados = ['clientes', 'veiculos', 'os', 'orcamentos', 'pecas', 'contas'].some(k => (D()[k] || []).length);
  L.innerHTML = `
  <div class="login-bg"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span><div class="grid-lines"></div></div>
  <div class="login-wrap">
    <section class="login-hero">
      <div class="brand big">${LOGO}<div><b>JC Centro Automotivo</b><small>Sistema de gestão da oficina</small></div></div>
      <h1>Sua oficina <span class="grad">no controle</span>, do orçamento à entrega.</h1>
      <p>Clientes, veículos, ordens de serviço, estoque, equipe e financeiro em um só lugar — rápido, bonito e seguro.</p>
      <ul class="hero-list">
        <li>${ic('users')} Clientes e veículos</li><li>${ic('wrench')} Ordens de serviço</li>
        <li>${ic('file')} Orçamentos</li><li>${ic('box')} Estoque de peças</li>
        <li>${ic('hardhat')} Controle de mecânicos</li><li>${ic('chart')} Contas e relatórios</li>
      </ul>
    </section>
    <form class="login-card" id="form-login" autocomplete="on" novalidate>
      <div class="lock-badge">${ic(setup ? 'key' : 'lock')}</div>
      <div><h2>${setup ? 'Primeiro acesso' : 'Bem-vindo de volta'}</h2>
      <p class="muted">${setup ? 'Crie o usuário administrador. Ele protegerá o acesso ao sistema.' : 'Entre com seu usuário e senha para continuar.'}</p></div>
      ${msgExtra ? `<div class="notice warn">${ic('info')}<div>${esc(msgExtra)}</div></div>` : ''}
      ${abertoDoZip() ? `<div class="notice warn">${ic('alert')}<div>Você abriu o sistema de dentro do <b>.zip</b> ou de uma pasta temporária. Extraia a pasta para Documentos ou Área de Trabalho e abra o index.html de lá para os dados ficarem salvos.</div></div>` : ''}
      ${!Store.ok ? `<div class="notice warn">${ic('alert')}<div>O navegador está bloqueando o armazenamento local. Os dados podem não ser salvos.</div></div>` : ''}
      ${setup ? `<label>Seu nome<div class="inp-ic">${ic('user')}<input name="nome" required placeholder="Ex.: Carlos Andrade"></div></label>` : ''}
      <label>Usuário<div class="inp-ic">${ic('user')}<input name="usuario" autocomplete="username" required placeholder="${setup ? 'Ex.: admin' : 'seu usuário'}" autocapitalize="none"></div></label>
      <label>Senha<div class="inp-ic">${ic('lock')}<input type="password" name="senha" autocomplete="${setup ? 'new-password' : 'current-password'}" required placeholder="••••••••"><button type="button" class="eye" onclick="App.verSenha(this)" aria-label="Mostrar senha">${ic('eye')}</button></div></label>
      ${setup ? `<div class="strength"><i id="str-bar"></i></div><div class="strength-txt" id="str-txt">Mínimo 6 caracteres, com letras e números.</div>
      <label>Confirmar senha<div class="inp-ic">${ic('lock')}<input type="password" name="conf" autocomplete="new-password" required placeholder="••••••••"></div></label>
      ${temDados ? `<div class="notice">${ic('database')}<div>Seus dados (clientes, OS, estoque e contas) foram mantidos. Crie o novo usuário administrador para voltar a acessá-los.</div></div>` : `<label class="check"><input type="checkbox" name="demo" checked> Carregar dados de exemplo para conhecer o sistema</label>`}` : ''}
      <div class="caps-aviso" id="caps" hidden>${ic('alert')} Caps Lock está ativado</div>
      <div class="login-erro" id="login-erro"></div>
      <button class="btn primary block lg" type="submit" id="btn-login">${setup ? 'Criar conta e entrar' : 'Entrar no sistema'} ${ic('arrow')}</button>
      ${!setup ? `<button type="button" class="link-btn" onclick="App.esqueci()">Esqueci minha senha</button>` : `<button type="button" class="link-btn" onclick="document.getElementById('file-import').click()">${ic('upload')} Já tenho meus dados salvos em um arquivo</button>`}
      <p class="foot-note">${ic('shield')}<span>Senhas protegidas com criptografia SHA-256 + salt · bloqueio após 5 tentativas erradas · sessão encerra após 20 min sem uso ou ao fechar o navegador.</span></p>
    </form>
  </div>
  <footer class="rodape rodape-login">${rodapeHTML()}</footer>`;
  const f = $('#form-login');
  if (setup) f.senha.addEventListener('input', () => {
    const p = forca(f.senha.value), cores = ['#ef4444', '#ef4444', '#f59e0b', '#eab308', '#22c55e', '#16a34a'], txt = ['Muito fraca', 'Fraca', 'Razoável', 'Boa', 'Forte', 'Muito forte'];
    $('#str-bar').style.width = (p / 5 * 100) + '%'; $('#str-bar').style.background = cores[p]; $('#str-txt').textContent = f.senha.value ? 'Força da senha: ' + txt[p] : 'Mínimo 6 caracteres, com letras e números.';
  });
  const caps = e => { if (e.getModifierState) $('#caps').hidden = !e.getModifierState('CapsLock'); };
  f.addEventListener('keydown', caps); f.addEventListener('keyup', caps);
  f.addEventListener('submit', e => { e.preventDefault(); setup ? fazerSetup(f) : fazerLogin(f); });
}
function erroLogin(msg) { const el = $('#login-erro'); el.textContent = msg; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); }
function fazerLogin(f) {
  if (!f.usuario.value.trim() || !f.senha.value) return erroLogin('Informe usuário e senha.');
  const b = $('#btn-login'); b.disabled = true;
  setTimeout(() => {
    const r = Auth.login(f.usuario.value, f.senha.value); b.disabled = false;
    if (r.erro) { f.senha.value = ''; return erroLogin(r.erro); }
    entrar(r.ok); toast(`Bem-vindo, ${r.ok.nome.split(' ')[0]}!`);
  }, 30);
}
function fazerSetup(f) {
  const nome = f.nome.value.trim(), us = f.usuario.value.trim(), s = f.senha.value;
  if (!nome || !us) return erroLogin('Preencha nome e usuário.');
  if (!/^[a-zA-Z0-9._-]{3,}$/.test(us)) return erroLogin('Usuário deve ter ao menos 3 caracteres (letras, números, ponto ou traço).');
  if (!senhaValida(s)) return erroLogin('A senha precisa ter no mínimo 6 caracteres, com letras e números.');
  if (s !== f.conf.value) return erroLogin('As senhas não conferem.');
  const a = Auth.get(); const u = Auth.novo(nome, us, s, 'Administrador'); a.users.push(u); Auth.set(a);
  if (f.demo && f.demo.checked) { Store.data = dadosExemplo(); Store.data.oficina.nome = Store.data.oficina.nome; }
  Store.save(); Auth.iniciar(u); entrar(u); toast('Conta criada com sucesso! Sistema protegido.', 'green', 'shield');
}

function entrar(u) {
  state.user = u;
  $('#login').classList.add('hidden'); $('#login').innerHTML = '';
  $('#app').classList.remove('hidden');
  $('#brand').innerHTML = `${LOGO}<div><b>JC Centro</b><small>Automotivo · Gestão</small></div>`;
  $('#rodape').innerHTML = rodapeHTML();
  $('#btn-menu').innerHTML = ic('menu');
  $('#side-user').innerHTML = `${avatar(u.nome)}<div><b>${esc(u.nome)}</b><small>${esc(u.perfil)}</small></div><button class="icon-btn danger" title="Sair do sistema" onclick="App.sair()">${ic('logout')}</button>`;
  $('#top-actions').innerHTML = `<button id="save-chip" class="save-chip ok" onclick="Arquivo.handle && !Arquivo.ok ? Arquivo.reconectar() : App.ir('config')"></button><span class="clock-chip" title="Sessão protegida">${ic('shield')}<span id="clock"></span></span>
    <button class="btn primary hide-sm" onclick="App.novoDoc('os')">${ic('plus')} Nova OS</button>`;
  relogio(); indicadorSalvo();
  if (Arquivo.handle && !Arquivo.ok) setTimeout(() => toast('Clique em "Reativar arquivo" no topo para voltar a gravar no arquivo do computador.', 'amber', 'alert'), 800);
  const h = location.hash.replace('#/', ''); state.page = TITULOS[h] ? h : 'dashboard';
  render();
}
function sair(msg) { Auth.sair(); state.user = null; fecharModal(); history.replaceState(null, '', location.pathname + location.search); telaLogin(msg); }
function relogio() { const el = $('#clock'); if (el) el.textContent = new Date().toLocaleString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }); }

/* ---------------------- Renderização ---------------------- */
const PAGES = {};
function render() {
  if (!state.user) return;
  const fn = PAGES[state.page] || PAGES.dashboard;
  state.charts = [];
  $('#view').innerHTML = `<div class="page">${fn()}</div>`;
  $('#top-title').textContent = TITULOS[state.page] || 'Painel';
  $('#top-crumb').textContent = D().oficina.nome || JC.nome;
  montarMenu();
  requestAnimationFrame(desenharTodos);
}
const cabecalho = (t, sub, acts = '') => `<div class="page-head"><div><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}</div><div class="acts">${acts}</div></div>`;
const vazio = (icone, t, s, btn = '') => `<div class="empty"><div class="e-ic">${ic(icone)}</div><b>${t}</b>${s}${btn ? `<div>${btn}</div>` : ''}</div>`;

/* ---------- Lista genérica de cadastros ---------- */
function tabelaEnt(ent) {
  const cfg = ENT[ent], q = (state.busca[ent] || '').toLowerCase().trim();
  const rows = D()[ent].filter(r => !q || cfg.busca(r).toLowerCase().includes(q)).sort(cfg.ordem || ((a, b) => (a.nome || '').localeCompare(b.nome || '')));
  const cont = $('#cnt-' + ent); if (cont) cont.textContent = rows.length + ' registro(s)';
  if (!D()[ent].length) return vazio(cfg.icone, `Nenhum ${cfg.singular} cadastrado`, 'Comece adicionando o primeiro registro.', `<button class="btn primary" onclick="App.form('${ent}')">${ic('plus')} Cadastrar ${cfg.singular}</button>`);
  if (!rows.length) return vazio('search', 'Nada encontrado', 'Tente buscar por outro termo.');
  return `<div class="tbl-wrap"><table class="resp"><thead><tr>${cfg.cols.map(c => `<th>${c.l}</th>`).join('')}<th class="r">Ações</th></tr></thead><tbody>
    ${rows.map(r => `<tr>${cfg.cols.map(c => `<td data-label="${c.l}" class="${c.first ? 'first ' : ''}${c.cls || ''}">${c.v(r)}</td>`).join('')}
      <td data-label="Ações"><div class="acts-row">${cfg.extra ? cfg.extra(r) : ''}
      <button class="icon-btn" title="Editar" onclick="App.form('${ent}','${r.id}')">${ic('edit')}</button>
      <button class="icon-btn danger" title="Excluir" onclick="App.excluir('${ent}','${r.id}')">${ic('trash')}</button></div></td></tr>`).join('')}
  </tbody></table></div>`;
}
function paginaEnt(ent) {
  const cfg = ENT[ent];
  let topo = '';
  if (ent === 'pecas') {
    const b = estoqueBaixo(); const valor = soma(D().pecas, p => n2(p.qtd) * n2(p.custo)); const venda = soma(D().pecas, p => n2(p.qtd) * n2(p.preco));
    topo = `<div class="kpis">${kpi('Itens cadastrados', D().pecas.length, 'box', 'c-blue', soma(D().pecas, p => n2(p.qtd)) + ' unidades em estoque')}
      ${kpi('Valor em estoque (custo)', brl(valor), 'dollar', 'c-purple', 'Potencial de venda: ' + brl(venda))}
      ${kpi('Estoque baixo', b.length, 'alert', b.length ? 'c-red' : 'c-green', b.length ? 'Itens precisando de reposição' : 'Tudo em ordem')}</div>`;
  }
  if (ent === 'mecanicos') {
    const at = D().mecanicos.filter(m => m.status !== 'Inativo');
    topo = `<div class="kpis">${kpi('Equipe ativa', at.length, 'hardhat', 'c-orange', D().mecanicos.length + ' cadastrados')}
      ${kpi('OS em execução', D().os.filter(o => ABERTAS.includes(o.status)).length, 'wrench', 'c-amber', 'Distribuídas entre a equipe')}
      ${kpi('Concluídas no mês', D().os.filter(o => FECH.includes(o.status) && mesKey(o.dataConclusao) === mesKey(hoje())).length, 'check', 'c-green', 'Ordens finalizadas')}</div>`;
  }
  return cabecalho(cfg.titulo, cfg.sub, `<button class="btn primary" onclick="App.form('${ent}')">${ic('plus')} Novo ${cfg.singular}</button>`) + topo +
    `<div class="card"><div class="toolbar"><div class="search">${ic('search')}<input placeholder="Buscar ${cfg.titulo.toLowerCase()}..." value="${esc(state.busca[ent] || '')}" oninput="App.buscar('${ent}',this.value)"></div>
      <span class="muted" id="cnt-${ent}"></span></div><div id="lista-${ent}">${tabelaEnt(ent)}</div></div>`;
}
['clientes', 'veiculos', 'mecanicos', 'pecas'].forEach(e => PAGES[e] = () => { setTimeout(() => tabelaEnt(e), 0); return paginaEnt(e); });

function formEnt(ent, id, pre = {}) {
  const cfg = ENT[ent];
  if (ent === 'veiculos' && !D().clientes.length) { toast('Cadastre um cliente antes de cadastrar veículos.', 'amber', 'alert'); return irPara('clientes'); }
  const r = id ? find(ent, id) : { ...(cfg.padrao ? cfg.padrao() : {}), ...pre };
  abrirModal(`${id ? 'Editar' : 'Novo'} ${cfg.singular}`, `<div class="form-grid">${cfg.campos.map(c => campo(c, r[c.k])).join('')}</div>`,
    `<button class="btn ghost" onclick="App.fechar()">Cancelar</button><button class="btn primary" onclick="App.salvarEnt('${ent}','${id || ''}')">${ic('check')} Salvar</button>`, { icone: cfg.icone });
}
function salvarEnt(ent, id) {
  const cfg = ENT[ent], v = lerCampos(cfg.campos);
  if (!v) return toast('Preencha os campos obrigatórios.', 'red', 'alert');
  for (const c of cfg.campos.filter(c => c.unico)) {
    if (D()[ent].some(x => x.id !== id && String(x[c.k]).toLowerCase() === String(v[c.k]).toLowerCase())) { $('#f_' + c.k).closest('.fld').classList.add('err'); return toast(`Já existe um registro com este ${c.l.toLowerCase()}.`, 'red', 'alert'); }
  }
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) { $('#f_email').closest('.fld').classList.add('err'); return toast('E-mail inválido.', 'red', 'alert'); }
  if (id) Object.assign(find(ent, id), v, { alterado: hoje() });
  else D()[ent].push({ id: uid(), ...v, criado: hoje() });
  Store.save(); fecharModal(); render();
  toast(`${cfg.singular[0].toUpperCase() + cfg.singular.slice(1)} ${id ? 'atualizado' : 'cadastrado'} com sucesso!`);
}
function excluirEnt(ent, id) {
  const cfg = ENT[ent], r = find(ent, id); const b = cfg.bloqueio(r);
  if (b) return toast(b, 'amber', 'alert');
  confirmar(`Excluir ${cfg.singular}?`, 'Esta ação não poderá ser desfeita.', () => { D()[ent] = D()[ent].filter(x => x.id !== id); Store.save(); render(); toast('Registro excluído.', 'red', 'trash'); });
}
function entradaEstoque(id) {
  const p = find('pecas', id);
  abrirModal('Entrada de estoque', `<p class="muted" style="margin-bottom:14px"><b style="color:var(--txt)">${esc(p.nome)}</b> · estoque atual: ${n2(p.qtd)} un.</p>
    <div class="form-grid"><label class="fld"><span>Quantidade recebida <em>*</em></span><input id="ent-q" type="number" min="1" step="any" value="1"></label>
    <label class="fld"><span>Custo unitário (R$)</span><input id="ent-c" type="number" step="0.01" min="0" value="${n2(p.custo)}"></label>
    <label class="fld span2 check"><input type="checkbox" id="ent-conta"> Lançar no contas a pagar (fornecedor)</label></div>`,
    `<button class="btn ghost" onclick="App.fechar()">Cancelar</button><button class="btn success" onclick="App.salvarEntrada('${id}')">${ic('plus')} Registrar entrada</button>`, { icone: 'box', tamanho: 'sm' });
}
function salvarEntrada(id) {
  const p = find('pecas', id), q = n2($('#ent-q').value), c = n2($('#ent-c').value);
  if (q <= 0) return toast('Informe uma quantidade válida.', 'red', 'alert');
  p.qtd = n2(p.qtd) + q; if (c) p.custo = c;
  if ($('#ent-conta').checked) D().contas.push({ id: uid(), tipo: 'pagar', descricao: `Compra: ${q}x ${p.nome}`, categoria: 'Fornecedor de peças', valor: +(q * c).toFixed(2), vencimento: addDias(hoje(), 30), pago: false, forma: 'Boleto', criado: hoje() });
  Store.save(); fecharModal(); render(); toast(`Entrada de ${q} un. registrada. Novo estoque: ${p.qtd}.`);
}

/* ---------------------- KPI helper ---------------------- */
function kpi(lbl, val, icone, cor, sub = '', trend = null) {
  return `<div class="kpi ${cor}"><div class="k-top"><span class="k-ic">${ic(icone)}</span>${trend !== null && isFinite(trend) ? `<span class="trend ${trend >= 0 ? 'up' : 'down'}">${trend >= 0 ? '▲' : '▼'} ${Math.abs(trend).toFixed(0)}%</span>` : ''}</div>
    <div class="k-lbl">${lbl}</div><div class="k-val">${val}</div>${sub ? `<div class="k-sub">${sub}</div>` : ''}</div>`;
}

/* ---------------------- Gráficos (canvas) ---------------------- */
function grafico(id, labels, series) { state.charts.push([id, labels, series]); return `<div class="chart-box"><canvas id="${id}"></canvas></div>`; }
function desenharTodos() { state.charts.forEach(c => desenharGrafico(...c)); }
function rrect(ctx, x, y, w, h, r) { r = Math.min(r, w / 2, h); ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h); ctx.closePath(); }
const abrev = v => v >= 1e6 ? (v / 1e6).toFixed(1).replace('.', ',') + 'M' : v >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1).replace('.', ',') + 'k' : Math.round(v);
function desenharGrafico(id, labels, series) {
  const cv = document.getElementById(id); if (!cv) return;
  const box = cv.parentElement, dpr = window.devicePixelRatio || 1, W = box.clientWidth, H = box.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const P = { l: 52, r: 8, t: 14, b: 28 }, cw = W - P.l - P.r, ch = H - P.t - P.b;
  let max = Math.max(1, ...series.flatMap(s => s.vals)); const mag = Math.pow(10, Math.floor(Math.log10(max))); max = Math.ceil(max / mag * 1.1) * mag;
  ctx.font = '12px Outfit, system-ui, sans-serif'; ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) { const y = P.t + ch - ch * i / 4; ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.beginPath(); ctx.moveTo(P.l, y); ctx.lineTo(W - P.r, y); ctx.stroke();
    ctx.fillStyle = '#64718c'; ctx.textAlign = 'right'; ctx.fillText('R$ ' + abrev(max * i / 4), P.l - 8, y); }
  const gw = cw / labels.length, bw = Math.min(28, gw * .7 / series.length), gap = 4;
  labels.forEach((lb, i) => {
    const gx = P.l + gw * i + gw / 2, tot = series.length * bw + (series.length - 1) * gap;
    series.forEach((s, j) => { const v = s.vals[i] || 0, h = ch * v / max, x = gx - tot / 2 + j * (bw + gap), y = P.t + ch - h;
      const g = ctx.createLinearGradient(0, y, 0, P.t + ch); g.addColorStop(0, s.cor); g.addColorStop(1, s.cor + '33');
      ctx.fillStyle = g; if (h > 0) { rrect(ctx, x, y, bw, h, 6); ctx.fill(); } });
    ctx.fillStyle = '#94a1bb'; ctx.textAlign = 'center'; ctx.fillText(lb, gx, H - 10);
  });
}
window.addEventListener('resize', () => { clearTimeout(window._rz); window._rz = setTimeout(desenharTodos, 120); });

/* ---------------------- Painel (Dashboard) ---------------------- */
PAGES.dashboard = () => {
  const d = D(), mes = mesKey(hoje()), mAnt = ultimosMeses(2)[0];
  const fatMes = k => soma(d.os.filter(o => FECH.includes(o.status) && mesKey(o.dataConclusao) === k), totalDoc);
  const fat = fatMes(mes), fatAnt = fatMes(mAnt), tr = fatAnt ? (fat - fatAnt) / fatAnt * 100 : null;
  const abertas = d.os.filter(o => ABERTAS.includes(o.status));
  const receber = soma(d.contas.filter(c => c.tipo === 'receber' && !c.pago), c => c.valor);
  const baixo = estoqueBaixo();
  const h = new Date().getHours(), saud = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const meses = ultimosMeses(6);
  const rec = meses.map(k => soma(d.contas.filter(c => c.tipo === 'receber' && c.pago && mesKey(c.dataPagamento) === k), c => c.valor));
  const desp = meses.map(k => soma(d.contas.filter(c => c.tipo === 'pagar' && c.pago && mesKey(c.dataPagamento) === k), c => c.valor));
  const alertasContas = d.contas.filter(c => !c.pago && c.vencimento <= addDias(hoje(), 7)).sort((a, b) => a.vencimento.localeCompare(b.vencimento)).slice(0, 5);
  const mecs = d.mecanicos.filter(m => m.status !== 'Inativo'); const maxCarga = Math.max(1, ...mecs.map(m => abertas.filter(o => o.mecanicoId === m.id).length));

  return `<div class="hero-card"><div><h2>${saud}, ${esc(state.user.nome.split(' ')[0])}! 👋</h2>
      <p>${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${abertas.length} ordem(ns) de serviço em andamento</p></div>
      <div class="quick"><button class="btn primary" onclick="App.novoDoc('os')">${ic('wrench')} Nova OS</button><button class="btn" onclick="App.novoDoc('orcamentos')">${ic('file')} Orçamento</button><button class="btn" onclick="App.form('clientes')">${ic('user')} Cliente</button></div></div>
    <div class="kpis">
      ${kpi('Faturamento do mês', brl(fat), 'dollar', 'c-green', 'Mês anterior: ' + brl(fatAnt), tr)}
      ${kpi('OS em aberto', abertas.length, 'wrench', 'c-orange', d.os.filter(o => o.status === 'Aguardando peça').length + ' aguardando peça')}
      ${kpi('A receber', brl(receber), 'wallet', 'c-blue', d.contas.filter(c => c.tipo === 'receber' && !c.pago).length + ' conta(s) pendente(s)')}
      ${kpi('Clientes', d.clientes.length, 'users', 'c-purple', d.veiculos.length + ' veículos cadastrados')}
      ${kpi('Estoque baixo', baixo.length, 'box', baixo.length ? 'c-red' : 'c-teal', baixo.length ? 'Peças para repor' : 'Estoque saudável')}
    </div>
    <div class="grid2">
      <div class="card"><div class="card-h"><h3>${ic('chart')} Receitas x Despesas</h3><div class="legend"><span><i style="background:#22c55e"></i>Recebido</span><span><i style="background:#ef4444"></i>Pago</span></div></div>
        ${grafico('ch-dash', meses.map(nomeMes), [{ cor: '#22c55e', vals: rec }, { cor: '#ef4444', vals: desp }])}</div>
      <div class="card"><div class="card-h"><h3>${ic('alert')} Alertas</h3></div>
        ${!baixo.length && !alertasContas.length ? vazio('check', 'Tudo em dia!', 'Nenhum alerta no momento.') : ''}
        ${baixo.slice(0, 4).map(p => `<div class="li clickable" onclick="App.ir('pecas')"><span class="li-ic c-red">${ic('box')}</span><div class="li-m"><b>${esc(p.nome)}</b><small>Estoque: ${n2(p.qtd)} · mínimo ${n2(p.minimo)}</small></div><span class="badge c-red">Repor</span></div>`).join('')}
        ${alertasContas.map(c => { const [s, cor] = statusConta(c); return `<div class="li clickable" onclick="App.ir('financeiro')"><span class="li-ic ${c.tipo === 'pagar' ? 'c-red' : 'c-green'}">${ic(c.tipo === 'pagar' ? 'down' : 'trend')}</span><div class="li-m"><b>${esc(c.descricao)}</b><small>${c.tipo === 'pagar' ? 'Pagar' : 'Receber'} · vence ${fdata(c.vencimento)}</small></div><div class="li-r">${brl(c.valor)}<br><span class="badge ${cor}">${s}</span></div></div>`; }).join('')}
      </div>
    </div>
    <div class="grid2 mt">
      <div class="card"><div class="card-h"><h3>${ic('wrench')} Ordens de serviço em andamento</h3><button class="btn sm" onclick="App.ir('os')">Ver todas ${ic('arrow')}</button></div>
        ${abertas.length ? abertas.sort((a, b) => b.data.localeCompare(a.data)).slice(0, 6).map(o => `<div class="li clickable" onclick="App.editarDoc('os','${o.id}')"><span class="li-ic ${ST_OS[o.status]}">${ic('car')}</span>
          <div class="li-m"><b>${numDoc(o.numero)} · ${esc(veicTxt(o.veiculoId))} <span class="d" style="display:inline">${esc(placa(o.veiculoId))}</span></b><small>${esc(nomeCli(o.clienteId))} · ${esc((find('mecanicos', o.mecanicoId) || {}).nome || 'Sem mecânico')} · desde ${fdata(o.data)}</small></div>
          <div class="li-r">${brl(totalDoc(o))}<br><span class="badge ${ST_OS[o.status]}">${o.status}</span></div></div>`).join('') : vazio('wrench', 'Nenhuma OS em aberto', 'Pátio livre!', `<button class="btn primary" onclick="App.novoDoc('os')">${ic('plus')} Abrir OS</button>`)}
      </div>
      <div class="card"><div class="card-h"><h3>${ic('hardhat')} Carga da equipe</h3></div>
        ${mecs.length ? mecs.map(m => { const q = abertas.filter(o => o.mecanicoId === m.id).length; return `<div class="hbar"><span class="hb-l">${esc(m.nome.split(' ').slice(0, 2).join(' '))}</span><div class="bar c-orange"><i style="width:${q / maxCarga * 100}%"></i></div><span class="hb-v">${q} OS</span></div>`; }).join('') : vazio('hardhat', 'Sem mecânicos', 'Cadastre sua equipe.', `<button class="btn" onclick="App.form('mecanicos')">${ic('plus')} Mecânico</button>`)}
      </div>
    </div>`;
};

/* ---------------------- Orçamentos e Ordens de Serviço ---------------------- */
const DOCS = {
  os: { titulo: 'Ordens de Serviço', singular: 'Ordem de Serviço', st: ST_OS, seq: 'os' },
  orcamentos: { titulo: 'Orçamentos', singular: 'Orçamento', st: ST_ORC, seq: 'orc' },
};
function opcoesVeic(cid, sel) {
  const vs = D().veiculos.filter(v => v.clienteId === cid);
  if (!cid) return '<option value="">Selecione o cliente primeiro</option>';
  if (!vs.length) return '<option value="">Nenhum veículo cadastrado</option>';
  return '<option value="">Selecione...</option>' + vs.map(v => `<option value="${v.id}" ${v.id === sel ? 'selected' : ''}>${esc(v.placa)} — ${esc(v.marca)} ${esc(v.modelo)}</option>`).join('');
}
function novoDoc(tipo) {
  formDoc(tipo, null);
  if (!D().clientes.length) App.rapido('cliente');
}
function formDoc(tipo, id) {
  const cfg = DOCS[tipo];
  const base = { id: '', clienteId: '', veiculoId: '', mecanicoId: '', data: hoje(), status: tipo === 'os' ? 'Aberta' : 'Pendente', itens: [], desconto: 0, obs: '', km: '', problema: '', diagnostico: '', previsao: '', validade: addDias(hoje(), 15), pagamento: 'PIX' };
  const d = id ? JSON.parse(JSON.stringify(find(tipo, id))) : base;
  state.doc = { tipo, d, id };
  const lock = !!d.baixado;
  const sel = (idf, ops, v, extra = '') => `<select id="${idf}" ${extra}>${ops}</select>`;
  const cliOps = '<option value="">Selecione...</option>' + [...D().clientes].sort((a, b) => a.nome.localeCompare(b.nome)).map(c => `<option value="${c.id}" ${c.id === d.clienteId ? 'selected' : ''}>${esc(c.nome)}</option>`).join('');
  const mecOps = '<option value="">' + (tipo === 'os' ? 'Selecione...' : 'Não definido') + '</option>' + D().mecanicos.filter(m => m.status !== 'Inativo' || m.id === d.mecanicoId).map(m => `<option value="${m.id}" ${m.id === d.mecanicoId ? 'selected' : ''}>${esc(m.nome)} — ${esc(m.especialidade || '')}</option>`).join('');
  const stOps = Object.keys(cfg.st).filter(s => tipo === 'os' || s !== 'Convertido' || d.status === 'Convertido').map(s => `<option ${s === d.status ? 'selected' : ''}>${s}</option>`).join('');
  const corpo = `
    ${lock ? `<div class="notice">${ic('info')}<div>Esta OS já foi concluída e as peças foram baixadas do estoque. Os itens estão bloqueados. Para editá-los, volte o status para "Em andamento" (as peças retornam ao estoque).</div></div>` : ''}
    ${d.origem ? `<div class="notice">${ic('file')}<div>Gerada a partir do orçamento ${esc(d.origem)}.</div></div>` : ''}
    <div class="form-grid g3">
      <div class="sec-t">Cliente e veículo</div>
      <div class="fld"><span>Cliente <em>*</em></span>${sel('doc-cli', cliOps, d.clienteId, `onchange="App.docCliente(this.value)" ${lock ? 'disabled' : ''}`)}${lock ? '' : `<button type="button" class="mini-add" onclick="App.rapido('cliente')">${ic('plus')} Novo cliente</button>`}</div>
      <div class="fld"><span>Veículo <em>*</em></span>${sel('doc-veic', opcoesVeic(d.clienteId, d.veiculoId), d.veiculoId, `onchange="App.docVeic(this.value)" ${lock ? 'disabled' : ''}`)}${lock ? '' : `<button type="button" class="mini-add" onclick="App.rapido('veiculo')">${ic('plus')} Cadastrar veículo</button>`}</div>
      <label class="fld"><span>Mecânico responsável ${tipo === 'os' ? '<em>*</em>' : ''}</span>${sel('doc-mec', mecOps, d.mecanicoId)}</label>
      <div id="doc-rapido" class="spanall"></div>
      <div class="sec-t">Dados ${tipo === 'os' ? 'da OS' : 'do orçamento'}</div>
      <label class="fld"><span>Data de ${tipo === 'os' ? 'abertura' : 'emissão'}</span><input type="date" id="doc-data" value="${d.data}"></label>
      ${tipo === 'os' ? `<label class="fld"><span>Previsão de entrega</span><input type="date" id="doc-prev" value="${d.previsao || ''}"></label>
        <label class="fld"><span>KM de entrada</span><input type="number" id="doc-km" min="0" value="${esc(d.km)}" placeholder="Ex.: 45000"></label>`
      : `<label class="fld"><span>Válido até</span><input type="date" id="doc-val" value="${d.validade || ''}"></label><label class="fld"><span>KM atual</span><input type="number" id="doc-km" min="0" value="${esc(d.km)}"></label>`}
      <label class="fld"><span>Status</span><select id="doc-st">${stOps}</select></label>
      <label class="fld"><span>Forma de pagamento</span><select id="doc-pag">${PAGAMENTOS.map(p => `<option ${p === d.pagamento ? 'selected' : ''}>${p}</option>`).join('')}</select></label>
      ${tipo === 'os' ? `<label class="fld spanall"><span>Relato do cliente / problema</span><textarea id="doc-prob" rows="2" placeholder="O que o cliente relatou?">${esc(d.problema)}</textarea></label>
        <label class="fld spanall"><span>Diagnóstico técnico</span><textarea id="doc-diag" rows="2" placeholder="Diagnóstico do mecânico">${esc(d.diagnostico)}</textarea></label>` : ''}
      <div class="sec-t">Serviços e peças</div>
    </div>
    <div id="doc-itens" style="margin-top:12px"></div>
    <div id="doc-totais"></div>
    <label class="fld" style="margin-top:14px"><span>Observações</span><textarea id="doc-obs" rows="2" placeholder="Garantia, condições, observações gerais...">${esc(d.obs)}</textarea></label>
    <datalist id="dl-serv">${SERVICOS.map(s => `<option value="${esc(s[0])}">`).join('')}</datalist>`;
  const rod = `${id ? `<button class="btn ghost" onclick="App.imprimir('${tipo}','${id}')">${ic('print')} Imprimir</button>` : ''}
    <span style="flex:1"></span><button class="btn ghost" onclick="App.fechar()">Cancelar</button>
    <button class="btn primary" onclick="App.salvarDoc()">${ic('check')} Salvar ${tipo === 'os' ? 'OS' : 'orçamento'}</button>`;
  abrirModal(id ? `${cfg.singular} ${numDoc(d.numero)}` : (tipo === 'os' ? 'Nova ordem de serviço' : 'Novo orçamento'), corpo, rod, { tamanho: 'lg', icone: tipo === 'os' ? 'wrench' : 'file' });
  renderItens();
}
function renderItens() {
  const d = state.doc.d, lock = !!d.baixado, dis = lock ? 'disabled' : '';
  const linhas = d.itens.map((it, i) => `<tr>
    <td data-label="Tipo"><span class="badge nodot ${it.tipo === 'peca' ? 'c-purple' : 'c-blue'}">${it.tipo === 'peca' ? 'Peça' : 'Serviço'}</span></td>
    <td data-label="Descrição" style="min-width:240px">${it.tipo === 'peca'
      ? `<select ${dis} onchange="App.itemPeca(${i},this.value)"><option value="">Selecione a peça...</option>${D().pecas.map(p => `<option value="${p.id}" ${p.id === it.pecaId ? 'selected' : ''}>${esc(p.codigo)} — ${esc(p.nome)} (${n2(p.qtd)} em estoque)</option>`).join('')}</select>`
      : `<input list="dl-serv" value="${esc(it.desc)}" ${dis} onchange="App.item(${i},'desc',this.value)" placeholder="Descreva o serviço">`}</td>
    <td data-label="Qtd"><input class="w-qtd" type="number" min="0" step="any" value="${it.qtd}" ${dis} oninput="App.item(${i},'qtd',this.value)"></td>
    <td data-label="Valor unit."><input class="w-val" id="val-${i}" type="number" min="0" step="0.01" value="${it.valor}" ${dis} oninput="App.item(${i},'valor',this.value)"></td>
    <td data-label="Subtotal" class="money" id="sub-${i}">${brl(n2(it.qtd) * n2(it.valor))}</td>
    <td>${lock ? '' : `<button class="icon-btn danger" onclick="App.itemDel(${i})" title="Remover">${ic('trash')}</button>`}</td></tr>`).join('');
  $('#doc-itens').innerHTML = `<div class="itens-box">
    ${d.itens.length ? `<div style="overflow-x:auto"><table class="resp"><thead><tr><th>Tipo</th><th>Descrição</th><th>Qtd</th><th>Valor unit.</th><th>Subtotal</th><th></th></tr></thead><tbody>${linhas}</tbody></table></div>`
      : `<div class="empty" style="padding:26px">Nenhum item adicionado. Inclua serviços e peças abaixo.</div>`}
    ${lock ? '' : `<div class="itens-actions"><button class="btn sm" onclick="App.itemAdd('servico')">${ic('wrench')} Adicionar serviço</button><button class="btn sm" onclick="App.itemAdd('peca')">${ic('box')} Adicionar peça</button></div>`}</div>`;
  renderTotais();
}
function renderTotais() {
  const d = state.doc.d;
  $('#doc-totais').innerHTML = `<div class="totais">
    <div class="tot"><small>Serviços</small><b>${brl(totalItens(d, 'servico'))}</b></div>
    <div class="tot"><small>Peças</small><b>${brl(totalItens(d, 'peca'))}</b></div>
    <div class="tot"><small>Desconto (R$)</small><input type="number" min="0" step="0.01" id="doc-desc" value="${n2(d.desconto) || ''}" placeholder="0,00" ${d.baixado ? 'disabled' : ''} oninput="App.docDesc(this.value)"></div>
    <div class="tot big"><small>Total</small><b id="doc-total">${brl(totalDoc(d))}</b></div></div>`;
}
function atualizarTotal() {
  const d = state.doc.d; const t = $('#doc-totais').querySelectorAll('.tot b');
  t[0].textContent = brl(totalItens(d, 'servico')); t[1].textContent = brl(totalItens(d, 'peca')); $('#doc-total').textContent = brl(totalDoc(d));
}
function salvarDoc() {
  const { tipo, d, id } = state.doc;
  const antes = id ? find(tipo, id) : null;
  d.clienteId = $('#doc-cli').value; d.veiculoId = $('#doc-veic').value; d.mecanicoId = $('#doc-mec').value;
  d.data = $('#doc-data').value || hoje(); d.km = $('#doc-km').value; d.status = $('#doc-st').value; d.pagamento = $('#doc-pag').value; d.obs = $('#doc-obs').value.trim();
  if (tipo === 'os') { d.previsao = $('#doc-prev').value; d.problema = $('#doc-prob').value.trim(); d.diagnostico = $('#doc-diag').value.trim(); }
  else d.validade = $('#doc-val').value;
  const erros = [];
  if (!d.clienteId) erros.push('cliente'); if (!d.veiculoId) erros.push('veículo'); if (tipo === 'os' && !d.mecanicoId) erros.push('mecânico');
  if (erros.length) return toast('Informe: ' + erros.join(', ') + '.', 'red', 'alert');
  d.itens = d.itens.filter(i => (i.tipo === 'peca' ? i.pecaId : i.desc.trim()) && n2(i.qtd) > 0);
  if (!d.itens.length) { renderItens(); return toast('Adicione pelo menos um serviço ou peça válido.', 'red', 'alert'); }
  if (tipo === 'os') {
    const r = aplicarStatusOS(d, antes ? antes.status : null);
    if (r.erro) return toast(r.erro, 'red', 'alert');
    if (FECH.includes(d.status) && !d.dataConclusao) d.dataConclusao = hoje();
  }
  // atualiza km do veículo
  const v = find('veiculos', d.veiculoId); if (v && n2(d.km) > n2(v.km)) v.km = n2(d.km);
  if (id) { const i = D()[tipo].findIndex(x => x.id === id); D()[tipo][i] = d; }
  else { D().seq[DOCS[tipo].seq]++; d.id = uid(); d.numero = D().seq[DOCS[tipo].seq]; d.criadoPor = state.user.nome; D()[tipo].push(d); }
  if (tipo === 'os' && d.contaId) { const c = find('contas', d.contaId); if (c && !c.pago) { c.valor = totalDoc(d); c.forma = d.pagamento; c.descricao = `OS ${numDoc(d.numero)} — ${nomeCli(d.clienteId)}`; } }
  Store.save(); fecharModal(); render();
  toast(`${DOCS[tipo].singular} ${numDoc(d.numero)} salva com sucesso!`);
}
/* Cadastro rápido de cliente / veículo dentro da OS e do orçamento */
function rapido(tipo) {
  const box = $('#doc-rapido'); if (!box) return;
  const cid = $('#doc-cli').value;
  if (tipo === 'veiculo' && !cid) { box.innerHTML = ''; $('#doc-cli').closest('.fld').classList.add('err'); return toast('Selecione (ou cadastre) o cliente primeiro.', 'amber', 'alert'); }
  const cli = cid && find('clientes', cid);
  box.innerHTML = tipo === 'cliente' ? `<div class="rapido"><div class="rapido-h"><b>${ic('user')} Novo cliente</b><button type="button" class="icon-btn" onclick="App.rapidoFechar()">${ic('x')}</button></div>
      <div class="form-grid g3"><label class="fld"><span>Nome <em>*</em></span><input id="rc-nome" placeholder="Nome do cliente"></label>
      <label class="fld"><span>Telefone / WhatsApp <em>*</em></span><input id="rc-tel" data-mask="tel" placeholder="(16) 99999-9999"></label>
      <label class="fld"><span>CPF / CNPJ</span><input id="rc-doc" data-mask="doc"></label></div>
      <div class="rapido-f"><button type="button" class="btn ghost sm" onclick="App.rapidoFechar()">Cancelar</button><button type="button" class="btn primary sm" onclick="App.rapidoSalvar('cliente')">${ic('check')} Salvar cliente</button></div></div>`
    : `<div class="rapido"><div class="rapido-h"><b>${ic('car')} Novo veículo de ${esc(cli.nome)}</b><button type="button" class="icon-btn" onclick="App.rapidoFechar()">${ic('x')}</button></div>
      <div class="form-grid g3"><label class="fld"><span>Placa <em>*</em></span><input id="rv-placa" data-mask="placa" placeholder="ABC1D23"></label>
      <label class="fld"><span>Marca <em>*</em></span><input id="rv-marca" list="dl-marcas" placeholder="Ex.: Chevrolet"><datalist id="dl-marcas">${MARCAS.map(m => `<option value="${m}">`).join('')}</datalist></label>
      <label class="fld"><span>Modelo <em>*</em></span><input id="rv-modelo" placeholder="Ex.: Onix 1.0 LT"></label>
      <label class="fld"><span>Ano</span><input id="rv-ano" type="number" min="1950" placeholder="2020"></label>
      <label class="fld"><span>Cor</span><input id="rv-cor"></label>
      <label class="fld"><span>Quilometragem</span><input id="rv-km" type="number" min="0"></label></div>
      <div class="rapido-f"><button type="button" class="btn ghost sm" onclick="App.rapidoFechar()">Cancelar</button><button type="button" class="btn primary sm" onclick="App.rapidoSalvar('veiculo')">${ic('check')} Salvar veículo</button></div></div>`;
  const f = box.querySelector('input'); f && f.focus();
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function rapidoSalvar(tipo) {
  if (tipo === 'cliente') {
    const nome = $('#rc-nome').value.trim(), tel = $('#rc-tel').value.trim();
    if (!nome || !tel) return toast('Informe nome e telefone do cliente.', 'red', 'alert');
    const c = { id: uid(), nome, telefone: tel, doc: $('#rc-doc').value.trim(), email: '', endereco: '', obs: '', criado: hoje() };
    D().clientes.push(c); Store.save();
    const s = $('#doc-cli'); s.insertAdjacentHTML('beforeend', `<option value="${c.id}">${esc(c.nome)}</option>`); s.value = c.id; s.closest('.fld').classList.remove('err');
    App.docCliente(c.id); toast('Cliente cadastrado! Agora cadastre o veículo.');
    return rapido('veiculo');
  }
  const cid = $('#doc-cli').value, placa = $('#rv-placa').value.trim(), marca = $('#rv-marca').value.trim(), modelo = $('#rv-modelo').value.trim();
  if (!placa || !marca || !modelo) return toast('Informe placa, marca e modelo.', 'red', 'alert');
  if (D().veiculos.some(v => v.placa.toUpperCase() === placa.toUpperCase())) return toast('Já existe um veículo com esta placa.', 'red', 'alert');
  const v = { id: uid(), clienteId: cid, placa, marca, modelo, ano: $('#rv-ano').value, cor: $('#rv-cor').value.trim(), km: n2($('#rv-km').value), combustivel: 'Flex', chassi: '', obs: '', criado: hoje() };
  D().veiculos.push(v); Store.save();
  $('#doc-veic').innerHTML = opcoesVeic(cid, v.id); $('#doc-veic').value = v.id; $('#doc-veic').closest('.fld').classList.remove('err');
  if (v.km) $('#doc-km').value = v.km;
  $('#doc-rapido').innerHTML = ''; toast(`Veículo ${placa} cadastrado e selecionado!`);
}

/* Regras de status: baixa de estoque e lançamento financeiro */
function aplicarStatusOS(o, anterior) {
  const fech = FECH.includes(o.status);
  if (fech && !o.baixado) {
    const precisa = {};
    o.itens.filter(i => i.tipo === 'peca' && i.pecaId).forEach(i => precisa[i.pecaId] = (precisa[i.pecaId] || 0) + n2(i.qtd));
    for (const pid in precisa) { const p = find('pecas', pid); if (!p) return { erro: 'Uma das peças da OS não existe mais no estoque.' };
      if (n2(p.qtd) < precisa[pid]) return { erro: `Estoque insuficiente de "${p.nome}" (disponível: ${n2(p.qtd)}, necessário: ${precisa[pid]}).` }; }
    for (const pid in precisa) { const p = find('pecas', pid); p.qtd = +(n2(p.qtd) - precisa[pid]).toFixed(3); }
    o.baixado = true; o.dataConclusao = o.dataConclusao || hoje();
    if (!o.contaId || !find('contas', o.contaId)) {
      const c = { id: uid(), tipo: 'receber', descricao: `OS ${o.numero ? numDoc(o.numero) : 'nova'} — ${nomeCli(o.clienteId)}`, categoria: 'Serviços', valor: totalDoc(o), vencimento: hoje(), pago: false, forma: o.pagamento, osId: o.id || null, criado: hoje() };
      D().contas.push(c); o.contaId = c.id; o._contaNova = c;
    }
  } else if (!fech && o.baixado) {
    o.itens.filter(i => i.tipo === 'peca' && i.pecaId).forEach(i => { const p = find('pecas', i.pecaId); if (p) p.qtd = +(n2(p.qtd) + n2(i.qtd)).toFixed(3); });
    o.baixado = false; o.dataConclusao = '';
    const c = find('contas', o.contaId);
    if (c && !c.pago) { D().contas = D().contas.filter(x => x.id !== c.id); o.contaId = null; }
    else if (c && c.pago) toast('Atenção: a conta desta OS já foi recebida e foi mantida no financeiro.', 'amber', 'alert');
  }
  return {};
}
function mudarStatusOS(id, st) {
  const o = find('os', id), ant = o.status; o.status = st;
  const r = aplicarStatusOS(o, ant);
  if (r.erro) { o.status = ant; render(); return toast(r.erro, 'red', 'alert'); }
  if (o._contaNova) { o._contaNova.descricao = `OS ${numDoc(o.numero)} — ${nomeCli(o.clienteId)}`; o._contaNova.osId = o.id; delete o._contaNova; }
  if (st === 'Entregue' && !o.dataEntrega) o.dataEntrega = hoje();
  Store.save(); render();
  toast(`OS ${numDoc(o.numero)}: ${st}` + (FECH.includes(st) && !FECH.includes(ant) ? ' · estoque baixado e conta a receber gerada' : ''), FECH.includes(st) ? 'green' : 'blue', FECH.includes(st) ? 'check' : 'refresh');
}
function excluirDoc(tipo, id) {
  const d = find(tipo, id);
  if (tipo === 'os' && d.baixado) return toast('OS concluída não pode ser excluída. Altere o status para "Cancelada" (o estoque será devolvido).', 'amber', 'alert');
  confirmar(`Excluir ${DOCS[tipo].singular.toLowerCase()} ${numDoc(d.numero)}?`, 'Esta ação não poderá ser desfeita.', () => {
    D()[tipo] = D()[tipo].filter(x => x.id !== id); Store.save(); render(); toast('Excluído com sucesso.', 'red', 'trash');
  });
}
function gerarOS(orcId) {
  const o = find('orcamentos', orcId);
  if (!D().mecanicos.some(m => m.status !== 'Inativo')) { toast('Cadastre um mecânico ativo para abrir a OS.', 'amber', 'alert'); return irPara('mecanicos'); }
  D().seq.os++;
  const os = { id: uid(), numero: D().seq.os, clienteId: o.clienteId, veiculoId: o.veiculoId, mecanicoId: o.mecanicoId || '', data: hoje(), status: 'Aberta', itens: JSON.parse(JSON.stringify(o.itens)), desconto: o.desconto, obs: o.obs, km: o.km, problema: '', diagnostico: '', previsao: '', pagamento: o.pagamento || 'PIX', origem: numDoc(o.numero), criadoPor: state.user.nome };
  D().os.push(os); o.status = 'Convertido'; o.osId = os.id;
  Store.save(); state.filtroOS = 'Todas'; irPara('os');
  toast(`OS ${numDoc(os.numero)} gerada a partir do orçamento ${numDoc(o.numero)}!`);
  setTimeout(() => formDoc('os', os.id), 250);
}
function paginaDocs(tipo) {
  const cfg = DOCS[tipo], isOS = tipo === 'os';
  const filtro = isOS ? state.filtroOS : state.filtroOrc;
  const q = (state.busca[tipo] || '').toLowerCase().trim();
  const todos = D()[tipo];
  let rows = todos.filter(d => (filtro === 'Todas' || filtro === 'Todos' || d.status === filtro || (filtro === 'Abertas' && ABERTAS.includes(d.status))));
  if (q) rows = rows.filter(d => [numDoc(d.numero), d.numero, nomeCli(d.clienteId), placa(d.veiculoId), veicTxt(d.veiculoId)].join(' ').toLowerCase().includes(q));
  rows.sort((a, b) => b.numero - a.numero);
  const cards = Object.keys(cfg.st).map(s => `<div class="st-card ${cfg.st[s]} ${filtro === s ? 'on' : ''}" onclick="App.filtrar('${tipo}','${s}')"><b>${todos.filter(d => d.status === s).length}</b><small>${s}</small></div>`).join('');
  const tabela = !todos.length ? vazio(isOS ? 'wrench' : 'file', `Nenhum${isOS ? 'a ordem de serviço' : ' orçamento'} ainda`, isOS ? 'Abra a primeira OS para começar.' : 'Crie um orçamento e converta em OS com um clique.', `<button class="btn primary" onclick="App.novoDoc('${tipo}')">${ic('plus')} ${isOS ? 'Nova OS' : 'Novo orçamento'}</button>`)
    : !rows.length ? vazio('search', 'Nada encontrado', 'Ajuste os filtros ou a busca.')
    : `<div class="tbl-wrap"><table class="resp"><thead><tr><th>Nº</th><th>Cliente / Veículo</th>${isOS ? '<th>Mecânico</th>' : ''}<th>Data</th><th>Total</th><th>Status</th><th class="r">Ações</th></tr></thead><tbody>
      ${rows.map(d => `<tr>
        <td class="first"><b style="color:var(--acc2)">${numDoc(d.numero)}</b></td>
        <td data-label="Cliente"><div class="cell-main">${avatar(nomeCli(d.clienteId))}<div><b>${esc(nomeCli(d.clienteId))}</b><small>${esc(veicTxt(d.veiculoId))} · ${esc(placa(d.veiculoId))}</small></div></div></td>
        ${isOS ? `<td data-label="Mecânico">${esc((find('mecanicos', d.mecanicoId) || {}).nome || '—')}</td>` : ''}
        <td data-label="Data">${fdata(d.data)}${!isOS && d.validade ? `<small class="d">${d.validade < hoje() && d.status === 'Pendente' ? '<span style="color:#f87171">Vencido</span>' : 'Válido até ' + fdata(d.validade)}</small>` : ''}${isOS && d.previsao && ABERTAS.includes(d.status) ? `<small class="d">Previsão ${fdata(d.previsao)}</small>` : ''}</td>
        <td data-label="Total" class="money">${brl(totalDoc(d))}</td>
        <td data-label="Status">${isOS ? `<select class="st-sel ${ST_OS[d.status]}" onchange="App.mudarStatus('${d.id}',this.value)">${Object.keys(ST_OS).map(s => `<option ${s === d.status ? 'selected' : ''}>${s}</option>`).join('')}</select>` : `<span class="badge ${ST_ORC[d.status]}">${d.status}</span>`}</td>
        <td data-label="Ações"><div class="acts-row">
          ${!isOS && d.status !== 'Convertido' && d.status !== 'Recusado' ? `<button class="btn sm success" onclick="App.gerarOS('${d.id}')" title="Aprovar e gerar OS">${ic('refresh')} Gerar OS</button>` : ''}
          <button class="icon-btn" title="Imprimir" onclick="App.imprimir('${tipo}','${d.id}')">${ic('print')}</button>
          <button class="icon-btn" title="Abrir / editar" onclick="App.editarDoc('${tipo}','${d.id}')">${ic('edit')}</button>
          <button class="icon-btn danger" title="Excluir" onclick="App.excluirDoc('${tipo}','${d.id}')">${ic('trash')}</button></div></td></tr>`).join('')}
    </tbody></table></div>`;
  const chipTodos = isOS ? ['Todas', 'Abertas'] : ['Todos'];
  return cabecalho(cfg.titulo, isOS ? 'Acompanhe cada serviço do recebimento à entrega' : 'Monte orçamentos de serviços e peças e converta em OS',
      `<button class="btn primary" onclick="App.novoDoc('${tipo}')">${ic('plus')} ${isOS ? 'Nova OS' : 'Novo orçamento'}</button>`) +
    `<div class="st-cards">${cards}</div>
    <div class="card"><div class="toolbar"><div class="search">${ic('search')}<input placeholder="Buscar por nº, cliente ou placa..." value="${esc(state.busca[tipo] || '')}" onchange="App.buscarDoc('${tipo}',this.value)" onkeyup="if(event.key==='Enter')this.blur()"></div>
      <div class="chips">${chipTodos.map(c => `<button class="chip ${filtro === c ? 'on' : ''}" onclick="App.filtrar('${tipo}','${c}')">${c}</button>`).join('')}</div></div>${tabela}</div>`;
}
PAGES.os = () => paginaDocs('os');
PAGES.orcamentos = () => paginaDocs('orcamentos');

/* ---------------------- Impressão ---------------------- */
function imprimirHTML(html) {
  $('#print-area').innerHTML = html; document.body.classList.add('printing');
  setTimeout(() => { try { window.print(); } catch (e) { toast('Impressão indisponível neste navegador.', 'red', 'alert'); } }, 80);
}
window.addEventListener('afterprint', () => document.body.classList.remove('printing'));
function cabImpressao(titulo, num, data) {
  const of = D().oficina;
  return `<div class="pr-h"><div style="display:flex;gap:14px;align-items:center"><img src="img/logo256.png" style="width:70px;height:70px" alt=""><div><h1>${esc(of.nome)}</h1><div>${of.cnpj ? 'CNPJ ' + esc(of.cnpj) + ' · ' : ''}${esc(of.telefone || '')}</div><div>${esc(of.endereco || '')}</div><div>${esc(of.email || '')}</div></div></div>
    <div class="num">${titulo}<b>${num || ''}</b>${data ? 'Data: ' + data : ''}</div></div>`;
}
function imprimirDoc(tipo, id) {
  const d = find(tipo, id), c = find('clientes', d.clienteId) || {}, v = find('veiculos', d.veiculoId) || {}, m = find('mecanicos', d.mecanicoId);
  const isOS = tipo === 'os';
  imprimirHTML(`<div class="pr">${cabImpressao(isOS ? 'ORDEM DE SERVIÇO' : 'ORÇAMENTO', numDoc(d.numero), fdata(d.data))}
    <div class="pr-box"><div><h4>Cliente</h4><b>${esc(c.nome)}</b><br>${esc(c.doc || '')}<br>${esc(c.telefone || '')} ${c.email ? '· ' + esc(c.email) : ''}<br>${esc(c.endereco || '')}</div>
      <div><h4>Veículo</h4><b>${esc(v.marca)} ${esc(v.modelo)}</b> ${esc(v.ano || '')}<br>Placa: <b>${esc(v.placa)}</b> · Cor: ${esc(v.cor || '—')}<br>KM: ${d.km ? Number(d.km).toLocaleString('pt-BR') : '—'} · ${esc(v.combustivel || '')}<br>${m ? 'Mecânico: ' + esc(m.nome) : ''}</div></div>
    ${isOS && d.problema ? `<div class="note"><b>Relato do cliente:</b> ${esc(d.problema)}</div>` : ''}
    ${isOS && d.diagnostico ? `<div class="note"><b>Diagnóstico:</b> ${esc(d.diagnostico)}</div>` : ''}
    <table><thead><tr><th>Tipo</th><th>Descrição</th><th>Qtd</th><th>Valor unit.</th><th>Subtotal</th></tr></thead><tbody>
      ${d.itens.map(i => `<tr><td>${i.tipo === 'peca' ? 'Peça' : 'Serviço'}</td><td>${esc(i.desc)}</td><td>${n2(i.qtd)}</td><td>${brl(i.valor)}</td><td>${brl(n2(i.qtd) * n2(i.valor))}</td></tr>`).join('')}</tbody></table>
    <div class="tot-p"><div><span>Serviços</span><span>${brl(totalItens(d, 'servico'))}</span></div><div><span>Peças</span><span>${brl(totalItens(d, 'peca'))}</span></div>
      ${n2(d.desconto) ? `<div><span>Desconto</span><span>- ${brl(d.desconto)}</span></div>` : ''}<div class="g"><span>TOTAL</span><span>${brl(totalDoc(d))}</span></div><div><span>Pagamento</span><span>${esc(d.pagamento || '')}</span></div></div>
    ${d.obs ? `<div class="note"><b>Observações:</b> ${esc(d.obs)}</div>` : ''}
    ${!isOS ? `<div class="note">Orçamento válido até <b>${fdata(d.validade)}</b>. Valores sujeitos a alteração após desmontagem e diagnóstico.</div>` : `<div class="note">Status: <b>${esc(d.status)}</b>${d.previsao ? ' · Previsão de entrega: ' + fdata(d.previsao) : ''}${d.dataConclusao ? ' · Concluída em ' + fdata(d.dataConclusao) : ''}. Garantia de 90 dias para serviços conforme CDC.</div>`}
    <div class="ass"><div>${esc(D().oficina.nome)}</div><div>${esc(c.nome)}<br><small>Cliente</small></div></div>
    <div class="foot">Documento gerado pelo sistema da JC Centro Automotivo em ${new Date().toLocaleString('pt-BR')}</div></div>`);
}

/* ---------------------- Histórico de manutenção ---------------------- */
PAGES.historico = () => {
  const q = state.histBusca.toLowerCase().trim();
  const vs = D().veiculos.filter(v => !q || [v.placa, v.marca, v.modelo, nomeCli(v.clienteId)].join(' ').toLowerCase().includes(q));
  const sel = state.histVeic && find('veiculos', state.histVeic);
  let det = '';
  if (sel) {
    const oss = D().os.filter(o => o.veiculoId === sel.id).sort((a, b) => b.data.localeCompare(a.data));
    const concl = oss.filter(o => FECH.includes(o.status));
    det = `<div class="card mt" id="hist-det"><div class="card-h"><div class="veh-head">${plateHTML(sel.placa)}<div><h3 style="font-size:20px">${esc(sel.marca)} ${esc(sel.modelo)} ${esc(sel.ano || '')}</h3><span class="muted">${esc(nomeCli(sel.clienteId))} · ${esc(sel.cor || '')} · ${esc(sel.combustivel || '')}</span></div></div>
        <div class="acts-row"><button class="btn sm" onclick="App.novoDocVeic('${sel.id}')">${ic('plus')} Nova OS</button><button class="btn sm ghost" onclick="App.histSel(null)">${ic('x')} Fechar</button></div></div>
      <div class="stat-row"><div class="stat"><small>Visitas</small><b>${oss.length}</b></div><div class="stat"><small>Total gasto</small><b>${brl(soma(concl, totalDoc))}</b></div>
        <div class="stat"><small>Última visita</small><b>${oss[0] ? fdata(oss[0].data) : '—'}</b></div><div class="stat"><small>KM atual</small><b>${sel.km ? Number(sel.km).toLocaleString('pt-BR') : '—'}</b></div></div>
      <div class="timeline mt">${oss.length ? oss.map(o => `<div class="tl"><div class="tl-h"><div><b style="color:var(--acc2)">OS ${numDoc(o.numero)}</b> · ${fdata(o.data)} ${o.km ? `· ${Number(o.km).toLocaleString('pt-BR')} km` : ''}<small class="d">Mecânico: ${esc((find('mecanicos', o.mecanicoId) || {}).nome || '—')}${o.dataConclusao ? ' · concluída em ' + fdata(o.dataConclusao) : ''}</small></div>
          <div style="text-align:right"><span class="badge ${ST_OS[o.status]}">${o.status}</span><div style="font-weight:700;margin-top:6px">${brl(totalDoc(o))}</div></div></div>
          ${o.problema ? `<div class="muted" style="font-size:13.5px">Relato: ${esc(o.problema)}</div>` : ''}${o.diagnostico ? `<div class="muted" style="font-size:13.5px">Diagnóstico: ${esc(o.diagnostico)}</div>` : ''}
          <ul>${o.itens.map(i => `<li><span>${i.tipo === 'peca' ? '🔩' : '🔧'} ${esc(i.desc)} ${n2(i.qtd) !== 1 ? `<span class="muted">× ${n2(i.qtd)}</span>` : ''}</span><span>${brl(n2(i.qtd) * n2(i.valor))}</span></li>`).join('')}</ul>
          <div class="acts-row" style="margin-top:10px"><button class="btn sm ghost" onclick="App.imprimir('os','${o.id}')">${ic('print')} Imprimir</button><button class="btn sm ghost" onclick="App.editarDoc('os','${o.id}')">${ic('edit')} Abrir</button></div></div>`).join('')
        : vazio('clock', 'Sem manutenções registradas', 'Este veículo ainda não passou pela oficina.')}</div></div>`;
  }
  return cabecalho('Histórico de manutenção', 'Consulte tudo o que já foi feito em cada veículo') +
    `<div class="card"><div class="toolbar"><div class="search">${ic('search')}<input placeholder="Buscar placa, modelo ou cliente..." value="${esc(state.histBusca)}" onchange="App.histBuscar(this.value)" onkeyup="if(event.key==='Enter')this.blur()"></div><span class="muted">${vs.length} veículo(s)</span></div>
    ${!D().veiculos.length ? vazio('car', 'Nenhum veículo cadastrado', 'Cadastre veículos para acompanhar o histórico.', `<button class="btn primary" onclick="App.form('veiculos')">${ic('plus')} Cadastrar veículo</button>`) :
      `<div class="veh-grid">${vs.map(v => { const n = D().os.filter(o => o.veiculoId === v.id).length; return `<div class="veh ${state.histVeic === v.id ? 'on' : ''}" onclick="App.histSel('${v.id}')">
        <div style="display:flex;justify-content:space-between;align-items:center">${plateHTML(v.placa)}<span class="badge c-orange">${n} OS</span></div>
        <div><b>${esc(v.marca)} ${esc(v.modelo)}</b><small class="d">${esc(nomeCli(v.clienteId))}</small></div></div>`; }).join('')}</div>`}</div>${det}`;
};

/* ---------------------- Financeiro (contas) ---------------------- */
PAGES.financeiro = () => {
  const tab = state.finTab, f = state.finFiltro, cs = D().contas;
  const mes = mesKey(hoje());
  const aRec = soma(cs.filter(c => c.tipo === 'receber' && !c.pago), c => c.valor);
  const aPag = soma(cs.filter(c => c.tipo === 'pagar' && !c.pago), c => c.valor);
  const recMes = soma(cs.filter(c => c.tipo === 'receber' && c.pago && mesKey(c.dataPagamento) === mes), c => c.valor);
  const pagMes = soma(cs.filter(c => c.tipo === 'pagar' && c.pago && mesKey(c.dataPagamento) === mes), c => c.valor);
  let rows = cs.filter(c => c.tipo === tab);
  if (f === 'pendentes') rows = rows.filter(c => !c.pago); if (f === 'pagas') rows = rows.filter(c => c.pago); if (f === 'vencidas') rows = rows.filter(c => !c.pago && c.vencimento < hoje());
  rows.sort((a, b) => (a.pago - b.pago) || (a.pago ? b.dataPagamento.localeCompare(a.dataPagamento) : a.vencimento.localeCompare(b.vencimento)));
  return cabecalho('Contas', 'Contas a receber e a pagar da oficina', `<button class="btn primary" onclick="App.formConta()">${ic('plus')} Nova conta</button>`) +
    `<div class="kpis">${kpi('A receber (pendente)', brl(aRec), 'trend', 'c-green', cs.filter(c => c.tipo === 'receber' && !c.pago).length + ' conta(s)')}
      ${kpi('A pagar (pendente)', brl(aPag), 'down', 'c-red', cs.filter(c => c.tipo === 'pagar' && !c.pago && c.vencimento < hoje()).length + ' vencida(s)')}
      ${kpi('Recebido no mês', brl(recMes), 'dollar', 'c-blue', 'Pago no mês: ' + brl(pagMes))}
      ${kpi('Saldo do mês', brl(recMes - pagMes), 'wallet', recMes - pagMes >= 0 ? 'c-teal' : 'c-red', 'Recebido − pago')}</div>
    <div class="card"><div class="toolbar"><div class="tabs"><button class="${tab === 'receber' ? 'on' : ''}" onclick="App.finTab('receber')">${ic('trend')} A receber</button><button class="${tab === 'pagar' ? 'on' : ''}" onclick="App.finTab('pagar')">${ic('down')} A pagar</button></div>
      <div class="chips">${[['todas', 'Todas'], ['pendentes', 'Pendentes'], ['vencidas', 'Vencidas'], ['pagas', 'Pagas']].map(([k, l]) => `<button class="chip ${f === k ? 'on' : ''}" onclick="App.finFiltro('${k}')">${l}</button>`).join('')}</div></div>
    ${!rows.length ? vazio('wallet', 'Nenhuma conta aqui', tab === 'receber' ? 'Contas a receber são geradas automaticamente ao concluir uma OS.' : 'Lance aluguel, fornecedores, salários e outras despesas.', `<button class="btn" onclick="App.formConta()">${ic('plus')} Lançar conta</button>`) :
    `<div class="tbl-wrap"><table class="resp"><thead><tr><th>Descrição</th><th>Categoria</th><th>Vencimento</th><th>Valor</th><th>Situação</th><th class="r">Ações</th></tr></thead><tbody>
      ${rows.map(c => { const [s, cor] = statusConta(c); return `<tr><td class="first"><b>${esc(c.descricao)}</b><small class="d">${esc(c.forma || '')}${c.pago ? ' · pago em ' + fdata(c.dataPagamento) : ''}</small></td>
        <td data-label="Categoria"><span class="badge nodot c-gray">${esc(c.categoria || '—')}</span></td><td data-label="Vencimento">${fdata(c.vencimento)}</td>
        <td data-label="Valor" class="money" style="color:${tab === 'receber' ? '#86efac' : '#fca5a5'}">${brl(c.valor)}</td><td data-label="Situação"><span class="badge ${cor}">${s}</span></td>
        <td data-label="Ações"><div class="acts-row">${c.pago ? `<button class="btn sm ghost" onclick="App.baixar('${c.id}',false)" title="Estornar">${ic('refresh')} Estornar</button>` : `<button class="btn sm success" onclick="App.baixar('${c.id}',true)">${ic('check')} ${tab === 'receber' ? 'Receber' : 'Pagar'}</button>`}
          <button class="icon-btn" onclick="App.formConta('${c.id}')" title="Editar">${ic('edit')}</button><button class="icon-btn danger" onclick="App.excluirConta('${c.id}')" title="Excluir">${ic('trash')}</button></div></td></tr>`; }).join('')}
    </tbody></table></div>`}</div>`;
};
function formConta(id) {
  const c = id ? find('contas', id) : { tipo: state.finTab, vencimento: hoje(), pago: false, forma: 'PIX', categoria: '' };
  abrirModal(id ? 'Editar conta' : 'Nova conta', `<div class="form-grid">
    <label class="fld"><span>Tipo</span><select id="c-tipo" onchange="App.catConta(this.value)"><option value="receber" ${c.tipo === 'receber' ? 'selected' : ''}>A receber</option><option value="pagar" ${c.tipo === 'pagar' ? 'selected' : ''}>A pagar</option></select></label>
    <label class="fld"><span>Categoria</span><select id="c-cat">${(c.tipo === 'pagar' ? CAT_PAG : CAT_REC).map(x => `<option ${x === c.categoria ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <label class="fld span2"><span>Descrição <em>*</em></span><input id="c-desc" value="${esc(c.descricao || '')}" placeholder="Ex.: Aluguel do galpão"></label>
    <label class="fld"><span>Valor (R$) <em>*</em></span><input id="c-valor" type="number" step="0.01" min="0" value="${c.valor ?? ''}"></label>
    <label class="fld"><span>Vencimento</span><input id="c-venc" type="date" value="${c.vencimento}"></label>
    <label class="fld"><span>Forma de pagamento</span><select id="c-forma">${PAGAMENTOS.map(p => `<option ${p === c.forma ? 'selected' : ''}>${p}</option>`).join('')}</select></label>
    <label class="fld"><span>Situação</span><select id="c-pago"><option value="0">Pendente</option><option value="1" ${c.pago ? 'selected' : ''}>Pago / recebido</option></select></label>
    ${!id ? `<label class="fld"><span>Repetir mensalmente</span><select id="c-rep">${[1, 2, 3, 6, 12].map(n => `<option value="${n}">${n === 1 ? 'Não repetir' : n + ' meses'}</option>`).join('')}</select></label>` : ''}
  </div>`, `<button class="btn ghost" onclick="App.fechar()">Cancelar</button><button class="btn primary" onclick="App.salvarConta('${id || ''}')">${ic('check')} Salvar</button>`, { icone: 'wallet' });
}
function salvarConta(id) {
  const desc = $('#c-desc').value.trim(), valor = n2($('#c-valor').value);
  if (!desc || valor <= 0) return toast('Informe descrição e valor maior que zero.', 'red', 'alert');
  const pago = $('#c-pago').value === '1';
  const dados = { tipo: $('#c-tipo').value, categoria: $('#c-cat').value, descricao: desc, valor, vencimento: $('#c-venc').value || hoje(), forma: $('#c-forma').value, pago };
  if (id) { const c = find('contas', id); if (pago && !c.pago) dados.dataPagamento = hoje(); if (!pago) dados.dataPagamento = ''; Object.assign(c, dados); }
  else { const rep = +($('#c-rep') ? $('#c-rep').value : 1);
    for (let i = 0; i < rep; i++) { const dt = new Date(dados.vencimento + 'T12:00:00'); dt.setMonth(dt.getMonth() + i);
      D().contas.push({ id: uid(), ...dados, descricao: rep > 1 ? `${desc} (${i + 1}/${rep})` : desc, vencimento: dt.toISOString().slice(0, 10), pago: i === 0 && pago, dataPagamento: i === 0 && pago ? hoje() : '', criado: hoje() }); } }
  state.finTab = dados.tipo; Store.save(); fecharModal(); render(); toast('Conta salva com sucesso!');
}
function baixarConta(id, pago) {
  const c = find('contas', id); c.pago = pago; c.dataPagamento = pago ? hoje() : '';
  Store.save(); render(); toast(pago ? (c.tipo === 'receber' ? 'Recebimento registrado!' : 'Pagamento registrado!') : 'Baixa estornada.', pago ? 'green' : 'amber', pago ? 'check' : 'refresh');
}
function excluirConta(id) {
  const c = find('contas', id);
  confirmar('Excluir conta?', `"${esc(c.descricao)}" — ${brl(c.valor)}`, () => {
    D().os.forEach(o => { if (o.contaId === id) o.contaId = null; });
    D().contas = D().contas.filter(x => x.id !== id); Store.save(); render(); toast('Conta excluída.', 'red', 'trash');
  });
}

/* ---------------------- Relatórios ---------------------- */
function dadosRelatorio() {
  const de = state.rel.de || inicioMes(), ate = state.rel.ate || hoje();
  const dentro = s => s && s >= de && s <= ate;
  const os = D().os.filter(o => FECH.includes(o.status) && dentro(o.dataConclusao));
  const fat = soma(os, totalDoc), serv = soma(os, o => totalItens(o, 'servico')), pec = soma(os, o => totalItens(o, 'peca'));
  const custoPecas = soma(os, o => soma(o.itens.filter(i => i.tipo === 'peca'), i => n2(i.qtd) * n2((find('pecas', i.pecaId) || {}).custo)));
  const rec = soma(D().contas.filter(c => c.tipo === 'receber' && c.pago && dentro(c.dataPagamento)), c => c.valor);
  const desp = soma(D().contas.filter(c => c.tipo === 'pagar' && c.pago && dentro(c.dataPagamento)), c => c.valor);
  const porMec = D().mecanicos.map(m => { const mo = os.filter(o => o.mecanicoId === m.id); const sv = soma(mo, o => totalItens(o, 'servico'));
    return { nome: m.nome, n: mo.length, serv: sv, total: soma(mo, totalDoc), com: sv * n2(m.comissao) / 100, pct: n2(m.comissao) }; }).filter(x => x.n).sort((a, b) => b.total - a.total);
  const agg = (tipo, key) => { const m = {}; os.forEach(o => o.itens.filter(i => i.tipo === tipo).forEach(i => { const k = key(i); m[k] = m[k] || { nome: i.desc, q: 0, v: 0 }; m[k].q += n2(i.qtd); m[k].v += n2(i.qtd) * n2(i.valor); })); return Object.values(m).sort((a, b) => b.v - a.v).slice(0, 8); };
  const topPecas = agg('peca', i => i.pecaId), topServ = agg('servico', i => i.desc.trim().toLowerCase());
  const cli = {}; os.forEach(o => { cli[o.clienteId] = cli[o.clienteId] || { nome: nomeCli(o.clienteId), n: 0, v: 0 }; cli[o.clienteId].n++; cli[o.clienteId].v += totalDoc(o); });
  const topCli = Object.values(cli).sort((a, b) => b.v - a.v).slice(0, 6);
  const meses = []; { let d = new Date(de.slice(0, 7) + '-01T12:00:00'); const fim = ate.slice(0, 7); while (meses.length < 24) { const k = d.toISOString().slice(0, 7); meses.push(k); if (k >= fim) break; d.setMonth(d.getMonth() + 1); } }
  return { de, ate, os, fat, serv, pec, custoPecas, rec, desp, porMec, topPecas, topServ, topCli, meses };
}
PAGES.relatorios = () => {
  const r = dadosRelatorio();
  const fatM = r.meses.map(k => soma(r.os.filter(o => mesKey(o.dataConclusao) === k), totalDoc));
  const despM = r.meses.map(k => soma(D().contas.filter(c => c.tipo === 'pagar' && c.pago && mesKey(c.dataPagamento) === k && c.dataPagamento >= r.de && c.dataPagamento <= r.ate), c => c.valor));
  const barras = (lista, cor) => { const mx = Math.max(1, ...lista.map(x => x.v)); return lista.length ? lista.map(x => `<div class="hbar"><span class="hb-l" title="${esc(x.nome)}">${esc(x.nome)}</span><div class="bar ${cor}"><i style="width:${x.v / mx * 100}%"></i></div><span class="hb-v">${brl(x.v)}<small class="d">${x.q ?? x.n}${x.q !== undefined ? ' un.' : ' OS'}</small></span></div>`).join('') : '<p class="muted">Sem dados no período.</p>'; };
  return cabecalho('Relatórios', 'Desempenho da oficina no período selecionado', `<button class="btn" onclick="App.exportarCSV()">${ic('download')} Exportar CSV</button><button class="btn primary" onclick="App.imprimirRel()">${ic('print')} Imprimir</button>`) +
    `<div class="card" style="margin-bottom:18px"><div class="toolbar" style="margin:0">
      <label class="fld" style="max-width:180px"><span>De</span><input type="date" value="${r.de}" onchange="App.relPeriodo('de',this.value)"></label>
      <label class="fld" style="max-width:180px"><span>Até</span><input type="date" value="${r.ate}" onchange="App.relPeriodo('ate',this.value)"></label>
      <div class="chips" style="align-self:flex-end">${[['mes', 'Este mês'], ['30', 'Últimos 30 dias'], ['90', '3 meses'], ['ano', 'Este ano']].map(([k, l]) => `<button class="chip" onclick="App.relAtalho('${k}')">${l}</button>`).join('')}</div></div></div>
    <div class="kpis">${kpi('Faturamento (OS concluídas)', brl(r.fat), 'dollar', 'c-green', `${r.os.length} OS · ticket médio ${brl(r.os.length ? r.fat / r.os.length : 0)}`)}
      ${kpi('Mão de obra', brl(r.serv), 'wrench', 'c-orange', 'Peças vendidas: ' + brl(r.pec))}
      ${kpi('Lucro bruto em peças', brl(r.pec - r.custoPecas), 'box', 'c-purple', 'Custo das peças: ' + brl(r.custoPecas))}
      ${kpi('Resultado de caixa', brl(r.rec - r.desp), 'wallet', r.rec - r.desp >= 0 ? 'c-teal' : 'c-red', `Recebido ${brl(r.rec)} · pago ${brl(r.desp)}`)}</div>
    <div class="card"><div class="card-h"><h3>${ic('chart')} Faturamento x Despesas por mês</h3><div class="legend"><span><i style="background:#ff8a1f"></i>Faturamento</span><span><i style="background:#ef4444"></i>Despesas pagas</span></div></div>
      ${grafico('ch-rel', r.meses.map(nomeMes), [{ cor: '#ff8a1f', vals: fatM }, { cor: '#ef4444', vals: despM }])}</div>
    <div class="grid2e mt">
      <div class="card"><div class="card-h"><h3>${ic('wrench')} Serviços mais realizados</h3></div>${barras(r.topServ, 'c-orange')}</div>
      <div class="card"><div class="card-h"><h3>${ic('box')} Peças mais vendidas</h3></div>${barras(r.topPecas, 'c-purple')}</div>
    </div>
    <div class="grid2e mt">
      <div class="card"><div class="card-h"><h3>${ic('hardhat')} Produtividade e comissões</h3></div>
        ${r.porMec.length ? `<div class="tbl-wrap"><table class="resp"><thead><tr><th>Mecânico</th><th>OS</th><th>Mão de obra</th><th>Comissão</th></tr></thead><tbody>
          ${r.porMec.map(m => `<tr><td class="first"><div class="cell-main">${avatar(m.nome)}<b>${esc(m.nome)}</b></div></td><td data-label="OS">${m.n}</td><td data-label="Mão de obra" class="money">${brl(m.serv)}</td><td data-label="Comissão" class="money" style="color:#86efac">${brl(m.com)} <small class="d">${m.pct}%</small></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Sem OS concluídas no período.</p>'}</div>
      <div class="card"><div class="card-h"><h3>${ic('users')} Melhores clientes</h3></div>${barras(r.topCli, 'c-blue')}</div>
    </div>`;
};
function relAtalho(k) {
  const h = hoje();
  if (k === 'mes') { state.rel.de = inicioMes(); state.rel.ate = h; }
  if (k === '30') { state.rel.de = addDias(h, -30); state.rel.ate = h; }
  if (k === '90') { state.rel.de = addDias(h, -90); state.rel.ate = h; }
  if (k === 'ano') { state.rel.de = h.slice(0, 4) + '-01-01'; state.rel.ate = h; }
  render();
}
function baixarArquivo(nome, conteudo, tipo) {
  const blob = new Blob([conteudo], { type: tipo }); const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nome; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function exportarCSV() {
  const r = dadosRelatorio(); const q = s => `"${String(s ?? '').replace(/"/g, '""')}"`;
  const lin = [['OS', 'Abertura', 'Conclusão', 'Cliente', 'Placa', 'Veículo', 'Mecânico', 'Serviços', 'Peças', 'Desconto', 'Total', 'Pagamento', 'Status'].map(q).join(';')];
  r.os.forEach(o => lin.push([numDoc(o.numero), fdata(o.data), fdata(o.dataConclusao), nomeCli(o.clienteId), placa(o.veiculoId), veicTxt(o.veiculoId), (find('mecanicos', o.mecanicoId) || {}).nome, totalItens(o, 'servico').toFixed(2).replace('.', ','), totalItens(o, 'peca').toFixed(2).replace('.', ','), n2(o.desconto).toFixed(2).replace('.', ','), totalDoc(o).toFixed(2).replace('.', ','), o.pagamento, o.status].map(q).join(';')));
  baixarArquivo(`relatorio_os_${r.de}_a_${r.ate}.csv`, '﻿' + lin.join('\n'), 'text/csv;charset=utf-8');
  toast('Relatório exportado (abre no Excel).', 'blue', 'download');
}
function imprimirRel() {
  const r = dadosRelatorio();
  const tab = (cab, linhas) => `<table><thead><tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${linhas.join('') || `<tr><td colspan="${cab.length}">Sem dados</td></tr>`}</tbody></table>`;
  imprimirHTML(`<div class="pr">${cabImpressao('RELATÓRIO GERENCIAL', '', `${fdata(r.de)} a ${fdata(r.ate)}`)}
    <div class="pr-box"><div><h4>Faturamento</h4><b style="font-size:18px">${brl(r.fat)}</b><br>${r.os.length} OS concluídas · ticket médio ${brl(r.os.length ? r.fat / r.os.length : 0)}<br>Mão de obra ${brl(r.serv)} · Peças ${brl(r.pec)}</div>
    <div><h4>Caixa</h4>Recebido: <b>${brl(r.rec)}</b><br>Pago: <b>${brl(r.desp)}</b><br>Resultado: <b>${brl(r.rec - r.desp)}</b><br>Lucro bruto em peças: ${brl(r.pec - r.custoPecas)}</div></div>
    <h3>Mecânicos</h3>${tab(['Mecânico', 'OS', 'Mão de obra', 'Comissão'], r.porMec.map(m => `<tr><td>${esc(m.nome)}</td><td>${m.n}</td><td>${brl(m.serv)}</td><td>${brl(m.com)}</td></tr>`))}
    <h3>Serviços mais realizados</h3>${tab(['Serviço', 'Qtd', 'Valor'], r.topServ.map(s => `<tr><td>${esc(s.nome)}</td><td>${s.q}</td><td>${brl(s.v)}</td></tr>`))}
    <h3>Peças mais vendidas</h3>${tab(['Peça', 'Qtd', 'Valor'], r.topPecas.map(s => `<tr><td>${esc(s.nome)}</td><td>${s.q}</td><td>${brl(s.v)}</td></tr>`))}
    <h3>Ordens de serviço concluídas</h3>${tab(['OS', 'Conclusão', 'Cliente', 'Placa', 'Total'], r.os.map(o => `<tr><td>${numDoc(o.numero)}</td><td>${fdata(o.dataConclusao)}</td><td>${esc(nomeCli(o.clienteId))}</td><td>${esc(placa(o.veiculoId))}</td><td>${brl(totalDoc(o))}</td></tr>`))}
    <div class="foot">Gerado pelo sistema da JC Centro Automotivo em ${new Date().toLocaleString('pt-BR')} por ${esc(state.user.nome)}</div></div>`);
}

/* ---------------------- Configurações ---------------------- */
PAGES.config = () => {
  const of = D().oficina, adm = state.user.perfil === 'Administrador', a = Auth.get();
  let usado = 0; try { usado = (localStorage.getItem(Store.key) || '').length; } catch (e) {}
  const zip = abertoDoZip();
  const cardSalvar = `<div class="card" style="margin-bottom:18px"><div class="card-h"><h3>${ic('database')} Salvamento dos dados</h3><span class="badge" style="--c:34,197,94">Automático</span></div>
    ${zip ? `<div class="notice warn">${ic('alert')}<div><b>Atenção:</b> parece que o sistema foi aberto de dentro do arquivo .zip ou de uma pasta temporária. Extraia a pasta para um local fixo (ex.: Documentos ou Área de Trabalho) e abra o index.html de lá, senão os dados podem se perder.</div></div>` : ''}
    <div class="salv-grid">
      <div class="salv ok"><span class="salv-ic">${ic('check')}</span><div><b>1. Navegador</b><small>Cada cadastro é salvo na hora. Continua salvo ao fechar o sistema e desligar o computador.</small></div></div>
      <div class="salv ${IDB.db ? 'ok' : 'off'}"><span class="salv-ic">${ic(IDB.db ? 'check' : 'x')}</span><div><b>2. Cópia de segurança interna</b><small>${IDB.db ? 'Ativa. Se uma cópia falhar, o sistema recupera pela outra.' : 'Indisponível neste navegador.'}</small></div></div>
      <div class="salv ${Arquivo.ok ? 'ok' : Arquivo.handle ? 'warn' : 'off'}"><span class="salv-ic">${ic(Arquivo.ok ? 'check' : Arquivo.handle ? 'alert' : 'download')}</span><div><b>3. Arquivo no computador</b><small>${!Arquivo.suportado ? 'Disponível no Google Chrome ou Microsoft Edge. Neste navegador use o botão de backup abaixo.' : Arquivo.ok ? `Ativo: <b>${esc(Arquivo.handle.name)}</b>${Arquivo.ultimo ? ' · gravado em ' + esc(Arquivo.ultimo) : ''}` : Arquivo.handle ? `Arquivo <b>${esc(Arquivo.handle.name)}</b> aguardando permissão. Clique em "Reativar".` : 'Recomendado: grava tudo automaticamente em um arquivo seu, que sobrevive até à limpeza do navegador.'}</small></div></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
      ${Arquivo.suportado ? (Arquivo.ok ? `<button class="btn" onclick="Arquivo.escolher()">${ic('refresh')} Trocar arquivo</button><button class="btn ghost" onclick="Arquivo.desativar()">${ic('x')} Desativar</button>`
        : Arquivo.handle ? `<button class="btn primary" onclick="Arquivo.reconectar()">${ic('refresh')} Reativar salvamento no arquivo</button><button class="btn ghost" onclick="Arquivo.desativar()">${ic('x')} Desativar</button>`
        : `<button class="btn primary" onclick="Arquivo.escolher()">${ic('download')} Ativar salvamento automático em arquivo</button>`) : ''}
      <button class="btn" onclick="App.backup()">${ic('download')} Baixar cópia agora</button>
      <button class="btn" onclick="document.getElementById('file-import').click()">${ic('upload')} Restaurar de um arquivo</button>
    </div></div>`;
  return cabecalho('Configurações', 'Dados da oficina, segurança, usuários e backup') + (adm ? cardSalvar : '') +
    `<div class="grid2e">
      <div class="card"><div class="card-h"><h3>${ic('store')} Dados da oficina</h3></div>
        <div class="form-grid">
          <label class="fld span2"><span>Nome da oficina</span><input id="of-nome" value="${esc(of.nome)}"></label>
          <label class="fld"><span>CNPJ</span><input id="of-cnpj" data-mask="doc" value="${esc(of.cnpj)}"></label>
          <label class="fld"><span>Telefone</span><input id="of-tel" data-mask="tel" value="${esc(of.telefone)}"></label>
          <label class="fld span2"><span>E-mail</span><input id="of-email" value="${esc(of.email)}"></label>
          <label class="fld span2"><span>Endereço</span><input id="of-end" value="${esc(of.endereco)}"></label>
        </div><div style="margin-top:14px;text-align:right"><button class="btn primary" onclick="App.salvarOficina()">${ic('check')} Salvar dados</button></div>
        <p class="d" style="margin-top:8px">Esses dados aparecem no cabeçalho das OS, orçamentos e relatórios impressos.</p></div>
      <div class="card"><div class="card-h"><h3>${ic('key')} Minha senha</h3></div>
        <div class="form-grid">
          <label class="fld span2"><span>Senha atual</span><input type="password" id="s-atual" autocomplete="current-password"></label>
          <label class="fld"><span>Nova senha</span><input type="password" id="s-nova" autocomplete="new-password"></label>
          <label class="fld"><span>Confirmar nova senha</span><input type="password" id="s-conf" autocomplete="new-password"></label>
        </div><div style="margin-top:14px;text-align:right"><button class="btn primary" onclick="App.trocarSenha()">${ic('lock')} Alterar senha</button></div>
        <div class="notice mt">${ic('shield')}<div>Senhas são guardadas apenas como hash SHA-256 com salt (nunca em texto puro). Após 5 tentativas erradas o login é bloqueado por 60s, e a sessão expira após 20 minutos sem uso ou ao fechar o navegador.</div></div></div>
    </div>
    ${adm ? `<div class="card mt"><div class="card-h"><h3>${ic('users')} Usuários do sistema</h3><div class="acts-row"><button class="btn sm" onclick="App.trocarAdmin()">${ic('refresh')} Trocar administrador</button><button class="btn sm primary" onclick="App.formUsuario()">${ic('plus')} Novo usuário</button></div></div>
      <div class="tbl-wrap"><table class="resp"><thead><tr><th>Nome</th><th>Usuário</th><th>Perfil</th><th>Último acesso</th><th class="r">Ações</th></tr></thead><tbody>
      ${a.users.map(u => `<tr><td class="first"><div class="cell-main">${avatar(u.nome)}<b>${esc(u.nome)}${u.id === state.user.id ? ' <span class="badge nodot c-orange">você</span>' : ''}</b></div></td><td data-label="Usuário">${esc(u.usuario)}</td>
        <td data-label="Perfil"><span class="badge ${u.perfil === 'Administrador' ? 'c-orange' : 'c-blue'}">${esc(u.perfil)}</span></td><td data-label="Último acesso">${esc(u.ultimoAcesso || '—')}</td>
        <td data-label="Ações"><div class="acts-row"><button class="icon-btn" title="Editar" onclick="App.formUsuario('${u.id}')">${ic('edit')}</button>${u.id !== state.user.id ? `<button class="icon-btn" title="Redefinir senha" onclick="App.resetSenha('${u.id}')">${ic('key')}</button>` : ''}<button class="icon-btn danger" title="Excluir" onclick="App.excluirUsuario('${u.id}')">${ic('trash')}</button></div></td></tr>`).join('')}
      </tbody></table></div></div>
    <div class="card mt"><div class="card-h"><h3>${ic('database')} Dados de exemplo e limpeza</h3><span class="muted">${(usado / 1024).toFixed(1)} KB usados no navegador</span></div>
      <p class="muted" style="margin-bottom:14px">Todos os dados ficam salvos automaticamente neste navegador e continuam lá quando você fecha e abre o sistema. Faça backups periódicos para não perder nada se limpar o navegador ou trocar de computador.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn" onclick="App.carregarExemplo()">${ic('refresh')} Carregar dados de exemplo</button>
        <button class="btn danger" onclick="App.apagarTudo()">${ic('trash')} Apagar todos os dados</button></div></div>` :
    `<div class="notice mt">${ic('info')}<div>Gestão de usuários e backup disponíveis apenas para administradores.</div></div>`}`;
};
function salvarOficina() {
  Object.assign(D().oficina, { nome: $('#of-nome').value.trim() || 'Minha Oficina', cnpj: $('#of-cnpj').value.trim(), telefone: $('#of-tel').value.trim(), email: $('#of-email').value.trim(), endereco: $('#of-end').value.trim() });
  Store.save(); $('#brand small').textContent = D().oficina.nome; render(); toast('Dados da oficina salvos!');
}
function trocarSenha() {
  const a = Auth.get(), u = a.users.find(x => x.id === state.user.id);
  const at = $('#s-atual').value, nv = $('#s-nova').value, cf = $('#s-conf').value;
  if (Auth.hash(at, u.salt) !== u.hash) return toast('Senha atual incorreta.', 'red', 'alert');
  if (!senhaValida(nv)) return toast('A nova senha precisa ter 6+ caracteres, com letras e números.', 'red', 'alert');
  if (nv !== cf) return toast('A confirmação não confere.', 'red', 'alert');
  u.salt = uid() + uid(); u.hash = Auth.hash(nv, u.salt); Auth.set(a);
  ['#s-atual', '#s-nova', '#s-conf'].forEach(s => $(s).value = ''); toast('Senha alterada com sucesso!', 'green', 'shield');
}
function formUsuario(id) {
  const a = Auth.get(), u = id ? a.users.find(x => x.id === id) : { nome: '', usuario: '', perfil: 'Atendente' };
  const eu = id === state.user.id;
  abrirModal(id ? 'Editar usuário' : 'Novo usuário', `<div class="form-grid">
    <label class="fld span2"><span>Nome <em>*</em></span><input id="u-nome" value="${esc(u.nome)}"></label>
    <label class="fld"><span>Usuário (login) <em>*</em></span><input id="u-user" autocapitalize="none" value="${esc(u.usuario)}"></label>
    <label class="fld"><span>Perfil</span><select id="u-perfil" onchange="App.perfilMudou()">${['Administrador', 'Atendente', 'Mecânico'].map(p => `<option ${p === u.perfil ? 'selected' : ''}>${p}</option>`).join('')}</select></label>
    <label class="fld"><span>${id ? 'Nova senha (deixe em branco para manter)' : 'Senha <em>*</em>'}</span><input type="password" id="u-senha" autocomplete="new-password"></label>
    <label class="fld"><span>Confirmar senha ${id ? '' : '<em>*</em>'}</span><input type="password" id="u-conf" autocomplete="new-password"></label>
    ${!id ? `<label class="fld span2 check" id="u-subst-box" style="display:none"><input type="checkbox" id="u-subst"> Substituir o administrador atual: excluir a minha conta (${esc(state.user.usuario)}) e sair do sistema</label>` : ''}
    </div>
    <div class="notice mt">${ic('info')}<div>${eu ? 'Você está editando a sua própria conta. Se mudar o usuário ou a senha, use os novos dados no próximo login.' : 'Apenas administradores acessam usuários e backup. O sistema sempre precisa ter pelo menos um administrador.'}</div></div>`,
    `<button class="btn ghost" onclick="App.fechar()">Cancelar</button><button class="btn primary" onclick="App.salvarUsuario('${id || ''}')">${ic('check')} ${id ? 'Salvar alterações' : 'Criar usuário'}</button>`, { icone: 'user' });
  App.perfilMudou();
}
function salvarUsuario(id) {
  const nome = $('#u-nome').value.trim(), us = $('#u-user').value.trim().toLowerCase(), s = $('#u-senha').value, perfil = $('#u-perfil').value;
  if (!nome || !/^[a-z0-9._-]{3,}$/.test(us)) return toast('Informe nome e um usuário válido (mín. 3 caracteres, sem espaços).', 'red', 'alert');
  const a = Auth.get();
  if (a.users.some(u => u.usuario === us && u.id !== id)) return toast('Este nome de usuário já existe.', 'red', 'alert');
  if (!id || s) {
    if (!senhaValida(s)) return toast('Senha: mínimo 6 caracteres, com letras e números.', 'red', 'alert');
    if (s !== $('#u-conf').value) return toast('As senhas não conferem.', 'red', 'alert');
  }
  if (id) {
    const u = a.users.find(x => x.id === id);
    if (u.perfil === 'Administrador' && perfil !== 'Administrador' && a.users.filter(x => x.perfil === 'Administrador').length <= 1)
      return toast('Este é o único administrador. Crie outro administrador antes de mudar o perfil dele.', 'amber', 'alert');
    Object.assign(u, { nome, usuario: us, perfil });
    if (s) { u.salt = uid() + uid(); u.hash = Auth.hash(s, u.salt); }
    Auth.set(a); fecharModal();
    if (id === state.user.id) {
      state.user = u;
      if (perfil !== 'Administrador') { sair('Seu perfil foi alterado. Entre novamente.'); return; }
      $('#side-user b').textContent = u.nome;
    }
    render(); toast('Usuário atualizado!');
    return;
  }
  a.users.push(Auth.novo(nome, us, s, perfil));
  const subst = $('#u-subst') && $('#u-subst').checked && perfil === 'Administrador';
  if (subst) { a.users = a.users.filter(u => u.id !== state.user.id); Auth.set(a); fecharModal(); sair(`Administrador substituído. Entre com o novo usuário "${us}".`); return; }
  Auth.set(a); fecharModal(); render(); toast('Usuário criado!');
}
function resetSenha(id) {
  const u = Auth.get().users.find(x => x.id === id);
  abrirModal('Redefinir senha', `<p class="muted" style="margin-bottom:12px">Nova senha para <b style="color:var(--txt)">${esc(u.nome)}</b> (${esc(u.usuario)})</p><label class="fld"><span>Nova senha</span><input type="password" id="r-senha" autocomplete="new-password"></label>`,
    `<button class="btn ghost" onclick="App.fechar()">Cancelar</button><button class="btn primary" onclick="App.salvarReset('${id}')">${ic('key')} Redefinir</button>`, { tamanho: 'sm', icone: 'key' });
}
function salvarReset(id) {
  const s = $('#r-senha').value; if (!senhaValida(s)) return toast('Senha: mínimo 6 caracteres, com letras e números.', 'red', 'alert');
  const a = Auth.get(), u = a.users.find(x => x.id === id); u.salt = uid() + uid(); u.hash = Auth.hash(s, u.salt); Auth.set(a); fecharModal(); toast('Senha redefinida.', 'green', 'shield');
}
function excluirUsuario(id) {
  const a = Auth.get(), u = a.users.find(x => x.id === id), eu = id === state.user.id;
  if (u.perfil === 'Administrador' && a.users.filter(x => x.perfil === 'Administrador').length <= 1)
    return toast('Não é possível excluir o único administrador. Crie (ou promova) outro administrador primeiro.', 'amber', 'alert');
  confirmar(eu ? 'Excluir a sua própria conta?' : `Excluir ${esc(u.nome)}?`, eu ? 'Você será desconectado e não poderá mais entrar com este usuário.' : 'Ele perderá o acesso ao sistema.', () => {
    const b = Auth.get(); b.users = b.users.filter(x => x.id !== id); Auth.set(b);
    if (eu) return sair('Sua conta foi excluída. Entre com outro usuário administrador.');
    render(); toast('Usuário excluído.', 'red', 'trash');
  });
}
function fazerBackup() {
  baixarArquivo(`backup_jc_${hoje()}.json`, Arquivo.pacote(), 'application/json');
  toast('Backup baixado! Guarde o arquivo em local seguro.', 'blue', 'download');
}
$('#file-import').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    const txt = rd.result; e.target.value = '';
    if (!state.user) return restaurarPacote(txt, () => telaLogin('Dados restaurados. Entre com seu usuário e senha.'));
    confirmar('Restaurar dados deste arquivo?', 'Os dados atuais do sistema serão substituídos pelos do arquivo selecionado.', () => restaurarPacote(txt, () => {
      if (!Auth.get().users.some(u => u.id === state.user.id)) return sair('Dados restaurados. Entre com um usuário do arquivo restaurado.');
      render();
    }), 'Restaurar');
  };
  rd.readAsText(f);
});

/* ---------------------- Dados de exemplo ---------------------- */
function dadosExemplo() {
  const d = Store.vazio(), h = hoje(), pick = a => a[Math.floor(Math.random() * a.length)];
  d.oficina = Store.vazio().oficina;
  const C = [['João Pedro Silva', '123.456.789-09', '(11) 98765-4321', 'joao.silva@email.com', 'Rua das Flores, 120 — Vila Mariana'],
    ['Maria Fernanda Oliveira', '987.654.321-00', '(11) 99876-5432', 'mariaf@email.com', 'Av. Paulista, 900 — Bela Vista'],
    ['Carlos Eduardo Pereira', '456.789.123-45', '(11) 97654-3210', 'cadu.pereira@email.com', 'Rua Augusta, 455 — Consolação'],
    ['Ana Beatriz Souza', '321.654.987-11', '(11) 96543-2109', 'ana.souza@email.com', 'Rua Vergueiro, 2000 — Paraíso'],
    ['Transportes Rápido Ltda', '11.222.333/0001-44', '(11) 3222-1100', 'frota@rapido.com.br', 'Rod. Anhanguera, km 18 — Osasco'],
    ['Ricardo Gomes Lima', '654.987.321-22', '(11) 95432-1098', 'ricardo.lima@email.com', 'Rua Domingos de Morais, 310']];
  d.clientes = C.map(c => ({ id: uid(), nome: c[0], doc: c[1], telefone: c[2], email: c[3], endereco: c[4], nascimento: '', obs: '', criado: h }));
  const V = [[0, 'BRA2E19', 'Chevrolet', 'Onix 1.0 LT', 2021, 'Prata', 42300, 'Flex'], [1, 'FHS4J21', 'Honda', 'Civic EXL 2.0', 2019, 'Preto', 68400, 'Flex'],
    [2, 'GKL8B33', 'Volkswagen', 'Gol 1.6 MSI', 2018, 'Branco', 91200, 'Flex'], [3, 'QWE3R45', 'Hyundai', 'HB20 1.0 Sense', 2022, 'Vermelho', 28700, 'Flex'],
    [4, 'TRK5A67', 'Fiat', 'Fiorino Endurance', 2020, 'Branco', 132500, 'Flex'], [4, 'TRK7C89', 'Ford', 'Ranger XLS 2.2', 2019, 'Cinza', 158900, 'Diesel'],
    [5, 'JKM1N23', 'Toyota', 'Corolla XEi 2.0', 2020, 'Grafite', 61000, 'Flex']];
  d.veiculos = V.map(v => ({ id: uid(), clienteId: d.clientes[v[0]].id, placa: v[1], marca: v[2], modelo: v[3], ano: v[4], cor: v[5], km: v[6], combustivel: v[7], chassi: '', obs: '', criado: h }));
  d.mecanicos = [['Roberto Alves', 'Motor e câmbio', '(11) 91111-2222', 10], ['Lucas Martins', 'Suspensão e freios', '(11) 92222-3333', 8], ['Fernando Costa', 'Elétrica e injeção', '(11) 93333-4444', 10], ['Paulo Henrique', 'Mecânica geral', '(11) 94444-5555', 7]]
    .map(m => ({ id: uid(), nome: m[0], especialidade: m[1], telefone: m[2], comissao: m[3], status: 'Ativo', admissao: '2022-03-01', criado: h }));
  const P = [['FO-001', 'Filtro de óleo', 'Tecfil', 'Filtros', 24, 8, 18, 39.9], ['OL-5W30', 'Óleo sintético 5W30 (litro)', 'Mobil', 'Lubrificantes', 60, 20, 32, 59.9],
    ['FA-010', 'Filtro de ar do motor', 'Mann', 'Filtros', 12, 5, 28, 64.9], ['PF-220', 'Pastilha de freio dianteira (jogo)', 'Cobreq', 'Freios', 3, 4, 85, 179.9],
    ['DF-110', 'Disco de freio ventilado (par)', 'Fremax', 'Freios', 6, 2, 190, 349.9], ['AM-300', 'Amortecedor dianteiro', 'Monroe', 'Suspensão', 4, 2, 260, 449.9],
    ['VL-004', 'Vela de ignição (unid.)', 'NGK', 'Elétrica', 40, 12, 22, 45.9], ['CD-055', 'Kit correia dentada + tensor', 'Gates', 'Motor', 2, 2, 210, 399.9],
    ['BT-60', 'Bateria 60Ah', 'Moura', 'Elétrica', 5, 2, 380, 589.9], ['FC-020', 'Filtro de cabine', 'Wega', 'Filtros', 1, 4, 25, 59.9],
    ['AD-ARF', 'Aditivo radiador (litro)', 'Paraflu', 'Arrefecimento', 18, 6, 15, 34.9], ['LP-H7', 'Lâmpada farol H7', 'Philips', 'Elétrica', 10, 4, 18, 42.9]];
  d.pecas = P.map(p => ({ id: uid(), codigo: p[0], nome: p[1], marca: p[2], categoria: p[3], qtd: p[4], minimo: p[5], custo: p[6], preco: p[7], local: 'A-0' + (1 + Math.floor(Math.random() * 9)), fornecedor: 'Distribuidora AutoPeças SP', criado: h }));
  const pc = cod => d.pecas.find(p => p.codigo === cod);
  const it = (cod, q) => { const p = pc(cod); return { tipo: 'peca', pecaId: p.id, desc: p.nome, qtd: q, valor: p.preco }; };
  const sv = (i) => ({ tipo: 'servico', desc: SERVICOS[i][0], qtd: 1, valor: SERVICOS[i][1] });
  const pacotes = [() => [sv(0), it('FO-001', 1), it('OL-5W30', 4)], () => [sv(4), it('PF-220', 1)], () => [sv(1), sv(2)], () => [sv(3), it('FO-001', 1), it('OL-5W30', 4), it('FA-010', 1), it('VL-004', 4), sv(13)],
    () => [sv(6), sv(7)], () => [sv(9), it('AM-300', 2)], () => [sv(10), it('FC-020', 1)], () => [sv(8), it('CD-055', 1)], () => [sv(5), it('DF-110', 1), sv(4), it('PF-220', 1)], () => [sv(14), it('BT-60', 1)]];
  const probs = ['Barulho ao frear', 'Revisão preventiva', 'Luz da injeção acesa', 'Volante puxando para a direita', 'Ar-condicionado sem gelar', 'Carro falhando em marcha lenta', 'Troca de óleo vencida', 'Barulho na suspensão'];
  let seq = 0;
  for (let i = 0; i < 120; i++) {
    const dias = i < 8 ? i % 2 : Math.floor(Math.random() * 175) + 4, data = addDias(h, -dias), v = pick(d.veiculos), itens = pick(pacotes)();
    const fim = addDias(data, 1 + Math.floor(Math.random() * 3)); seq++;
    const os = { id: uid(), numero: seq, clienteId: v.clienteId, veiculoId: v.id, mecanicoId: pick(d.mecanicos).id, data, status: Math.random() > .4 ? 'Entregue' : 'Concluída', itens, desconto: Math.random() > .75 ? 20 : 0, obs: '', km: Math.max(1000, v.km - dias * 40), problema: pick(probs), diagnostico: 'Verificado e corrigido conforme orçamento aprovado.', previsao: fim, pagamento: pick(PAGAMENTOS), baixado: true, dataConclusao: fim > h ? h : fim, criadoPor: 'Sistema' };
    const pago = dias > 10 || Math.random() > .6;
    const c = { id: uid(), tipo: 'receber', descricao: `OS ${numDoc(seq)} — ${d.clientes.find(x => x.id === v.clienteId).nome}`, categoria: 'Serviços', valor: totalDoc(os), vencimento: os.dataConclusao, pago, dataPagamento: pago ? os.dataConclusao : '', forma: os.pagamento, osId: os.id, criado: h };
    os.contaId = c.id; d.os.push(os); d.contas.push(c);
  }
  d.os.sort((a, b) => a.data.localeCompare(b.data)).forEach((o, i) => { o.numero = i + 1; const c = d.contas.find(x => x.id === o.contaId); c.descricao = c.descricao.replace(/#\d+/, numDoc(o.numero)); });
  seq = d.os.length;
  [['Aberta', 0], ['Em andamento', 1], ['Em andamento', 2], ['Aguardando peça', 1]].forEach(([st, k], j) => {
    const v = d.veiculos[j + 1]; seq++;
    d.os.push({ id: uid(), numero: seq, clienteId: v.clienteId, veiculoId: v.id, mecanicoId: d.mecanicos[j % 4].id, data: addDias(h, -k), status: st, itens: pacotes[[4, 5, 3, 7][j]](), desconto: 0, obs: '', km: v.km, problema: probs[j + 2], diagnostico: j ? 'Em análise pelo mecânico responsável.' : '', previsao: addDias(h, 2 + j), pagamento: 'PIX', criadoPor: 'Sistema' });
  });
  d.seq.os = seq;
  [['Pendente', 0, [sv(3), it('FO-001', 1), it('OL-5W30', 4), it('FA-010', 1)]], ['Pendente', 6, [sv(8), it('CD-055', 1)]], ['Recusado', 2, [sv(9), it('AM-300', 2)]]].forEach(([st, vi, itens], j) => {
    const v = d.veiculos[vi]; d.seq.orc++;
    d.orcamentos.push({ id: uid(), numero: d.seq.orc, clienteId: v.clienteId, veiculoId: v.id, mecanicoId: '', data: addDias(h, -j * 3), validade: addDias(h, 15 - j * 3), status: st, itens, desconto: 0, obs: 'Garantia de 90 dias.', km: v.km, pagamento: 'PIX' });
  });
  ultimosMeses(6).forEach((k, i) => {
    const venc = k + '-10', passado = venc <= h;
    [['Aluguel do galpão', 'Aluguel', 2800], ['Energia elétrica', 'Energia / Água', 520 + Math.round(Math.random() * 180)], ['Fornecedor de peças — Distribuidora SP', 'Fornecedor de peças', 900 + Math.round(Math.random() * 900)], ['Folha de pagamento', 'Salários', 5200]].forEach(([desc, cat, val]) =>
      d.contas.push({ id: uid(), tipo: 'pagar', descricao: `${desc} — ${nomeMes(k)}`, categoria: cat, valor: val, vencimento: venc, pago: passado && !(i === 5 && cat === 'Fornecedor de peças'), dataPagamento: passado ? venc : '', forma: cat === 'Salários' ? 'Transferência' : 'Boleto', criado: h }));
  });
  d.contas.push({ id: uid(), tipo: 'pagar', descricao: 'Compra de scanner automotivo (3/10)', categoria: 'Ferramentas', valor: 389.9, vencimento: addDias(h, 5), pago: false, dataPagamento: '', forma: 'Cartão de crédito', criado: h });
  return d;
}

/* ---------------------- Recuperação de acesso ---------------------- */
function esqueciSenha() {
  const us = Auth.get().users.map(u => `<li><b>${esc(u.usuario)}</b> <span class="muted">(${esc(u.nome)} · ${esc(u.perfil)})</span></li>`).join('');
  abrirModal('Recuperar acesso', `
    <p class="muted" style="margin-bottom:10px">Usuários cadastrados neste navegador:</p>
    <ul style="margin:0 0 16px 20px;line-height:1.9">${us}</ul>
    <div class="notice">${ic('info')}<div><b>Antes de redefinir, confira:</b> o Caps Lock, letras maiúsculas e minúsculas, espaços no fim da senha e se você está no mesmo navegador (Chrome, Edge...) onde criou a conta. Se outro usuário administrador souber a senha dele, ele pode redefinir a sua em Configurações.</div></div>
    <div class="notice warn">${ic('alert')}<div><b>Redefinir acesso:</b> apaga apenas os usuários e senhas. <b>Clientes, veículos, OS, estoque e contas são mantidos.</b> Depois você cria um novo administrador.</div></div>
    <label class="fld"><span>Para confirmar, digite <b style="color:var(--acc2)">REDEFINIR</b></span><input id="rec-conf" autocomplete="off" autocapitalize="characters"></label>`,
    `<button class="btn ghost" onclick="App.fechar()">Cancelar</button><button class="btn danger" onclick="App.redefinirAcesso()">${ic('refresh')} Redefinir acesso</button>`, { icone: 'key' });
}
function redefinirAcesso() {
  if ($('#rec-conf').value.trim().toUpperCase() !== 'REDEFINIR') return toast('Digite REDEFINIR para confirmar.', 'red', 'alert');
  Auth.set({ users: [], falhas: 0, bloqueio: 0 }); Auth.sair(); fecharModal(); telaLogin();
  toast('Acesso redefinido. Seus dados foram mantidos — crie o novo administrador.', 'green', 'shield');
}

/* ---------------------- Navegação / API pública ---------------------- */
function irPara(p) { state.page = p; if (location.hash !== '#/' + p) history.pushState(null, '', '#/' + p); render(); window.scrollTo(0, 0); App.menu(false); }
window.addEventListener('popstate', () => { const h = location.hash.replace('#/', ''); if (state.user && TITULOS[h]) { state.page = h; render(); } });

const App = {
  ir: irPara,
  menu(open) { $('#sidebar').classList.toggle('open', open); $('#side-backdrop').classList.toggle('show', open); },
  sair() { sair(); toast('Sessão encerrada com segurança.', 'blue', 'lock'); },
  fechar: fecharModal, esqueci: esqueciSenha, redefinirAcesso,
  okConfirm() { const f = state._confirm; state._confirm = null; fecharModal(); f && f(); },
  verSenha(b) { const i = b.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; },
  form: formEnt, salvarEnt, excluir: excluirEnt, entrada: entradaEstoque, salvarEntrada,
  buscar(ent, v) { state.busca[ent] = v; $('#lista-' + ent).innerHTML = tabelaEnt(ent); },
  novoDoc, editarDoc: formDoc, salvarDoc, excluirDoc, gerarOS, mudarStatus: mudarStatusOS, imprimir: imprimirDoc,
  novoDocVeic(vid) { const v = find('veiculos', vid); formDoc('os', null); App.docCliente(v.clienteId); $('#doc-cli').value = v.clienteId; $('#doc-veic').value = vid; $('#doc-km').value = v.km || ''; },
  buscarDoc(t, v) { state.busca[t] = v; render(); },
  filtrar(t, s) { if (t === 'os') state.filtroOS = state.filtroOS === s && s !== 'Todas' ? 'Todas' : s; else state.filtroOrc = state.filtroOrc === s && s !== 'Todos' ? 'Todos' : s; render(); },
  docCliente(cid) { state.doc.d.clienteId = cid; $('#doc-veic').innerHTML = opcoesVeic(cid, ''); const vs = D().veiculos.filter(v => v.clienteId === cid);
    if (vs.length === 1) { $('#doc-veic').value = vs[0].id; $('#doc-km').value = vs[0].km || ''; }
    const box = $('#doc-rapido'); if (box && !box.querySelector('#rc-nome')) box.innerHTML = '';
    if (cid && !vs.length && box && !box.querySelector('#rc-nome')) { rapido('veiculo'); toast('Este cliente ainda não tem veículo. Cadastre abaixo.', 'blue', 'info'); } },
  docVeic(vid) { const v = find('veiculos', vid); if (v && v.km) $('#doc-km').value = v.km; },
  rapido, rapidoSalvar, rapidoFechar() { $('#doc-rapido').innerHTML = ''; },
  itemAdd(tipo) { state.doc.d.itens.push({ tipo, desc: '', qtd: 1, valor: 0, pecaId: '' }); renderItens(); },
  itemDel(i) { state.doc.d.itens.splice(i, 1); renderItens(); },
  item(i, k, v) {
    const it = state.doc.d.itens[i]; it[k] = k === 'desc' ? v : n2(v);
    if (k === 'desc') { const s = SERVICOS.find(x => x[0].toLowerCase() === v.trim().toLowerCase()); if (s && !n2(it.valor)) { it.valor = s[1]; $('#val-' + i).value = s[1]; } }
    $('#sub-' + i).textContent = brl(n2(it.qtd) * n2(it.valor)); atualizarTotal();
  },
  itemPeca(i, pid) { const p = find('pecas', pid), it = state.doc.d.itens[i]; it.pecaId = pid; if (p) { it.desc = p.nome; it.valor = n2(p.preco); if (n2(p.qtd) < n2(it.qtd)) toast(`Atenção: só há ${n2(p.qtd)} un. de "${p.nome}" em estoque.`, 'amber', 'alert'); } renderItens(); },
  docDesc(v) { state.doc.d.desconto = n2(v); atualizarTotal(); },
  verHistorico(vid) { state.histVeic = vid; irPara('historico'); setTimeout(() => { const el = $('#hist-det'); el && el.scrollIntoView({ behavior: 'smooth' }); }, 100); },
  histSel(vid) { state.histVeic = vid; render(); if (vid) setTimeout(() => { const el = $('#hist-det'); el && el.scrollIntoView({ behavior: 'smooth' }); }, 60); },
  histBuscar(v) { state.histBusca = v; render(); },
  finTab(t) { state.finTab = t; render(); }, finFiltro(f) { state.finFiltro = f; render(); },
  formConta, salvarConta, baixar: baixarConta, excluirConta,
  catConta(t) { $('#c-cat').innerHTML = (t === 'pagar' ? CAT_PAG : CAT_REC).map(x => `<option>${x}</option>`).join(''); },
  relPeriodo(k, v) { state.rel[k] = v; render(); }, relAtalho, exportarCSV, imprimirRel,
  salvarOficina, trocarSenha, formUsuario, salvarUsuario,
  perfilMudou() { const b = $('#u-subst-box'); if (b) b.style.display = $('#u-perfil').value === 'Administrador' ? '' : 'none'; },
  trocarAdmin() { formUsuario(); $('#u-perfil').value = 'Administrador'; App.perfilMudou(); $('#u-subst').checked = true; $('#modal-root h3').textContent = 'Trocar administrador'; }, resetSenha, salvarReset, excluirUsuario, backup: fazerBackup,
  carregarExemplo() { confirmar('Carregar dados de exemplo?', 'Os dados atuais serão substituídos por dados fictícios de demonstração. Faça um backup antes se necessário.', () => { Store.data = dadosExemplo(); Store.save(); render(); toast('Dados de exemplo carregados!'); }, 'Carregar'); },
  apagarTudo() { confirmar('Apagar TODOS os dados?', 'Clientes, veículos, OS, estoque e contas serão apagados definitivamente. Os usuários de acesso são mantidos.', () => { const of = D().oficina; Store.data = Store.vazio(); Store.data.oficina = of; Store.save(); render(); toast('Todos os dados foram apagados.', 'red', 'trash'); }, 'Apagar tudo'); },
};
window.App = App;

/* ---------------------- Atalhos de teclado ---------------------- */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#modal-root').innerHTML) fecharModal();
});

/* ---------------------- Inatividade (segurança) ---------------------- */
let _ultToque = 0;
['click', 'keydown', 'touchstart', 'scroll'].forEach(ev => document.addEventListener(ev, () => { if (state.user && Date.now() - _ultToque > 10000) { _ultToque = Date.now(); Auth.tocar(); } }, { passive: true }));
setInterval(() => { relogio(); const ro = $('#rodape .rf-status'); if (ro && state.user) { const st = statusAberto(); ro.className = 'rf-status ' + (st.aberto ? 'on' : 'off'); ro.innerHTML = '<i></i>' + st.txt; } if (state.user && !Auth.atual()) sair('Sua sessão expirou por inatividade. Entre novamente.'); }, 20000);

/* ---------------------- Inicialização ---------------------- */
(async () => {
  Store.load();
  await IDB.open();
  try {
    // recupera do banco interno se o localStorage estiver vazio ou mais antigo
    const idbD = await IDB.get('dados'), idbA = await IDB.get('auth');
    let lsD = null, lsA = null; try { lsD = localStorage.getItem(Store.key); lsA = localStorage.getItem(Auth.key); } catch (e) {}
    if (idbD) { const x = JSON.parse(idbD); if (!lsD || (x._salvoEm || 0) > (Store.data._salvoEm || 0)) { Store.data = x; Store.normalizar(); try { localStorage.setItem(Store.key, JSON.stringify(Store.data)); } catch (e) {} } }
    else if (lsD) IDB.set('dados', lsD);
    if (idbA && !lsA) { try { localStorage.setItem(Auth.key, idbA); } catch (e) {} }
    else if (lsA && !idbA) IDB.set('auth', lsA);
  } catch (e) {}
  try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
  await Arquivo.iniciar();
  const u = Auth.atual();
  if (u) entrar(u); else telaLogin();
})();
window.Arquivo = Arquivo;
