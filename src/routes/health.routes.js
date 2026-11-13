import { Router } from "express";

const router = Router();

// GET /api/health : vérifie que l'API répond (utile pour le déploiement)
router.get("/", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default router;
