/* =====================================================================
   Pages fixes, programmes, textes, agenda, anciens Commissaires
   ---------------------------------------------------------------------
   Les passages marqués <span class="a-completer">…</span> sont des
   emplacements à remplir par le CDI : ils apparaissent surlignés en
   jaune sur le site tant qu'ils ne sont pas remplacés.
   ===================================================================== */

const AC = (texte) => `<span class="a-completer">${texte}</span>`;

/* PROV('…') : bloc de FAUX TEXTE de démonstration. Il s'affiche comme un
   texte normal (aucun marquage visuel) : c'est ce repère dans le code qui
   indique ce qu'il reste à remplacer. Remplacer tout l'appel PROV(`…`) par
   le vrai texte quand le CDI l'aura fourni. */
const PROV = (html) => `<div class="provisoire">${html}</div>`;

export const PAGES = {
  'mot-du-commissaire': {
    titre: 'Mot du Commissaire',
    intro: 'Le message du Commissaire au Développement Institutionnel.',
    /* Citation affichée sur la page d'accueil (texte provisoire) */
    citation: 'Moderniser l’État, c’est d’abord mieux servir chaque citoyen : une administration organisée, compétente, intègre et proche des usagers.',
    citationProvisoire: true,
    corps: PROV(`
<p>Chers visiteurs,</p>
<p>Je vous souhaite la bienvenue sur le site officiel du Commissariat au Développement Institutionnel. Cet espace a été conçu pour vous présenter nos missions, nos programmes et nos activités, et pour mettre à votre disposition les textes qui encadrent l’organisation de l’administration publique.</p>
<p>Depuis sa création en 2001, le Commissariat a pour vocation de concevoir la politique nationale de modernisation de l’État et d’en coordonner la mise en œuvre. Ce travail, souvent discret, touche pourtant au quotidien de chaque citoyen : la qualité d’un service public dépend de la clarté de son organisation, de la compétence de ses agents et de la rigueur de ses procédures.</p>
<p>Dans le contexte de la Refondation de l’État, nos priorités sont claires : rationaliser les structures administratives, moderniser la gestion des ressources humaines en valorisant la compétence et le mérite, promouvoir l’équité entre les femmes et les hommes dans la fonction publique, et renforcer la transparence et la redevabilité de l’action publique.</p>
<p>Ces chantiers ne peuvent aboutir sans l’engagement de tous : départements ministériels, collectivités, partenaires sociaux, société civile et partenaires techniques et financiers. Je saisis cette occasion pour les remercier de leur collaboration constante.</p>
<p>Ce site sera régulièrement enrichi. Je vous invite à le consulter souvent et à nous faire part de vos suggestions à travers la rubrique « Contactez-nous ».</p>
<p>Bonne visite.</p>`) + `
<p class="signature">Mamadou DEMBELE<br>Commissaire au Développement Institutionnel</p>`
  },

  mission: {
    titre: 'Mission',
    intro: 'Concevoir la modernisation de l’État et veiller à sa mise en œuvre.',
    corps: `
<p>Le Commissariat au Développement Institutionnel (CDI) est chargé d’<strong>élaborer les éléments de la politique nationale de modernisation de l’État</strong> et d’<strong>assurer la coordination et le contrôle de sa mise en œuvre</strong>.</p>
<p>À ce titre, le CDI a élaboré le Programme de Développement Institutionnel (PDI) et travaille à sa mise en œuvre. Il assure notamment le secrétariat de la Commission de coordination du Programme de Développement Institutionnel, créée par le Décret n°06-197/PM-RM du 26 avril 2006.</p>
<h2>Ce que fait le CDI au quotidien</h2>
<ul>
  <li><strong>Réformer les textes</strong> qui organisent les services publics, par exemple la relecture de la Loi n°2014-049 du 19 septembre 2014 portant principes fondamentaux de la création, de l’organisation et du contrôle des services publics.</li>
  <li><strong>Rationaliser l’organisation</strong> des structures administratives : textes de création, d’organisation et de fonctionnement, cadres organiques.</li>
  <li><strong>Renforcer les capacités</strong> des cadres de l’administration, notamment en gestion des ressources humaines et en équité femmes-hommes.</li>
  <li><strong>Suivre et évaluer</strong> la mise en œuvre des réformes institutionnelles, en lien avec les départements ministériels et les partenaires techniques et financiers.</li>
</ul>
<p>Le CDI relève du ${'Ministère de la Refondation de l’État, chargé des Relations avec les Institutions'}.</p>
<p class="note">${AC('À faire valider par le CDI : formulation officielle des attributions telle qu’elle figure dans l’Ordonnance n°01-022/P-RM du 20 mars 2001 et ses textes modificatifs.')}</p>`
  },

  creation: {
    titre: 'Création',
    intro: 'Le CDI a été créé en 2001 et organisé par décret en 2006.',
    corps: `
<ol class="frise">
  <li><span class="annee">20 mars 2001</span><div><strong>Création du Commissariat</strong><p>Ordonnance n°01-022/P-RM du 20 mars 2001 portant création du Commissariat au Développement Institutionnel.</p></div></li>
  <li><span class="annee">6 juin 2001</span><div><strong>Ratification par la loi</strong><p>Loi n°01-038 du 06 juin 2001 portant ratification de l’Ordonnance n°01-022/P-RM.</p></div></li>
  <li><span class="annee">26 avril 2006</span><div><strong>Coordination du PDI</strong><p>Décret n°06-197/PM-RM portant création de la Commission de coordination du Programme de Développement Institutionnel, dont le CDI assure le secrétariat.</p></div></li>
  <li><span class="annee">29 décembre 2006</span><div><strong>Organisation et cadre organique</strong><p>Décret n°06-551/P-RM fixant l’organisation et les modalités de fonctionnement du CDI, et Décret n°06-552/P-RM déterminant son cadre organique.</p></div></li>
  <li><span class="annee">21 février 2024</span><div><strong>Nomination du Commissaire</strong><p>Décret n°2024-0094/PT-RM portant nomination de Monsieur Mamadou DEMBELE en qualité de Commissaire au Développement Institutionnel.</p></div></li>
</ol>
<p>Les textes sont disponibles dans la rubrique <a href="#/textes-et-reglements">Textes et Règlements</a>.</p>`
  },

  'organisation-et-fonctionnement': {
    titre: 'Organisation et Fonctionnement',
    intro: 'Une direction, des services d’appui et cinq départements sectoriels.',
    organigramme: true,
    corps: `
<p>Selon le cadre organique fixé par le Décret n°06-552/P-RM du 29 décembre 2006, le Commissariat au Développement Institutionnel comprend :</p>
<ul>
  <li><strong>la Direction</strong> : le Commissaire au Développement Institutionnel et le Commissaire adjoint ;</li>
  <li><strong>le Secrétariat</strong> ;</li>
  <li><strong>la Cellule des Études générales et de l’Évaluation</strong>, qui couvre les ressources humaines, les structures et procédures, la déconcentration, la décentralisation, les finances publiques, la communication stratégique et le suivi-évaluation ;</li>
  <li><strong>le Centre de Documentation et d’Informatique</strong> ;</li>
  <li><strong>cinq départements sectoriels</strong> : Secteur rural, Secteur Infrastructures, Secteur Économie, Secteur Social et Secteur Gouvernance. Chacun suit les ressources humaines et les structures et procédures de son secteur.</li>
</ul>
<p>Le CDI dispose également d’une Cellule de Communication.</p>
<p class="note">${AC('À vérifier par le CDI : cette organisation est celle de 2006. Indiquer ici les éventuelles modifications intervenues depuis, et joindre l’organigramme officiel.')}</p>`
  },

  /* « Démarches administratives » : lien direct vers https://demarchesadministratives.gouv.ml/ (voir site.js) */

  'mentions-legales': {
    titre: 'Mentions légales',
    corps: `
<p>Site officiel du Commissariat au Développement Institutionnel (CDI) – République du Mali.</p>
<p>Quartier Administratif, Dar-Salam Rue 563, Bamako.</p>
${PROV(`
<h2>Directeur de la publication</h2>
<p>Le Commissaire au Développement Institutionnel.</p>
<h2>Réalisation et mise à jour</h2>
<p>Cellule de Communication du CDI.</p>
<h2>Hébergement</h2>
<p>Nom et adresse de l’hébergeur à préciser.</p>
<h2>Propriété des contenus</h2>
<p>Les textes officiels publiés sur ce site peuvent être librement reproduits, sous réserve d’en citer la source. Les autres contenus (textes, photographies, logo) restent la propriété du Commissariat au Développement Institutionnel et ne peuvent être réutilisés sans autorisation.</p>
<h2>Données personnelles</h2>
<p>Le formulaire de contact ouvre simplement votre logiciel de messagerie : aucune donnée n’est enregistrée par le site.</p>`)}`
  },

  aide: {
    titre: 'Aide / Mode d’emploi',
    corps: `
<p>Le menu en haut de page donne accès à toutes les rubriques du site. La loupe « Recherche » permet de retrouver une actualité, un texte ou une page à partir de quelques mots.</p>
<p>Les textes officiels sont regroupés dans <a href="#/textes-et-reglements">Textes et Règlements</a>. Pour écrire au Commissariat, utilisez la page <a href="#/contactez-nous">Contactez-nous</a>.</p>`
  }
};

