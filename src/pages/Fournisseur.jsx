// Espace des laboratoires partenaires (fournisseurs).
// Ils pourront ajouter et gérer leurs produits, sous le contrôle de l'administrateur.
export default function Fournisseur() {
  return (
    <>
      <section className="page-title"><div className="container"><h1>Mes produits</h1><p>Espace laboratoire partenaire.</p></div></section>
      <section className="section">
        <div className="container">
          <p className="message message--attention">Cette page sera branchée sur l'API : ajout, modification et suppression de vos produits, avec validation par l'administrateur.</p>
          <button className="btn" disabled>+ Proposer un produit (à venir)</button>
        </div>
      </section>
    </>
  );
}
