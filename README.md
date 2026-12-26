# Le Carnet

Plateforme professionnelle de recommandations nominatives pour Douala et l’Afrique francophone.

## Applications

- `frontend/` : interface Next.js.
- `backend/` : API Laravel, logique métier, authentification et données.
- `docs/` : documentation produit, technique et juridique.
- `infrastructure/` : Docker, Nginx et préparation du déploiement.
- `scripts/` : scripts d’installation locale.

## Développement

```powershell
cd frontend
npm install
npm run dev
```

```powershell
cd backend
composer install
php artisan serve
```

Voir `CONTEXTE-LE-CARNET.md` pour les décisions produit et les conventions du projet.
L’index des documents est dans [`docs/README.md`](docs/README.md).
