import { PageInterieure } from '../composants/Cadre.jsx';

export default function Introuvable() {
  return (
    <PageInterieure titre="Page introuvable">
      <div className="article">
        <p>Cette page n’existe pas ou a été déplacée.</p>
        <a className="bouton bleu" href="#/">Retour à l’accueil</a>
      </div>
    </PageInterieure>
  );
}
