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

async function requireMember(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';
  if (token.length < 40 || token.length > 100) return null;
  const tokenHash = await digest(token);
  const { data } = await supabase.from('wow_member_sessions').select('member_id,expires_at').eq('token_hash', tokenHash).maybeSingle();
  if (!data || new Date(data.expires_at).getTime() <= Date.now()) return null;
  const { data: member } = await supabase.from('wow_members').select('id,display_name,character_name,class_name,role_name,active').eq('id', data.member_id).maybeSingle();
  return member?.active ? { tokenHash, member } : null;
}

async function raidPayload(includePrivate: boolean) {
  const [{ data: events, error: eventError }, { data: members, error: memberError }, { data: responses, error: responseError }, { data: attendance, error: attendanceError }] = await Promise.all([
    supabase.from('wow_events').select('*').order('starts_at', { ascending: true }),
    supabase.from('wow_members').select('id,display_name,character_name,class_name,role_name,active,login_name,created_at').order('display_name'),
    supabase.from('wow_event_responses').select('*'),
    supabase.from('wow_event_attendance').select('*'),
  ]);
  if (eventError || memberError || responseError || attendanceError) throw eventError || memberError || responseError || attendanceError;
  const publicMembers = (members ?? []).filter((row) => row.active).map(({ id, display_name, character_name, class_name, role_name }) => ({ id, display_name, character_name, class_name, role_name }));
  return {
    events: (events ?? []).map((event) => ({ ...event, responses: (responses ?? []).filter((r) => r.event_id === event.id).map((r) => ({ ...r, member: publicMembers.find((m) => m.id === r.member_id) ?? null, attendance: (attendance ?? []).find((a) => a.event_id === r.event_id && a.member_id === r.member_id) ?? null })) })),
    members: includePrivate ? members : publicMembers,
  };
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

    if (action === 'raid-public') return reply(200, await raidPayload(false));

    if (action === 'member-login') {
      const loginName = typeof body.loginName === 'string' ? body.loginName.trim().toLowerCase() : '';
      const password = typeof body.password === 'string' ? body.password : '';
      if (!loginName || !password || loginName.length > 80 || password.length > 256) return reply(400, { error: 'Inserisci nome utente e password.' });
      const { data, error } = await supabase.from('wow_members').select('id,display_name,character_name,class_name,role_name,password_salt,password_hash,active').eq('login_name', loginName).maybeSingle();
      if (error) throw error;
      if (!data || !data.active || !equalText(await derivePassword(password, data.password_salt), data.password_hash)) return reply(401, { error: 'Credenziali non valide.' });
      const token = randomToken();
      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
      const { error: insertError } = await supabase.from('wow_member_sessions').insert({ token_hash: await digest(token), member_id: data.id, expires_at: expiresAt });
      if (insertError) throw insertError;
      const { password_salt: _salt, password_hash: _hash, ...member } = data;
      return reply(200, { token, expiresAt, member });
    }

    if (action === 'member-me' || action === 'member-rsvp' || action === 'member-logout') {
      const session = await requireMember(req);
      if (!session) return reply(401, { error: 'Sessione scaduta. Accedi di nuovo.' });
      if (action === 'member-me') return reply(200, { member: session.member, ...(await raidPayload(false)) });
      if (action === 'member-logout') {
        const { error } = await supabase.from('wow_member_sessions').delete().eq('token_hash', session.tokenHash);
        if (error) throw error;
        return reply(200, { ok: true });
      }
      const status = body.status;
      if (!['present', 'absent', 'maybe'].includes(status)) return reply(400, { error: 'Risposta non valida.' });
      const { data: event, error: eventError } = await supabase.from('wow_events').select('id,status,starts_at,signup_deadline').eq('id', body.eventId).maybeSingle();
      if (eventError) throw eventError;
      if (!event || event.status !== 'open' || (event.signup_deadline && new Date(event.signup_deadline).getTime() < Date.now())) return reply(409, { error: 'Le iscrizioni per questo evento sono chiuse.' });
      const { error } = await supabase.from('wow_event_responses').upsert({ event_id: event.id, member_id: session.member.id, status, note: String(body.note ?? '').slice(0, 500), responded_at: new Date().toISOString() }, { onConflict: 'event_id,member_id' });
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
      return reply(200, { content: content.document, updatedAt: content.updated_at, totalVisits: stats.total_visits, raids: await raidPayload(true) });
    }

    if (action === 'raid-save-event') {
      const input = body.event ?? {};
      if (!String(input.title ?? '').trim() || !input.starts_at || !Number.isFinite(Date.parse(input.starts_at))) return reply(400, { error: 'Titolo e data/ora dell’evento sono obbligatori.' });
      const event = { title: String(input.title).trim().slice(0, 140), event_type: ['raid','pvp','siege','other'].includes(input.event_type) ? input.event_type : 'raid', description: String(input.description ?? '').slice(0, 3000), starts_at: input.starts_at, signup_deadline: input.signup_deadline || null, capacity: input.capacity ? Math.max(1, Math.min(100, Number(input.capacity))) : null, status: ['open','closed','completed','cancelled'].includes(input.status) ? input.status : 'open', updated_at: new Date().toISOString() };
      const query = input.id ? supabase.from('wow_events').update(event).eq('id', input.id) : supabase.from('wow_events').insert(event);
      const { error } = await query;
      if (error) throw error;
      return reply(200, { ok: true, raids: await raidPayload(true) });
    }

    if (action === 'raid-delete-event') {
      const { error } = await supabase.from('wow_events').delete().eq('id', body.eventId);
      if (error) throw error;
      return reply(200, { ok: true });
    }

    if (action === 'raid-save-member') {
      const input = body.member ?? {};
      const loginName = String(input.login_name ?? '').trim().toLowerCase();
      if (!String(input.display_name ?? '').trim() || !String(input.character_name ?? '').trim() || !/^[a-z0-9._-]{3,80}$/.test(loginName)) return reply(400, { error: 'Nome giocatore, personaggio e login (3–80 caratteri) sono obbligatori.' });
      const member = { display_name: String(input.display_name).trim().slice(0, 100), character_name: String(input.character_name).trim().slice(0, 100), class_name: String(input.class_name ?? '').slice(0, 60), role_name: String(input.role_name ?? '').slice(0, 60), login_name: loginName, active: input.active !== false };
      let error;
      if (input.password) {
        if (String(input.password).length < 12 || String(input.password).length > 256) return reply(400, { error: 'La password giocatore deve avere almeno 12 caratteri.' });
        const saltBytes = crypto.getRandomValues(new Uint8Array(18));
        const salt = btoa(String.fromCharCode(...saltBytes)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
        const password_hash = await derivePassword(input.password, salt);
        if (input.id) ({ error } = await supabase.from('wow_members').update({ ...member, password_salt: salt, password_hash }).eq('id', input.id));
        else ({ error } = await supabase.from('wow_members').insert({ ...member, password_salt: salt, password_hash }));
      } else {
        if (!input.id) return reply(400, { error: 'Imposta una password temporanea iniziale (almeno 12 caratteri).' });
        ({ error } = await supabase.from('wow_members').update(member).eq('id', input.id));
      }
      if (error) throw error;
      return reply(200, { ok: true, raids: await raidPayload(true) });
    }

    if (action === 'raid-set-attendance') {
      if (!['present','late','excused','absent'].includes(body.status)) return reply(400, { error: 'Stato presenza non valido.' });
      const { data: response, error: responseError } = await supabase.from('wow_event_responses').select('event_id,member_id').eq('event_id', body.eventId).eq('member_id', body.memberId).maybeSingle();
      if (responseError) throw responseError;
      if (!response) return reply(409, { error: 'Prima registra la risposta del membro all’evento.' });
      const { error } = await supabase.from('wow_event_attendance').upsert({ event_id: body.eventId, member_id: body.memberId, status: body.status, note: String(body.note ?? '').slice(0,500), recorded_at: new Date().toISOString() }, { onConflict: 'event_id,member_id' });
      if (error) throw error;
      return reply(200, { ok: true });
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
