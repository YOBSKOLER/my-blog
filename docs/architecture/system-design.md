# Architecture système

## Architecture cible

Le Carnet suit un **monolithe modulaire** :

- **Next.js App Router** rend les interfaces et gère l’état d’interaction de présentation.
- **Laravel** expose les API, applique les règles métier, permissions, validations et transactions.
- **PostgreSQL** est la cible proposée comme source relationnelle unique de vérité.
- **Redis/Queue** pourront servir au cache et aux traitements asynchrones lorsque la charge ou les besoins le justifieront.
- Un stockage objet compatible S3 pourra héberger les médias; la base ne conserve que leurs métadonnées.
- Nginx/Docker assurent le reverse proxy et le déploiement des services.

Il n’y a pas de microservices prévus à ce stade et la logique métier ne doit pas être dupliquée dans Next.js.

## Flux de requête

1. Le navigateur demande une page ou effectue une action.
2. Next.js rend l’interface et appelle l’API Laravel.
3. Laravel authentifie l’utilisateur, valide la requête, autorise l’action via une Policy, puis exécute l’opération métier.
4. Les changements liés sont commités dans une transaction.
5. Laravel renvoie une Resource JSON stable; les événements et jobs asynchrones sont déclenchés après commit.
6. Le frontend affiche l’état de succès, de chargement ou l’erreur.

## Domaines backend

Identity, Profiles, Professionals, Network, Companies, Posts, Feed, Recommendations, Reputation, Search, Notifications, Moderation. Les dossiers sont à créer progressivement avec du code réel; ne pas matérialiser une arborescence vide complète en avance.

## Architecture frontend

Les routes Next.js restent minces et composent des fonctionnalités réutilisables. Les composants serveur conviennent aux lectures initiales et aux pages publiques; les composants client sont réservés aux interactions et formulaires. La séparation par domaine est décrite dans [l’architecture frontend](frontend-architecture.md).

## Sécurité transversale

- Laravel est l’autorité sur l’identité, l’accès et les transitions métier.
- Les données de profil, publications, relations et recommandations sont filtrées par visibilité avant d’être sérialisées.
- Utiliser des requêtes validées, rate limiting, journalisation des actions sensibles, protection CSRF adaptée au mode session et stockage sécurisé des médias.
- Ne jamais faire confiance à une permission déclarée par le client.
- Documenter conservation, suppression, sauvegardes et procédure d’incident.

## État réel du dépôt au 27 décembre 2026

Cette architecture est une cible, pas une déclaration que tous ses composants existent déjà :

- Le frontend Next.js et les API Laravel coexistent.
- Le dépôt utilise Laravel 13 selon `backend/composer.json`; toute référence à Laravel 12 dans les notes initiales est informative et ne doit pas faire rétrograder le framework.
- Le schéma/configuration courant utilise SQLite localement; `docker-compose.yml` déclare MySQL. PostgreSQL est la cible proposée dans les spécifications mais **n’est pas encore raccordé**. Choisir et configurer un moteur avant les migrations de domaine.
- Sanctum est installé pour l’authentification SPA par sessions first-party; le navigateur n’utilise pas de jeton bearer.
- Les routes `/api/v1/auth/*` couvrent inscription, connexion, déconnexion, session courante et récupération/réinitialisation du mot de passe. Les anciennes routes de session `/api/auth/*` restent disponibles comme alias.
- Le frontend proxyfie l’API et le cookie CSRF sous sa propre origine. La production doit utiliser HTTPS, un domaine parent contrôlé commun au frontend/backend, un cookie Secure et un fournisseur d’e-mail transactionnel.
- La messagerie, les offres d’emploi, la recherche avancée et le fil hybride restent des objectifs.

## Principes de déploiement

- Garder frontend et API comme services distincts derrière des domaines/origines documentés.
- Utiliser des secrets d’environnement et des cookies `Secure`, `HttpOnly`, `SameSite` adaptés en production.
- Exécuter migrations et seeders explicitement au déploiement, avec sauvegarde et procédure de retour arrière.
- N’activer cache, workers ou distribution pré-calculée du fil qu’avec un besoin mesuré.
