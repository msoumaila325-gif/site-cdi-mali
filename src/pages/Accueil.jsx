import { useCallback, useEffect, useRef, useState } from 'react';
import { ACTUALITES } from '../contenu/actualites.js';
import { EVENEMENTS, PAGES, PROGRAMMES, TEXTES } from '../contenu/pages.js';
import { SITE } from '../contenu/site.js';
import { Arbre, Icone, IconeDoc, Provisoire, Visuel } from '../composants/Dessins.jsx';
import { couper, dateLongue, jour, moisCourt, texteBrut, useMouvementReduit } from '../outils.js';

const DUREE = 7000;

/* ---------- À la une : carrousel d'actualités ---------- */
function ALaUne({ actus }) {
  const [index, setIndex] = useState(0);
  const [sortie, setSortie] = useState(false);
  const [pause, setPause] = useState(false);
  const [cycle, setCycle] = useState(0); /* relance l'animation de la barre */
  const reduit = useMouvementReduit();
  const minuterie = useRef(null);

  const aller = useCallback((n) => {
    const suivant = (n + actus.length) % actus.length;
    if (reduit) { setIndex(suivant); setCycle((c) => c + 1); return; }
    setSortie(true);
    setTimeout(() => { setIndex(suivant); setSortie(false); setCycle((c) => c + 1); }, 280);
  }, [actus.length, reduit]);

  useEffect(() => {
    clearTimeout(minuterie.current);
    if (!pause && !reduit && actus.length > 1) {
      minuterie.current = setTimeout(() => aller(index + 1), DUREE);
    }
    return () => clearTimeout(minuterie.current);
  }, [index, pause, reduit, cycle, aller, actus.length]);

  const a = actus[index];
  return (
    <section className={`une${pause ? ' pause' : ''}`} aria-roledescription="carrousel" aria-label="À la une" style={{ '--duree': `${DUREE}ms` }}>
      <div className="conteneur">
        <div className="texte" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}
          onFocus={() => setPause(true)} onBlur={() => setPause(false)}>
          <div className={`diapo${sortie ? ' sortie' : ''}`} aria-live="polite">
            <span className="date">{dateLongue(a.date)}</span>
            <h1><a href={`#/article/${a.slug}`}>{a.titre}</a></h1>
            <p>{couper(a.resume, 34)}</p>
            <a className="bouton" href={`#/article/${a.slug}`}>Lire l’article</a>
          </div>
          {actus.length > 1 && (
            <div className="commandes">
              <div className="progres" role="tablist" aria-label="Choisir une actualité">
                {actus.map((x, i) => (
                  <button key={`${x.slug}-${i === index ? cycle : 0}`} type="button" role="tab" aria-selected={i === index}
                    aria-label={`Actualité ${i + 1} sur ${actus.length}`}
                    className={i === index ? 'actif' : i < index ? 'vu' : undefined}
                    onClick={() => aller(i)}><span /></button>
                ))}
              </div>
              <div className="fleches">
                <button type="button" aria-label="Actualité précédente" onClick={() => aller(index - 1)}>‹</button>
                <button type="button" aria-label="Actualité suivante" onClick={() => aller(index + 1)}>›</button>
              </div>
            </div>
          )}
        </div>
        <Arbre />
      </div>
    </section>
  );
}

export default function Accueil() {
  const une = ACTUALITES.slice(0, 4);
  const [grande, ...autres] = ACTUALITES.slice(0, 4);
  const evenements = EVENEMENTS.slice(0, 4);
  const mot = PAGES['mot-du-commissaire'];

  return (
    <>
      <ALaUne actus={une} />

      <nav className="conteneur acces" aria-label="Accès rapides">
        <ul>
          <li><a href="#/mission"><Icone.mission /><span><b>Notre mission</b><small>Moderniser l’État</small></span></a></li>
          <li><a href="#/textes-et-reglements"><Icone.textes /><span><b>Textes et règlements</b><small>Ordonnance, lois, décrets</small></span></a></li>
          <li><a href="#/evenements"><Icone.agenda /><span><b>Agenda</b><small>Ateliers et rendez-vous</small></span></a></li>
          <li><a href="#/contactez-nous"><Icone.contact /><span><b>Nous écrire</b><small>{SITE.email}</small></span></a></li>
        </ul>
      </nav>

      <section className="section conteneur" aria-labelledby="t-actus">
        <div className="tete-section">
          <h2 id="t-actus">Actualités</h2>
          <a className="lien-fort" href="#/actualites">Toutes les actualités</a>
        </div>
        <div className="actus">
          <article className="actu-grande">
            <a href={`#/article/${grande.slug}`}>
              <div className="visuel"><Visuel image={grande.image} /></div>
              <h3>{grande.titre}</h3>
              <p><span className="date-texte">{dateLongue(grande.date)}</span> – {couper(grande.resume, 30)}</p>
            </a>
          </article>
          <ul className="actu-liste">
            {autres.map((x) => (
              <li key={x.slug}>
                <a href={`#/article/${x.slug}`}>
                  <div className="vignette"><Visuel image={x.image} /></div>
                  <div><span className="date-texte">{dateLongue(x.date)}</span><h3>{x.titre}</h3></div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mot" aria-labelledby="t-mot">
        <div className="conteneur">
          <div className="photo"><img src={SITE.commissaire.photo} alt={`${SITE.commissaire.nom}, ${SITE.commissaire.titre}`} /></div>
          <blockquote>
            <p className="titre-mot" id="t-mot">Mot du Commissaire</p>
            <p className="citation" dangerouslySetInnerHTML={{ __html: mot.citation }} />
            {mot.citationProvisoire && <p className="mot-provisoire">Texte provisoire, en attente du message officiel du Commissaire.</p>}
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
                    <span><strong>{x.titre}</strong><small>{x.lieu} <Provisoire si={x.exemple} /></small></span>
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
