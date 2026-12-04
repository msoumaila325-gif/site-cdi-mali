import { useEffect, useRef, useState } from 'react';
import { CONTACT, MENU, SITE } from '../contenu/site.js';
import { Arbre, Icone } from './Dessins.jsx';

/* ===================== En-tête ===================== */
export function Entete({ groupeActif }) {
  const [reduit, setReduit] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const [mots, setMots] = useState('');
  const champ = useRef(null);

  useEffect(() => {
    const surDefilement = () => setReduit(window.scrollY > 80);
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, []);

  /* Ferme le menu mobile à chaque changement de page */
  useEffect(() => {
    const fermer = () => { setMenuOuvert(false); setRechercheOuverte(false); };
    window.addEventListener('hashchange', fermer);
    return () => window.removeEventListener('hashchange', fermer);
  }, []);

  useEffect(() => {
    if (rechercheOuverte) { const t = setTimeout(() => champ.current && champ.current.focus(), 150); return () => clearTimeout(t); }
    return undefined;
  }, [rechercheOuverte]);

  const lancerRecherche = (ev) => {
    ev.preventDefault();
    if (mots.trim()) { window.location.hash = `#/recherche/${encodeURIComponent(mots.trim())}`; }
  };

  return (
    <>
      <div className="republique">
        <div className="conteneur">
          <span className="pays"><span className="drapeau" aria-hidden="true"><i /><i /><i /></span>{SITE.pays}</span>
          <span>{SITE.deviseNationale}</span>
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
            <span className="noms"><b>{SITE.nom}</b><span className="devise">{SITE.devise}</span></span>
          </a>
          <img className="armoiries" src="images/armoiries.png" alt="Armoiries de la République du Mali" width="54" height="54" />
          <button className="bouton-menu" type="button" aria-expanded={menuOuvert} aria-controls="menu"
            onClick={() => setMenuOuvert(!menuOuvert)}>{menuOuvert ? '✕ Fermer' : '☰ Menu'}</button>
        </div>

        <nav className={`nav${menuOuvert ? ' ouvert' : ''}`} aria-label="Menu principal">
          <div className="conteneur">
            <ul className="menu" id="menu">
              <li className={groupeActif === 'accueil' ? 'actif' : undefined}><a href="#/">Accueil</a></li>
              {MENU.map((g) => (
                <li key={g.id} className={groupeActif === g.id ? 'actif' : undefined}>
                  {g.enfants ? (
                    <>
                      <a href={`#/${g.enfants[0].id}`} aria-haspopup="true">{g.titre}<Icone.fleche /></a>
                      <ul className="sous">
                        {g.enfants.map((e) => <li key={e.id}><a href={`#/${e.id}`}>{e.titre}</a></li>)}
                      </ul>
                    </>
                  ) : <a href={`#/${g.id}`}>{g.titre}</a>}
                </li>
              ))}
              <li>
                <a href="#recherche" aria-expanded={rechercheOuverte} aria-controls="zone-recherche"
                  onClick={(ev) => { ev.preventDefault(); setRechercheOuverte(!rechercheOuverte); }}>
                  <Icone.loupe />Recherche
                </a>
              </li>
              <li className={`droite${groupeActif === CONTACT.id ? ' actif' : ''}`}><a href={`#/${CONTACT.id}`}>{CONTACT.titre}</a></li>
            </ul>
          </div>
          <div className={`zone-recherche${rechercheOuverte ? ' ouverte' : ''}`} id="zone-recherche">
            <div className="conteneur">
              <form role="search" onSubmit={lancerRecherche}>
                <label className="sr" htmlFor="champ-recherche">Rechercher sur le site</label>
                <input ref={champ} id="champ-recherche" type="search" value={mots} onChange={(e) => setMots(e.target.value)}
                  placeholder="Rechercher un texte, une actualité, un programme…" />
                <button type="submit">Rechercher</button>
              </form>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

/* ===================== Pied de page ===================== */
export function PiedDePage() {
  const cdi = MENU.find((g) => g.id === 'cdi');
  return (
    <footer className="pied">
      <div className="bandes" aria-hidden="true"><i /><i /><i /></div>
      <div className="conteneur">
        <div className="marque">
          <img src="images/logo.jpg" alt="" />
          <div>
            <b>{SITE.nom}</b>
            <i>{SITE.devise}</i>
            <p>{SITE.adresse}<br />{SITE.telephones.join(' | ')}<br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <a className="reseau" href={SITE.facebook} target="_blank" rel="noopener noreferrer"><Icone.facebook />Suivre le CDI sur Facebook</a>
          </div>
        </div>
        <div>
          <h2>Le Commissariat</h2>
          <ul>{cdi.enfants.map((r) => <li key={r.id}><a href={`#/${r.id}`}>{r.titre}</a></li>)}</ul>
        </div>
        <div>
          <h2>Liens utiles</h2>
          <ul>
            <li><a href="https://sgg-mali.ml/fr/accueil.html" target="_blank" rel="noopener noreferrer">Secrétariat Général du Gouvernement</a></li>
            <li><a href="#/textes-et-reglements">Textes et Règlements</a></li>
            <li><a href="#/demarches-administratives">Démarches administratives</a></li>
            <li><a href="#/aide">Aide / Mode d’emploi</a></li>
            <li><a href="#/mentions-legales">Mentions légales</a></li>
          </ul>
        </div>
      </div>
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
  return (
    <div className="tete-page">
      <div className="conteneur">
        <Arbre animee={false} decoratif className="deco" id="deco" />
        <nav className="fil" aria-label="Fil d’Ariane">
          <a href="#/">Accueil</a>
          {fil.map((f) => <span key={f.titre}> / {f.lien ? <a href={f.lien}>{f.titre}</a> : f.titre}</span>)}
        </nav>
        <h1>{titre}</h1>
        {sousTitre && <p className="sous-titre">{sousTitre}</p>}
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
      <div className="conteneur interieur">
        {groupe && groupe.enfants ? (
          <nav className="lateral" aria-label={groupe.titre}>
            <h2>{groupe.titre}</h2>
            <ul>
              {groupe.enfants.map((e) => (
                <li key={e.id}><a href={`#/${e.id}`} className={e.id === rubriqueId ? 'actif' : undefined}
                  aria-current={e.id === rubriqueId ? 'page' : undefined}>{e.titre}</a></li>
              ))}
            </ul>
          </nav>
        ) : <div />}
        <div>{children}</div>
      </div>
    </>
  );
}

/** Texte enrichi (HTML) écrit dans les fichiers de contenu. */
export function Html({ html, className = 'corps' }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
