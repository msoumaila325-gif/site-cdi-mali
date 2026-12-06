/* =====================================================================
   Animations du site (bibliothèque Motion, ex-Framer Motion)
   ---------------------------------------------------------------------
   Deux familles :
   1. Animations d'ENTRÉE (jouées une fois quand l'élément arrive à l'écran)
      <Apparait effet="…">, <Cascade> + <Element effet="…">, <MotsRevele>
      Effets : monte, gauche, droite, zoom, bascule (rotation 3D), rideau
      (dévoilement par masque), flou.
   2. Animations LIÉES AU DÉFILEMENT (elles suivent la molette en continu)
      <BarreDefilement>, <Parallaxe>, <CitationDefilement>, useDefilement().
   Le réglage « réduire les animations » du visiteur est respecté partout.
   ===================================================================== */
import { Fragment, useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export const COURBE = [0.2, 0.7, 0.2, 1];
const RESSORT = { type: 'spring', stiffness: 120, damping: 18, mass: 0.9 };

/* ---------- 1. Entrées ---------- */
const EFFETS = {
  monte: { cache: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } },
  gauche: { cache: { opacity: 0, x: -48 }, visible: { opacity: 1, x: 0 } },
  droite: { cache: { opacity: 0, x: 48 }, visible: { opacity: 1, x: 0 } },
  zoom: { cache: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1 } },
  /* la carte « tombe » vers l'avant comme une page qu'on rabat */
  bascule: { cache: { opacity: 0, rotateX: -70, y: 20, transformPerspective: 900 }, visible: { opacity: 1, rotateX: 0, y: 0, transformPerspective: 900 } },
  /* dévoilement par un masque qui s'ouvre de gauche à droite */
  rideau: { cache: { clipPath: 'inset(0 100% 0 0)' }, visible: { clipPath: 'inset(0 0% 0 0)' } },
  /* dévoilement de bas en haut (images) */
  volet: { cache: { clipPath: 'inset(100% 0 0 0)' }, visible: { clipPath: 'inset(0% 0 0 0)' } },
  flou: { cache: { opacity: 0, filter: 'blur(10px)', scale: 1.04 }, visible: { opacity: 1, filter: 'blur(0px)', scale: 1 } }
};

const RESSORTS = new Set(['zoom', 'bascule']);

function variantes(effet = 'monte', duree = 0.7, delai = 0) {
  const e = EFFETS[effet] || EFFETS.monte;
  const transition = RESSORTS.has(effet) ? { ...RESSORT, delay: delai } : { duration: duree, ease: COURBE, delay: delai };
  return { cache: e.cache, visible: { ...e.visible, transition } };
}

const VUE = { once: true, amount: 0.25, margin: '0px 0px -60px 0px' };
const declencheur = (auChargement) => (auChargement ? { animate: 'visible' } : { whileInView: 'visible', viewport: VUE });

/** Élément qui s'anime en entrant à l'écran. */
export function Apparait({ as = 'div', effet = 'monte', delai = 0, duree, auChargement = false, children, ...props }) {
  const Balise = motion[as];
  return <Balise variants={variantes(effet, duree, delai)} initial="cache" {...declencheur(auChargement)} {...props}>{children}</Balise>;
}

/** Conteneur dont les <Element> enfants s'animent l'un après l'autre. */
export function Cascade({ as = 'div', pas = 0.09, delai = 0, auChargement = false, children, ...props }) {
  const Balise = motion[as];
  const v = { cache: {}, visible: { transition: { staggerChildren: pas, delayChildren: delai } } };
  return <Balise variants={v} initial="cache" {...declencheur(auChargement)} {...props}>{children}</Balise>;
}

/** Enfant d'une <Cascade>. */
export function Element({ as = 'div', effet = 'monte', duree, children, ...props }) {
  const Balise = motion[as];
  return <Balise variants={variantes(effet, duree)} {...props}>{children}</Balise>;
}

