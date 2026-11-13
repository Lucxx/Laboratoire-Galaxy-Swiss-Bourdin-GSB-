import { Router } from "express";
import healthRoutes from "./health.routes.js";

const router = Router();

// Chaque nouvelle ressource sera branchée ici (auth, produits, panier, commandes...)
router.use("/health", healthRoutes);

export default router;
