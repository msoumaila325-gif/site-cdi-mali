import { useCallback, useEffect, useRef, useState } from 'react';
import { ACTUALITES } from '../contenu/actualites.js';
import { EVENEMENTS, PAGES, PROGRAMMES, TEXTES } from '../contenu/pages.js';
import { SITE } from '../contenu/site.js';
import { Arbre, Icone, IconeDoc, Visuel } from '../composants/Dessins.jsx';
import { couper, dateLongue, jour, moisCourt, texteBrut, useMouvementReduit } from '../outils.js';

const DUREE = 7000;

/* ---------- Actualités : carrousel ----------
   Défile seul toutes les 7 s ; s'arrête au survol, au focus, ou si le
   visiteur a demandé moins d'animations. */
function Actualites({ actus }) {
  const [index, setIndex] = useState(0);
  const [sortie, setSortie] = useState(false);
  const [survol, setSurvol] = useState(false);
  const [cycle, setCycle] = useState(0);     /* relance la barre de progression */
  const reduit = useMouvementReduit();
  const minuterie = useRef(null);
  const enLecture = !survol && !reduit && actus.length > 1;

  const aller = useCallback((n) => {
    const suivant = (n + actus.length) % actus.length;
    if (reduit) { setIndex(suivant); setCycle((c) => c + 1); return; }
    setSortie(true);
    setTimeout(() => { setIndex(suivant); setSortie(false); setCycle((c) => c + 1); }, 260);
  }, [actus.length, reduit]);

  useEffect(() => {
    clearTimeout(minuterie.current);
    if (enLecture) { minuterie.current = setTimeout(() => aller(index + 1), DUREE); }
    return () => clearTimeout(minuterie.current);
  }, [index, enLecture, cycle, aller]);

  const a = actus[index];
  return (
    <section className="section conteneur carrousel" aria-labelledby="t-actus" aria-roledescription="carrousel"
      style={{ '--duree': `${DUREE}ms` }}>
      <div className="tete-section">
        <h2 id="t-actus">Actualités</h2>
        <a className="lien-fort" href="#/actualites">Toutes les actualités</a>
      </div>

      <div className={`carte-une${enLecture ? '' : ' pause'}`}
        onMouseEnter={() => setSurvol(true)} onMouseLeave={() => setSurvol(false)}
        onFocus={() => setSurvol(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setSurvol(false); } }}>
        <a className={`diapo${sortie ? ' sortie' : ''}`} href={`#/article/${a.slug}`}
          aria-roledescription="diapositive" aria-label={`${index + 1} sur ${actus.length}`}>
          <div className="visuel"><Visuel image={a.image} /></div>
          <div className="texte" aria-live={enLecture ? 'off' : 'polite'}>
            <span className="date-texte">{dateLongue(a.date)}</span>
            <h3>{a.titre}</h3>
            <p>{couper(a.resume, 32)}</p>
            <span className="lire">Lire l’article <span aria-hidden="true">→</span></span>
          </div>
        </a>

        {actus.length > 1 && (
          <div className="commandes">
            <ol className="onglets">
              {actus.map((x, i) => (
                <li key={`${x.slug}-${i === index ? cycle : 0}`}>
                  <button type="button" onClick={() => aller(i)} aria-current={i === index ? 'true' : undefined}
                    className={i === index ? 'actif' : undefined}>
                    <span className="barre" aria-hidden="true"><span /></span>
                    <span className="date-texte">{dateLongue(x.date)}</span>
                    <span className="titre-onglet">{x.titre}</span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="fleches">
              <button type="button" aria-label="Actualité précédente" onClick={() => aller(index - 1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" aria-label="Actualité suivante" onClick={() => aller(index + 1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- Une : message institutionnel fixe ---------- */
function Une() {
  return (
    <section className="une" aria-labelledby="t-une">
      <div className="conteneur">
        <div className="texte">
          <p className="surtitre">{SITE.pays} · {SITE.sigle}</p>
          <h1 id="t-une">Moderniser l’État pour mieux servir chaque citoyen</h1>
          <p>Le Commissariat au Développement Institutionnel élabore la politique nationale de modernisation de l’État, pilote le Programme de Développement Institutionnel et accompagne les administrations dans leurs réformes.</p>
          <div className="actions">
            <a className="bouton" href="#/mission">Découvrir notre mission</a>
            <a className="bouton contour" href="#/demarches-administratives">Démarches administratives</a>
          </div>
        </div>
        <Arbre />
      </div>
    </section>
  );
}

export default function Accueil() {
  const evenements = EVENEMENTS.slice(0, 4);
  const mot = PAGES['mot-du-commissaire'];

  return (
    <>
      <Une />

      <nav className="conteneur acces" aria-label="Accès rapides">
        <ul>
          <li><a href="#/mission"><Icone.mission /><span><b>Notre mission</b><small>Moderniser l’État</small></span></a></li>
          <li><a href="#/textes-et-reglements"><Icone.textes /><span><b>Textes et règlements</b><small>Ordonnance, lois, décrets</small></span></a></li>
          <li><a href="#/evenements"><Icone.agenda /><span><b>Agenda</b><small>Ateliers et rendez-vous</small></span></a></li>
          <li><a href="#/contactez-nous"><Icone.contact /><span><b>Nous écrire</b><small>{SITE.email}</small></span></a></li>
        </ul>
      </nav>

      <Actualites actus={ACTUALITES.slice(0, 4)} />

      <section className="mot" aria-labelledby="t-mot">
        <div className="conteneur">
          <div className="photo"><img src={SITE.commissaire.photo} alt={`${SITE.commissaire.nom}, ${SITE.commissaire.titre}`} /></div>
          <blockquote>
            <p className="titre-mot" id="t-mot">Mot du Commissaire</p>
            <p className="citation" dangerouslySetInnerHTML={{ __html: mot.citation }} />
            <footer>
              <span><b>{SITE.commissaire.nom}</b><span>{SITE.commissaire.titre}</span></span>
              <a className="bouton" href="#/mot-du-commissaire">Lire le message</a>
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="section conteneur" aria-labelledby="t-prog">
        <div className="tete-section"><h2 id="t-prog">Nos programmes</h2></div>
        <div className="programmes">
          {Object.entries(PROGRAMMES).map(([id, p]) => (
            <a key={id} className="programme" style={{ '--c': p.couleur }} href={`#/${id}`}>
              <b>{p.sigle}</b>
              <span>{p.nomTexte || texteBrut(p.nom)}</span>
              <em>Découvrir</em>
            </a>
          ))}
        </div>
      </section>

      <section className="section conteneur">
        <div className="colonnes">
          <div className="colonne">
            <h2>Textes de référence</h2>
            <ul className="liste-docs">
              {TEXTES.slice(0, 4).map((x) => (
                <li key={x.titre}>
                  <a href="#/textes-et-reglements"><IconeDoc /><span><span className="titre-doc">{x.titre}</span><small>{x.type} · {dateLongue(x.date)}</small></span></a>
                </li>
              ))}
            </ul>
            <a className="lien-fort plus" href="#/textes-et-reglements">Tous les textes</a>
          </div>
          <div className="colonne">
            <h2>Agenda</h2>
            <ul className="liste-agenda">
              {evenements.map((x) => (
                <li key={x.titre}>
                  <a href={x.lien || '#/evenements'}>
                    <span className="calendrier"><i>{moisCourt(x.date)}</i><b>{jour(x.date) || '…'}</b></span>
                    <span><strong>{x.titre}</strong><small>{x.lieu}</small></span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="lien-fort plus" href="#/evenements">Tout l’agenda</a>
          </div>
        </div>
      </section>
    </>
  );
}
