# Design du système

Le frontend Next.js rend les interfaces publiques. Laravel expose les API et possède la logique métier, les données et les sessions.

Nginx peut servir de point d’entrée reverse proxy pour l’API Laravel. Next.js reste déployé comme application frontend séparée.
