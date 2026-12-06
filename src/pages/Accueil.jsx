import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ACTUALITES } from '../contenu/actualites.js';
import { EVENEMENTS, PAGES, PROGRAMMES, TEXTES } from '../contenu/pages.js';
import { SITE } from '../contenu/site.js';
import { Apparait, Cascade, CitationDefilement, COURBE, Element, MotsRevele, useDefilement, useLie } from '../composants/Anime.jsx';
import { Arbre, Icone, IconeDoc, Visuel } from '../composants/Dessins.jsx';
import { couper, dateLongue, jour, moisCourt, texteBrut, useMouvementReduit } from '../outils.js';

const DUREE = 4500;

/* ---------- Actualités : carrousel ----------
   Défile seul toutes les 4,5 s ; s'arrête au survol, au focus, ou si le
   visiteur a demandé moins d'animations. */
function Actualites({ actus }) {
  const [index, setIndex] = useState(0);
  const [survol, setSurvol] = useState(false);
  const [cycle, setCycle] = useState(0);     /* relance la barre de progression */
  const reduit = useMouvementReduit();
  const minuterie = useRef(null);
  const enLecture = !survol && !reduit && actus.length > 1;

  const aller = useCallback((n) => {
    setIndex((n + actus.length) % actus.length);
    setCycle((c) => c + 1);
  }, [actus.length]);

  useEffect(() => {
    clearTimeout(minuterie.current);
    if (enLecture) { minuterie.current = setTimeout(() => aller(index + 1), DUREE); }
    return () => clearTimeout(minuterie.current);
  }, [index, enLecture, cycle, aller]);

  const [refCarte, pCarte] = useDefilement('start end', 'center center');
  const echCarte = useLie(pCarte, [0, 1], [0.86, 1]);
  const rotCarte = useLie(pCarte, [0, 1], [14, 0]);
  const opCarte = useLie(pCarte, [0, 0.5], [0, 1]);

  const a = actus[index];
  return (
    <section className="section conteneur carrousel" aria-labelledby="t-actus" aria-roledescription="carrousel"
      style={{ '--duree': `${DUREE}ms` }}>
      <div className="tete-section">
        <MotsRevele id="t-actus" texte="Actualités" />
        <Apparait as="a" effet="droite" delai={0.2} className="lien-fort" href="#/actualites">Toutes les actualités</Apparait>
      </div>

      {/* La carte grandit et se redresse en arrivant au centre de l'écran */}
      <motion.div ref={refCarte} style={{ scale: echCarte, rotateX: rotCarte, transformPerspective: 1200, opacity: opCarte }}
        className={`carte-une${enLecture ? '' : ' pause'}`}
        onMouseEnter={() => setSurvol(true)} onMouseLeave={() => setSurvol(false)}
        onFocus={() => setSurvol(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setSurvol(false); } }}>
        <div className="scene" aria-live={enLecture ? 'off' : 'polite'}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.a key={a.slug} className="diapo" href={`#/article/${a.slug}`}
              aria-roledescription="diapositive" aria-label={`${index + 1} sur ${actus.length}`}
              exit={{ opacity: 0, transition: { duration: 0.22 } }}>
              <motion.div className="visuel" initial={{ opacity: 0, scale: 1.07 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: COURBE }}>
                <Visuel image={a.image} />
              </motion.div>
              <Cascade className="texte" auChargement pas={0.07} delai={0.12}>
                <Element as="span" className="date-texte">{dateLongue(a.date)}</Element>
                <Element as="h3">{a.titre}</Element>
                <Element as="p">{couper(a.resume, 32)}</Element>
                <Element as="span" className="lire">Lire l’article <span aria-hidden="true">→</span></Element>
              </Cascade>
            </motion.a>
          </AnimatePresence>
        </div>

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
      </motion.div>
    </section>
  );
}

/* ---------- Une : message institutionnel fixe ----------
   Entrée : surtitre dévoilé, titre mot par mot, texte qui sort du flou.
   Au défilement : le texte remonte et s'efface, l'arbre s'enfonce et pivote. */
function Une() {
  const [ref, p] = useDefilement('start start', 'end start');
  const yTexte = useLie(p, [0, 1], [0, -110]);
  const opTexte = useLie(p, [0, 0.8], [1, 0]);
  const yArbre = useLie(p, [0, 1], [0, 140]);
  const rotArbre = useLie(p, [0, 1], [0, -8]);
  const echArbre = useLie(p, [0, 1], [1, 0.88]);
  return (
    <section ref={ref} className="une" aria-labelledby="t-une">
      <div className="conteneur">
        <motion.div className="texte" style={{ y: yTexte, opacity: opTexte }}>
          <Apparait as="p" className="surtitre" effet="rideau" auChargement delai={0.1} duree={0.9}>{SITE.pays} · {SITE.sigle}</Apparait>
          <MotsRevele as="h1" id="t-une" auChargement delai={0.3} texte="Moderniser l’État pour mieux servir chaque citoyen" />
          <Apparait as="p" effet="flou" auChargement delai={0.85} duree={0.9}>Le Commissariat au Développement Institutionnel élabore la politique nationale de modernisation de l’État, pilote le Programme de Développement Institutionnel et accompagne les administrations dans leurs réformes.</Apparait>
          <Cascade className="actions" auChargement pas={0.1} delai={1.1}>
            <Element as="a" effet="zoom" className="bouton" href="#/mission">Découvrir notre mission</Element>
            <Element as="a" effet="zoom" className="bouton contour" href="#/demarches-administratives">Démarches administratives</Element>
          </Cascade>
        </motion.div>
        <Arbre style={{ y: yArbre, rotate: rotArbre, scale: echArbre }} />
      </div>
    </section>
  );
}

