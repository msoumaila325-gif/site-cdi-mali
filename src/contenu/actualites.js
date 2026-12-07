/* =====================================================================
   Actualités
   ---------------------------------------------------------------------
   Pour ajouter une actualité : copier un bloc { ... }, le coller EN HAUT
   de la liste et remplacer les textes. La plus récente doit être en
   premier.
   - slug  : adresse de la page (minuscules, tirets, sans accents)
   - date  : AAAA-MM-JJ
   - image : chemin d'une photo. Ranger les photos d'une actualité dans
             son propre dossier : public/images/actualites/actuN/
             (laisser '' s'il n'y a pas de photo)
   - alaune : true   => actualité mise en avant sur l'accueil (avant les autres)
   - photos : [ … ]  => galerie « Retour en images » en bas de l'article
   - legende : texte sous la grande photo de l'article
   - exemple : true  => actualité FICTIVE de démonstration (repère dans
               le code uniquement, rien ne s'affiche). À supprimer quand
               le CDI aura publié assez de vraies actualités.
   Source des 5 premières actualités : page Facebook officielle du CDI.
   ===================================================================== */

export const ACTUALITES = [
  {
    slug: 'valoriser-le-merite-pour-renforcer-l-integrite',
    date: '2026-11-25',
    titre: 'Valoriser le mérite pour renforcer l’intégrité',
    programme: 'snlcc',
    image: 'images/actualites/merite-integrite.svg',
    resume: 'Ouverture de l’atelier d’élaboration et de validation des critères d’attribution de mérites aux structures de l’État performantes en matière de lutte contre la corruption et l’enrichissement illicite.',
    corps: `
<blockquote>« Une administration propre est le fondement d’un État fort. »</blockquote>
<p>Ce mercredi 25 novembre 2026, au nom du Ministre de la Refondation de l’État, chargé des Relations avec les Institutions, le Dr Aboubacar Tiecoura KONATÉ, Secrétaire permanent de la Stratégie nationale de Lutte contre la Corruption, a procédé à l’ouverture de l’atelier d’élaboration et de validation des critères d’attribution de mérites aux structures étatiques performantes en matière de lutte contre la corruption et l’enrichissement illicite.</p>
<p>À ses côtés se trouvaient le représentant du PNUD et celui du Pôle national économique et financier. Ont également pris part à l’atelier les représentants des départements ministériels et des structures de contrôle et de lutte contre la corruption.</p>
<p>L’objectif de cet atelier de trois jours est d’élaborer un référentiel consensuel, transparent et crédible, au service d’une gouvernance publique plus intègre, transparente et redevable.</p>
<p>Cette initiative, portée par le Ministère de la Refondation de l’État, apparaît comme un levier stratégique pour encourager l’excellence, stimuler l’émulation institutionnelle et renforcer la redevabilité. Elle contribuera également à capitaliser et diffuser les bonnes pratiques, tout en incitant les structures publiques à améliorer continuellement leurs performances.</p>`
  },
  {
    slug: 'avant-projet-de-texte-epef',
    date: '2026-11-24',
    alaune: true,
    titre: 'Examen de l’avant-projet de texte relatif aux Établissements publics à caractère économique et financier',
    image: 'images/actualites/actu1/924261833_122136212817165909_2518869434645504912_n.jpg',
    legende: 'Ouverture de l’atelier, le 24 novembre 2026, dans la salle de conférence du CDI.',
    photos: [
      'images/actualites/actu1/924261833_122136212817165909_2518869434645504912_n.jpg',
      'images/actualites/actu1/928178623_122136212685165909_3395145472129994722_n.jpg',
      'images/actualites/actu1/927438778_122136212601165909_5369129646828613316_n.jpg',
      'images/actualites/actu1/925273174_122136212643165909_6551113608651449944_n.jpg',
      'images/actualites/actu1/927598128_122136212727165909_5597238906354591166_n.jpg',
      'images/actualites/actu1/921778806_122136212859165909_4392205334841574654_n.jpg',
      'images/actualites/actu1/922446036_122136212769165909_8843187894151715987_n.jpg'
    ],
    resume: 'Le CDI organise, les 24 et 25 novembre 2026, un atelier de validation technique de l’avant-projet de texte relatif à la création, à l’organisation et au fonctionnement des EPEF.',
    corps: `
<p><strong>Les représentants des Institutions, des départements ministériels et des structures techniques sont réunis au CDI, dans la suite du processus de relecture en cours de la Loi n°2014-049 du 19 septembre 2014 portant principes fondamentaux de la création, de l’organisation et du contrôle des services publics.</strong></p>
<p>Le Commissariat au Développement Institutionnel (CDI) organise, du 24 au 25 novembre 2026, un <strong>atelier de validation technique de l’avant-projet de texte relatif à la création, à l’organisation et au fonctionnement des Établissements publics à caractère économique et financier (EPEF)</strong>. Cet atelier réunit les cadres des structures techniques, économiques et financières autour de l’examen et de la validation technique dudit avant-projet de texte.</p>
<p>Cet atelier vise à soumettre ledit avant-projet à l’appréciation des techniciens des structures concernées, en vue de doter ces établissements d’un cadre juridique cohérent et adapté.</p>
<p>De manière spécifique, il s’agit de corriger les insuffisances relevées dans le dispositif juridique actuel.</p>
<p>La cérémonie d’ouverture de ces deux journées d’échanges et de validation technique a été présidée, ce mardi 24 novembre 2026, dans la salle de conférence du CDI, par <strong>Monsieur Alassane BA, Conseiller technique du Ministre de la Refondation de l’État, chargé des Relations avec les Institutions</strong>. Il était accompagné de <strong>Monsieur Mamadou DEMBELE, Commissaire au Développement Institutionnel</strong>.</p>
<p>Durant ces deux jours, les participants sont appelés à examiner le contenu de l’avant-projet, à formuler des observations et des propositions d’amélioration, afin de parvenir à un document techniquement enrichi et consensuel.</p>
<p>Retour en images sur les temps forts de la cérémonie d’ouverture de cet atelier consacré à l’examen et à la validation technique de l’avant-projet de texte relatif à la création, à l’organisation et au fonctionnement des Établissements publics à caractère économique et financier (EPEF).</p>
<p class="signature">Cellule de Communication du CDI</p>`
  },
  {
    slug: 'cloture-atelier-grh-equite-femmes-hommes',
    date: '2026-11-20',
    titre: 'Fin des travaux de l’atelier sur la gestion des ressources humaines et l’équité femmes-hommes',
    image: 'images/actualites/cloture-grh.svg',
    resume: 'Les travaux de trois jours sur la gestion des ressources humaines et l’équité femmes-hommes dans les fonctions publiques ont pris fin au CDI, sous la présidence du Commissaire Mamadou DEMBELE.',
    corps: `
<p>Les travaux de l’atelier de renforcement des capacités des cadres de l’administration publique sur la gestion des ressources humaines et l’équité femmes-hommes dans la Fonction publique de l’État et des Collectivités territoriales ont pris fin ce vendredi 20 novembre 2026, dans la salle de conférence du Commissariat au Développement Institutionnel.</p>
<p>L’atelier avait pour objectif général de renforcer les capacités des représentants de la Direction nationale de la Fonction publique et du Personnel, des Cellules de Planification et de Statistique, des Directions des Ressources humaines sectorielles, de la Direction des Finances et du Matériel du Ministère de la Refondation de l’État, de la Direction administrative et financière de la Présidence de la République et de la Primature, ainsi que du CDI.</p>
<p>De manière spécifique, il s’agissait de doter les participants des connaissances et des compétences nécessaires à une meilleure maîtrise des enjeux liés à la gestion des ressources humaines et à la promotion de l’équité femmes-hommes dans les fonctions publiques maliennes.</p>
<p>Durant trois jours, les participants ont travaillé sur plusieurs thématiques : les concepts de gestion des ressources humaines et d’équité femmes-hommes, leur contexte et leur évolution, l’institutionnalisation de l’équité dans les fonctions publiques, les documents de politique nationale en matière de genre et les textes législatifs et réglementaires y afférents. Les communications ont également porté sur la situation des points focaux genre, la répartition des fonctionnaires dans certaines localités du Mali, la budgétisation sensible au genre et les innovations du nouveau Statut général des fonctionnaires.</p>
<p>La cérémonie de clôture s’est déroulée sous la présidence de Monsieur Mamadou DEMBELE, Commissaire au Développement Institutionnel. Il a remercié le consultant, Monsieur Idrissa KONATÉ, pour la qualité de ses communications, ainsi que l’ensemble des participants pour leur engagement.</p>
<p>Le Commissaire a par ailleurs annoncé la tenue prochaine des <strong>États généraux de l’Administration</strong>, prévus en décembre 2026, et souligné que le Département de la Refondation de l’État aura besoin du soutien de l’ensemble des acteurs concernés pour assurer la réussite de ce rendez-vous consacré à l’avenir de l’administration publique malienne.</p>
<p>Il a ensuite déclaré clos les travaux, au nom du Ministre de la Refondation de l’État, chargé des Relations avec les Institutions, Dr Yaya GOLOGO. La cérémonie a pris fin par la remise symbolique d’attestations de participation.</p>`
  },
  {
    slug: 'ouverture-atelier-grh-equite-femmes-hommes',
    date: '2026-11-18',
    titre: 'Gestion des ressources humaines et équité femmes-hommes : trois jours d’échanges au CDI',
    image: 'images/actualites/ouverture-grh.svg',
    resume: 'Du 18 au 20 novembre 2026, le CDI organise dans sa salle de conférence un atelier de renforcement des capacités consacré à la gestion des ressources humaines et à l’équité femmes-hommes dans la fonction publique.',
    corps: `
<blockquote>« La gestion des ressources humaines et la promotion de l’équité femmes-hommes constituent des enjeux majeurs pour la modernisation et la performance de l’administration publique. »</blockquote>
<p>Le Commissariat au Développement Institutionnel (CDI) organise, du 18 au 20 novembre 2026, dans sa salle de conférence, un atelier de renforcement des capacités consacré à la gestion des ressources humaines et à l’équité femmes-hommes dans la fonction publique de l’État et des collectivités territoriales.</p>
<p>Cette initiative s’inscrit dans la dynamique de renforcement des compétences des cadres de l’administration publique et traduit la volonté du CDI de contribuer à la modernisation de l’appareil administratif.</p>
<p>À travers cette session, le CDI entend doter les participants des connaissances et des outils nécessaires à une meilleure maîtrise des principes fondamentaux de la gestion des ressources humaines, tout en approfondissant leur compréhension des enjeux liés à l’équité de genre au sein des services publics.</p>
<h3>Une cérémonie d’ouverture sous la présidence du ministère</h3>
<p>La cérémonie d’ouverture s’est tenue ce mercredi 18 novembre 2026, sous la présidence de Monsieur Alassane BA, Conseiller technique du Ministre de la Refondation de l’État, chargé des Relations avec les Institutions, en présence du Commissaire au Développement Institutionnel, Monsieur Mamadou DEMBELE.</p>
<p>À travers cette initiative, le CDI réaffirme son engagement en faveur d’une administration publique moderne, performante et inclusive, fondée sur la valorisation des compétences, l’égalité des chances et la promotion de l’équité entre les femmes et les hommes.</p>`
  },
  {
    slug: 'seminaire-formation-grh-fonction-publique',
    date: '2026-11-13',
    alaune: true,
    titre: 'Séminaire de formation des cadres en gestion des ressources humaines dans la fonction publique malienne',
    image: 'images/actualites/actu2/906454929_122131998705282914_937856445137208531_n.jpg',
    legende: 'Photo de famille à la clôture du séminaire, le 13 novembre 2026, à la Cité administrative.',
    photos: [
      'images/actualites/actu2/906454929_122131998705282914_937856445137208531_n.jpg',
      'images/actualites/actu2/905572864_122131998327282914_1803629720551075766_n.jpg',
      'images/actualites/actu2/906214621_122131998177282914_250212553932298758_n.jpg',
      'images/actualites/actu2/905985216_122131998669282914_4632158773463520100_n.jpg',
      'images/actualites/actu2/928178623_122136212685165909_3395145472129994722_n.jpg'
    ],
    resume: '« L’humain constitue le cœur battant de l’Administration publique » : le Secrétaire général du Ministère de la Refondation de l’État, Ibrahim SIMPARA, a clôturé trois jours de formation des cadres à la Cité administrative.',
    corps: `
<p><strong>Le Secrétaire général du Ministère de la Refondation de l’État, Ibrahim SIMPARA : « L’humain constitue le cœur battant de l’Administration publique. »</strong></p>
<blockquote>« L’humain constitue le cœur battant de l’Administration publique. »</blockquote>
<p>C’est en ces mots que le Secrétaire général du Ministère de la Refondation de l’État, Ibrahim SIMPARA, a placé, au centre du fonctionnement des services publics, les participants à l’atelier de formation en « Gestion des ressources humaines dans la fonction publique malienne », leurs valeurs et leur engagement. C’était lors de la clôture de la session, ce vendredi 13 novembre 2026 à la Cité administrative, après trois jours de travaux.</p>
<p>Le mercredi 11 novembre, à l’ouverture, il avait, au nom du ministre Yaya GOLOGO, appelé à « une participation massive et à des échanges fructueux, riches et passionnés afin d’assurer plus d’efficacité et d’efficience et de connaître davantage l’utilisation des outils et les droits et devoirs en matière de gestion des ressources humaines ».</p>
<p>À la clôture des travaux ce vendredi, il a rappelé qu’il s’agissait au départ de partager les expériences vécues et de consolider les connaissances. Avant de se dire satisfait des résultats et de remercier les participants pour leur mobilisation et le formateur, l’expert judiciaire Morimoussa KONATÉ, pour la densité des communications. Il a ensuite déclaré que, suite à la session qu’il sied de pérenniser, c’est un nouveau départ pour la meilleure gestion possible des ressources humaines, les connaissances renforcées pouvant être immédiatement appliquées.</p>
<p>L’objectif était effectivement de renforcer les capacités techniques, juridiques, administratives et opérationnelles des cadres et agents du Ministère de la Refondation de l’État et, plus largement, du secteur de l’Administration générale, dont ceux de la Cellule de planification et de statistique du secteur Administration générale (CPS-SAG). Et ce, afin d’assurer la gestion régulière, transparente, efficace et prévisionnelle du personnel conformément aux dispositions législatives et réglementaires en vigueur, notamment celles portant Statut général des fonctionnaires de 2026.</p>
<p>L’atelier visait également à améliorer la qualité des actes administratifs, à sécuriser les décisions relatives à la carrière des fonctionnaires et à renforcer la performance des services publics.</p>
<p>Le Directeur des ressources humaines de l’Administration générale, Wourouma BOCOUM, s’est, lui aussi, dit satisfait : « L’atelier a permis, entre autres, d’échanger sur les difficultés rencontrées. Nous en sortons renforcés en matière de gestion des ressources humaines. »</p>
<p>Même son de cloche chez le formateur, Morimoussa KONATÉ, qui a souligné l’importance de la rigueur juridique et administrative, de la qualité du service public et de l’efficacité de la gestion des ressources humaines.</p>`
  },
  /* ---------- Actualités FICTIVES de démonstration (exemple: true) ---------- */
  {
    slug: 'exemple-commission-coordination-pdi',
    date: '2026-10-28',
    titre: 'Réunion de la Commission de coordination du PDI : bilan à mi-parcours du PDI-2',
    programme: 'pdi',
    exemple: true,
    image: 'images/actualites/comite-pdi.svg',
    resume: 'La Commission de coordination du Programme de Développement Institutionnel a examiné l’état d’avancement des réformes et arrêté les priorités pour l’année 2027.',
    corps: `
<p>La Commission de coordination du Programme de Développement Institutionnel (PDI) s’est réunie dans la salle de conférence du Commissariat au Développement Institutionnel pour examiner le bilan à mi-parcours de la deuxième génération du programme.</p>
<p>Les membres de la Commission ont passé en revue les réformes engagées depuis le lancement du PDI-2 : relecture des textes d’organisation des services publics, mise à jour des cadres organiques, renforcement de la gestion des ressources humaines et développement des outils de suivi-évaluation.</p>
<h2>Des avancées et des défis</h2>
<p>Le rapport présenté par le secrétariat de la Commission fait ressortir des progrès dans la rationalisation des structures administratives et dans la formation des cadres. Il souligne aussi la nécessité d’accélérer la mise en œuvre de certaines mesures et de renforcer la coordination entre les départements ministériels.</p>
<blockquote>« La modernisation de l’État est un chantier de longue haleine, qui exige constance, méthode et implication de tous les acteurs. »</blockquote>
<h2>Les priorités pour 2027</h2>
<ul>
  <li>Finaliser la relecture du cadre juridique des services publics ;</li>
  <li>Généraliser les outils de gestion prévisionnelle des emplois et des compétences ;</li>
  <li>Renforcer le dispositif de suivi-évaluation des réformes ;</li>
  <li>Améliorer la communication sur les réformes auprès des usagers.</li>
</ul>
<p>La prochaine session de la Commission est prévue au premier trimestre 2027.</p>`
  },
  {
    slug: 'exemple-relecture-cadres-organiques',
    date: '2026-10-15',
    titre: 'Relecture des cadres organiques : séance de travail avec les départements ministériels',
    programme: '',
    exemple: true,
    image: 'images/actualites/cadres-organiques.svg',
    resume: 'Le CDI a réuni les responsables des ressources humaines de plusieurs départements ministériels pour harmoniser la méthode de relecture des cadres organiques.',
    corps: `
<p>Le Commissariat au Développement Institutionnel a organisé une séance de travail avec les directions des ressources humaines et les cellules de planification de plusieurs départements ministériels, consacrée à la relecture des cadres organiques des services publics.</p>
<p>Le cadre organique fixe, pour chaque structure, les emplois nécessaires à son fonctionnement et les profils attendus. Sa mise à jour régulière permet d’adapter les effectifs aux missions réelles des services et de mieux maîtriser la masse salariale.</p>
<h2>Une méthode commune</h2>
<p>Les participants ont examiné un guide méthodologique proposé par le CDI. Il précise les étapes de la relecture : analyse des missions, description des postes, estimation de la charge de travail, puis validation par les instances compétentes.</p>
<p>Les échanges ont permis d’enrichir le guide, qui sera mis à la disposition de l’ensemble des départements ministériels après sa validation.</p>`
  },
  {
    slug: 'exemple-preparation-etats-generaux',
    date: '2026-10-02',
    titre: 'Préparation des États généraux de l’Administration : installation du comité d’organisation',
    programme: '',
    exemple: true,
    image: 'images/actualites/etats-generaux.svg',
    resume: 'Le comité chargé de préparer les États généraux de l’Administration a tenu sa première réunion et adopté son programme de travail.',
    corps: `
<p>Le comité d’organisation des États généraux de l’Administration a tenu sa réunion d’installation. Il réunit des représentants des départements ministériels, des structures de contrôle, des partenaires sociaux et de la société civile.</p>
<p>Les États généraux visent à dresser un diagnostic partagé du fonctionnement de l’administration publique et à formuler des propositions concrètes pour la rendre plus efficace, plus proche des usagers et plus redevable.</p>
<h2>Quatre axes de réflexion</h2>
<ul>
  <li>l’organisation et le fonctionnement des services publics ;</li>
  <li>la gestion des ressources humaines de l’État ;</li>
  <li>la qualité du service rendu aux usagers ;</li>
  <li>la transparence, l’intégrité et la redevabilité.</li>
</ul>
<p>Des consultations seront organisées avec les acteurs concernés avant la tenue des assises, prévues en décembre 2026 à Bamako.</p>`
  }
];
