import { useState } from "react";
import { eur } from "../data.js";

export default function Commandes({ commandes }) {
  // id de la commande dont on affiche le détail (null = aucune)
  const [commandes__ouverte, setCommandes__ouverte] = useState(null);

  function commandes__afficher(id) {
    if (commandes__ouverte === id) {
      setCommandes__ouverte(null); // on referme
    } else {
      setCommandes__ouverte(id);
    }
  }

  return (
    <>
      <section className="page-title"><div className="container"><h1>Mes commandes</h1><p>Historique de vos commandes passées.</p></div></section>
      <section className="section">
        <div className="container">
          {commandes.length === 0 && <p>Vous n'avez encore passé aucune commande.</p>}

          {commandes.map((c) => (
            <article className="commandes__carte" key={c.id}>
              <div className="commandes__entete">
                <div>
                  <strong>Commande n°{c.id}</strong>
                  <p>Passée le {c.date} · {eur(c.totalTTC)} TTC</p>
                </div>
                <span className="commandes__statut">{c.statut}</span>
                <button className="btn btn-light" onClick={() => commandes__afficher(c.id)}>
                  {commandes__ouverte === c.id ? "Masquer le détail" : "Voir le détail"}
                </button>
              </div>

              {commandes__ouverte === c.id && (
                <table className="tableau">
                  <thead><tr><th>Produit</th><th>Quantité</th><th>Prix unitaire HT</th><th>Total TTC</th></tr></thead>
                  <tbody>
                    {c.lignes.map((l) => (
                      <tr key={l.id}><td>{l.nom}</td><td>{l.quantite}</td><td>{eur(l.prixHT)}</td><td>{eur(l.prixTTC * l.quantite)}</td></tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr><td colSpan="3">Total HT</td><td>{eur(c.totalHT)}</td></tr>
                    <tr><td colSpan="3">Total TTC</td><td>{eur(c.totalTTC)}</td></tr>
                  </tfoot>
                </table>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
