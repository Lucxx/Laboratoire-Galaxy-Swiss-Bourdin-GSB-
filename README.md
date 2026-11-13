# GSB – API (Node.js / Express)

## Prérequis
- Node.js >= 20.6

## Démarrage
```bash
npm install
cp .env.example .env
npm run dev
```
Test : http://localhost:3000/api/health

## Architecture (couches)
```
routes  →  controllers  →  services  →  repositories  →  base de données
```
- routes : URL + middlewares
- controllers : lisent la requête, renvoient la réponse
- services : logique métier
- repositories : requêtes SQL (uniquement ici)
