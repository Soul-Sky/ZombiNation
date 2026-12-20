import { createClient } from 'npm:@supabase/supabase-js@2';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
};

const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

async function digest(value: string) {
  const bytes = new TextEncoder().encode(value);
  const result = await crypto.subtle.digest('SHA-256', bytes);
  return btoa(String.fromCharCode(...new Uint8Array(result)))
    .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

async function derivePassword(password: string, salt: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 180000, hash: 'SHA-256' }, key, 256);
  return btoa(String.fromCharCode(...new Uint8Array(bits)))
    .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function equalText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

async function requireSession(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';
  if (token.length < 40 || token.length > 100) return null;
  const tokenHash = await digest(token);
  const { data } = await supabase.from('site_admin_sessions').select('expires_at').eq('token_hash', tokenHash).maybeSingle();
  if (!data || new Date(data.expires_at).getTime() <= Date.now()) return null;
  return tokenHash;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
    const action = req.method === 'GET' ? new URL(req.url).searchParams.get('action') : body.action;

    if (action === 'public') {
      const { data, error } = await supabase.from('site_content').select('document').eq('id', 1).single();
      if (error) throw error;
      return reply(200, { content: data.document });
    }

    if (action === 'visit') {
      if (typeof body.visitId !== 'string' || !/^[0-9a-f-]{36}$/i.test(body.visitId)) return reply(400, { error: 'ID visita non valido.' });
      const { error } = await supabase.rpc('record_site_visit', { p_visit_id: body.visitId });
      if (error) throw error;
      return reply(200, { ok: true });
    }

    if (action === 'login') {
      const password = typeof body.password === 'string' ? body.password : '';
      if (!password || password.length > 256) return reply(400, { error: 'Inserisci la password admin.' });
      const { data, error } = await supabase.from('site_admin_auth').select('password_salt,password_hash').eq('id', 1).single();
      if (error) throw error;
      const candidate = await derivePassword(password, data.password_salt);
      if (!equalText(candidate, data.password_hash)) return reply(401, { error: 'Password non corretta.' });
      const token = randomToken();
      const expiresAt = new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString();
      const { error: insertError } = await supabase.from('site_admin_sessions').insert({ token_hash: await digest(token), expires_at: expiresAt });
      if (insertError) throw insertError;
      return reply(200, { token, expiresAt });
    }

    const tokenHash = await requireSession(req);
    if (!tokenHash) return reply(401, { error: 'Sessione admin scaduta. Accedi di nuovo.' });

    if (action === 'admin') {
      const [{ data: content, error: contentError }, { data: stats, error: statsError }] = await Promise.all([
        supabase.from('site_content').select('document,updated_at').eq('id', 1).single(),
        supabase.from('site_stats').select('total_visits').eq('id', 1).single(),
      ]);
      if (contentError) throw contentError;
      if (statsError) throw statsError;
      return reply(200, { content: content.document, updatedAt: content.updated_at, totalVisits: stats.total_visits });
    }

    if (action === 'save') {
      if (!body.content || typeof body.content !== 'object' || JSON.stringify(body.content).length > 100000) return reply(400, { error: 'Contenuto non valido o troppo grande.' });
      const { error } = await supabase.from('site_content').update({ document: body.content, updated_at: new Date().toISOString() }).eq('id', 1);
      if (error) throw error;
      return reply(200, { ok: true });
    }

    if (action === 'change-password') {
      const currentPassword = typeof body.currentPassword === 'string' ? body.currentPassword : '';
      const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
      if (newPassword.length < 16 || newPassword.length > 256) return reply(400, { error: 'La nuova password deve avere almeno 16 caratteri.' });
      const { data: auth, error } = await supabase.from('site_admin_auth').select('password_salt,password_hash').eq('id', 1).single();
      if (error) throw error;
      if (!equalText(await derivePassword(currentPassword, auth.password_salt), auth.password_hash)) return reply(401, { error: 'La password attuale non è corretta.' });
      const saltBytes = crypto.getRandomValues(new Uint8Array(18));
      const salt = btoa(String.fromCharCode(...saltBytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
      const hash = await derivePassword(newPassword, salt);
      const { error: updateError } = await supabase.from('site_admin_auth').update({ password_salt: salt, password_hash: hash, updated_at: new Date().toISOString() }).eq('id', 1);
      if (updateError) throw updateError;
      const { error: sessionError } = await supabase.from('site_admin_sessions').delete().gt('expires_at', '1970-01-01T00:00:00.000Z');
      if (sessionError) throw sessionError;
      return reply(200, { ok: true });
    }

    if (action === 'logout') {
      const { error } = await supabase.from('site_admin_sessions').delete().eq('token_hash', tokenHash);
      if (error) throw error;
      return reply(200, { ok: true });
    }

    return reply(404, { error: 'Azione non disponibile.' });
  } catch (error) {
    console.error('site-admin request failed', error);
    return reply(500, { error: 'Errore temporaneo del servizio admin.' });
  }
});
