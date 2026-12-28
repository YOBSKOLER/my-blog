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
├── app/Notifications/Auth/
├── config/sanctum.php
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
- Les anciennes routes `/api/auth/{register,login,logout,me}` restent des alias rétrocompatibles; les nouveaux appels frontend ciblent la version v1.
- Les contrôleurs d’API, Form Requests et Resources sont organisés sous le namespace versionné `Api/V1`.
- Authentification SPA via Sanctum et guard de session `web`; aucun jeton bearer pour le navigateur.
- La validation renvoie `422` avec les clés `message` et `errors`; les données utilisateur passent par `UserResource`.
- La récupération du mot de passe utilise le broker et les jetons hachés Laravel; la notification d’URL est placée en file d’attente, utilise l’origine frontend de configuration, et place le jeton dans un fragment non transmis au serveur.
- Les endpoints listés comme futurs dans les spécifications ne sont pas réputés implémentés.

## Routes web historiques

Les callbacks OAuth restent des routes web Laravel, car ils gèrent les redirections et la session. Les anciennes routes et vues Blade d’articles sont conservées pour éviter une suppression fonctionnelle involontaire; elles constituent une interface historique distincte, à migrer ou retirer par décision explicite.

## Authentification et sécurité

Sanctum est installé pour les sessions SPA first-party. `statefulApi()` active le middleware Sanctum, `/sanctum/csrf-cookie` initialise le jeton et les endpoints d’authentification restent soumis à CSRF. Le callback Apple conserve une exception limitée pour son retour `form_post`.

L’accès oublié utilise le broker Laravel : lien par e-mail à usage unique, expiration 30 minutes, throttling, réponse anti-énumération et URL frontend fixe. L’e-mail est envoyé par la queue Laravel. La réinitialisation change le `remember_token` et supprime les sessions en base; le middleware Sanctum `AuthenticateSession` invalide également les sessions dont le secret de mot de passe a changé. La mise en production exige HTTPS, origines/domaine cookie cohérents, fournisseur mail réel, worker de queue et session partagée entre instances.

## Choix de persistance

SQLite est utilisé dans les tests et le développement local; Docker déclare MySQL. PostgreSQL, UUID, Redis et un worker de queue supervisé en production ne sont pas considérés comme configurés. Toute migration correspondante exige une décision, un plan et des tests dédiés. L’authentification SPA n’utilise pas les tokens personnels Sanctum; la migration `personal_access_tokens` n’est donc pas activée.