/* ---------- Programmes ---------- */
export const PROGRAMMES = {
  pdi: {
    sigle: 'PDI',
    nom: 'Programme de Développement Institutionnel',
    couleur: 'var(--vert)',
    image: 'images/actualites/comite-pdi.svg',
    resume: 'Le programme de modernisation de l’administration publique, élaboré et suivi par le CDI.',
    corps: `
<p>Le Programme de Développement Institutionnel (PDI) est l’outil de mise en œuvre de la politique de modernisation de l’État. Il a été élaboré par le Commissariat au Développement Institutionnel, qui travaille à sa mise en œuvre.</p>
<p>Sa coordination est assurée par une Commission de coordination créée par le Décret n°06-197/PM-RM du 26 avril 2006. Présidée par le ministre chargé de la Réforme de l’État, elle réunit les départements ministériels, les représentants des collectivités, des syndicats, du secteur privé et de la société civile. Le CDI en assure le secrétariat.</p>
<p>Une deuxième génération du programme (PDI-2) vise à consolider les acquis du premier programme, notamment par une gestion des ressources humaines fondée sur les compétences et le mérite, et par davantage de transparence et de redevabilité.</p>
${PROV(`
<h2>Les axes du programme</h2>
<ul>
  <li><strong>Axe 1 – Réorganiser l’État</strong> : adapter les structures administratives à leurs missions et clarifier la répartition des compétences entre l’État central, les services déconcentrés et les collectivités.</li>
  <li><strong>Axe 2 – Valoriser les ressources humaines</strong> : recruter, former et promouvoir les agents sur la base de la compétence et du mérite.</li>
  <li><strong>Axe 3 – Améliorer la gestion publique</strong> : moderniser les procédures, renforcer le contrôle et la transparence.</li>
  <li><strong>Axe 4 – Rapprocher l’administration des usagers</strong> : simplifier les démarches et améliorer l’accueil et l’information.</li>
</ul>
<h2>Chiffres clés</h2>
<ul class="chiffres">
  <li><b>4</b><span>axes stratégiques</span></li>
  <li><b>30+</b><span>départements et structures associés</span></li>
  <li><b>2</b><span>générations de programme</span></li>
</ul>`)}`
  },
  pnev: {
    sigle: 'PNEV',
    nom: AC('Intitulé complet à confirmer'),
    nomTexte: 'Intitulé à confirmer',
    couleur: 'var(--jaune)',
    image: 'images/actualites/cadres-organiques.svg',
    resume: 'Présentation provisoire : objectifs, actions et résultats attendus du programme.',
    corps: PROV(`
<p>Le PNEV est un programme national auquel le Commissariat au Développement Institutionnel apporte son expertise en matière d’organisation administrative et de renforcement des capacités.</p>
<h2>Objectifs</h2>
<ul>
  <li>Renforcer les capacités des structures publiques chargées de sa mise en œuvre ;</li>
  <li>Améliorer la coordination entre les acteurs concernés ;</li>
  <li>Mettre en place un dispositif de suivi-évaluation fiable.</li>
</ul>
<h2>Actions réalisées</h2>
<p>Ateliers de formation, appui à l’élaboration des textes d’organisation, missions de terrain et production de guides méthodologiques.</p>
<h2>Résultats attendus</h2>
<p>Des services mieux organisés, des agents mieux formés et des résultats mesurables au bénéfice des populations.</p>`)
  },
  snlcc: {
    sigle: 'SNLCC',
    nom: 'Stratégie nationale de Lutte contre la Corruption',
    couleur: 'var(--rouge)',
    image: 'images/actualites/merite-integrite.svg',
    resume: 'La stratégie de l’État pour une gouvernance publique plus intègre, transparente et redevable.',
    document: 'Stratégie nationale de Lutte contre la Corruption (SNLCC)',
    corps: `
<p>La Stratégie nationale de Lutte contre la Corruption (SNLCC) est animée par un Secrétariat permanent, placé dans le champ du Ministère de la Refondation de l’État, chargé des Relations avec les Institutions.</p>
<p>Elle mobilise les départements ministériels, les structures de contrôle, la société civile, le secteur privé et les partenaires techniques et financiers, notamment autour de son système de suivi-évaluation et de la valorisation des structures publiques performantes en matière d’intégrité.</p>
<p>Voir aussi l’actualité : <a href="#/article/valoriser-le-merite-pour-renforcer-l-integrite">Valoriser le mérite pour renforcer l’intégrité</a>.</p>
${PROV(`
<h2>Les axes de la stratégie</h2>
<ul>
  <li><strong>Prévention</strong> : sensibiliser les agents publics et les usagers, diffuser les codes de conduite.</li>
  <li><strong>Détection et sanction</strong> : renforcer les structures de contrôle et la coopération avec la justice.</li>
  <li><strong>Valorisation de l’intégrité</strong> : distinguer les structures publiques exemplaires sur la base de critères transparents.</li>
  <li><strong>Suivi-évaluation</strong> : mesurer les progrès à l’aide d’indicateurs partagés.</li>
</ul>`)}`
  },
  csre: {
    sigle: 'CSRE',
    nom: 'Cadre stratégique de la Refondation de l’État 2022-2031',
    couleur: 'var(--bleu)',
    image: 'images/actualites/etats-generaux.svg',
    resume: 'Le cadre de référence des réformes engagées après les Assises nationales de la Refondation, pour la période 2022-2031.',
    document: 'Cadre stratégique de la Refondation de l’État 2022-2031 (CSRE)',
    corps: `
<p>Adopté à la suite des Assises nationales de la Refondation, clôturées le 30 décembre 2021, le Cadre stratégique de la Refondation de l’État (CSRE 2022-2031) est porté par le Ministère de la Refondation de l’État.</p>
<p>Il est accompagné de plusieurs plans d’actions :</p>
<ul>
  <li>le Plan d’actions de la Refondation de l’État (PARE 2022-2026) ;</li>
  <li>le Plan d’actions prioritaires du Gouvernement de Transition (PAPGT 2022-2024) ;</li>
  <li>le Plan d’actions prioritaires complémentaires du Gouvernement de Transition (PACGT 2022-2024).</li>
</ul>`
  }
};