/** Titre dont les mots montent un par un derrière un masque. */
export function MotsRevele({ as = 'h2', texte, pas = 0.06, delai = 0, auChargement = false, ...props }) {
  const Balise = motion[as];
  const mots = texte.split(' ');
  const parent = { cache: {}, visible: { transition: { staggerChildren: pas, delayChildren: delai } } };
  const mot = { cache: { y: '110%' }, visible: { y: '0%', transition: { duration: 0.75, ease: COURBE } } };
  return (
    <Balise variants={parent} initial="cache" {...declencheur(auChargement)} aria-label={texte} {...props}>
      {/* L'espace reste hors du masque : sinon il disparaît en fin de bloc */}
      {mots.map((m, i) => (
        <Fragment key={i}>
          <span className="mot-masque" aria-hidden="true"><motion.span variants={mot}>{m}</motion.span></span>
          {i < mots.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Balise>
  );
}

/* ---------- 2. Liées au défilement ---------- */

/* Position dans un repère 0 → 1 : 'start' = 0, 'center' = 0.5, 'end' = 1, '85%' = 0.85 */
const POSITIONS = { start: 0, center: 0.5, end: 1 };
const lirePos = (mot) => (mot in POSITIONS ? POSITIONS[mot] : parseFloat(mot) / 100);

/** Progression (0 → 1) du passage d'un élément dans l'écran.
    `debut` / `fin` : « point de l'élément » + « point de l'écran »,
    ex. 'start end' = le haut de l'élément touche le bas de l'écran.
    Calcul maison (position de l'élément à chaque défilement) : le suivi
    intégré de Motion restait bloqué après un changement de page. */
export function useDefilement(debut = 'start end', fin = 'end start') {
  const ref = useRef(null);
  const progression = useMotionValue(0);
  useEffect(() => {
    const [e1, v1] = debut.split(' ').map(lirePos);
    const [e2, v2] = fin.split(' ').map(lirePos);
    const calculer = () => {
      const el = ref.current;
      if (!el) { return; }
      const { top, height } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const ecart = (e1 - e2) * height - (v1 - v2) * vh;
      const p = ecart === 0 ? 0 : (top + e1 * height - v1 * vh) / ecart;
      progression.set(Math.min(1, Math.max(0, p)));
    };
    calculer();
    /* la page bouge encore pendant sa transition d'entrée et le chargement des images */
    const relances = [120, 400, 900].map((t) => setTimeout(calculer, t));
    const taille = new ResizeObserver(calculer);
    taille.observe(document.body);
    window.addEventListener('scroll', calculer, { passive: true });
    window.addEventListener('resize', calculer);
    return () => {
      relances.forEach(clearTimeout);
      taille.disconnect();
      window.removeEventListener('scroll', calculer);
      window.removeEventListener('resize', calculer);
    };
  }, [debut, fin, progression]);
  return [ref, progression];
}

/** Transforme une progression en valeur, ou rien si mouvement réduit. */
export function useLie(progression, entree, sortie) {
  const reduit = useReducedMotion();
  const v = useTransform(progression, entree, sortie);
  return reduit ? undefined : v;
}

/** Fine barre aux couleurs du Mali qui suit la lecture de la page. */
export function BarreDefilement() {
  const { scrollYProgress } = useScroll();
  const lisse = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  /* Les couleurs restent à leur place (vert, puis jaune, puis rouge) :
     on découvre la barre de gauche à droite au lieu de l'étirer. */
  const masque = useTransform(lisse, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);
  return <motion.div className="barre-defilement" style={{ clipPath: masque }} aria-hidden="true" />;
}

/** Contenu qui défile plus lentement (ou plus vite) que la page. */
export function Parallaxe({ as = 'div', vitesse = 60, children, style, ...props }) {
  const [ref, p] = useDefilement();
  const y = useLie(p, [0, 1], [-vitesse, vitesse]);
  const Balise = motion[as];
  return <Balise ref={ref} style={{ ...style, y }} {...props}>{children}</Balise>;
}

/** Citation dont les mots s'allument au fil du défilement. */
export function CitationDefilement({ texte, className }) {
  const [ref, p] = useDefilement('start 85%', 'end 45%');
  const reduit = useReducedMotion();
  const mots = texte.split(' ');
  return (
    <p ref={ref} className={className} aria-label={texte}>
      {mots.map((m, i) => (
        <MotAllume key={i} p={p} debut={i / mots.length} fin={(i + 1) / mots.length} eteint={!reduit}>
          {m}{i < mots.length - 1 ? ' ' : ''}
        </MotAllume>
      ))}
    </p>
  );
}

function MotAllume({ p, debut, fin, eteint, children }) {
  const opacity = useTransform(p, [debut, fin], [0.22, 1]);
  return <motion.span aria-hidden="true" style={eteint ? { opacity } : undefined}>{children}</motion.span>;
}
