// Ton contenu est ICI (côté serveur). Les modules premium ne sont envoyés qu'aux comptes avec licence complète.
// premium:false = gratuit, premium:true = licence complète. video = identifiant YouTube (optionnel).
export const MODULES = [
  { id: "m1", title: "Les bases", premium: false, lessons: [
    { id: "m1-1", title: "Les outils de base", text: "[Contenu de la leçon]", video: "" },
    { id: "m1-2", title: "Ouvrir un téléphone sans le casser", text: "[Contenu de la leçon]", video: "" },
    { id: "m1-3", title: "Lire les symptômes d’une panne", text: "[Contenu de la leçon]", video: "" } ] },
  { id: "m2", title: "Écrans et batteries", premium: true, lessons: [
    { id: "m2-1", title: "Remplacer un écran", text: "[Contenu de la leçon]", video: "" },
    { id: "m2-2", title: "Remplacer une batterie", text: "[Contenu de la leçon]", video: "" } ] },
  { id: "m3", title: "Charge et soudure", premium: true, lessons: [
    { id: "m3-1", title: "Connecteur de charge", text: "[Contenu de la leçon]", video: "" },
    { id: "m3-2", title: "Micro-soudure : les bases", text: "[Contenu de la leçon]", video: "" } ] },
];
