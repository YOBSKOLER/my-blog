# Conventions API

## Principes

- Laravel est l’autorité pour les règles métier, permissions, transitions et données.
- Versionner les nouvelles routes sous `/api/v1`.
- Les routes présentent une ressource cohérente, utilisent les méthodes HTTP attendues et sont documentées dans le contrat API.
- Valider via Form Requests et autoriser via Policies.
- Sérialiser avec Laravel Resources; ne jamais renvoyer les modèles bruts.
- Les identifiants principaux cible sont UUID, sous réserve de la migration documentée dans [le schéma](../architecture/database-schema.md).

## Réponses et erreurs

- `200` lecture/mise à jour réussie; `201` création; `204` suppression sans corps.
- `401` non authentifié; `403` action interdite; `404` ressource absente; `409` conflit métier si nécessaire; `422` données invalides ou transition impossible; `429` limite atteinte.
- Erreur de validation :

```json
{
  "message": "Les informations fournies sont invalides.",
  "errors": {
    "email": ["Cette adresse e-mail est déjà utilisée."]
  }
}
```

- Les erreurs ne doivent exposer ni trace PHP, ni secret, ni détails internes de stockage.

## Pagination, filtres et ordre

- Les listes bornées peuvent utiliser pagination par page.
- Fil d’actualité et flux continus utilisent cursor pagination, ordre stable et curseur opaque.
- Les filtres autorisés sont documentés et validés; ignorer silencieusement les paramètres inconnus n’est pas le contrat par défaut.
- Les totaux et impressions ne doivent pas être présentés comme une lecture ou une validation effective.

## Sécurité

- Authentifier côté serveur à chaque requête privée.
- Vérifier visibilité avant sérialisation.
- Rate limit sur connexion, inscription, invitations, recommandations, commentaires et signalements.
- CORS n’est pas un mécanisme d’authentification; configurer origines spécifiques et cookies/CSRF ensemble.
- Ne jamais faire confiance aux identifiants d’acteur fournis par le client pour une publication entreprise.
- Les URLs publiques et données privées ne doivent pas dévoiler téléphone vérifié non autorisé.

## Versionnement et documentation

Les nouvelles routes sont versionnées sous `/api/v1`; l’authentification expose actuellement `/api/v1/auth/*`. Les anciennes routes `/api/auth/*` restent des alias de compatibilité. Les autres endpoints `/api/v1` décrits dans les documents sont des cibles, pas des routes déjà implémentées. Maintenir le contrat OpenAPI ou une documentation équivalente à partir du code et tester les formes de réponses.
