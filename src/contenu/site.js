/* =====================================================================
   Informations générales et menu du site
   ---------------------------------------------------------------------
   Pour modifier les coordonnées, le menu ou le nom du Commissaire,
   c'est ici.
   ===================================================================== */

export const SITE = {
  nom: 'Commissariat au Développement Institutionnel',
  sigle: 'CDI',
  devise: '« fanga Siguibolow Yiriwali Cakeda »',
  pays: 'République du Mali',
  deviseNationale: 'Un Peuple – Un But – Une Foi',
  adresse: 'Quartier Administratif, Dar-Salam Rue 563, Bamako',
  telephones: ['(+223) 20 23 20 72', '(+223) 20 22 20 14'],
  email: 'cdi@cdi.gouv.ml',
  tutelle: 'Ministère de la Refondation de l’État, chargé des Relations avec les Institutions',
  ministre: 'Dr Yaya GOLOGO',
  commissaire: {
    nom: 'Mamadou DEMBELE',
    titre: 'Commissaire au Développement Institutionnel',
    photo: 'images/commissaire.jpg',
    nomination: 'Décret n°2024-0094/PT-RM du 21 février 2024'
  },
  facebook: 'https://www.facebook.com/profile.php?id=61584977284968',
  /* Position du CDI sur la carte de la page Contact.
     PROVISOIRE (centre de Bamako) : remplacer par les coordonnées exactes
     (latitude, longitude), par ex. relevées sur openstreetmap.org. */
  carte: { lat: 12.6440, lon: -7.9990, zoom: 16 }
};

/* Menu principal : groupes et rubriques.
   « type » indique comment la rubrique s'affiche :
   page, actualites, agenda, textes, documents, programme, galerie, contact */
export const MENU = [
  {
    id: 'cdi', titre: 'CDI', enfants: [
      { id: 'mot-du-commissaire', titre: 'Mot du Commissaire', type: 'page' },
      { id: 'mission', titre: 'Mission', type: 'page' },
      { id: 'creation', titre: 'Création', type: 'page' },
      { id: 'organisation-et-fonctionnement', titre: 'Organisation et Fonctionnement', type: 'page' },
      { id: 'anciens-commissaires', titre: 'Anciens Commissaires', type: 'galerie' }
    ]
  },
  {
    id: 'programmes', titre: 'Programmes', enfants: [
      { id: 'pdi', titre: 'PDI', type: 'programme' },
      { id: 'pnev', titre: 'PNEV', type: 'programme' },
      { id: 'snlcc', titre: 'SNLCC', type: 'programme' },
      { id: 'csre', titre: 'CSRE', type: 'programme' }
    ]
  },
  {
    id: 'agenda', titre: 'Agenda', enfants: [
      { id: 'actualites', titre: 'Actualités', type: 'actualites' },
      { id: 'evenements', titre: 'Événements', type: 'agenda' }
    ]
  },
  {
    id: 'documentations', titre: 'Documentations', enfants: [
      { id: 'textes-et-reglements', titre: 'Textes et Règlements', type: 'textes' },
      { id: 'politique-publique', titre: 'Politique Publique', type: 'documents' },
      { id: 'vision-mali-2063', titre: 'Mali Kura ɲɛtaasira ka bɛn san 2063 ma', type: 'document' },
      { id: 'snedd', titre: 'Stratégie nationale pour l’émergence et le développement durable du Mali', type: 'document' },
      { id: 'pn-gar', titre: 'PN-GAR : Politique nationale de Gestion axée sur les Résultats', type: 'document' }
    ]
  },
  /* lien direct vers le portail officiel des démarches (nouvel onglet) */
  { id: 'demarches-administratives', titre: 'Démarches administratives', type: 'externe', lien: 'https://demarchesadministratives.gouv.ml/' }
];

export const CONTACT = { id: 'contactez-nous', titre: 'Contactez-nous', type: 'contact' };

/** Retrouve une rubrique et son groupe à partir de son identifiant. */
export function trouverRubrique(id) {
  if (id === CONTACT.id) { return { rubrique: CONTACT, groupe: null }; }
  for (const g of MENU) {
    if (g.id === id && !g.enfants) { return { rubrique: g, groupe: null }; }
    if (g.id === id && g.enfants) { return { rubrique: g.enfants[0], groupe: g }; }
    const r = (g.enfants || []).find((e) => e.id === id);
    if (r) { return { rubrique: r, groupe: g }; }
  }
  return null;
}
