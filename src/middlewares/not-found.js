// Route inconnue : on renvoie une 404 au format JSON, comme le reste de l'API
export function notFound(req, res) {
  res.status(404).json({ message: "Ressource introuvable" });
}
