# Authentification API

## État de l’implémentation

Le frontend Next.js appelle les endpoints de session versionnés :

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`

Les anciennes routes restent temporairement disponibles comme alias de compatibilité :

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

Le flux social utilise les routes web Laravel `/auth/{provider}/redirect` et `/auth/{provider}/callback`. Les écrans de connexion et d’inscription sont rendus par Next.js. Les réponses de validation conservent les clés `message` et `errors`; les informations utilisateur publiques sont sérialisées par une Resource.

## Cible SPA

La recommandation est d’utiliser Laravel Sanctum en mode SPA avec cookies first-party et protection CSRF plutôt que d’introduire JWT sans besoin identifié. Sanctum n’est pas déclaré comme dépendance dans l’état du projet documenté; vérifier son installation avant d’appliquer cette cible.

En production, documenter et configurer ensemble :

- Domaines frontend/API et domaines first-party Sanctum.
- Origines CORS explicites avec credentials (aucun wildcard credentials).
- Initialisation du cookie CSRF et envoi du token sur les mutations.
- `Secure`, `HttpOnly`, `SameSite` et portée des cookies.
- HTTPS, gestion des sessions et rotation après connexion.
- Limitation des tentatives, vérification email/téléphone et récupération de compte.

Ne pas désactiver CSRF globalement pour « faire fonctionner » les formulaires. Les endpoints login/register/logout doivent avoir des protections alignées sur la stratégie de session retenue.

## Contrats actuels

Inscription : nom, email, mot de passe et confirmation. Connexion : email, mot de passe et option de mémorisation. Les erreurs de validation retournent `422` avec `message` et `errors`; les clients envoient des credentials de session. Les endpoints utilisent des Form Requests versionnés et les données utilisateur sont renvoyées via `UserResource`.

Le modèle d’authentification cible inclut plus tard des identifiants publics uniques et potentiellement téléphone vérifié. Cela requiert migrations, vérification et parcours de récupération; ne pas confondre vérification du numéro avec sa publication.

## OAuth

Google et Apple démarrent et reviennent sur Laravel, qui valide l’identité sociale, crée ou associe un compte selon les règles de vérification, régénère la session puis redirige vers le frontend. L’URL frontend doit être une configuration d’environnement autorisée et fixe; ne pas accepter une URL de retour arbitraire du client (risque d’open redirect).

Les erreurs OAuth peuvent être affichées par Next.js, mais ne doivent pas contenir de tokens ou données sensibles.
