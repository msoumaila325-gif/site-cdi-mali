import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ACTUALITES } from '../contenu/actualites.js';
import { MENU } from '../contenu/site.js';
import { Html, PageInterieure } from '../composants/Cadre.jsx';
import { Apparait, Cascade, COURBE, Element } from '../composants/Anime.jsx';
import { Visuel } from '../composants/Dessins.jsx';
import { dateLongue } from '../outils.js';
import Introuvable from './Introuvable.jsx';

/* ---------- « Retour en images » : galerie + visionneuse ----------
   Clic sur une photo : elle s'ouvre en grand. Flèches ← → du clavier ou
   boutons pour naviguer, Échap ou clic sur le fond pour fermer. */
function Galerie({ photos, titre }) {
  const [ouverte, setOuverte] = useState(null);
  const fermer = useCallback(() => setOuverte(null), []);
  const aller = useCallback((n) => setOuverte((n + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    if (ouverte === null) { return undefined; }
    const touche = (ev) => {
      if (ev.key === 'Escape') { fermer(); }
      if (ev.key === 'ArrowRight') { aller(ouverte + 1); }
      if (ev.key === 'ArrowLeft') { aller(ouverte - 1); }
    };
    document.addEventListener('keydown', touche);
    document.body.classList.add('menu-ouvert'); /* bloque le défilement de la page */
    return () => { document.removeEventListener('keydown', touche); document.body.classList.remove('menu-ouvert'); };
  }, [ouverte, aller, fermer]);

  return (
    <section className="galerie-photos" aria-label="Retour en images">
      <h2>Retour en images</h2>
      <Cascade as="ul" pas={0.07}>
        {photos.map((src, i) => (
          <Element as="li" key={src} effet="zoom" className={i === 0 ? 'grande' : undefined}>
            <button type="button" onClick={() => setOuverte(i)} aria-label={`Agrandir la photo ${i + 1} sur ${photos.length}`}>
              <img src={src} alt="" loading="lazy" />
            </button>
          </Element>
        ))}
      </Cascade>

      {/* rendue directement dans <body> : rien ne peut la décaler ni la couper */}
      {createPortal(<AnimatePresence>
        {ouverte !== null && (
          <motion.div className="visionneuse" role="dialog" aria-modal="true" aria-label={`${titre} – photo ${ouverte + 1} sur ${photos.length}`}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={fermer}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img key={photos[ouverte]} src={photos[ouverte]} alt="" onClick={(ev) => ev.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: COURBE }} />
            </AnimatePresence>
            <span className="compteur">{ouverte + 1} / {photos.length}</span>
            <button type="button" className="fermer" aria-label="Fermer" autoFocus onClick={fermer}>✕</button>
            <button type="button" className="prec" aria-label="Photo précédente" onClick={(ev) => { ev.stopPropagation(); aller(ouverte - 1); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" className="suiv" aria-label="Photo suivante" onClick={(ev) => { ev.stopPropagation(); aller(ouverte + 1); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </section>
  );
}

export default function Article({ slug }) {
  const i = ACTUALITES.findIndex((a) => a.slug === slug);
  if (i === -1) { return <Introuvable />; }
  const a = ACTUALITES[i];
  const precedent = ACTUALITES[i + 1];
  const suivant = ACTUALITES[i - 1];
  const groupe = MENU.find((g) => g.id === 'agenda');

  return (
    <PageInterieure groupe={groupe} rubriqueId="actualites" titre={a.titre}
      filSupplementaire={[{ titre: 'Actualités', lien: '#/actualites' }]}>
      <article className="article">
        <p className="meta">Publié le {dateLongue(a.date)}</p>
        {a.image && (
          <Apparait as="figure" className="image" effet="flou" auChargement delai={0.35} duree={0.9}>
            <Visuel image={a.image} alt="" />
            {a.legende && <figcaption>{a.legende}</figcaption>}
          </Apparait>
        )}
        <Html html={a.corps} />
        {a.photos && a.photos.length > 0 && <Galerie photos={a.photos} titre={a.titre} />}
      </article>
      <nav className="suite-articles" aria-label="Autres actualités">
        {precedent ? <a href={`#/article/${precedent.slug}`}><small>Actualité précédente</small>{precedent.titre}</a> : <span />}
        {suivant ? <a className="droite" href={`#/article/${suivant.slug}`}><small>Actualité suivante</small>{suivant.titre}</a> : <span />}
      </nav>
    </PageInterieure>
  );
}