/* ---------- Programmes : les cartes remontent en décalé au fil du défilement ---------- */
function Programme({ id, p, i, progression }) {
  const y = useLie(progression, [0, 1], [70 + i * 55, 0]);
  const opacity = useLie(progression, [0, 0.6], [0, 1]);
  const barre = useLie(progression, [0.35, 1], ['0%', '100%']);
  return (
    <motion.a className="programme" style={{ '--c': p.couleur, y, opacity }} href={`#/${id}`}>
      <b>{p.sigle}</b>
      <span>{p.nomTexte || texteBrut(p.nom)}</span>
      <em>Découvrir <span aria-hidden="true">→</span></em>
      <motion.i className="jauge" style={{ width: barre }} aria-hidden="true" />
    </motion.a>
  );
}

function Programmes() {
  const [ref, p] = useDefilement('start end', 'center 55%');
  return (
    <section className="section conteneur" aria-labelledby="t-prog">
      <div className="tete-section"><MotsRevele id="t-prog" texte="Nos programmes" /></div>
      <div ref={ref} className="programmes">
        {Object.entries(PROGRAMMES).map(([id, prog], i) => <Programme key={id} id={id} p={prog} i={i} progression={p} />)}
      </div>
    </section>
  );
}

/* ---------- Mot du Commissaire ----------
   La photo se dévoile puis glisse dans son cadre ; la citation s'allume
   mot par mot pendant qu'on fait défiler la page. */
function Mot() {
  const mot = PAGES['mot-du-commissaire'];
  const [ref, p] = useDefilement();
  const yPhoto = useLie(p, [0, 1], ['-9%', '9%']);
  /* Rideau rouge qui se lève sur la photo, calculé à partir de la position
     de la page : il ne peut pas rester bloqué (la photo est toujours dessous). */
  const rideau = useLie(p, [0.08, 0.38], [1, 0]);
  return (
    <section ref={ref} className="mot" aria-labelledby="t-mot">
      <div className="conteneur">
        <div className="photo">
          <motion.img src={SITE.commissaire.photo} alt={`${SITE.commissaire.nom}, ${SITE.commissaire.titre}`} style={{ y: yPhoto, scale: 1.18 }} />
          <motion.span className="rideau-photo" style={{ scaleY: rideau }} aria-hidden="true" />
        </div>
        <blockquote>
          <Apparait as="p" className="titre-mot" id="t-mot" effet="rideau" duree={0.9}>Mot du Commissaire</Apparait>
          <CitationDefilement className="citation" texte={texteBrut(mot.citation)} />
          <Apparait as="footer" effet="monte" delai={0.1}>
            <span><b>{SITE.commissaire.nom}</b><span>{SITE.commissaire.titre}</span></span>
            <a className="bouton" href="#/mot-du-commissaire">Lire le message</a>
          </Apparait>
        </blockquote>
      </div>
    </section>
  );
}

export default function Accueil() {
  const evenements = EVENEMENTS.slice(0, 4);
  return (
    <>
      <Une />

      <nav className="conteneur acces" aria-label="Accès rapides">
        <Cascade as="ul" auChargement pas={0.1} delai={0.6}>
          <Element as="li" effet="bascule"><a href="#/mission"><Icone.mission /><span><b>Notre mission</b><small>Moderniser l’État</small></span></a></Element>
          <Element as="li" effet="bascule"><a href="#/textes-et-reglements"><Icone.textes /><span><b>Textes et règlements</b><small>Ordonnance, lois, décrets</small></span></a></Element>
          <Element as="li" effet="bascule"><a href="#/evenements"><Icone.agenda /><span><b>Agenda</b><small>Ateliers et rendez-vous</small></span></a></Element>
          <Element as="li" effet="bascule"><a href="#/contactez-nous"><Icone.contact /><span><b>Nous écrire</b><small>{SITE.email}</small></span></a></Element>
        </Cascade>
      </nav>

      <Actualites actus={ACTUALITES.slice(0, 4)} />

      <Mot />

      <Programmes />

      <section className="section conteneur">
        <div className="colonnes">
          <div className="colonne">
            <Apparait as="h2" effet="rideau" duree={0.9}>Textes de référence</Apparait>
            <Cascade as="ul" className="liste-docs" pas={0.09} delai={0.15}>
              {TEXTES.slice(0, 4).map((x) => (
                <Element as="li" key={x.titre} effet="gauche">
                  <a href="#/textes-et-reglements"><IconeDoc /><span><span className="titre-doc">{x.titre}</span><small>{x.type} · {dateLongue(x.date)}</small></span></a>
                </Element>
              ))}
            </Cascade>
            <a className="lien-fort plus" href="#/textes-et-reglements">Tous les textes</a>
          </div>
          <div className="colonne">
            <Apparait as="h2" effet="rideau" duree={0.9} delai={0.1}>Agenda</Apparait>
            <Cascade as="ul" className="liste-agenda" pas={0.12} delai={0.25}>
              {evenements.map((x) => (
                <Element as="li" key={x.titre} effet="droite">
                  <a href={x.lien || '#/evenements'}>
                    {/* La page du calendrier se rabat comme un éphéméride */}
                    <Element as="span" className="calendrier" effet="bascule"><i>{moisCourt(x.date)}</i><b>{jour(x.date) || '…'}</b></Element>
                    <span><strong>{x.titre}</strong><small>{x.lieu}</small></span>
                  </a>
                </Element>
              ))}
            </Cascade>
            <a className="lien-fort plus" href="#/evenements">Tout l’agenda</a>
          </div>
        </div>
      </section>
    </>
  );
}
