// Toutes les infos du client sont ici : pour un nouveau client, on modifie surtout ce fichier.
export const client = {
  nom: "Plomberie Morel",
  artisan: "Julien Morel",
  metier: "Plombier chauffagiste",
  ville: "Rennes",
  telephone: "06 98 09 65 81",
  telLien: "+33698096581",
  email: "noahlorentbonjour2@gmail.com",
  adresse: "12 rue des Artisans, 44000 Nantes",
  siret: "000 000 000 00000",
  horaires: "Lun – Ven : 8h – 19h · Sam : 9h – 12h",
  urgence: "Dépannage urgent 7j/7",
  experience: "15 ans",
  zone: ["Nantes", "Rezé", "Saint-Herblain", "Orvault", "Carquefou", "Vertou", "Saint-Sébastien-sur-Loire", "Bouguenais", "La Chapelle-sur-Erdre", "Sainte-Luce-sur-Loire"],
};

export const services = [
  { icone: "goutte", titre: "Recherche & réparation de fuite", texte: "Fuite visible ou cachée, robinet qui goutte, joint usé : on trouve la cause et on répare durablement." },
  { icone: "debouchage", titre: "Débouchage", texte: "Évier, WC, douche ou canalisation bouchés : intervention rapide avec le matériel adapté." },
  { icone: "chauffe-eau", titre: "Chauffe-eau & ballon", texte: "Panne d'eau chaude, remplacement ou installation de chauffe-eau électrique ou thermodynamique." },
  { icone: "sdb", titre: "Salle de bain", texte: "Pose de WC, lavabo, douche à l'italienne ou baignoire, de la plomberie aux finitions." },
  { icone: "chauffage", titre: "Chauffage", texte: "Entretien de chaudière, purge et désembouage de radiateurs, remplacement de vannes." },
  { icone: "urgence", titre: "Dépannage urgent", texte: "Dégât des eaux, plus d'eau chaude, canalisation qui déborde : je me déplace 7 jours sur 7." },
];

export const tarifs = [
  { cat: "Déplacement", lignes: [
    ["Déplacement + diagnostic (Nantes et zone)", "49 €"],
    ["Déplacement offert si travaux réalisés", "0 €"],
  ]},
  { cat: "Dépannage", lignes: [
    ["Débouchage évier, lavabo ou douche", "dès 89 €"],
    ["Débouchage WC", "dès 99 €"],
    ["Réparation de fuite simple", "dès 79 €"],
    ["Recherche de fuite non visible", "dès 150 €"],
    ["Remplacement mécanisme de chasse d'eau", "dès 120 €"],
    ["Remplacement robinet / mitigeur (pose)", "dès 85 €"],
  ]},
  { cat: "Installation", lignes: [
    ["Remplacement chauffe-eau (pose, hors appareil)", "dès 350 €"],
    ["Pose de WC suspendu (hors fourniture)", "dès 390 €"],
    ["Création de douche à l'italienne", "sur devis"],
    ["Rénovation complète de salle de bain", "sur devis"],
  ]},
  { cat: "Chauffage", lignes: [
    ["Entretien annuel de chaudière gaz", "dès 110 €"],
    ["Désembouage de radiateurs", "dès 390 €"],
  ]},
];

export const avis = [
  { nom: "Sophie L.", ville: "Rezé", note: 5, texte: "Fuite sous l'évier un dimanche matin, Julien est arrivé en une heure. Travail propre et prix annoncé respecté." },
  { nom: "Marc D.", ville: "Nantes", note: 5, texte: "Remplacement de notre chauffe-eau en une demi-journée. Explications claires, aucune mauvaise surprise sur la facture." },
  { nom: "Nadia B.", ville: "Orvault", note: 5, texte: "Très bon travail pour notre douche à l'italienne. Ponctuel, soigneux et de bon conseil. Je recommande." },
];
