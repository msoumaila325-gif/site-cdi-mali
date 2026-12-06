import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BarreDefilement, COURBE } from './composants/Anime.jsx';
import { Entete, PiedDePage } from './composants/Cadre.jsx';
import { trouverRubrique } from './contenu/site.js';
import { ACTUALITES } from './contenu/actualites.js';
import { useChemin } from './outils.js';
import Accueil from './pages/Accueil.jsx';
import Article from './pages/Article.jsx';
import Rubrique, { Recherche } from './pages/Rubrique.jsx';

const NOM = 'CDI Mali – Commissariat au Développement Institutionnel';

/* Choisit la page à afficher selon l'adresse */
function choisir(chemin) {
  const [debut, ...reste] = chemin.split('/');
  if (!debut) { return { page: <Accueil />, groupe: 'accueil', titre: '' }; }
  if (debut === 'article') {
    const a = ACTUALITES.find((x) => x.slug === reste[0]);
    return { page: <Article slug={reste[0]} />, groupe: 'agenda', titre: a ? a.titre : 'Page introuvable' };
  }
  if (debut === 'recherche') {
    const mots = reste.join('/');
    return { page: <Recherche mots={mots} />, groupe: null, titre: `Recherche : ${mots}` };
  }
  const t = trouverRubrique(debut);
  return {
    page: <Rubrique id={debut} />,
    groupe: t ? (t.groupe ? t.groupe.id : t.rubrique.id) : null,
    titre: t ? t.rubrique.titre : ''
  };
}

export default function App() {
  const chemin = useChemin();
  const { page, groupe, titre } = choisir(chemin);

  useEffect(() => {
    document.title = titre ? `${titre} – ${NOM}` : NOM;
  }, [chemin, titre]);

  return (
    <MotionConfig reducedMotion="user">
      <BarreDefilement />
      <a className="lien-evitement" href="#contenu" onClick={(ev) => { ev.preventDefault(); document.getElementById('contenu').focus(); }}>Aller au contenu</a>
      {/* Bandeau de démonstration : supprimer ces 3 lignes à la mise en ligne définitive */}
      <div className="bandeau-demo" role="note">
        <b>Version de démonstration</b><span className="detail"> : les textes et les images seront remplacés par les contenus officiels.</span>
      </div>
      <Entete groupeActif={groupe} />
      {/* Transition entre pages : l'ancienne page s'efface, on remonte en haut,
          puis la nouvelle apparaît. */}
      <AnimatePresence mode="wait" initial={false}
        onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.main id="contenu" tabIndex={-1} key={chemin}
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: COURBE }}>
          {page}
        </motion.main>
      </AnimatePresence>
      <PiedDePage />
    </MotionConfig>
  );
}
