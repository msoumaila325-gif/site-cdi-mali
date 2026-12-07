import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ACTUALITES } from '../contenu/actualites.js';
import { EVENEMENTS, PAGES, PROGRAMMES, TEXTES } from '../contenu/pages.js';
import { SITE } from '../contenu/site.js';
import { Apparait, Cascade, CitationDefilement, COURBE, Element, MotsRevele, useDefilement, useLie } from '../composants/Anime.jsx';
import { Arbre, Drapeau, Icone, IconeDoc, Visuel } from '../composants/Dessins.jsx';
import { couper, dateLongue, jour, moisCourt, texteBrut, useMouvementReduit } from '../outils.js';

const DUREE = 4500;

/* Journaux officiels d'autres pays (liens externes, page d'accueil) */
const JOURNAUX = [
  { pays: 'Algérie', code: 'DZ', site: 'www.joradp.dz', lien: 'https://www.joradp.dz' },
  { pays: 'Congo', code: 'CG', site: 'www.sgg.cg', lien: 'https://www.sgg.cg' },
  { pays: 'Maroc', code: 'MA', site: 'www.sgg.gov.ma', lien: 'https://www.sgg.gov.ma' },
  { pays: 'Sénégal', code: 'SN', site: 'www.jo.gouv.sn', lien: 'https://www.jo.gouv.sn' }
];

/* ---------- Actualités ----------
   L'actualité affichée reste en place jusqu'à ce qu'on en choisisse une
   autre (onglets ou flèches). Ce sont ses PHOTOS qui défilent, toutes les
   4,5 s, quand elle en a plusieurs (champ « photos » dans actualites.js).
   Le défilement des photos est coupé si le visiteur réduit les animations. */
