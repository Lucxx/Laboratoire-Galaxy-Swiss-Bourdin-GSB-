import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Header({ utilisateur, nbArticles, onDeconnexion }) {
  const [header__ouvert, setHeader__ouvert] = useState(false);
  const navigate = useNavigate();

  function header__fermer() {
    setHeader__ouvert(false);
  }

  function header__deconnexion() {
    onDeconnexion();
    header__fermer();
    navigate("/connexion");
  }

  return (
    <header className="header">
      <div className="container header__bar">
        <Link className="header__logo" to="/" onClick={header__fermer} aria-label="GSB, accueil">
          <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="#0f766e" /><path d="M10 5h4v5h5v4h-5v5h-4v-5H5v-4h5z" fill="#fff" />
          </svg>
          <span>GSB <small>Laboratoire</small></span>
        </Link>

        <button className="header__burger" aria-expanded={header__ouvert} aria-controls="nav" aria-label="Menu" onClick={() => setHeader__ouvert(!header__ouvert)}><span /></button>

        <nav id="nav" className={header__ouvert ? "header__nav header__nav--ouvert" : "header__nav"} aria-label="Navigation principale">
          {/* Visiteur non connecté */}
          {!utilisateur && (
            <>
              <NavLink to="/" end onClick={header__fermer}>Accueil</NavLink>
              <a href="/#apropos" onClick={header__fermer}>À propos</a>
              <a href="#contact" onClick={header__fermer}>Contact</a>
              <NavLink className="header__connexion" to="/connexion" onClick={header__fermer}>Se connecter</NavLink>
            </>
          )}

          {/* Onglets selon le rôle de l'utilisateur connecté */}
          {utilisateur && (
            <>
              <NavLink to="/catalogue" onClick={header__fermer}>Catalogue</NavLink>

              {utilisateur.role === "client" && (
                <>
                  <NavLink to="/panier" onClick={header__fermer}>
                    Panier {nbArticles > 0 && <span className="header__badge">{nbArticles}</span>}
                  </NavLink>
                  <NavLink to="/commandes" onClick={header__fermer}>Mes commandes</NavLink>
                </>
              )}

              {utilisateur.role === "fournisseur" && (
                <NavLink to="/fournisseur" onClick={header__fermer}>Mes produits</NavLink>
              )}

              {utilisateur.role === "admin" && (
                <NavLink to="/admin" onClick={header__fermer}>Administration</NavLink>
              )}

              <NavLink to="/compte" onClick={header__fermer}>Mon compte</NavLink>
              <button className="header__deconnexion" onClick={header__deconnexion}>Déconnexion</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
