import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Apparait, Cascade, Element, MotsRevele, useDefilement, useLie } from './Anime.jsx';
import { CONTACT, MENU, SITE } from '../contenu/site.js';
import { Arbre, Icone } from './Dessins.jsx';

/* Trait vert sous la rubrique active : il glisse d'une rubrique à l'autre */
const Soulignement = () => <motion.span className="soulignement" layoutId="soulignement" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />;

/* Même seuil que la règle CSS « @media (max-width:980px) » */
const MOBILE = '(max-width:980px)';

/* ===================== En-tête ===================== */
export function Entete({ groupeActif }) {
  const [reduit, setReduit] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [deplie, setDeplie] = useState(null); /* sous-menu ouvert (mobile) */
  const [mots, setMots] = useState('');
  const nav = useRef(null);

  useEffect(() => {
    const surDefilement = () => setReduit(window.scrollY > 80);
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, []);

  /* Ferme le menu mobile à chaque changement de page, ou si l'écran s'élargit */
  useEffect(() => {
    const fermer = () => { setMenuOuvert(false); setDeplie(null); };
    const mq = window.matchMedia(MOBILE);
    const surLargeur = () => { if (!mq.matches) { fermer(); } };
    window.addEventListener('hashchange', fermer);
    mq.addEventListener('change', surLargeur);
    return () => { window.removeEventListener('hashchange', fermer); mq.removeEventListener('change', surLargeur); };
  }, []);

  /* Menu mobile ouvert : la page ne défile plus et le menu occupe
     exactement la hauteur restante de l'écran (il défile lui-même). */
  useEffect(() => {
    if (!menuOuvert) { return undefined; }
    const ajuster = () => {
      if (nav.current) { nav.current.style.setProperty('--hauteur-menu', `${window.innerHeight - nav.current.getBoundingClientRect().top}px`); }
    };
    ajuster();
    document.body.classList.add('menu-ouvert');
    window.addEventListener('resize', ajuster);
    return () => { document.body.classList.remove('menu-ouvert'); window.removeEventListener('resize', ajuster); };
  }, [menuOuvert]);

  /* Sur ordinateur, les sous-menus s'ouvrent au survol ou au focus (:focus-within).
     Après un clic de souris, le lien garde le focus et le sous-menu restait ouvert :
     on retire ce focus. Au clavier, Échap referme le sous-menu. */
  const fermerSousMenuSouris = (ev) => {
    if (ev.detail > 0 && !window.matchMedia(MOBILE).matches) {
      const lien = ev.target.closest('a');
      if (lien) { lien.blur(); }
    }
  };
  const fermerSousMenuClavier = (ev) => {
    if (ev.key !== 'Escape' || window.matchMedia(MOBILE).matches) { return; }
    const groupe = ev.target.closest('.menu > li');
    const lien = groupe && groupe.querySelector(':scope > a');
    if (!groupe || !groupe.querySelector('.sous')) { return; }
    /* Le focus revient sur le titre du groupe, sous-menu replié
       jusqu'à ce que le focus quitte le groupe. */
    groupe.classList.add('replie');
    lien.focus();
    const relacher = (e) => {
      if (!groupe.contains(e.relatedTarget)) { groupe.classList.remove('replie'); groupe.removeEventListener('focusout', relacher); }
    };
    groupe.addEventListener('focusout', relacher);
  };

  const lancerRecherche = (ev) => {
    ev.preventDefault();
    if (mots.trim()) { window.location.hash = `#/recherche/${encodeURIComponent(mots.trim())}`; }
  };

  return (
    <>
      <div className="republique">
        <div className="conteneur">
          <span className="pays"><span className="drapeau" aria-hidden="true"><i /><i /><i /></span>{SITE.pays}</span>
          <span className="devise-nationale">{SITE.deviseNationale}</span>
          <span className="contacts">
            <a href={`tel:${SITE.telephones[0].replace(/[^\d+]/g, '')}`}>{SITE.telephones.join(' | ')}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </span>
        </div>
      </div>

      <header className={`entete${reduit ? ' defile' : ''}`}>
        <div className="conteneur">
          <a className="identite" href="#/" aria-label={`Accueil – ${SITE.nom}`}>
            <img className="logo" src="images/logo.png" alt="" width="64" height="66" />
            <span className="noms">
              <span className="sigle" aria-hidden="true">{SITE.sigle}</span>
              <b>{SITE.nom}</b>
              <span className="devise">{SITE.devise}</span>
            </span>
          </a>
          <img className="armoiries" src="images/armoiries.png" alt="Armoiries de la République du Mali" width="54" height="54" />
          <button className="bouton-menu" type="button" aria-expanded={menuOuvert} aria-controls="menu"
            onClick={() => setMenuOuvert(!menuOuvert)}>{menuOuvert ? '✕ Fermer' : '☰ Menu'}</button>
        </div>

        <nav ref={nav} className={`nav${menuOuvert ? ' ouvert' : ''}`} aria-label="Menu principal">
          <div className="conteneur">
            <ul className="menu" id="menu" onClick={fermerSousMenuSouris} onKeyDown={fermerSousMenuClavier}>
              <li className={groupeActif === 'accueil' ? 'actif' : undefined}><a href="#/">Accueil{groupeActif === 'accueil' && <Soulignement />}</a></li>
              {MENU.map((g) => (
                <li key={g.id} className={[groupeActif === g.id && 'actif', deplie === g.id && 'deplie'].filter(Boolean).join(' ') || undefined}>
                  {g.enfants ? (
                    <>
                      <a href={`#/${g.enfants[0].id}`} aria-haspopup="true"
                        aria-expanded={menuOuvert ? deplie === g.id : undefined}
                        onClick={(ev) => {
                          /* Sur mobile, le titre du groupe ouvre/ferme son sous-menu */
                          if (window.matchMedia(MOBILE).matches) { ev.preventDefault(); setDeplie(deplie === g.id ? null : g.id); }
                        }}>{g.titre}<Icone.fleche />{groupeActif === g.id && <Soulignement />}</a>
                      <ul className="sous">
                        {g.enfants.map((e) => <li key={e.id}><a href={`#/${e.id}`}>{e.titre}</a></li>)}
                      </ul>
                    </>
                  ) : g.lien ? (
                    <a href={g.lien} target="_blank" rel="noopener noreferrer">
                      {g.titre}<span className="sr"> (site officiel, nouvel onglet)</span>
                      <svg className="externe" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
                    </a>
                  ) : <a href={`#/${g.id}`}>{g.titre}{groupeActif === g.id && <Soulignement />}</a>}
                </li>
              ))}
              {/* Sur mobile, le bouton de l'en-tête est masqué : le contact passe dans le menu */}
              <li className={`seul-mobile${groupeActif === CONTACT.id ? ' actif' : ''}`}><a href={`#/${CONTACT.id}`}>{CONTACT.titre}</a></li>
            </ul>
            <form className="recherche-pilule" role="search" onSubmit={lancerRecherche}>
              <label className="sr" htmlFor="champ-recherche">Rechercher sur le site</label>
              <input id="champ-recherche" type="search" value={mots} onChange={(e) => setMots(e.target.value)}
                placeholder="Rechercher…" />
              <button type="submit" aria-label="Lancer la recherche"><Icone.loupe /></button>
            </form>
          </div>
        </nav>
      </header>
    </>
  );
}

/* ===================== Pied de page ===================== */
export function PiedDePage() {
  const cdi = MENU.find((g) => g.id === 'cdi');
  /* Les trois bandes du drapeau se tracent l'une après l'autre en arrivant au pied de page */
  const [ref, p] = useDefilement('start end', 'start 55%');
  const b1 = useLie(p, [0, 0.4], [0, 1]);
  const b2 = useLie(p, [0.3, 0.7], [0, 1]);
  const b3 = useLie(p, [0.6, 1], [0, 1]);
  return (
    <footer ref={ref} className="pied">
      <div className="bandes" aria-hidden="true"><motion.i style={{ scaleX: b1 }} /><motion.i style={{ scaleX: b2 }} /><motion.i style={{ scaleX: b3 }} /></div>
      <Cascade className="conteneur" pas={0.14} delai={0.2}>
        <Element className="marque" effet="flou">
          <img src="images/logo.jpg" alt="" />
          <div>
            <b>{SITE.nom}</b>
            <i>{SITE.devise}</i>
            <p>{SITE.adresse}<br />{SITE.telephones.join(' | ')}<br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <a className="bouton bouton-contact" href={`#/${CONTACT.id}`}>{CONTACT.titre}</a>
          </div>
        </Element>
        <Element effet="monte">
          <h2>Le Commissariat</h2>
          <ul>{cdi.enfants.map((r) => <li key={r.id}><a href={`#/${r.id}`}>{r.titre}</a></li>)}</ul>
        </Element>
        <Element effet="monte">
          <h2>Liens utiles</h2>
          <ul>
            <li><a href="https://sgg-mali.ml/fr/accueil.html" target="_blank" rel="noopener noreferrer">Secrétariat Général du Gouvernement</a></li>
            <li><a href="#/textes-et-reglements">Textes et Règlements</a></li>
            <li><a href="https://demarchesadministratives.gouv.ml/" target="_blank" rel="noopener noreferrer">Démarches administratives ↗</a></li>
            <li><a href="#/aide">Aide / Mode d’emploi</a></li>
            <li><a href="#/mentions-legales">Mentions légales</a></li>
          </ul>
        </Element>
      </Cascade>
      <div className="bas">
        <div className="conteneur">
          <span>© {new Date().getFullYear()} {SITE.nom} – {SITE.pays}</span>
          <span>Tutelle : {SITE.tutelle} (ministre : {SITE.ministre})</span>
        </div>
      </div>
    </footer>
  );
}

/* ===================== Bandeau de titre des pages intérieures ===================== */
export function TetePage({ fil = [], titre, sousTitre }) {
  /* Au défilement, le titre remonte et s'efface, l'arbre décoratif tourne */
  const [ref, p] = useDefilement('start start', 'end start');
  const yTexte = useLie(p, [0, 1], [0, -60]);
  const opTexte = useLie(p, [0, 0.9], [1, 0]);
  const rotDeco = useLie(p, [0, 1], [0, 25]);
  const yDeco = useLie(p, [0, 1], [0, 70]);
  return (
    <div ref={ref} className="tete-page">
      <div className="conteneur">
        <Arbre animee={false} decoratif className="deco" id="deco" style={{ rotate: rotDeco, y: yDeco }} />
        <motion.div style={{ y: yTexte, opacity: opTexte }}>
          <Apparait as="nav" effet="rideau" auChargement delai={0.05} duree={0.8} className="fil" aria-label="Fil d’Ariane">
            <a href="#/">Accueil</a>
            {fil.map((f) => <span key={f.titre}> / {f.lien ? <a href={f.lien}>{f.titre}</a> : f.titre}</span>)}
          </Apparait>
          <MotsRevele as="h1" auChargement delai={0.15} pas={0.05} texte={titre} />
          {sousTitre && <Apparait as="p" effet="flou" auChargement delai={0.45} className="sous-titre">{sousTitre}</Apparait>}
        </motion.div>
      </div>
    </div>
  );
}

/* ===================== Page intérieure avec menu de rubrique ===================== */
export function PageInterieure({ groupe, rubriqueId, titre, sousTitre, filSupplementaire = [], children }) {
  const fil = [];
  if (groupe) { fil.push({ titre: groupe.titre }); }
  fil.push(...filSupplementaire);
  return (
    <>
      <TetePage fil={fil} titre={titre} sousTitre={sousTitre} />
      <div className={`conteneur interieur${groupe && groupe.enfants ? '' : ' seul'}`}>
        {groupe && groupe.enfants ? (
          <Apparait as="nav" auChargement effet="gauche" delai={0.25} className="lateral" aria-label={groupe.titre}>
            <h2>{groupe.titre}</h2>
            <ul>
              {groupe.enfants.map((e) => (
                <li key={e.id}><a href={`#/${e.id}`} className={e.id === rubriqueId ? 'actif' : undefined}
                  aria-current={e.id === rubriqueId ? 'page' : undefined}>{e.titre}</a></li>
              ))}
            </ul>
          </Apparait>
        ) : null}
        <Apparait auChargement delai={0.3}>{children}</Apparait>
      </div>
    </>
  );
}

/** Texte enrichi (HTML) écrit dans les fichiers de contenu. */
export function Html({ html, className = 'corps' }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