function Actualites({ actus }) {
  const [index, setIndex] = useState(0);
  const [photo, setPhoto] = useState(0);
  const reduit = useMouvementReduit();

  const a = actus[index];
  const photos = a.photos && a.photos.length ? a.photos : [a.image];
  const defile = !reduit && photos.length > 1;

  const aller = useCallback((n) => {
    setIndex((n + actus.length) % actus.length);
    setPhoto(0);
  }, [actus.length]);

  useEffect(() => {
    if (!defile) { return undefined; }
    const t = setTimeout(() => setPhoto((k) => (k + 1) % photos.length), DUREE);
    return () => clearTimeout(t);
  }, [photo, index, defile, photos.length]);

  const [refCarte, pCarte] = useDefilement('start end', 'center center');
  const echCarte = useLie(pCarte, [0, 1], [0.94, 1]);

  return (
    <section className="section conteneur carrousel" aria-labelledby="t-actus" style={{ '--duree': `${DUREE}ms` }}>
      <div className="tete-section">
        <MotsRevele id="t-actus" texte="Actualités" />
        <Apparait as="a" effet="droite" delai={0.2} className="lien-fort" href="#/actualites">Toutes les actualités</Apparait>
      </div>

      {/* La carte grandit légèrement en arrivant au centre de l'écran */}
      <motion.div ref={refCarte} style={{ scale: echCarte }} className="carte-une">
        <div className="scene" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.a key={a.slug} className="diapo" href={`#/article/${a.slug}`}
              exit={{ opacity: 0, transition: { duration: 0.22 } }}>
              <div className="visuel">
                {/* les photos se remplacent en fondu, avec un léger zoom lent */}
                <AnimatePresence initial={false}>
                  <motion.div key={photos[photo]} className="photo-actu"
                    initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0.9 }, scale: { duration: DUREE / 1000 + 1, ease: 'linear' } }}>
                    <Visuel image={photos[photo]} />
                  </motion.div>
                </AnimatePresence>
                {photos.length > 1 && (
                  <span className="compteur-photos" aria-hidden="true">
                    {photos.map((src, k) => (
                      <i key={src} className={k === photo ? 'actif' : k < photo ? 'vu' : undefined}>
                        {k === photo && defile && <b key={`${index}-${photo}`} />}
                      </i>
                    ))}
                  </span>
                )}
              </div>
              <Cascade className="texte" auChargement pas={0.07} delai={0.12}>
                <Element as="span" className="date-texte">{dateLongue(a.date)}</Element>
                <Element as="h3">{a.titre}</Element>
                <Element as="p">{couper(a.resume, 32)}</Element>
                <Element as="span" className="lire">
                  Lire l’article <span aria-hidden="true">→</span>
                  {photos.length > 1 && <small className="nb-photos">{photos.length} photos</small>}
                </Element>
              </Cascade>
            </motion.a>
          </AnimatePresence>
        </div>

        {actus.length > 1 && (
          <div className="commandes">
            <ol className="onglets">
              {actus.map((x, i) => (
                <li key={x.slug}>
                  <button type="button" onClick={() => aller(i)} aria-current={i === index ? 'true' : undefined} aria-label={`Afficher : ${x.titre}`}
                    className={i === index ? 'actif' : undefined}>
                    <span className="barre" aria-hidden="true"><span /></span>
                    <span className="miniature"><Visuel image={x.image} /></span>
                    <span className="legende">
                      <span className="date-texte">{dateLongue(x.date)}</span>
                      <span className="titre-onglet">{x.titre}</span>
                    </span>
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

/* ---------- Une : les missions du CDI, qui défilent ----------
   Entrée : titre mot par mot.
   Toutes les 6 s, la mission suivante apparaît (pause au survol / focus).
   Au défilement : le texte remonte et s'efface, l'arbre s'enfonce et pivote. */
const MISSIONS = [
  { titre: 'Réformer les textes', suite: 'qui organisent les services publics, par exemple la relecture de la Loi n°2014-049 du 19 septembre 2014 portant principes fondamentaux de la création, de l’organisation et du contrôle des services publics.' },
  { titre: 'Rationaliser l’organisation', suite: 'des structures administratives : textes de création, d’organisation et de fonctionnement, cadres organiques.' },
  { titre: 'Renforcer les capacités', suite: 'des cadres de l’administration, notamment en gestion des ressources humaines et en équité femmes-hommes.' },
  { titre: 'Suivre et évaluer', suite: 'la mise en œuvre des réformes institutionnelles, en lien avec les départements ministériels et les partenaires techniques et financiers.' }
];
const DUREE_MISSION = 6000;

function Une() {
  const [ref, p] = useDefilement('start start', 'end start');
  const yTexte = useLie(p, [0, 1], [0, -110]);
  const opTexte = useLie(p, [0, 0.8], [1, 0]);
  const yArbre = useLie(p, [0, 1], [0, 140]);
  const rotArbre = useLie(p, [0, 1], [0, -8]);
  const echArbre = useLie(p, [0, 1], [1, 0.88]);

  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [survol, setSurvol] = useState(false);
  const reduit = useMouvementReduit();
  const enLecture = !survol && !reduit;
  const aller = useCallback((n) => {
    setIndex((n + MISSIONS.length) % MISSIONS.length);
    setCycle((c) => c + 1);
  }, []);
  useEffect(() => {
    if (!enLecture) { return undefined; }
    /* première mission laissée un peu plus longtemps : le temps de l'animation d'entrée */
    const t = setTimeout(() => aller(index + 1), DUREE_MISSION + (cycle === 0 ? 1200 : 0));
    return () => clearTimeout(t);
  }, [index, cycle, enLecture, aller]);

  const m = MISSIONS[index];
  return (
    <section ref={ref} className={`une${enLecture ? '' : ' pause'}`} aria-labelledby="t-une" style={{ '--duree': `${DUREE_MISSION}ms` }}>
      <div className="conteneur">
        <motion.div className="texte" style={{ y: yTexte, opacity: opTexte }}
          onMouseEnter={() => setSurvol(true)} onMouseLeave={() => setSurvol(false)}
          onFocus={() => setSurvol(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setSurvol(false); } }}>
          <MotsRevele as="h1" id="t-une" auChargement delai={0.1} pas={0.04} texte="Moderniser l’État pour mieux servir chaque citoyen" />

          <div className="missions" aria-roledescription="carrousel" aria-label="Nos missions" aria-live={enLecture ? 'off' : 'polite'}>
            {/* popLayout : la mission sortante sort du flux, la suivante prend sa place
                tout de suite, et les commandes en dessous glissent en douceur */}
            <AnimatePresence mode="popLayout">
              <motion.div key={index} className="mission" aria-roledescription="diapositive"
                aria-label={`Mission ${index + 1} sur ${MISSIONS.length}`}
                exit={{ opacity: 0, y: -14, filter: 'blur(6px)', transition: { duration: 0.28 } }}>
                <MotsRevele as="p" className="titre-mission" auChargement delai={cycle === 0 ? 0.6 : 0.15} pas={0.07} texte={m.titre} />
                <Apparait as="p" className="suite-mission" effet="flou" auChargement delai={cycle === 0 ? 0.9 : 0.38} duree={0.7}>{m.suite}</Apparait>
              </motion.div>
            </AnimatePresence>
          </div>

          <Apparait className="commandes-une" effet="monte" auChargement delai={1.4} layout="position">
            <ol className="progres">
              {MISSIONS.map((x, i) => (
                <li key={`${x.titre}-${i === index ? cycle : 0}`}>
                  <button type="button" onClick={() => aller(i)} aria-label={x.titre} aria-current={i === index ? 'true' : undefined}
                    className={i === index ? 'actif' : i < index ? 'vu' : undefined}><span /></button>
                </li>
              ))}
            </ol>
            <div className="fleches">
              <button type="button" aria-label="Mission précédente" onClick={() => aller(index - 1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <button type="button" aria-label="Mission suivante" onClick={() => aller(index + 1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          </Apparait>

          <Cascade className="actions" auChargement pas={0.1} delai={1.6} layout="position">
            <Element as="a" effet="zoom" className="bouton" href="#/mission">Découvrir notre mission</Element>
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
  const evenements = EVENEMENTS.slice(0, 3);
  /* Derniers articles : textes publiés en PDF, du plus récent au plus ancien */
  const derniers = [...TEXTES].sort((x, y) => y.date.localeCompare(x.date)).slice(0, 4);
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

      {/* l'actualité marquée « alaune » passe en premier, puis les plus récentes */}
      <Actualites actus={[...ACTUALITES].sort((x, y) => (y.alaune ? 1 : 0) - (x.alaune ? 1 : 0)).slice(0, 4)} />

      <Mot />

      <Programmes />

      {/* Deux colonnes alignées : mêmes en-têtes, et leurs bas tombent au même niveau */}
      <section className="section conteneur">
        <div className="colonnes alignees">
          <div className="colonne">
            <div className="tete-colonne">
              <Apparait as="h2" effet="rideau" duree={0.9}>Derniers articles</Apparait>
              <a className="lien-fort" href="#/textes-et-reglements">Tous les articles</a>
            </div>
            <Cascade as="ul" className="liste-docs" pas={0.09} delai={0.15}>
              {derniers.map((x) => (
                <Element as="li" key={x.titre} effet="gauche">
                  {x.lien ? (
                    <a href={x.lien} target="_blank" rel="noopener noreferrer">
                      <IconeDoc />
                      <span><span className="titre-doc">{x.titre}</span><small>{x.type} · {dateLongue(x.date)} · <b>Lire le PDF</b><span className="sr"> (nouvel onglet)</span></small></span>
                    </a>
                  ) : (
                    <span className="doc-inactif">
                      <IconeDoc />
                      <span><span className="titre-doc">{x.titre}</span><small>{x.type} · {dateLongue(x.date)} · PDF à venir</small></span>
                    </span>
                  )}
                </Element>
              ))}
            </Cascade>
          </div>
          <div className="colonne">
            <div className="tete-colonne">
              <Apparait as="h2" effet="rideau" duree={0.9} delai={0.1}>Agenda</Apparait>
              <a className="lien-fort" href="#/evenements">Tout l’agenda</a>
            </div>
            <Cascade as="ul" className="liste-agenda compacte" pas={0.12} delai={0.25}>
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

            <div className="bloc-journaux">
              <div className="tete-colonne">
                <Apparait as="h2" effet="rideau" duree={0.9}>Journaux officiels étrangers</Apparait>
              </div>
              <Cascade as="ul" className="journaux" pas={0.08} delai={0.15}>
                {JOURNAUX.map((j) => (
                  <Element as="li" key={j.pays} effet="zoom">
                    <a href={j.lien} target="_blank" rel="noopener noreferrer">
                      <Drapeau code={j.code} />
                      <span><b>{j.pays}</b><small>{j.site}</small></span>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
                      <span className="sr"> (nouvel onglet)</span>
                    </a>
                  </Element>
                ))}
              </Cascade>
            </div>
           </div>
        </div>
      </section>
    </>
  );
}