/* ---------- Textes et règlements ---------- */
export const TEXTES = [
  {
    titre: 'Décret n°2024-0094/PT-RM du 21 février 2024 portant nomination du Commissaire au Développement institutionnel',
    date: '2024-02-21', type: 'Décret',
    lien: 'https://sgg-mali.ml/JO/2024/mali-jo-2024-03-3.pdf', source: 'Journal officiel 2024'
  },
  {
    titre: 'Décret n°06-552/P-RM du 29 décembre 2006 déterminant le cadre organique du Commissariat au Développement Institutionnel',
    date: '2006-12-29', type: 'Décret',
    lien: 'https://faolex.fao.org/docs/pdf/mli158044.pdf', source: 'Journal officiel'
  },
  {
    titre: 'Décret n°06-551/P-RM du 29 décembre 2006 fixant l’organisation et les modalités de fonctionnement du Commissariat au Développement Institutionnel',
    date: '2006-12-29', type: 'Décret', lien: '', source: ''
  },
  {
    titre: 'Décret n°06-197/PM-RM du 26 avril 2006 portant création de la Commission de coordination du Programme de Développement Institutionnel',
    date: '2006-04-26', type: 'Décret',
    lien: 'https://sgg-mali.ml/JO/2006/mali-jo-2006-18.pdf', source: 'Journal officiel 2006'
  },
  {
    titre: 'Loi n°01-038 du 06 juin 2001 portant ratification de l’Ordonnance n°01-022/P-RM du 20 mars 2001',
    date: '2001-06-06', type: 'Loi', lien: '', source: ''
  },
  {
    titre: 'Ordonnance n°01-022/P-RM du 20 mars 2001 portant création du Commissariat au Développement Institutionnel',
    date: '2001-03-20', type: 'Ordonnance', lien: '', source: ''
  }
];

