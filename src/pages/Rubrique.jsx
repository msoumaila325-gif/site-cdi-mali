import { useState } from 'react';
import { ACTUALITES } from '../contenu/actualites.js';
import { ANCIENS_COMMISSAIRES, DOCUMENTS, documentParId, EVENEMENTS, PAGES, PROGRAMMES, TEXTES } from '../contenu/pages.js';
import { SITE, trouverRubrique } from '../contenu/site.js';
import { Html, PageInterieure } from '../composants/Cadre.jsx';
import { motion } from 'motion/react';
import { Apparait, Cascade, COURBE, Element } from '../composants/Anime.jsx';
import { Arbre, IconeDoc, Visuel } from '../composants/Dessins.jsx';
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

/* Décalage d'apparition des éléments d'une liste (plafonné) */
const pas = (i) => Math.min(i, 6) * 0.06;

/* Image dévoilée de bas en haut, en suivant l'apparition de sa carte */
const VOLET = {
  cache: { clipPath: 'inset(100% 0 0 0)' },
  visible: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 0.9, ease: COURBE, delay: 0.15 } }
};
/* Page de calendrier qui se rabat */
const BASCULE = {
  cache: { rotateX: -90, transformPerspective: 600 },
  visible: { rotateX: 0, transformPerspective: 600, transition: { type: 'spring', stiffness: 140, damping: 14, delay: 0.15 } }
};

function CarteArticle({ a, i = 0 }) {
  return (
    <Apparait as="a" delai={pas(i)} className="carte-article" href={`#/article/${a.slug}`}>
      <motion.div className="vignette" variants={VOLET}><Visuel image={a.image} /></motion.div>
      <div>
        <span className="date-texte">{dateLongue(a.date)}</span>
        <h3>{a.titre}</h3>
        <p>{couper(a.resume, 40)}</p>
        <span className="lien-fort">Lire l’article</span>
      </div>
    </Apparait>
  );
}

function Vide({ children }) { return <p className="vide">{children}</p>; }

const IcoTelecharger = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14" /></svg>;
const IcoLire = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>;

/* Carte « document de référence » : icône PDF, infos et boutons */
function CarteDocument({ d, titre = d.titre }) {
  return (
    <div className="carte-document">
      <IconeDoc />
      <div className="infos-doc">
        <small>{d.type}{d.pages ? ` · ${d.pages} pages` : ''} · PDF {d.taille}</small>
        <b>{titre}</b>
        <span>{d.auteur} · {dateLongue(d.date)}</span>
      </div>
      <div className="actions-doc">
        <a className="bouton bleu" href={d.lien} target="_blank" rel="noopener noreferrer"><IcoLire />Lire en ligne</a>
        <a className="bouton contour-bleu" href={d.lien} download><IcoTelecharger />Télécharger</a>
      </div>
    </div>
  );
}

/* Page d'un document de politique publique : présentation + lecture intégrée */
function PageDocument({ d, commun }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <PageInterieure {...commun} titre={d.titre} sousTitre={d.sousTitre}>
      <article className="article page-document">
        <CarteDocument d={d} titre={d.sousTitre || d.titre} />
        <p className="chapo">{d.resume}</p>
        <Html html={d.corps} />
        <div className="lecteur-doc">
          {ouvert ? (
            <iframe title={`Document : ${d.titre}`} src={`${d.lien}#view=FitH`} />
          ) : (
            <button type="button" className="ouvrir-lecteur" onClick={() => setOuvert(true)}>
              <IcoLire /> Afficher le document ici <small>({d.pages} pages · {d.taille})</small>
            </button>
          )}
        </div>
      </article>
    </PageInterieure>
  );
}

/* ---------- Contact ---------- */
const MOTIFS = ['Demande d’appui', 'Avis technique', 'Documentation', 'Rendez-vous', 'Autre'];

const Ico = {
  tel: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>,
  mail: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.4l8 5 8-5V7H4zm16 2.75-7.47 4.67a1 1 0 0 1-1.06 0L4 9.75V17h16z" /></svg>,
  lieu: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5z" /></svg>,
  heure: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm1 3v4.6l3.2 1.9-1 1.7L11 12.7V7z" /></svg>,
  envoi: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20.5V14l9-2-9-2V3.5L22 12z" /></svg>
};

