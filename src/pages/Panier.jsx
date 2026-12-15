import { Link, useNavigate } from "react-router-dom";
import { eur } from "../data.js";

export default function Panier({ panier, onQuantite, onSupprimer, onValider }) {
  const navigate = useNavigate();

  // Calcul des totaux
  let panier__totalHT = 0;
  let panier__totalTTC = 0;
  for (const ligne of panier) {
    panier__totalHT += ligne.prixHT * ligne.quantite;
    panier__totalTTC += ligne.prixTTC * ligne.quantite;
  }

  function panier__valider() {
    onValider(panier__totalHT, panier__totalTTC);
    navigate("/commandes");
  }

  return (
    <>
      <section className="page-title"><div className="container"><h1>Mon panier</h1><p>Vérifiez vos produits avant de valider la commande.</p></div></section>
      <section className="section">
        <div className="container">
          {panier.length === 0 ? (
            <div className="panier__vide">
              <p>Votre panier est vide.</p>
              <Link className="btn" to="/catalogue">Voir le catalogue</Link>
            </div>
          ) : (
            <>
              <table className="tableau">
                <thead>
                  <tr><th>Produit</th><th>Prix unitaire HT</th><th>Prix unitaire TTC</th><th>Quantité</th><th>Total TTC</th><th></th></tr>
                </thead>
                <tbody>
                  {panier.map((ligne) => (
                    <tr key={ligne.id}>
                      <td>{ligne.icone} {ligne.nom}</td>
                      <td>{eur(ligne.prixHT)}</td>
                      <td>{eur(ligne.prixTTC)}</td>
                      <td>
                        <div className="panier__quantite">
                          <button onClick={() => onQuantite(ligne.id, ligne.quantite - 1)} aria-label={"Retirer un " + ligne.nom}>−</button>
                          <span>{ligne.quantite}</span>
                          <button onClick={() => onQuantite(ligne.id, ligne.quantite + 1)} aria-label={"Ajouter un " + ligne.nom}>+</button>
                        </div>
                      </td>
                      <td>{eur(ligne.prixTTC * ligne.quantite)}</td>
                      <td><button className="panier__supprimer" onClick={() => onSupprimer(ligne.id)}>Supprimer</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="panier__recap">
                <p>Total HT : <strong>{eur(panier__totalHT)}</strong></p>
                <p>TVA : <strong>{eur(panier__totalTTC - panier__totalHT)}</strong></p>
                <p className="panier__total">Total TTC : <strong>{eur(panier__totalTTC)}</strong></p>
                <button className="btn" onClick={panier__valider}>Valider la commande</button>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
