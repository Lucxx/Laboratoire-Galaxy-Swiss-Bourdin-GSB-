// Point d'entrée unique pour les variables d'environnement.
// Le reste du code importe "env" ici, jamais process.env directement.
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 3000),
  corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
};

export const isProduction = env.nodeEnv === "production";