/* ---------- Documents de politique publique ----------
   Les PDF sont rangés dans public/programmes/. Pour ajouter un document :
   copier le fichier dans ce dossier et ajouter un bloc ci-dessous.
   - id      : adresse de la page (#/id) si le document a sa propre page
   - fichier : nom exact du fichier dans public/programmes/
   - taille / pages : affichés sur le bouton de téléchargement */
const PDF = (nom) => `programmes/${encodeURIComponent(nom)}`;

export const DOCUMENTS = [
  {
    id: 'vision-mali-2063',
    titre: 'Mali Kura ɲɛtaasira ka bɛn san 2063 ma',
    sousTitre: 'Vision Mali 2063',
    type: 'Vision de développement',
    auteur: 'Gouvernement du Mali – Ministère de l’Économie et des Finances',
    date: '2025-04-15',
    pages: 167, taille: '8,7 Mo',
    lien: PDF('VISION-MALI-2063.pdf'),
    resume: 'La vision de développement à long terme du Mali : elle trace le chemin vers l’émergence économique à l’horizon 2063, en s’appuyant sur les potentialités du pays.',
    corps: `
<p>Née de la volonté des plus hautes autorités de la Transition, la Vision « Mali Kura ɲɛtaasira ka bɛn san 2063 ma » trace le chemin du développement du Mali à l’horizon 2063. Elle vise à bâtir une indépendance économique et financière et une économie émergente, au regard des potentialités et des opportunités du pays.</p>
<p>Son processus d’élaboration a été lancé le 21 décembre 2023 au CICB, en même temps que celui de la Stratégie nationale de développement à moyen terme. La Vision est mise en œuvre par quatre stratégies décennales (2024-2033, 2034-2043, 2044-2053 et 2054-2063).</p>`
  },
  {
    id: 'snedd',
    titre: 'Stratégie nationale pour l’émergence et le développement durable du Mali',
    sousTitre: 'SNEDD 2024-2033',
    type: 'Stratégie nationale',
    auteur: 'Ministère de l’Économie et des Finances',
    date: '2024-12-01',
    pages: 95, taille: '1,3 Mo',
    lien: PDF('STRATEGIE-NATIONALE-DE-DEV-A-MOYEN-TERME-DU-MALI.pdf'),
    resume: 'Première stratégie décennale de mise en œuvre de la Vision Mali 2063, couvrant la période 2024-2033.',
    corps: `
<p>Depuis la rectification de la Transition en mai 2021 et la tenue des Assises nationales de la Refondation (ANR) en décembre 2021, le Mali a engagé de grands chantiers de réformes dans les domaines de la sécurité, de la gouvernance de l’État, de la justice et du développement socio-économique.</p>
<p>Se fondant sur la recommandation des ANR relative à l’atteinte d’une croissance moyenne de 10 % par an, le Gouvernement a élaboré la Vision Mali 2063. La Stratégie nationale pour l’émergence et le développement durable (SNEDD) en couvre la première phase, de 2024 à 2033, afin de valoriser les potentialités et les atouts du territoire et de conduire le développement de manière cohérente, permanente et efficace.</p>`
  },
  {
    id: 'pn-gar',
    titre: 'PN-GAR : Politique nationale de Gestion axée sur les Résultats',
    sousTitre: 'Politique nationale de la GAR – version définitive',
    type: 'Politique nationale',
    auteur: 'Commissariat au Développement Institutionnel',
    date: '2016-09-29',
    pages: 25, taille: '1 Mo',
    lien: PDF('Politique-Nationale-de-la-Gestion-Axée-sur-les-Résultats-GAR-def.pdf.pdf'),
    resume: 'La politique qui fixe le cadre de la gestion axée sur les résultats dans l’administration publique malienne.',
    corps: `
<p>Élaborée par le Commissariat au Développement Institutionnel, la Politique nationale de la Gestion axée sur les Résultats (GAR) fixe le cadre dans lequel l’administration publique planifie, met en œuvre et évalue son action en fonction des résultats attendus.</p>
<p>Le document présente successivement le contexte, la justification, les orientations, les objectifs, les stratégies d’implantation et leurs principes directeurs, les moyens de mise en œuvre et le dispositif de suivi-évaluation.</p>`
  },
  {
    titre: 'Cadre stratégique de la Refondation de l’État 2022-2031 (CSRE)',
    type: 'Cadre stratégique',
    auteur: 'Ministère de la Refondation de l’État',
    date: '2022-08-24',
    pages: 120, taille: '11,5 Mo',
    lien: PDF('Cadre Stratégique de la Refondation de l\'État 2022-2031_Version Numérique.pdf')
  },
  {
    titre: 'Stratégie nationale de Lutte contre la Corruption (SNLCC)',
    type: 'Stratégie nationale',
    auteur: 'Ministère de la Refondation de l’État',
    date: '2023-08-22',
    pages: 45, taille: '1 Mo',
    lien: PDF('DOCUMENT DE LA SNLCC_Version finale 22-08-2023.pdf')
  },
  {
    titre: 'Livret d’accueil et d’intégration de l’agent public',
    type: 'Guide',
    auteur: 'Commissariat au Développement Institutionnel',
    date: '2013-04-01',
    pages: 50, taille: '0,6 Mo',
    lien: PDF('LIVRET D\'ACCUEIL ET D\'INTeGRATION DE L\'AGENT PUBLIC.pdf')
  }
];

