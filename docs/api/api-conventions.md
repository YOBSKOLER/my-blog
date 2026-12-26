# Conventions API

- Préfixe des endpoints : `/api`.
- Réponses JSON avec codes HTTP explicites.
- Erreurs de validation : statut `422` et objet `errors`.
- Authentification par session pour les flux navigateur.
- Les données publiques ne doivent pas exposer les identifiants privés ou numéros non autorisés.
