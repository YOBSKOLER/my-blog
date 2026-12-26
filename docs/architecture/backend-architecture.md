# Architecture backend — Laravel

## Rôle

Laravel constitue la source de vérité pour les données, règles métier, accès, transitions d’état et intégrité des opérations. Le frontend Next.js n’est pas une frontière de sécurité.

## Monolithe modulaire cible

```text
backend/app/
├── Domain/
│   ├── Identity/
│   ├── Profiles/
│   ├── Professionals/
│   ├── Network/
│   ├── Companies/
│   ├── Feed/
│   ├── Posts/
│   ├── Recommendations/
│   ├── Reputation/
│   ├── Search/
│   ├── Notifications/
│   └── Moderation/
├── Http/
│   ├── Controllers/Api/V1/
│   ├── Requests/
│   ├── Resources/
│   └── Middleware/
├── Models/
├── Policies/
├── Enums/
├── Events/
├── Listeners/
├── Jobs/
└── Notifications/
```

Cette organisation est indicative. Créer un domaine lorsque son premier comportement existe; éviter les dossiers vides.

## Responsabilités

| Composant | Responsabilité |

|---|---|
| Controller | Adaptation HTTP et orchestration légère |
| Form Request | Validation de l’entrée |
| Action | Une opération métier cohérente |
| Service | Orchestration réutilisée ou complexe |
| Model | Entité, casts et relations Eloquent |
| Policy | Autorisation métier |
| Resource | Contrat JSON explicite |
| Event/Listener | Réaction à un événement métier |
| Job | Travail asynchrone |

Une opération traversant plusieurs tables (invitation acceptée, publication entreprise, transition d’une recommandation) doit être transactionnelle. Émettre événements et jobs après commit.

## API

- Préfixe de version cible : `/api/v1`.
- Controllers versionnés, Requests, Resources, Policies et rate limits par domaine.
- Erreurs de validation `422`, accès non autorisé `403`, ressource absente `404`; forme homogène documentée dans [les conventions API](../api/api-conventions.md).
- Pagination cursor pour un flux qui reçoit continuellement de nouveaux éléments.
- Ne pas renvoyer les modèles Eloquent bruts.

## Identifiants et base de données

La cible relationnelle proposée utilise PostgreSQL et UUID. Ce choix exige une migration coordonnée des clés primaires et étrangères, modèles `HasUuids`, sessions, notifications, factories, seeders et relations. Il ne doit pas être mélangé à des clés auto-incrémentées existantes sans plan de migration.

Les données polymorphiques ne disposent pas de FK conventionnelle vers plusieurs tables; valider la cible et gérer les suppressions au niveau métier.

## Authentification

La conception recommande Laravel Sanctum pour l’authentification SPA à cookies, plutôt qu’un JWT parallèle sans nécessité. Le dépôt utilise actuellement des sessions Laravel; Sanctum n’est pas confirmé installé. Avant production, fixer les domaines first-party, origines CORS, cookies, CSRF, `statefulApi`, HTTPS, récupération de compte et limitation de tentatives. Voir [Authentification](../api/authentication.md).

## Publication au nom d’une entreprise

Flux cible :

`Controller → Form Request → Policy → Action → transaction → Post + audit → événement après commit`

L’action vérifie l’adhésion active et le rôle de l’utilisateur, enregistre l’auteur réel et l’entreprise émettrice, puis produit une Resource contenant les deux identités.

## État courant et travaux non réalisés

- Le code utilise Laravel 13 (`composer.json`), pas la version 12 mentionnée dans les notes d’inspiration.
- SQLite et MySQL apparaissent dans les configurations actuelles; PostgreSQL reste une cible à décider/configurer.
- L’API d’authentification existante ne signifie pas que tous les domaines `/api/v1` sont construits.
- Les Actions, Policies et modules ci-dessus sont des recommandations d’architecture et ne doivent pas être considérés comme déjà implémentés.
