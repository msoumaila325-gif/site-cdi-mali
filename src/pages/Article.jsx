import { ACTUALITES } from '../contenu/actualites.js';
import { MENU } from '../contenu/site.js';
import { Html, PageInterieure } from '../composants/Cadre.jsx';
import { Provisoire, Visuel } from '../composants/Dessins.jsx';
import { dateLongue } from '../outils.js';
import Introuvable from './Introuvable.jsx';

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
        <p className="meta">Publié le {dateLongue(a.date)} <Provisoire si={a.exemple} /></p>
        {a.exemple && <p className="avertissement-exemple">Actualité fictive, publiée pour montrer la mise en page. Elle sera retirée ou remplacée par le CDI.</p>}
        {a.image && <figure className="image"><Visuel image={a.image} alt="" /></figure>}
        <Html html={a.corps} />
      </article>
      <nav className="suite-articles" aria-label="Autres actualités">
        {precedent ? <a href={`#/article/${precedent.slug}`}><small>Actualité précédente</small>{precedent.titre}</a> : <span />}
        {suivant ? <a className="droite" href={`#/article/${suivant.slug}`}><small>Actualité suivante</small>{suivant.titre}</a> : <span />}
      </nav>
    </PageInterieure>
  );
}
