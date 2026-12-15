import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer__grille">
        <div><strong>GSB – Galaxy Swiss Bourdin</strong><p>Laboratoire pharmaceutique<br />Siège européen, Paris</p></div>
        <div><strong>Navigation</strong><p><Link to="/">Accueil</Link><br /><Link to="/catalogue">Catalogue</Link><br /><Link to="/connexion">Connexion</Link></p></div>
        <div><strong>Contact</strong><p>contact@gsb.example<br />01 00 00 00 00</p></div>
      </div>
      <p className="footer__mentions">© 2026 GSB – Projet pédagogique BTS SIO SLAM</p>
    </footer>
  );
}
