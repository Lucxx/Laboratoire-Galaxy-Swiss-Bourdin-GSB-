import { useState } from "react";
import { categories, medicaments } from "../data.js";
import ProductCard from "../components/ProductCard.jsx";

export default function Catalogue({ utilisateur, onAjouter }) {
  const [catalogue__recherche, setCatalogue__recherche] = useState("");
  const [catalogue__categorie, setCatalogue__categorie] = useState("Toutes");
  const [catalogue__message, setCatalogue__message] = useState("");

  // On garde les médicaments qui correspondent à la recherche ET à la catégorie
  const catalogue__liste = medicaments.filter((m) => {
    const bonNom = m.nom.toLowerCase().includes(catalogue__recherche.toLowerCase());
    const bonneCategorie = catalogue__categorie === "Toutes" || m.categorie === catalogue__categorie;
    return bonNom && bonneCategorie;
  });

  function catalogue__ajouter(m) {
    onAjouter(m);
    setCatalogue__message(m.nom + " a été ajouté au panier.");
  }

  // Seuls les professionnels de santé (rôle client) peuvent commander
  const catalogue__peutCommander = utilisateur.role === "client";

  return (
    <>
      <section className="page-title"><div className="container"><h1>Catalogue</h1><p>Médicaments proposés par le laboratoire GSB.</p></div></section>
      <section className="section">
        <div className="container catalogue">
          <aside className="catalogue__filtres" aria-label="Filtres">
            <h2>Filtres</h2>
            <label htmlFor="q">Rechercher</label>
            <input id="q" type="search" placeholder="Nom du médicament" value={catalogue__recherche} onChange={(e) => setCatalogue__recherche(e.target.value)} />
            <label htmlFor="cat">Catégorie</label>
            <select id="cat" value={catalogue__categorie} onChange={(e) => setCatalogue__categorie(e.target.value)}>
              <option>Toutes</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </aside>

          <div>
            {catalogue__message && <p className="message message--ok" role="status">{catalogue__message}</p>}
            {catalogue__liste.length === 0 && <p>Aucun médicament ne correspond à votre recherche.</p>}
            <div className="catalogue__grille">
              {catalogue__liste.map((m) => (
                <ProductCard key={m.id} m={m} onAjouter={catalogue__peutCommander ? catalogue__ajouter : null} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
