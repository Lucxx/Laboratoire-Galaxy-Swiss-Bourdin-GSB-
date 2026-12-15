import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export default function Connexion({ utilisateur, onConnexion }) {
  const [connexion__email, setConnexion__email] = useState("");
  const [connexion__mdp, setConnexion__mdp] = useState("");
  const [connexion__erreur, setConnexion__erreur] = useState("");
  const navigate = useNavigate();

  // Déjà connecté : pas besoin de revoir cette page
  if (utilisateur) {
    return <Navigate to="/catalogue" />;
  }

  function connexion__valider(e) {
    e.preventDefault(); // évite le rechargement de la page

    // Vérification des champs
    if (connexion__email === "" || connexion__mdp === "") {
      setConnexion__erreur("Veuillez remplir tous les champs.");
      return;
    }

    const ok = onConnexion(connexion__email.trim(), connexion__mdp);
    if (ok) {
      navigate("/catalogue");
    } else {
      // Message volontairement vague : on ne dit pas si c'est l'email ou le mot de passe qui est faux
      setConnexion__erreur("Email ou mot de passe incorrect.");
      setConnexion__mdp("");
    }
  }

  return (
    <section className="section connexion">
      <div className="connexion__boite">
        <h1>Connexion</h1>
        <p className="connexion__texte">Espace réservé aux professionnels de santé. Votre compte vous est fourni par le laboratoire GSB.</p>

        {connexion__erreur && <p className="message message--erreur" role="alert">{connexion__erreur}</p>}

        <form className="connexion__form" onSubmit={connexion__valider}>
          <label htmlFor="email">Adresse email</label>
          <input id="email" type="email" autoComplete="username" placeholder="nom@exemple.fr"
            value={connexion__email} onChange={(e) => setConnexion__email(e.target.value)} />

          <label htmlFor="mdp">Mot de passe</label>
          <input id="mdp" type="password" autoComplete="current-password"
            value={connexion__mdp} onChange={(e) => setConnexion__mdp(e.target.value)} />

          <button className="btn connexion__bouton" type="submit">Se connecter</button>
        </form>

        <p className="connexion__aide">Pas de compte ? Contactez l'administrateur GSB : les comptes ne peuvent pas être créés librement.</p>

        {/* À RETIRER quand l'API sera branchée : comptes de test */}
        <details className="connexion__tests">
          <summary>Comptes de test</summary>
          <ul>
            <li>admin@gsb.fr / admin123 (administrateur)</li>
            <li>medecin@gsb.fr / medecin123 (1re connexion)</li>
            <li>pharmacie@gsb.fr / pharma123 (client)</li>
            <li>fournisseur@gsb.fr / fournisseur123 (fournisseur)</li>
          </ul>
        </details>
      </div>
    </section>
  );
}
