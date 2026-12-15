import { useState } from "react";
import { medicaments, eur } from "../data.js";

// Interface d'administration : un onglet par fonctionnalité.
// Pour l'instant en lecture seule, l'ajout / modification / suppression viendra avec l'API.
export default function Admin({ comptes, commandes }) {
  const [admin__onglet, setAdmin__onglet] = useState("utilisateurs");

  return (
    <>
      <section className="page-title"><div className="container"><h1>Administration</h1><p>Gestion des comptes, du catalogue et des commandes.</p></div></section>
      <section className="section">
        <div className="container">
          <div className="onglets" role="tablist">
            <button role="tab" aria-selected={admin__onglet === "utilisateurs"} className={admin__onglet === "utilisateurs" ? "onglets__bouton onglets__bouton--actif" : "onglets__bouton"} onClick={() => setAdmin__onglet("utilisateurs")}>Utilisateurs</button>
            <button role="tab" aria-selected={admin__onglet === "produits"} className={admin__onglet === "produits" ? "onglets__bouton onglets__bouton--actif" : "onglets__bouton"} onClick={() => setAdmin__onglet("produits")}>Produits</button>
            <button role="tab" aria-selected={admin__onglet === "commandes"} className={admin__onglet === "commandes" ? "onglets__bouton onglets__bouton--actif" : "onglets__bouton"} onClick={() => setAdmin__onglet("commandes")}>Commandes</button>
          </div>

          {admin__onglet === "utilisateurs" && (
            <div role="tabpanel">
              <button className="btn" disabled>+ Créer un compte (à venir)</button>
              <table className="tableau">
                <thead><tr><th>Nom</th><th>Prénom</th><th>Email</th><th>Rôle</th><th>1re connexion</th></tr></thead>
                <tbody>
                  {comptes.map((c) => (
                    <tr key={c.id}><td>{c.nom}</td><td>{c.prenom}</td><td>{c.email}</td><td>{c.role}</td><td>{c.premiereConnexion ? "Oui" : "Non"}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {admin__onglet === "produits" && (
            <div role="tabpanel">
              <button className="btn" disabled>+ Ajouter un produit (à venir)</button>
              <table className="tableau">
                <thead><tr><th>Nom</th><th>Catégorie</th><th>Prix HT</th><th>Prix TTC</th></tr></thead>
                <tbody>
                  {medicaments.map((m) => (
                    <tr key={m.id}><td>{m.nom}</td><td>{m.categorie}</td><td>{eur(m.prixHT)}</td><td>{eur(m.prixTTC)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {admin__onglet === "commandes" && (
            <div role="tabpanel">
              {commandes.length === 0 && <p>Aucune commande pour le moment.</p>}
              {commandes.length > 0 && (
                <table className="tableau">
                  <thead><tr><th>N°</th><th>Date</th><th>Client</th><th>Total TTC</th><th>Statut</th></tr></thead>
                  <tbody>
                    {commandes.map((c) => {
                      const client = comptes.find((u) => u.id === c.utilisateurId);
                      return (
                        <tr key={c.id}><td>{c.id}</td><td>{c.date}</td><td>{client ? client.email : "?"}</td><td>{eur(c.totalTTC)}</td><td>{c.statut}</td></tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
