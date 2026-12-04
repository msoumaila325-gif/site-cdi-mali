import { useState } from 'react';
import { ACTUALITES } from '../contenu/actualites.js';
import { ANCIENS_COMMISSAIRES, DOCUMENTS, EVENEMENTS, PAGES, PROGRAMMES, TEXTES } from '../contenu/pages.js';
import { SITE, trouverRubrique } from '../contenu/site.js';
import { Html, PageInterieure } from '../composants/Cadre.jsx';
import { IconeDoc, Provisoire, Visuel } from '../composants/Dessins.jsx';
import { couper, dateLongue, jour, moisCourt, periode, rechercher, texteBrut } from '../outils.js';
import Introuvable from './Introuvable.jsx';

/* ---------- Organigramme (page Organisation) ---------- */
function Organigramme() {
  return (
    <figure className="organigramme" aria-label="Organigramme du CDI selon le cadre organique de 2006">
      <div className="org-niveau"><div className="org-boite org-tete">Commissaire au Développement Institutionnel<small>Commissaire adjoint</small></div></div>
      <div className="org-niveau org-appui">
        <div className="org-boite">Secrétariat</div>
        <div className="org-boite">Cellule des Études générales et de l’Évaluation</div>
        <div className="org-boite">Centre de Documentation et d’Informatique</div>
      </div>
      <div className="org-niveau org-depts">
        {['Secteur rural', 'Secteur Infrastructures', 'Secteur Économie', 'Secteur Social', 'Secteur Gouvernance'].map((d) => (
          <div key={d} className="org-boite org-dept"><small>Département</small>{d}</div>
        ))}
      </div>
      <figcaption>Selon le Décret n°06-552/P-RM du 29 décembre 2006.</figcaption>
    </figure>
  );
}

function CarteArticle({ a }) {
  return (
    <a className="carte-article" href={`#/article/${a.slug}`}>
      <div className="vignette"><Visuel image={a.image} /></div>
      <div>
        <span className="date-texte">{dateLongue(a.date)}</span> <Provisoire si={a.exemple} />
        <h3>{a.titre}</h3>
        <p>{couper(a.resume, 40)}</p>
        <span className="lien-fort">Lire l’article</span>
      </div>
    </a>
  );
}

function Vide({ children }) { return <p className="vide">{children}</p>; }

/* ---------- Contact ---------- */
function Contact() {
  const [envoye, setEnvoye] = useState(false);
  const envoyer = (ev) => {
    ev.preventDefault();
    const f = ev.target;
    const sujet = encodeURIComponent(f.objet.value);
    const corps = encodeURIComponent(`${f.message.value}\n\n${f.nom.value}\n${f.courriel.value}`);
    window.location.href = `mailto:${SITE.email}?subject=${sujet}&body=${corps}`;
    setEnvoye(true);
  };
  return (
    <div className="contact-grille">
      <div className="coordonnees">
        <dl>
          <dt>Adresse</dt><dd>{SITE.adresse}</dd>
          <dt>Téléphone</dt><dd>{SITE.telephones.map((t) => <span key={t} style={{ display: 'block' }}>{t}</span>)}</dd>
          <dt>Courriel</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
          <dt>Facebook</dt><dd><a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Page officielle du CDI</a></dd>
        </dl>
      </div>
      <form className="formulaire" onSubmit={envoyer}>
        {envoye && <p className="message-ok" role="status">Votre logiciel de messagerie s’est ouvert avec votre message. Il ne reste qu’à l’envoyer.</p>}
        <div><label htmlFor="c-nom">Nom et prénom</label><input id="c-nom" name="nom" required autoComplete="name" /></div>
        <div><label htmlFor="c-mail">Adresse e-mail</label><input id="c-mail" name="courriel" type="email" required autoComplete="email" /></div>
        <div className="plein"><label htmlFor="c-objet">Objet</label><input id="c-objet" name="objet" required /></div>
        <div className="plein"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" rows="6" required /></div>
        <div className="plein"><button className="bouton bleu" type="submit">Écrire au CDI</button></div>
      </form>
    </div>
  );
}

