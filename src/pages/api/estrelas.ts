import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';

export const prerender = false;

/**
 * A estrela da página do Duotone (22/12/2026): quantas pessoas a deram, e dar ou tirar a sua.
 * A conta vive no Supabase do Duotone (`supabase/estrelas-do-projeto.sql` no repositório dele)
 * e é a verdadeira: começou em zero.
 *
 * A leitura fica cinco minutos na cache da Vercel, para uma visita à página não ser um pedido
 * ao Supabase (o plano grátis tem teto de pedidos). Precisa de duas variáveis na Vercel:
 * `DUOTONE_SUPABASE_URL` e `DUOTONE_SUPABASE_ANON_KEY` (a pública, a mesma da app). Sem elas
 * responde 503 e a página não mostra a estrela.
 */
const PROJETO = 'duotone';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const json = (corpo: unknown, estado = 200, cache = 'no-store') =>
  new Response(JSON.stringify(corpo), { status: estado, headers: { 'Content-Type': 'application/json', 'Cache-Control': cache } });

async function chamar(funcao: string, corpo: Record<string, unknown>): Promise<{ estrelas?: number; estado: number }> {
  const url = import.meta.env.DUOTONE_SUPABASE_URL ?? process.env.DUOTONE_SUPABASE_URL;
  const chave = import.meta.env.DUOTONE_SUPABASE_ANON_KEY ?? process.env.DUOTONE_SUPABASE_ANON_KEY;
  if (!url || !chave) return { estado: 503 };
  try {
    const res = await fetch(`${String(url).trim().replace(/\/+$/, '')}/rest/v1/rpc/${funcao}`, {
      method: 'POST',
      headers: {
        apikey: chave,
        'Content-Type': 'application/json',
        // O Supabase do Duotone recusa pedidos sem versão (é assim que corta as apps antigas,
        // `versao-minima.sql`). O portfólio não é uma app antiga: passa sempre.
        'x-duotone-versao': '9999.0.0',
        ...(String(chave).startsWith('eyJ') ? { Authorization: `Bearer ${chave}` } : {}),
      },
      body: JSON.stringify(corpo),
      signal: AbortSignal.timeout(6000),
    });
    const n = await res.json().catch(() => null);
    if (res.ok && typeof n === 'number') return { estrelas: n, estado: 200 };
    return { estado: n?.code === 'P0001' ? 429 : 502 };
  } catch {
    return { estado: 502 };
  }
}

export const GET: APIRoute = async () => {
  const { estrelas, estado } = await chamar('contar_estrelas', { p_projeto: PROJETO });
  // Uma falha também fica um minuto na cache: não se insiste a cada visita.
  return estrelas === undefined
    ? json({ error: 'Stars are unavailable' }, estado, 'public, s-maxage=60')
    : json({ stars: estrelas }, 200, 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
};

export const POST: APIRoute = async ({ request, url }) => {
  const origem = request.headers.get('origin');
  let casa = '';
  try { casa = origem ? new URL(origem).host : ''; } catch { /* uma origem que não se lê é recusada */ }
  if (casa !== (request.headers.get('x-forwarded-host') ?? url.host)) return json({ error: 'Not allowed' }, 403);

  const corpo = await request.json().catch(() => null);
  if (!UUID.test(corpo?.visitor ?? '') || typeof corpo?.star !== 'boolean') return json({ error: 'Invalid star' }, 400);

  // A ligação só serve para travar quem queira encher a conta: nunca sai daqui o IP, e o que
  // sai muda todos os dias.
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0]!.trim();
  const sal = `${import.meta.env.DUOTONE_SUPABASE_ANON_KEY ?? process.env.DUOTONE_SUPABASE_ANON_KEY}:${new Date().toISOString().slice(0, 10)}`;
  const ligacao = ip ? createHash('sha256').update(`${sal}:${ip}`).digest('hex') : null;
  const { estrelas, estado } = await chamar('marcar_estrela', { p_projeto: PROJETO, p_visitante: corpo.visitor, p_ligacao: ligacao, p_dar: corpo.star });
  return estrelas === undefined ? json({ error: 'The star was not saved' }, estado) : json({ stars: estrelas });
};
