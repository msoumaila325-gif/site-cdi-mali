import { useEffect, useState, useSyncExternalStore } from 'react';
import { ACTUALITES } from './contenu/actualites.js';
import { DOCUMENTS, PAGES, PROGRAMMES, TEXTES } from './contenu/pages.js';

/* ---------- Routage par l'adresse (#/...) ----------
   Le site utilise des adresses du type  monsite.ml/#/mission
   Elles fonctionnent sur n'importe quel hébergement, sans réglage serveur. */
function lireChemin() {
  return decodeURIComponent(window.location.hash.replace(/^#\/?/, ''));
}
function abonner(rappel) {
  window.addEventListener('hashchange', rappel);
  return () => window.removeEventListener('hashchange', rappel);
}
export function useChemin() {
  return useSyncExternalStore(abonner, lireChemin, () => '');
}

/* ---------- Mouvement réduit ---------- */
export function useMouvementReduit() {
  const requete = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const [reduit, setReduit] = useState(requete ? requete.matches : false);
  useEffect(() => {
    if (!requete) { return undefined; }
    const maj = () => setReduit(requete.matches);
    requete.addEventListener('change', maj);
    return () => requete.removeEventListener('change', maj);
  }, []);
  return reduit;
}

/* ---------- Dates ---------- */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const MOIS_COURTS = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];

export function dateLongue(iso) {
  if (!iso) { return ''; }
  const [a, m, j] = iso.split('-');
  return j ? `${Number(j)} ${MOIS[Number(m) - 1]} ${a}` : `${MOIS[Number(m) - 1]} ${a}`;
}
export function moisCourt(iso) { return iso ? MOIS_COURTS[Number(iso.slice(5, 7)) - 1] : ''; }
export function jour(iso) { const j = iso && iso.split('-')[2]; return j ? Number(j) : null; }
export function periode(debut, fin) {
  if (!fin) { return dateLongue(debut); }
  const [a1, m1, j1] = debut.split('-');
  const [a2, m2] = fin.split('-');
  if (a1 === a2 && m1 === m2) { return `du ${Number(j1)} au ${dateLongue(fin)}`; }
  return `du ${dateLongue(debut)} au ${dateLongue(fin)}`;
}

/* ---------- Texte ---------- */
export function texteBrut(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
}
export function couper(texte, mots) {
  const l = String(texte).split(' ');
  return l.length > mots ? `${l.slice(0, mots).join(' ')}…` : texte;
}
function normaliser(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/* ---------- Recherche dans tout le site ---------- */
export function rechercher(mots) {
  const t = normaliser(mots).trim();
  if (!t) { return []; }
  const termes = t.split(/\s+/);
  const correspond = (texte) => { const n = normaliser(texte); return termes.every((m) => n.includes(m)); };
  const res = [];
  ACTUALITES.forEach((a) => {
    if (correspond(`${a.titre} ${a.resume} ${texteBrut(a.corps)}`)) {
      res.push({ type: 'Actualité', titre: a.titre, texte: a.resume, lien: `#/article/${a.slug}`, date: a.date });
    }
  });
  Object.entries(PAGES).forEach(([id, p]) => {
    if (correspond(`${p.titre} ${texteBrut(p.corps)}`)) {
      res.push({ type: 'Page', titre: p.titre, texte: p.intro || couper(texteBrut(p.corps), 30), lien: `#/${id}` });
    }
  });
  Object.entries(PROGRAMMES).forEach(([id, p]) => {
    if (correspond(`${p.sigle} ${texteBrut(p.nom)} ${texteBrut(p.corps)}`)) {
      res.push({ type: 'Programme', titre: `${p.sigle} – ${p.nomTexte || texteBrut(p.nom)}`, texte: p.resume, lien: `#/${id}` });
    }
  });
  DOCUMENTS.forEach((d) => {
    if (correspond(`${d.titre} ${d.sousTitre || ''} ${d.type} ${d.resume || ''} ${texteBrut(d.corps || '')}`)) {
      res.push({ type: d.type, titre: d.titre, texte: d.resume || `${d.auteur} · PDF ${d.taille}`, lien: d.id ? `#/${d.id}` : '#/politique-publique', date: d.date });
    }
  });
  TEXTES.forEach((x) => {
    if (correspond(x.titre)) {
      res.push({ type: x.type, titre: x.titre, texte: dateLongue(x.date), lien: '#/textes-et-reglements' });
    }
  });
  return res;
}
