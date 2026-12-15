// Données fictives pour la mise en page (seront remplacées par l'API).
export const categories = ["Antalgiques", "Antibiotiques", "Anti-inflammatoires", "Dermatologie"];

export const medicaments = [
  { id: 1, nom: "Paracétamol 1 g", categorie: "Antalgiques", description: "Boîte de 8 comprimés. Douleurs et fièvre.", prixHT: 2.1, prixTTC: 2.31, icone: "💊" },
  { id: 2, nom: "Ibuprofène 400 mg", categorie: "Anti-inflammatoires", description: "Boîte de 20 comprimés pelliculés.", prixHT: 3.4, prixTTC: 3.74, icone: "💊" },
  { id: 3, nom: "Amoxicilline 500 mg", categorie: "Antibiotiques", description: "Boîte de 12 gélules.", prixHT: 5.9, prixTTC: 6.49, icone: "💊" },
  { id: 4, nom: "Crème cicatrisante", categorie: "Dermatologie", description: "Tube de 40 g, usage externe.", prixHT: 6.2, prixTTC: 6.82, icone: "🧴" },
  { id: 5, nom: "Tramadol 50 mg", categorie: "Antalgiques", description: "Boîte de 30 gélules. Sur ordonnance.", prixHT: 4.8, prixTTC: 5.28, icone: "💊" },
  { id: 6, nom: "Diclofénac gel", categorie: "Anti-inflammatoires", description: "Tube de 100 g.", prixHT: 5.1, prixTTC: 5.61, icone: "🧴" },
];

export const eur = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

// Taux de TVA appliqué aux médicaments (sert au récapitulatif du panier).
export const TVA = 0.1;

// Comptes fictifs en attendant l'API Node.js.
// ATTENTION : en vrai, les mots de passe seront vérifiés (et hachés) côté serveur, jamais dans le front.
// role : "client" (professionnel de santé), "admin" ou "fournisseur"
// premiereConnexion : true = l'utilisateur doit changer le mot de passe donné par l'admin
export const utilisateurs = [
  { id: 1, nom: "Martin", prenom: "Julie", email: "admin@gsb.fr", mdp: "admin123", role: "admin", premiereConnexion: false },
  { id: 2, nom: "Durand", prenom: "Paul", email: "medecin@gsb.fr", mdp: "medecin123", role: "client", premiereConnexion: true },
  { id: 3, nom: "Petit", prenom: "Sarah", email: "pharmacie@gsb.fr", mdp: "pharma123", role: "client", premiereConnexion: false },
  { id: 4, nom: "Labo Partenaire", prenom: "", email: "fournisseur@gsb.fr", mdp: "fournisseur123", role: "fournisseur", premiereConnexion: false },
];
