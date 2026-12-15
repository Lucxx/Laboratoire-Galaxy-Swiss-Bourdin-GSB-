import { useState } from "react";

export default function Compte({ utilisateur, onChangerMdp }) {
  const [compte__ancien, setCompte__ancien] = useState("");
  const [compte__nouveau, setCompte__nouveau] = useState("");
  const [compte__confirmation, setCompte__confirmation] = useState("");
  const [compte__erreur, setCompte__erreur] = useState("");
  const [compte__succes, setCompte__succes] = useState("");

  function compte__valider(e) {
    e.preventDefault();
    setCompte__erreur("");
    setCompte__succes("");

    // Vérifications du formulaire
    if (compte__ancien !== utilisateur.mdp) {
      setCompte__erreur("L'ancien mot de passe est incorrect.");
      return;
    }
    if (compte__nouveau.length < 8) {
      setCompte__erreur("Le nouveau mot de passe doit faire au moins 8 caractères.");
      return;
    }
    if (compte__nouveau === compte__ancien) {
      setCompte__erreur("Le nouveau mot de passe doit être différent de l'ancien.");
      return;
    }
    if (compte__nouveau !== compte__confirmation) {
      setCompte__erreur("La confirmation ne correspond pas au nouveau mot de passe.");
      return;
    }

    onChangerMdp(compte__nouveau);
    setCompte__succes("Votre mot de passe a bien été modifié.");
    setCompte__ancien("");
    setCompte__nouveau("");
    setCompte__confirmation("");
  }

  return (
    <>
      <section className="page-title"><div className="container"><h1>Mon compte</h1><p>Vos informations personnelles.</p></div></section>
      <section className="section">
        <div className="container">
          {utilisateur.premiereConnexion && (
            <p className="message message--attention" role="alert">
              Première connexion : pour la sécurité de votre compte, vous devez remplacer le mot de passe fourni par l'administrateur.
            </p>
          )}

          <div className="compte__grille">
            <div className="compte__bloc">
              <h2>Mes informations</h2>
              <p><strong>Nom :</strong> {utilisateur.nom}</p>
              <p><strong>Prénom :</strong> {utilisateur.prenom || "—"}</p>
              <p><strong>Email :</strong> {utilisateur.email}</p>
              <p><strong>Profil :</strong> {utilisateur.role}</p>
            </div>

            <form className="compte__bloc" onSubmit={compte__valider}>
              <h2>Changer mon mot de passe</h2>
              {compte__erreur && <p className="message message--erreur" role="alert">{compte__erreur}</p>}
              {compte__succes && <p className="message message--ok" role="status">{compte__succes}</p>}

              <label htmlFor="ancien">Mot de passe actuel</label>
              <input id="ancien" type="password" autoComplete="current-password" value={compte__ancien} onChange={(e) => setCompte__ancien(e.target.value)} />

              <label htmlFor="nouveau">Nouveau mot de passe (8 caractères minimum)</label>
              <input id="nouveau" type="password" autoComplete="new-password" value={compte__nouveau} onChange={(e) => setCompte__nouveau(e.target.value)} />

              <label htmlFor="confirmation">Confirmer le nouveau mot de passe</label>
              <input id="confirmation" type="password" autoComplete="new-password" value={compte__confirmation} onChange={(e) => setCompte__confirmation(e.target.value)} />

              <button className="btn" type="submit">Enregistrer</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