/** Document de politique publique à partir de son id de page */
export const documentParId = (id) => DOCUMENTS.find((d) => d.id === id);

/* ---------- Agenda ----------
   exemple: true => événement FICTIF de démonstration. */
export const EVENEMENTS = [
  {
    titre: 'Session de la Commission de coordination du PDI',
    date: '2027-02-18', lieu: 'Salle de conférence du CDI', exemple: true,
    texte: 'Examen du rapport annuel de mise en œuvre du PDI-2 et adoption du plan de travail 2027.'
  },
  {
    titre: 'Atelier de validation du guide des cadres organiques',
    date: '2027-01-21', fin: '2027-01-22', lieu: 'Bamako', exemple: true,
    texte: 'Validation du guide méthodologique destiné aux départements ministériels.'
  },
  {
    titre: 'États généraux de l’Administration',
    date: '2026-12', jour: null,
    lieu: 'Bamako',
    texte: 'Rendez-vous consacré à l’avenir de l’administration publique malienne, annoncé par le Commissaire lors de la clôture de l’atelier du 20 novembre 2026. Date exacte à confirmer.',
    lien: '#/article/cloture-atelier-grh-equite-femmes-hommes'
  },
  {
    titre: 'Atelier sur les critères de mérite en matière d’intégrité',
    date: '2026-11-25', fin: '2026-11-27', lieu: 'Bamako',
    texte: 'Élaboration et validation des critères d’attribution de mérites aux structures de l’État performantes en matière de lutte contre la corruption.',
    lien: '#/article/valoriser-le-merite-pour-renforcer-l-integrite'
  },
  {
    titre: 'Validation technique de l’avant-projet de texte sur les EPEF',
    date: '2026-11-24', fin: '2026-11-25', lieu: 'Salle de conférence du CDI',
    texte: 'Examen de l’avant-projet de texte relatif aux Établissements publics à caractère économique et financier.',
    lien: '#/article/avant-projet-de-texte-epef'
  },
  {
    titre: 'Atelier GRH et équité femmes-hommes dans la fonction publique',
    date: '2026-11-18', fin: '2026-11-20', lieu: 'Salle de conférence du CDI',
    texte: 'Renforcement des capacités des cadres de l’administration publique.',
    lien: '#/article/ouverture-atelier-grh-equite-femmes-hommes'
  }
];

/* ---------- Anciens Commissaires ---------- */
/* Liste FICTIVE (noms et périodes à fournir par le CDI) */
export const ANCIENS_COMMISSAIRES = [
  { nom: 'Nom à compléter', periode: 'Période à compléter', rang: '1er Commissaire', photo: 'images/illustrations/portrait-1.svg', exemple: true },
  { nom: 'Nom à compléter', periode: 'Période à compléter', rang: '2e Commissaire', photo: 'images/illustrations/portrait-2.svg', exemple: true },
  { nom: 'Nom à compléter', periode: 'Période à compléter', rang: '3e Commissaire', photo: 'images/illustrations/portrait-3.svg', exemple: true },
  { nom: 'Nom à compléter', periode: 'Période à compléter', rang: '4e Commissaire', photo: 'images/illustrations/portrait-4.svg', exemple: true }
];
