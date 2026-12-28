# Le Carnet

Le Carnet structure le bouche-à-oreille professionnel pour aider chacun à trouver un prestataire de confiance, recommandé par une personne identifiable.

Le produit démarre à Douala. Son ambition à long terme est de valoriser les relations professionnelles, les compétences et les opportunités en Afrique francophone. Cette ambition ne doit pas être confondue avec le périmètre du MVP.

## Périmètre produit

Le MVP vise à valider la découverte locale de prestataires, les recommandations nominatives avec contexte, le contact direct et la confirmation d'une prestation. Il est limité aux quartiers et métiers pilotes définis dans le [contexte de référence](CONTEXTE-LE-CARNET.md).

Les recommandations, les prestations confirmées, les réalisations et les identités vérifiées sont des preuves distinctes. Une recommandation ne garantit pas un résultat et aucune note globale de réputation n'est définie pour le MVP.

Le fil d'actualité, les connexions, les entreprises, la messagerie, l'emploi et l'expansion multi-ville restent hors périmètre jusqu'à une décision produit explicite.

## Architecture

- **`frontend/`** — interface web Next.js, incluant la landing page, les formulaires d'authentification et les pages juridiques.
- **`backend/`** — API Laravel, sessions, callbacks OAuth et logique métier.
- **`docs/`** — documentation produit, architecture, API, design et exigences juridiques.
- **`infrastructure/`** — ressources Docker, configuration Nginx et préparation au déploiement.
- **`scripts/`** — scripts d'aide à la configuration du projet.

Next.js est responsable des interfaces. Laravel reste responsable des API et des règles métier. Les détails des contrats et les écarts entre la cible documentée et l'implémentation sont consignés dans la documentation centrale.

### Organisation des applications

- `frontend/src/app/` — routes App Router; les groupes `(marketing)` et `(auth)` isolent les layouts sans modifier les URLs.
- `frontend/src/components/` — composants partagés de marque et de mise en page.
- `frontend/src/features/` — code organisé par fonctionnalité réellement livrée, actuellement l'authentification et les pages juridiques.
- `frontend/src/lib/api/` — configuration centralisée de l'API versionnée et de l'origine backend.
- `backend/app/Http/Controllers/Api/V1/`, `Requests/Api/V1/` et `Resources/Api/V1/` — contrat HTTP versionné.
- `backend/app/Http/Controllers/Web/` — callbacks OAuth et routes Blade historiques conservées explicitement.

Les fonctionnalités futures ne disposent pas de dossiers vides. L'authentification utilise `/api/v1/auth/*`; `/api/auth/*` demeure disponible comme alias rétrocompatible.

## État du produit

La landing page, les formulaires de connexion et d'inscription, ainsi que la demande et la réinitialisation du mot de passe sont rendus par Next.js. Laravel fournit les endpoints d'authentification, les sessions SPA Sanctum, les liens de récupération par e-mail et les intégrations OAuth. L'envoi des liens s'appuie sur la file Laravel; le déploiement doit exécuter un worker.

La recherche réelle par métier et quartier, les profils prestataires et le parcours complet de recommandation et de confirmation restent à construire. Les exemples affichés dans les interfaces sont illustratifs et ne constituent pas des données de traction ou un annuaire opérationnel.

## Documentation de référence

- [Contexte et décisions du projet](CONTEXTE-LE-CARNET.md)
- [Index de la documentation](docs/README.md)
- [Vision produit](docs/product/product-vision.md)
- [Feuille de route](docs/product/roadmap.md)
- [Règles métier](docs/product/business-rules.md)
- [Architecture système](docs/architecture/system-design.md)
- [Architecture frontend](docs/architecture/frontend-architecture.md)
- [Architecture backend](docs/architecture/backend-architecture.md)
- [Conventions API](docs/api/api-conventions.md)
- [Design system](docs/design/design-system.md)
- [Exigences juridiques](docs/legal/legal-requirements.md)

Les spécifications de cible ne signifient pas que les fonctionnalités correspondantes sont déjà disponibles. Le [contexte de référence](CONTEXTE-LE-CARNET.md) et l'état du code font foi.

## Cadre du dépôt

Ce dépôt sert au développement et au suivi professionnel du produit Le Carnet. Ce README présente le produit, son périmètre et son architecture; il n'est pas une notice de contribution open source ni un guide de commandes d'installation.
