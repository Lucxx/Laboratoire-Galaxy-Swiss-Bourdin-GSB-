import { Navigate, useLocation } from "react-router-dom";

// Protège une page : il faut être connecté, et avoir le bon rôle si "roles" est donné.
// Exemple : <RouteProtegee utilisateur={...} roles={["admin"]}> <Admin /> </RouteProtegee>
export default function RouteProtegee({ utilisateur, roles, children }) {
  const routeprotegee__page = useLocation().pathname;

  // Pas connecté : direction la page de connexion
  if (!utilisateur) {
    return <Navigate to="/connexion" />;
  }

  // Première connexion : il doit d'abord changer son mot de passe
  if (utilisateur.premiereConnexion && routeprotegee__page !== "/compte") {
    return <Navigate to="/compte" />;
  }

  // Mauvais rôle : retour au catalogue
  if (roles && !roles.includes(utilisateur.role)) {
    return <Navigate to="/catalogue" />;
  }

  return children;
}