/* Envoi du formulaire : le message part directement vers l'adresse du CDI
   grâce au service FormSubmit (https://formsubmit.co), sans serveur.
   Au tout premier envoi, FormSubmit écrit à cdi@cdi.gouv.ml pour demander
   une confirmation (lien « Activate Form ») : il faut cliquer dessus une
   seule fois, ensuite les messages arrivent normalement. */
const ENVOI_URL = `https://formsubmit.co/ajax/${SITE.email}`;

function Contact() {
  /* etat : 'pret' | 'envoi' | 'ok' | 'activation' | 'erreur' */
  const [etat, setEtat] = useState('pret');
  const [secours, setSecours] = useState('');
  const [motif, setMotif] = useState(MOTIFS[0]);
  const envoyer = async (ev) => {
    ev.preventDefault();
    const f = ev.target;
    if (f._honey.value) { return; } /* piège à robots */
    const sujet = `[${motif}] ${f.objet.value}`;
    /* lien de secours (logiciel de messagerie) si le service ne répond pas */
    setSecours(`mailto:${SITE.email}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(`${f.message.value}\n\n${f.nom.value}\n${f.courriel.value}`)}`);
    setEtat('envoi');
    try {
      const rep = await fetch(ENVOI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Site CDI – ${sujet}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: f.courriel.value,
          Motif: motif,
          Nom: f.nom.value,
          Email: f.courriel.value,
          Objet: f.objet.value,
          Message: f.message.value
        })
      });
      const res = await rep.json().catch(() => ({}));
      if (rep.ok && String(res.success) === 'true') { setEtat('ok'); f.reset(); setMotif(MOTIFS[0]); }
      else if (/activat/i.test(res.message || '')) { setEtat('activation'); }
      else { setEtat('erreur'); }
    } catch {
      setEtat('erreur');
    }
  };
  /* Carte : zone affichée autour du point, et liens externes */
  const { lat, lon, zoom } = SITE.carte;
  const d = 0.006;
  const carteIntegree = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - d * 1.6}%2C${lat - d}%2C${lon + d * 1.6}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lon}`;
  const carteLien = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`;
  const itineraire = `https://www.openstreetmap.org/directions?route=%3B${lat}%2C${lon}`;
  const canaux = [
    { cle: 'tel', titre: 'Téléphone', valeur: SITE.telephones[0], detail: SITE.telephones.slice(1).join(' · '), lien: `tel:${SITE.telephones[0].replace(/[^\d+]/g, '')}`, couleur: 'var(--vert)' },
    { cle: 'mail', titre: 'E-mail', valeur: SITE.email, detail: 'Réponse sous quelques jours ouvrés', lien: `mailto:${SITE.email}`, couleur: 'var(--jaune)' },
    { cle: 'lieu', titre: 'Adresse', valeur: 'Dar-Salam, Bamako', detail: SITE.adresse.replace(', Bamako', ''), lien: '#carte-cdi', couleur: 'var(--rouge)' }
  ];
  return (
    <div className="contact">
      <Cascade as="ul" className="canaux" pas={0.1} auChargement delai={0.35}>
        {canaux.map((c) => (
          <Element as="li" key={c.cle} effet="bascule">
            <a href={c.lien} style={{ '--c': c.couleur }}
              onClick={c.cle === 'lieu' ? (ev) => {
                /* le site utilise l'adresse (#/…) pour changer de page : on défile vers la carte sans y toucher */
                ev.preventDefault();
                document.getElementById('carte-cdi')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              } : undefined}>
              <span className="pastille">{Ico[c.cle]}</span>
              <small>{c.titre}</small>
              <b>{c.valeur}</b>
              <span className="detail">{c.detail}</span>
            </a>
          </Element>
        ))}
      </Cascade>

      <div className="contact-grille">
        <div className="colonne-contact">
        <Apparait as="aside" className="infos-contact" effet="gauche" auChargement delai={0.6}>
          <Arbre animee={false} decoratif className="deco" id="deco-contact" />
          <h2>Accueil du public</h2>
          <ul className="horaires">
            <li><span>Lundi – jeudi</span><b>8 h – 16 h</b></li>
            <li><span>Vendredi</span><b>8 h – 17 h 30</b></li>
            <li><span>Samedi – dimanche</span><b>Fermé</b></li>
          </ul>
          <p className="note">{Ico.heure} Pour une audience avec le Commissaire, précisez l’objet de la rencontre : le Secrétariat vous recontacte.</p>
          <a className="lien-fb" href={SITE.facebook} target="_blank" rel="noopener noreferrer">Suivre l’actualité du CDI sur Facebook →</a>
        </Apparait>

        {/* Carte interactive (OpenStreetMap, sans clé ni compte) */}
        <Apparait id="carte-cdi" className="carte-contact" effet="monte" auChargement delai={0.8}>
          <div className="tete-carte">
            <span className="pastille-carte">{Ico.lieu}</span>
            <div><b>Nous trouver</b><small>{SITE.adresse}</small></div>
          </div>
          <iframe title={`Carte : ${SITE.nom}, ${SITE.adresse}`} src={carteIntegree} loading="lazy" referrerPolicy="no-referrer" />
          <div className="pied-carte">
            <a href={carteLien} target="_blank" rel="noopener noreferrer">Agrandir la carte ↗</a>
            <a href={itineraire} target="_blank" rel="noopener noreferrer">Itinéraire ↗</a>
          </div>
        </Apparait>
        </div>

        <Apparait as="form" className="formulaire" effet="monte" auChargement delai={0.7} onSubmit={envoyer}>
          <div className="plein tete-form">
            <h2>Écrire au Commissariat</h2>
            <p>Tous les champs sont obligatoires.</p>
          </div>
          <fieldset className="plein motifs">
            <legend>Motif de votre demande</legend>
            {MOTIFS.map((m) => (
              <label key={m} className={motif === m ? 'choisi' : undefined}>
                <input type="radio" name="motif" value={m} checked={motif === m} onChange={() => setMotif(m)} />{m}
              </label>
            ))}
          </fieldset>
          <div><label htmlFor="c-nom">Nom et prénom</label><input id="c-nom" name="nom" required autoComplete="name" placeholder="Ex. Aminata Traoré" /></div>
          <div><label htmlFor="c-mail">Adresse e-mail</label><input id="c-mail" name="courriel" type="email" required autoComplete="email" placeholder="nom@exemple.ml" /></div>
          <div className="plein"><label htmlFor="c-objet">Objet</label><input id="c-objet" name="objet" required placeholder="En une phrase" /></div>
          <div className="plein champ-message"><label htmlFor="c-msg">Message</label><textarea id="c-msg" name="message" rows="6" required placeholder="Décrivez votre demande, la structure concernée et vos coordonnées téléphoniques si besoin." /></div>
          <div className="plein envoi">
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr" aria-hidden="true" />
            <div className="plein etat-envoi" role="status" aria-live="polite">
              {etat === 'ok' && <p className="message-ok">Merci, votre message a bien été envoyé au Commissariat. Une réponse vous sera adressée par e-mail.</p>}
              {etat === 'activation' && <p className="message-erreur">Le formulaire est en cours d’activation par le CDI : votre message n’a pas pu être transmis. Merci de <a href={secours}>l’envoyer avec votre messagerie</a>.</p>}
              {etat === 'erreur' && <p className="message-erreur">L’envoi n’a pas abouti (connexion ou service indisponible). Réessayez, ou <a href={secours}>envoyez-le avec votre messagerie</a>.</p>}
            </div>
            <button className="bouton bleu" type="submit" disabled={etat === 'envoi'}>
              {etat === 'envoi' ? 'Envoi en cours…' : <>Envoyer le message {Ico.envoi}</>}
            </button>
            <p className="destinataire">Le formulaire est envoyé à : <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
        </Apparait>
      </div>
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

  /* rubrique qui renvoie vers un autre site (ex. anciennes adresses en favori) */
  if (r.type === 'externe') {
    window.location.replace(r.lien);
    return <PageInterieure titre={r.titre}><p className="vide">Redirection vers <a href={r.lien}>{r.lien}</a>…</p></PageInterieure>;
  }

  if (r.type === 'document') { return <PageDocument d={documentParId(r.id)} commun={commun} />; }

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
            {p.document && (() => {
              const d = DOCUMENTS.find((x) => x.titre === p.document);
              return d ? <><h2>Document de référence</h2><CarteDocument d={d} /></> : null;
            })()}
          </article>
          {liees.length > 0 && <><h2 className="titre-liees">Actualités liées</h2>{liees.map((a, i) => <CarteArticle key={a.slug} a={a} i={i} />)}</>}
        </PageInterieure>
      );
    }

    case 'actualites':
      return (
        <PageInterieure {...commun} titre="Actualités" sousTitre="Ateliers, réformes et rendez-vous du Commissariat.">
          {ACTUALITES.map((a, i) => <CarteArticle key={a.slug} a={a} i={i} />)}
        </PageInterieure>
      );

    case 'agenda':
      return (
        <PageInterieure {...commun} titre="Événements" sousTitre="Ateliers, rencontres et rendez-vous de la réforme de l’État.">
          {EVENEMENTS.map((x, i) => (
            <Apparait className="evenement" key={x.titre} delai={pas(i)} effet="droite">
              <motion.span className="calendrier" variants={BASCULE}><i>{moisCourt(x.date)}</i><b>{jour(x.date) || '…'}</b><em>{x.date.slice(0, 4)}</em></motion.span>
              <div>
                <h3>{x.lien ? <a href={x.lien}>{x.titre}</a> : x.titre}</h3>
                <small>{x.jour === null ? `${dateLongue(x.date)} (date à confirmer)` : periode(x.date, x.fin)}{x.lieu ? `, ${x.lieu}` : ''}</small>
                <p>{x.texte}</p>
              </div>
            </Apparait>
          ))}
        </PageInterieure>
      );

    case 'textes':
      return (
        <PageInterieure {...commun} titre="Textes et Règlements" sousTitre="Les textes de création, d’organisation et de fonctionnement du Commissariat.">
          <ul className="documents">
            {TEXTES.map((x, i) => (
              <Apparait as="li" key={x.titre} delai={pas(i)} effet="gauche">
                <IconeDoc />
                <div><span className="titre-doc">{x.titre}</span><small>{x.type} · {dateLongue(x.date)}{x.source ? ` · ${x.source}` : ''}</small></div>
                {x.lien
                  ? <a className="telecharger" href={x.lien} target="_blank" rel="noopener noreferrer">Consulter</a>
                  : <span className="telecharger desactive" title="Le PDF de ce texte reste à ajouter">PDF à venir</span>}
              </Apparait>
            ))}
          </ul>
        </PageInterieure>
      );

    case 'documents':
      return (
        <PageInterieure {...commun} titre="Politique Publique" sousTitre="Visions, stratégies et politiques nationales qui orientent la modernisation de l’État.">
          {DOCUMENTS.length
            ? <ul className="documents">{DOCUMENTS.map((x, i) => (
              <Apparait as="li" key={x.titre} delai={pas(i)} effet="gauche">
                <IconeDoc />
                <div>
                  {x.id ? <a className="titre-doc" href={`#/${x.id}`}>{x.titre}</a> : <span className="titre-doc">{x.titre}</span>}
                  <small>{x.type ? `${x.type} · ` : ''}{x.auteur ? `${x.auteur} · ` : ''}{dateLongue(x.date)}{x.pages ? ` · ${x.pages} pages` : ''}</small>
                </div>
                {x.lien
                  ? <a className="telecharger" href={x.lien} target="_blank" rel="noopener noreferrer">Consulter <small>PDF {x.taille}</small></a>
                  : <span className="telecharger desactive" title="Le PDF de ce document reste à ajouter">PDF à venir</span>}
              </Apparait>))}</ul>
            : <Vide><span className="a-completer">Documents à fournir par le CDI</span> (politique nationale de modernisation de l’État, documents du PDI, rapports…).</Vide>}
        </PageInterieure>
      );

    case 'galerie':
      return (
        <PageInterieure {...commun} titre="Anciens Commissaires" sousTitre="Les Commissaires qui se sont succédé à la tête du CDI depuis 2001.">
          {ANCIENS_COMMISSAIRES.length
            ? <div className="galerie">{ANCIENS_COMMISSAIRES.map((x, i) => <Apparait className="portrait" key={x.rang || x.nom} delai={pas(i)} effet="zoom"><div className="photo"><Visuel image={x.photo} alt={x.nom} /></div>{x.rang && <small className="rang">{x.rang}</small>}<h3>{x.exemple ? <span className="a-completer">{x.nom}</span> : x.nom}</h3><p>{x.periode}</p></Apparait>)}</div>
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
          {res.map((x, i) => (
            <Apparait as="li" key={x.titre + x.lien} delai={pas(i)} effet="flou">
              <a href={x.lien}><small>{x.type}{x.date ? ` · ${dateLongue(x.date)}` : ''}</small><strong>{x.titre}</strong><span>{x.texte}</span></a>
            </Apparait>
          ))}
        </ul>
      ) : <Vide>Aucun résultat. Essayez avec d’autres mots, par exemple « décret », « ressources humaines » ou « PDI ».</Vide>}
    </PageInterieure>
  );
}
