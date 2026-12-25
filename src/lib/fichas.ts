/**
 * Os textos e as secções de cada projeto vivem num sítio só: `public/filme/js/ficha.js`, o
 * ficheiro que a página inicial corre no browser. Aqui corre-se o mesmo ficheiro ao compilar,
 * num browser a fingir, para as páginas `/work/*` saírem com o texto já escrito no HTML.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import versions from '../../public/ota/versions.json';
import users from '../data/duotone-users.json';

export interface Ficha {
  name: string;
  what: string;
  made?: string;
  links: string;
  html: () => string;
}

const { ios, windows } = versions.apps.duotone;
const app = (p: typeof ios) => ({ v: p.version, mb: Math.round(p.asset.size / 1e6), url: p.asset.url });
const contas = Math.floor(Number(users.users) || 0);

/** O mesmo que a página inicial entrega em `window.SITIO`. */
export const SITIO = {
  ios: app(ios),
  windows: app(windows),
  ouvintes: Math.max(600, Math.floor(contas / 100) * 100),
};

const js = (n: string) => readFileSync(join(process.cwd(), 'public/filme/js', `${n}.js`), 'utf8');
const nada = () => {};
const janela: Record<string, unknown> = {
  SITIO,
  innerWidth: 1440,
  innerHeight: 900,
  matchMedia: (q: string) => ({ matches: !q.includes('reduced-motion') }),
  addEventListener: nada,
  document: { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null },
  IntersectionObserver: class { observe = nada; disconnect = nada; },
};
janela.window = janela;
vm.createContext(janela);
for (const n of ['motor', 'ficha']) vm.runInContext(js(n), janela, { filename: `${n}.js` });

const { P, ORD } = janela.FICHA as { P: Record<string, Ficha>; ORD: string[] };

/** Só este projeto tem um endereço diferente do nome que usa no filme. */
const ENDERECO: Record<string, string> = { 'google-maps-scraper': 'radar-local' };

export const FICHAS = ORD.map((id) => ({ id, slug: ENDERECO[id] ?? id, ...P[id] }));
