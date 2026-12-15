import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import RouteProtegee from "./components/RouteProtegee.jsx";
import Home from "./pages/Home.jsx";
import Catalogue from "./pages/Catalogue.jsx";
import Connexion from "./pages/Connexion.jsx";
import Panier from "./pages/Panier.jsx";
import Commandes from "./pages/Commandes.jsx";
import Compte from "./pages/Compte.jsx";
import Admin from "./pages/Admin.jsx";
import Fournisseur from "./pages/Fournisseur.jsx";
import { utilisateurs } from "./data.js";

// Lit une valeur enregistrée dans le navigateur (localStorage).
// Si rien n'est enregistré, on renvoie la valeur par défaut.
function app__lire(cle, defaut) {
  const texte = localStorage.getItem(cle);
  if (texte === null) {
    return defaut;
  }
  return JSON.parse(texte);
}

export default function App() {
  // Données de l'application (gardées dans le localStorage en attendant l'API)
  const [app__comptes, setApp__comptes] = useState(app__lire("gsb_comptes", utilisateurs));
  const [app__utilisateur, setApp__utilisateur] = useState(app__lire("gsb_utilisateur", null));
  const [app__panier, setApp__panier] = useState(app__lire("gsb_panier", []));
  const [app__commandes, setApp__commandes] = useState(app__lire("gsb_commandes", []));

  // À chaque changement, on sauvegarde dans le localStorage
  useEffect(() => { localStorage.setItem("gsb_comptes", JSON.stringify(app__comptes)); }, [app__comptes]);
  useEffect(() => { localStorage.setItem("gsb_utilisateur", JSON.stringify(app__utilisateur)); }, [app__utilisateur]);
  useEffect(() => { localStorage.setItem("gsb_panier", JSON.stringify(app__panier)); }, [app__panier]);
  useEffect(() => { localStorage.setItem("gsb_commandes", JSON.stringify(app__commandes)); }, [app__commandes]);

  /* ---------- Connexion / déconnexion ---------- */

  // Renvoie true si l'email et le mot de passe sont bons
  function app__connexion(email, mdp) {
    const compte = app__comptes.find((c) => c.email === email && c.mdp === mdp);
    if (!compte) {
      return false;
    }
    setApp__utilisateur(compte);
    return true;
  }

  function app__deconnexion() {
    setApp__utilisateur(null);
    setApp__panier([]);
  }

  // Changement du mot de passe (depuis "Mon compte")
  function app__changerMdp(nouveauMdp) {
    const compteModifie = { ...app__utilisateur, mdp: nouveauMdp, premiereConnexion: false };
    setApp__utilisateur(compteModifie);
    setApp__comptes(app__comptes.map((c) => (c.id === compteModifie.id ? compteModifie : c)));
  }

  /* ---------- Panier ---------- */

  function app__ajouterPanier(medicament) {
    const ligne = app__panier.find((l) => l.id === medicament.id);
    if (ligne) {
      // Déjà dans le panier : on ajoute 1 à la quantité
      app__changerQuantite(medicament.id, ligne.quantite + 1);
    } else {
      setApp__panier([...app__panier, { ...medicament, quantite: 1 }]);
    }
  }

  function app__changerQuantite(id, quantite) {
    if (quantite < 1) {
      app__supprimerPanier(id);
      return;
    }
    setApp__panier(app__panier.map((l) => (l.id === id ? { ...l, quantite: quantite } : l)));
  }

  function app__supprimerPanier(id) {
    setApp__panier(app__panier.filter((l) => l.id !== id));
  }

  // Validation du panier = création d'une commande
  function app__validerPanier(totalHT, totalTTC) {
    const commande = {
      id: Date.now(),
      utilisateurId: app__utilisateur.id,
      date: new Date().toLocaleDateString("fr-FR"),
      lignes: app__panier,
      totalHT: totalHT,
      totalTTC: totalTTC,
      statut: "En attente",
    };
    setApp__commandes([commande, ...app__commandes]);
    setApp__panier([]);
  }

  // Nombre total d'articles (affiché sur l'onglet Panier)
  let app__nbArticles = 0;
  for (const ligne of app__panier) {
    app__nbArticles += ligne.quantite;
  }

  // Commandes de l'utilisateur connecté uniquement
  let app__mesCommandes = [];
  if (app__utilisateur) {
    app__mesCommandes = app__commandes.filter((c) => c.utilisateurId === app__utilisateur.id);
  }

  return (
    <>
      <a className="skip" href="#main">Aller au contenu</a>
      <Header utilisateur={app__utilisateur} nbArticles={app__nbArticles} onDeconnexion={app__deconnexion} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home utilisateur={app__utilisateur} />} />
          <Route path="/connexion" element={<Connexion utilisateur={app__utilisateur} onConnexion={app__connexion} />} />

          {/* Pages réservées aux utilisateurs connectés (et parfois à un rôle précis) */}
          <Route path="/catalogue" element={
            <RouteProtegee utilisateur={app__utilisateur}>
              <Catalogue utilisateur={app__utilisateur} onAjouter={app__ajouterPanier} />
            </RouteProtegee>
          } />
          <Route path="/panier" element={
            <RouteProtegee utilisateur={app__utilisateur} roles={["client"]}>
              <Panier panier={app__panier} onQuantite={app__changerQuantite} onSupprimer={app__supprimerPanier} onValider={app__validerPanier} />
            </RouteProtegee>
          } />
          <Route path="/commandes" element={
            <RouteProtegee utilisateur={app__utilisateur} roles={["client"]}>
              <Commandes commandes={app__mesCommandes} />
            </RouteProtegee>
          } />
          <Route path="/compte" element={
            <RouteProtegee utilisateur={app__utilisateur}>
              <Compte utilisateur={app__utilisateur} onChangerMdp={app__changerMdp} />
            </RouteProtegee>
          } />
          <Route path="/admin" element={
            <RouteProtegee utilisateur={app__utilisateur} roles={["admin"]}>
              <Admin comptes={app__comptes} commandes={app__commandes} />
            </RouteProtegee>
          } />
          <Route path="/fournisseur" element={
            <RouteProtegee utilisateur={app__utilisateur} roles={["fournisseur"]}>
              <Fournisseur />
            </RouteProtegee>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
