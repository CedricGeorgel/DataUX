// Réglages du réseau des fiches. Le token Notion n'est PAS ici : c'est le secret NOTION_TOKEN
// du dépôt GitHub (Settings › Secrets and variables › Actions).

export const NOTION_API = process.env.NOTION_API || "https://api.notion.com/v1";
export const NOTION_VERSION = "2025-09-03";

// 'source' = identifiant de la source de données, 'database' = identifiant de la base.
// 'cat' = propriété affichée comme catégorie.
export const BASES = [
  { key: "kpi",       one: "Fiche KPI", label: "Fiches KPI",           color: "#FF8A1F", cat: "Catégorie", database: "58924e6a416483d193df01a5df0ee9a0", source: "21224e6a-4164-8260-80bc-87fbdeb2ef4c" },
  { key: "loi",       one: "Loi du design", label: "Lois du design",       color: "#3D9BFF", cat: "Catégorie", database: "32924e6a4164821e99ce0158f2db65aa", source: "cee24e6a-4164-8327-85b4-073321542d1e" },
  { key: "biais",     one: "Biais cognitif", label: "Biais cognitifs",      color: "#A66BFF", cat: "Catégorie", database: "22b24e6a416482a89d3b8129fbf5879b", source: "30624e6a-4164-82a4-b6d0-87ec2837139a" },
  { key: "methode",   one: "Méthode UX", label: "Méthodes UX",          color: "#22C97A", cat: "Catégorie", database: "6d724e6a416482ab9f8801d9510671c6", source: "94024e6a-4164-834a-924e-073972aa2a29" },
  { key: "framework", one: "Framework produit", label: "Frameworks produit",   color: "#F5B800", cat: "Catégorie", database: "57924e6a416482d1abac01040f02b1bf", source: "e8d24e6a-4164-825c-bd0e-07fb678491b3" },
  { key: "acteur",    one: "Acteur du design", label: "Acteurs du design",    color: "#FF4FA3", cat: "Domaine",   database: "73b24e6a41648284bf6c81e0d26f0c23", source: "f2024e6a-4164-827f-abd5-07651fd7c236" },
  { key: "glossaire", one: "Terme du glossaire", label: "Glossaire design",     color: "#1FC8D4", cat: "Famille",   database: "6c524e6a41648347a935010750ce7cd8", source: "f9824e6a-4164-83c0-a6f5-07a65828948d" },
  { key: "biblio",    one: "Ouvrage", label: "Bibliographie design", color: "#A1A1AA", cat: "Thème",     database: "6f224e6a416483aba69001fcbe8e1a3f", source: "c6224e6a-4164-82d4-90cb-8722db5f9687" },
  // optional : si la base est illisible (pas partagée avec l'intégration), le build continue sans elle
  { key: "metier",    one: "Métier du design", label: "Métiers du design", color: "#B8E62E", cat: "", optional: true, database: "41c24e6a416480b4b267e7b287f1df96", source: "41c24e6a-4164-80c2-93af-000bc6543422" },
];

// Relation qui relie deux notions qu'on confond : dessinée à part, ne forme pas les groupes.
export const CONFUSION = "À ne pas confondre avec";
// Relations ignorées dans le graphe
export const IGNORE = ["Contributeur", "Contributeurs"];

// Ressources (templates à imprimer) : hors carte, listées dans l'encart « Ressources ».
// Seules les ressources dont le lien est rempli sont publiées (les autres ne sont pas encore validées).
export const RESSOURCES = { label: "Ressources", database: "06e859364cd64d47a5377d9dcd79fb3a", source: "54c216cf-c187-4f7c-a604-55ae7584eb84", lien: "Lien éditable", type: "Thème" };

// Contributeurs : affichés en bas de chaque fiche (relation « Contributeur » vers cette base)
export const CONTRIB_PROPERTY = "Contributeur";
export const CONTRIBUTEURS = { database: "41224e6a41648064ab8acfffbc526713", source: "70a24e6a-4164-83e7-97ab-07e826cae36f" };

// Noms des groupes. Si une fiche centrale d'un groupe porte l'un de ces noms, le groupe prend ce titre.
// Sinon il prend le nom de sa fiche la plus reliée.
export const NOMS_GROUPES = {
  "Test utilisateur": "Évaluer l'utilisabilité",
  "Test A/B": "Expérimenter et croître",
  "Entretien utilisateur": "Explorer et concevoir",
  "Daniel Kahneman": "Jugement et décision",
  "Charge cognitive": "Perception et charge cognitive",
  "Questionnaire": "Mesurer la satisfaction",
  "Persona": "Personas et projection",
  "Crazy 8": "Groupe et influence sociale",
  "Thaler et Sunstein": "Nudge et choix par défaut",
  "North Star Metric": "Choisir ses métriques",
  "RICE": "Prioriser",
  "Seuil de Doherty": "Temps de réponse",
  "RACI": "Responsabilités d'équipe",
};

// Formulaires de contribution (Tally). Colle ici leurs liens : les boutons apparaissent sur le site
// à la publication suivante. Laisse vide pour masquer un bouton.
// Champs cachés attendus : « type », « fiche » et « lien » (erreur), « liee » (proposition).
export const FORMULAIRES = {
  erreur: "https://tally.so/r/laq1Ao",
  proposition: "https://tally.so/r/PRDe01",
};