/* ---------- Affichage d'une rubrique selon son type ---------- */
export default function Rubrique({ id }) {
  const trouve = trouverRubrique(id);
  if (!trouve) {
    if (PAGES[id]) {
      const p = PAGES[id];
      return <PageInterieure titre={p.titre}><article className="article"><Html html={p.corps} /></article></PageInterieure>;
    }
    return <Introuvable />;
  }
  const { rubrique: r, groupe } = trouve;
  const commun = { groupe, rubriqueId: r.id };

  switch (r.type) {
    case 'page': {
      const p = PAGES[r.id];
      const estMot = r.id === 'mot-du-commissaire';
      return (
        <PageInterieure {...commun} titre={p.titre} sousTitre={p.intro}>
          <article className="article">
            {estMot && (
              <figure className="portrait-commissaire">
                <img src={SITE.commissaire.photo} alt={`${SITE.commissaire.nom}, ${SITE.commissaire.titre}`} />
                <figcaption><b>{SITE.commissaire.nom}</b>{SITE.commissaire.titre}</figcaption>
              </figure>
            )}
            {p.organigramme && <Organigramme />}
            <Html html={p.corps} />
          </article>
        </PageInterieure>
      );
    }

    case 'programme': {
      const p = PROGRAMMES[r.id];
      const liees = ACTUALITES.filter((a) => a.programme === r.id);
      return (
        <PageInterieure {...commun} titre={`${p.sigle} – ${p.nomTexte || texteBrut(p.nom)}`} sousTitre={p.resume}>
          <article className="article programme-page" style={{ '--c': p.couleur }}>
            <p className="sigle-grand">{p.sigle}</p>
            {p.image && <figure className="image"><Visuel image={p.image} alt="" /></figure>}
            <Html html={p.corps} />
          </article>
          {liees.length > 0 && <><h2 className="titre-liees">Actualités liées</h2>{liees.map((a) => <CarteArticle key={a.slug} a={a} />)}</>}
        </PageInterieure>
      );
    }

    case 'actualites':
      return (
        <PageInterieure {...commun} titre="Actualités" sousTitre="Ateliers, réformes et rendez-vous du Commissariat.">
          {ACTUALITES.map((a) => <CarteArticle key={a.slug} a={a} />)}
        </PageInterieure>
      );

    case 'agenda':
      return (
        <PageInterieure {...commun} titre="Événements" sousTitre="Ateliers, rencontres et rendez-vous de la réforme de l’État.">
          {EVENEMENTS.map((x) => (
            <div className="evenement" key={x.titre}>
              <span className="calendrier"><i>{moisCourt(x.date)}</i><b>{jour(x.date) || '…'}</b><em>{x.date.slice(0, 4)}</em></span>
              <div>
                <h3>{x.lien ? <a href={x.lien}>{x.titre}</a> : x.titre} <Provisoire si={x.exemple} /></h3>
                <small>{x.jour === null ? `${dateLongue(x.date)} (date à confirmer)` : periode(x.date, x.fin)}{x.lieu ? `, ${x.lieu}` : ''}</small>
                <p>{x.texte}</p>
              </div>
            </div>
          ))}
        </PageInterieure>
      );

    case 'textes':
      return (
        <PageInterieure {...commun} titre="Textes et Règlements" sousTitre="Les textes de création, d’organisation et de fonctionnement du Commissariat.">
          <ul className="documents">
            {TEXTES.map((x) => (
              <li key={x.titre}>
                <IconeDoc />
                <div><span className="titre-doc">{x.titre}</span><small>{x.type} · {dateLongue(x.date)}{x.source ? ` · ${x.source}` : ''}</small></div>
                {x.lien
                  ? <a className="telecharger" href={x.lien} target="_blank" rel="noopener noreferrer">Consulter</a>
                  : <span className="telecharger desactive" title="Le PDF de ce texte reste à ajouter">PDF à venir</span>}
              </li>
            ))}
          </ul>
        </PageInterieure>
      );

    case 'documents':
      return (
        <PageInterieure {...commun} titre="Politique Publique" sousTitre="Documents de politique et de stratégie liés à la modernisation de l’État.">
          {DOCUMENTS.length
            ? <ul className="documents">{DOCUMENTS.map((x) => (
              <li key={x.titre}>
                <IconeDoc />
                <div><span className="titre-doc">{x.titre}</span><small>{x.type ? `${x.type} · ` : ''}{dateLongue(x.date)}</small> <Provisoire si={x.exemple} /></div>
                {x.lien
                  ? <a className="telecharger" href={x.lien} target="_blank" rel="noopener noreferrer">Télécharger</a>
                  : <span className="telecharger desactive" title="Le PDF de ce document reste à ajouter">PDF à venir</span>}
              </li>))}</ul>
            : <Vide><span className="a-completer">Documents à fournir par le CDI</span> (politique nationale de modernisation de l’État, documents du PDI, rapports…).</Vide>}
        </PageInterieure>
      );

    case 'galerie':
      return (
        <PageInterieure {...commun} titre="Anciens Commissaires" sousTitre="Les Commissaires qui se sont succédé à la tête du CDI depuis 2001.">
          {ANCIENS_COMMISSAIRES.length
            ? <div className="galerie">{ANCIENS_COMMISSAIRES.map((x) => <div className="portrait" key={x.rang || x.nom}><div className="photo"><Visuel image={x.photo} alt={x.nom} /></div>{x.rang && <small className="rang">{x.rang}</small>}<h3>{x.exemple ? <span className="a-completer">{x.nom}</span> : x.nom}</h3><p>{x.periode}</p></div>)}</div>
            : <Vide><span className="a-completer">Liste à fournir par le CDI</span> : nom, période du mandat et photo de chaque ancien Commissaire.</Vide>}
        </PageInterieure>
      );

    case 'contact':
      return <PageInterieure titre="Contactez-nous" sousTitre="Une question, une demande d’appui, un document ? Écrivez au Commissariat."><Contact /></PageInterieure>;

    default:
      return <Introuvable />;
  }
}

/* ---------- Recherche ---------- */
export function Recherche({ mots }) {
  const res = rechercher(mots);
  return (
    <PageInterieure titre={`Recherche : « ${mots} »`} sousTitre={`${res.length} résultat${res.length > 1 ? 's' : ''}`}>
      {res.length ? (
        <ul className="resultats">
          {res.map((x) => (
            <li key={x.titre + x.lien}>
              <a href={x.lien}><small>{x.type}{x.date ? ` · ${dateLongue(x.date)}` : ''}</small><strong>{x.titre}</strong><span>{x.texte}</span></a>
            </li>
          ))}
        </ul>
      ) : <Vide>Aucun résultat. Essayez avec d’autres mots, par exemple « décret », « ressources humaines » ou « PDI ».</Vide>}
    </PageInterieure>
  );
}
