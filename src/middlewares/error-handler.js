import { isProduction } from "../config/env.js";

// Gestionnaire d'erreurs central (doit avoir 4 paramètres pour qu'Express le reconnaisse)
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const status = err.status ?? 500;

  if (status >= 500) console.error(err);

  // En production, on ne révèle jamais le détail d'une erreur serveur
  const message = status >= 500 && isProduction ? "Erreur interne du serveur" : err.message;

  res.status(status).json({ message });
}
