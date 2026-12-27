# Architecture backend — Laravel

## Rôle

Laravel constitue la source de vérité pour les données, règles métier, accès, transitions d’état et intégrité des opérations. Le frontend Next.js n’est pas une frontière de sécurité.

## Structure implémentée

```text
backend/
├── app/
│   └── Http/
│       ├── Controllers/
│       │   ├── Api/V1/Auth/
│       │   └── Web/
│       │       ├── Auth/
│       │       └── Posts/
│       ├── Requests/
│       │   ├── Api/V1/Auth/
│       │   └── Web/Posts/
│       └── Resources/Api/V1/Auth/
├── routes/
│   ├── api.php
│   ├── api/v1/auth.php
│   ├── api/legacy/auth.php
│   └── web.php
└── resources/views/       # vues Blade historiques des articles
```

Les modèles restent dans `app/Models`, selon les conventions Laravel actuelles. Les dossiers de domaines métiers ne sont créés qu’avec l’implémentation de leur premier comportement; aucune arborescence vide n’est ajoutée pour les phases futures.

## Responsabilités

| Composant | Responsabilité |
|---|---|
| Controller | Adaptation HTTP et orchestration légère |
| Form Request | Validation et autorisation de l’entrée |
| Action | Une opération métier cohérente, à introduire lorsque nécessaire |
| Model | Entité, casts et relations Eloquent |
| Policy | Autorisation métier |
| Resource | Contrat JSON explicite |
| Event/Listener | Réaction à un événement métier |
| Job | Travail asynchrone |

## API

- Les nouveaux endpoints sont versionnés sous `/api/v1`.
- L’authentification de session est exposée sous `/api/v1/auth`.
- Les anciennes routes `/api/auth/*` restent des alias rétrocompatibles; les nouveaux appels frontend ciblent la version v1.
- Les contrôleurs d’API, Form Requests et Resources sont organisés sous le namespace versionné `Api/V1`.
- La validation renvoie `422` avec les clés `message` et `errors`; les données utilisateur passent par `UserResource`.
- Les endpoints listés comme futurs dans les spécifications ne sont pas réputés implémentés.

## Routes web historiques

Les callbacks OAuth restent des routes web Laravel, car ils gèrent les redirections et la session. Les anciennes routes et vues Blade d’articles sont conservées pour éviter une suppression fonctionnelle involontaire; elles constituent une interface historique distincte, à migrer ou retirer par décision explicite.

## Authentification et sécurité

Le dépôt utilise des sessions Laravel et ne déclare pas Sanctum comme dépendance. La migration de session SPA, la stratégie CSRF/CORS/cookies, les origines de production et les limitations de tentatives restent à valider avant publication. Les exceptions CSRF actuelles sont explicites pour les mutations d’authentification; elles ne doivent pas être généralisées.

## Choix de persistance

SQLite est utilisé dans les tests et le développement local; Docker déclare MySQL. PostgreSQL, UUID, Sanctum, Redis et les services asynchrones ne sont pas considérés comme configurés. Toute migration correspondante exige une décision, un plan et des tests dédiés.
