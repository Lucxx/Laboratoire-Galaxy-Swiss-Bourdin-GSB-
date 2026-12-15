import { Link } from "react-router-dom";

const atouts = [
  { icone: "💊", titre: "Catalogue structuré", texte: "Des produits organisés par catégorie pour trouver rapidement le bon médicament." },
  { icone: "🔍", titre: "Recherche rapide", texte: "Filtrez par nom ou par catégorie en quelques clics." },
  { icone: "🔒", titre: "Accès sécurisé", texte: "Un espace réservé aux professionnels de santé, géré par le laboratoire." },
];

export default function Home({ utilisateur }) {
  return (
    <>
      <section className="home__hero">
        <div className="container home__hero-grille">
          <div>
            <p className="home__surtitre">Espace professionnels de santé</p>
            <h1>Votre catalogue de médicaments, simple et accessible</h1>
            <p className="home__intro">Consultez l'ensemble des produits du laboratoire GSB, classés par catégorie, avec leurs informations essentielles.</p>
            {/* Si l'utilisateur est connecté, on l'envoie au catalogue, sinon à la connexion */}
            {utilisateur
              ? <Link className="btn" to="/catalogue">Voir le catalogue</Link>
              : <Link className="btn" to="/connexion">Se connecter</Link>}
            <a className="btn btn-light" href="#apropos">En savoir plus</a>
          </div>
          <div className="home__visuel" aria-hidden="true">
            <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="#ccfbf1" /><rect x="82" y="40" width="36" height="120" rx="10" fill="#0f766e" /><rect x="40" y="82" width="120" height="36" rx="10" fill="#0f766e" /></svg>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Pourquoi GSB ?</h2>
          <div className="home__cartes">
            {atouts.map((a) => (
              <article className="home__carte" key={a.titre}><div className="home__icone">{a.icone}</div><h3>{a.titre}</h3><p>{a.texte}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="apropos">
        <div className="container narrow">
          <h2>À propos</h2>
          <p>Galaxy Swiss Bourdin (GSB) est un laboratoire pharmaceutique international issu de la fusion de deux grands groupes du secteur médical. Sa force commerciale accompagne les médecins, pharmaciens et établissements de santé partout en France et à l'international.</p>
          <p>Cette plateforme vise à moderniser la relation avec les professionnels de santé en rendant le catalogue consultable en ligne.</p>
        </div>
      </section>
    </>
  );
}
