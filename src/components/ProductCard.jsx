import { eur } from "../data.js";

// Carte d'un médicament. Le bouton "Ajouter au panier" n'apparaît que si onAjouter est donné.
export default function ProductCard({ m, onAjouter }) {
  return (
    <article className="productcard">
      <div className="productcard__image" aria-hidden="true">{m.icone}</div>
      <span className="productcard__categorie">{m.categorie}</span>
      <h3>{m.nom}</h3>
      <p>{m.description}</p>
      <p className="productcard__prix">{eur(m.prixTTC)} <small>TTC</small> <span>{eur(m.prixHT)} HT</span></p>
      {onAjouter && (
        <button className="btn productcard__ajouter" onClick={() => onAjouter(m)}>Ajouter au panier</button>
      )}
    </article>
  );
}
