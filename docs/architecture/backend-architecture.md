# Architecture backend

- Laravel fournit les API REST et la logique métier.
- Les contrôleurs web ne rendent plus les interfaces migrées vers Next.js.
- Les sessions authentifient les appels Next.js avec des cookies sécurisés.
- Les règles métier sont centralisées dans les services ou contrôleurs dédiés.
