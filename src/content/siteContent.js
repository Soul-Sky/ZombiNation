import { createContext, createElement, useContext, useEffect, useMemo, useState } from 'react';

export const SITE_API = 'https://wqlfcvcpilfiuwshuvev.supabase.co/functions/v1/site-admin';
export const SITE_API_KEY = 'sb_publishable_5RTjHsvBNOSdvzGeQZ5xQQ_wEuAECn_';

export const defaultSiteContent = {
  text: {
    'hero.kicker': 'COMMUNITY GAMING ITALIANA · MOLTI MONDI',
    'hero.title': 'IL BUIO HA UN NOME.',
    'hero.description': 'Non siamo eroi. Non siamo santi. Siamo una community italiana che si ritrova su WoW: Forever, Aion 2 e tanti altri giochi. Si entra per giocare, si resta per le persone con cui condividere le avventure.',
    'hero.join': 'ENTRA NELLA NATION',
    'hero.discover': 'SCOPRI I NOSTRI GIOCHI',
    'about.quote': 'Quando cala l’oscurità, ci trovi insieme.',
    'about.label': 'CHI SIAMO',
    'about.title': 'UNA COMMUNITY. MOLTI MONDI.',
    'about.description1': 'Zombi Nation è una community italiana per chi ama giocare insieme. Ci incontriamo su World of Warcraft: Forever, Aion 2 e tanti altri titoli.',
    'about.description2': 'Ogni gioco ha il suo spazio e le sue attività; il rispetto, la collaborazione e il piacere di condividere restano gli stessi.',
    'about.link': 'ESPLORA I GIOCHI',
    'games.label': 'I GIOCHI DELLA NATION',
    'games.title': 'TANTI MONDI. UNA SOLA COMMUNITY.',
    'games.description': 'Entra nel mondo che preferisci, trova compagni di gioco e organizza le tue prossime avventure con la Nation.',
    'rules.label': 'WORLD OF WARCRAFT: FOREVER · REGOLAMENTO',
    'rules.title': 'SI CRESCE INSIEME. SI COMBATTE INSIEME.',
    'rules.description': 'Una gilda MID-CORE: niente obbligo di presenza quotidiana, ma rispetto degli impegni, spirito di squadra e comunicazione. Queste regole riuniscono i principi condivisi per le attività di WoW.',
    'closing.label': 'LA NATION TI ASPETTA',
    'closing.title': 'IL BUIO È CASA.',
    'closing.description': 'Il prossimo viaggio potrebbe iniziare proprio qui.',
    'closing.join': 'UNISCITI ALLA NATION',
  },
  games: [
    { id: 'wow', number: '01', category: 'MMORPG', tag: 'REGOLAMENTO DISPONIBILE', title: 'WORLD OF WARCRAFT: FOREVER', description: 'Gilda MID-CORE: PvE, PvP, raid, boss, siege ed eventi. Una squadra che cresce con impegno e collaborazione.', action: 'LEGGI IL REGOLAMENTO', href: '#wow-rules', external: false, featured: true },
    { id: 'aion', number: '02', category: 'MMORPG', tag: 'AION', title: 'AION 2', description: 'Un altro mondo da vivere insieme. Gruppi e attività si coordinano nei canali Discord della Nation.', action: 'TROVA I COMPAGNI', href: 'https://discord.gg/26kWMDbDf', external: true },
    { id: 'gw2', number: '03', category: 'MMORPG', tag: '∞', title: 'GW2', description: 'La community va oltre un singolo titolo: condividi nuove avventure e trova altri giocatori con i tuoi stessi interessi.', action: 'PARTECIPA SU DISCORD', href: 'https://discord.gg/26kWMDbDf', external: true },
  ],
  rules: [
    { number: '01', title: 'Filosofia MID-CORE', text: 'Cerchiamo giocatori attivi, collaborativi e interessati a crescere insieme. Il gioco non è un obbligo: chiediamo serietà, partecipazione e rispetto degli impegni presi.', points: ['Migliorare e far crescere la gilda insieme.', 'Partecipare ai contenuti PvE e PvP, agli eventi e alle attività di alleanza.', 'Valorizzare impegno, attività e disponibilità.'] },
    { number: '02', title: 'Rispetto e collaborazione', text: 'Ogni membro contribuisce a un ambiente accogliente e corretto, in gilda, in alleanza e su Discord.', points: ['Niente insulti, provocazioni o comportamenti tossici.', 'Evita polemiche inutili e rispetta le decisioni dello Staff e dei responsabili evento.', 'Aiuta i nuovi arrivati e condividi informazioni, strategie e risorse.'] },
    { number: '03', title: 'Presenza e comunicazione', text: 'È gradita una presenza regolare, compatibilmente con gli impegni personali. Non è richiesta la presenza quotidiana.', points: ['Partecipa, quando puoi, agli eventi organizzati.', 'Avvisa lo Staff se prevedi un’assenza prolungata.', 'La mancata partecipazione senza comunicazioni può portare lo Staff a valutare un eventuale allontanamento.'] },
    { number: '04', title: 'Raid, boss ed eventi PvE', text: 'Gli eventi di gruppo richiedono preparazione, ascolto e attenzione alle indicazioni di chi li organizza.', points: ['Rispetta gli orari e presentati con equipaggiamento adeguato.', 'Segui strategie e indicazioni dei responsabili.', 'Privilegia collaborazione e risultato collettivo rispetto alle iniziative individuali.'] },
    { number: '05', title: 'PvP, siege e alleanze', text: 'La partecipazione alle attività PvP e agli eventi di alleanza è fortemente incoraggiata.', points: ['Segui le direttive dei Raid Leader durante le azioni coordinate.', 'Rispetta alleanze e accordi stabiliti.', 'Evita iniziative autonome che compromettano la strategia comune.'] },
    { number: '06', title: 'Loot trasparente', text: 'Le assegnazioni considerano utilità per il personaggio e per la gilda, attività e partecipazione.', points: ['Si cerca una rotazione equa, evitando che i drop vadano sempre alle stesse persone.', 'Non trasformare l’assegnazione degli oggetti in litigi: la decisione finale spetta ai responsabili del loot.', 'Il regolamento non stabilisce un sistema DKP né formule o punteggi: non viene presentato come attivo.'] },
    { number: '07', title: 'Discord e coordinamento', text: 'Discord è il punto di riferimento per organizzare le attività e ricevere le comunicazioni della gilda.', points: ['Leggi annunci e comunicazioni ufficiali.', 'Durante raid, siege ed eventi organizzati, renditi disponibile al vocale.', 'Mantieni un comportamento corretto nei canali e collabora con lo Staff.'] },
    { number: '08', title: 'Ruoli e responsabilità', text: 'La gestione è condivisa secondo ruoli e responsabilità chiari.', points: ['Guild Leader: gestione generale e decisioni strategiche.', 'Officer: supporto alla gestione e applicazione del regolamento.', 'Raid Leader: organizzazione e direzione degli eventi.', 'Membri: partecipazione, collaborazione e rispetto delle regole.'] },
    { number: '09', title: 'Provvedimenti disciplinari', text: 'Le misure vengono valutate dallo Staff in base alla gravità e alla situazione, con l’obiettivo di tutelare la gilda e i suoi membri.', points: ['Richiamo verbale.', 'Avvertimento ufficiale.', 'Sospensione temporanea dalle attività.', 'Espulsione nei casi gravi o di comportamenti ripetuti.'] },
  ],
  news: [],
  extraSections: [],
};

const SiteContentContext = createContext({ content: defaultSiteContent, ready: false });

export function apiRequest(action, body = {}, token) {
  return fetch(SITE_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SITE_API_KEY,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ action, ...body }),
  }).then(async (response) => {
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'Errore di connessione.');
    return result;
  });
}

function newVisitId() {
  try {
    const key = 'zombi-visit-session';
    let id = sessionStorage.getItem(key);
    if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(key, id); }
    return id;
  } catch { return crypto.randomUUID(); }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(defaultSiteContent);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    apiRequest('public').then(({ content: next }) => {
      if (next && typeof next === 'object') setContent({ ...defaultSiteContent, ...next, text: { ...defaultSiteContent.text, ...next.text } });
    }).catch(() => {}).finally(() => setReady(true));
    apiRequest('visit', { visitId: newVisitId() }).catch(() => {});
  }, []);

  const value = useMemo(() => ({ content, ready }), [content, ready]);
  return createElement(SiteContentContext.Provider, { value }, children);
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
