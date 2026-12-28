# Authentification API

## Choix d’architecture

Le navigateur Next.js est une SPA first-party authentifiée par les sessions Laravel via Laravel Sanctum. Aucun bearer token n’est stocké dans le navigateur : cela évite d’exposer un secret durable au JavaScript et bénéficie de la protection CSRF et des cookies `HttpOnly`.

Next.js expose l’API et le cookie CSRF sous sa propre origine avec des rewrites vers Laravel. Les mutations commencent par `GET /sanctum/csrf-cookie`, puis envoient le cookie `XSRF-TOKEN` dans `X-XSRF-TOKEN`. Les cookies d’authentification restent `HttpOnly`, SameSite `Lax`; les mutations restent protégées par CSRF. Les callbacks OAuth restent des redirections web Laravel.

## Endpoints

- `GET /sanctum/csrf-cookie` : initialiser le cookie CSRF.
- `POST /api/v1/auth/register` : créer un compte et ouvrir une session.
- `POST /api/v1/auth/login` : ouvrir une session et régénérer son identifiant.
- `POST /api/v1/auth/logout` : invalider une session authentifiée.
- `GET /api/v1/auth/me` : retourner l’utilisateur courant; une session absente reçoit `401`.
- `POST /api/v1/auth/forgot-password` : envoyer une demande de lien de réinitialisation.
- `POST /api/v1/auth/reset-password` : vérifier le jeton et changer le mot de passe.

Les anciennes routes `/api/auth/{register,login,logout,me}` restent des alias de compatibilité; le frontend utilise les routes versionnées. Les routes de connexion, inscription, déconnexion, demande et changement de mot de passe sont limitées en débit.

## Mot de passe oublié et récupération

Le parcours utilise le broker officiel Laravel et un lien envoyé à l’adresse déjà enregistrée :

1. L’utilisateur saisit son adresse e-mail dans `/forgot-password`.
2. La réponse est identique qu’un compte existe ou non, afin de limiter l’énumération des comptes. Un lien n’est envoyé que si l’adresse existe.
3. Le jeton est conservé sous forme hachée en base, expire après 30 minutes et ne peut être utilisé qu’une fois. Le broker limite également la fréquence d’émission par compte.
4. Le lien, envoyé par la queue Laravel, mène à `/reset-password` sur l’origine frontend configurée; le jeton et l’adresse sont placés dans le fragment `#` de l’URL. Le fragment n’est pas transmis dans la requête HTTP, et la page l’efface de l’historique après lecture. L’URL n’est jamais construite depuis l’en-tête `Host` reçu.
5. Le nouveau mot de passe et sa confirmation sont validés côté Laravel; 12 caractères minimum. À la réussite, Laravel change aussi le `remember_token`, supprime les sessions utilisateur stockées en base et consomme le jeton.
6. En cas de lien invalide ou expiré, l’utilisateur doit demander un nouveau lien. Le serveur ne révèle pas si l’adresse du compte existe.

La page de réinitialisation interdit l’indexation et le référent (`no-referrer`) afin de réduire les fuites du jeton. Le fragment n’est pas transmis aux journaux serveur et la page n’intègre aucun script d’analyse tiers.

## Préparation requise avant production

- Servir frontend et backend en HTTPS; activer `SESSION_SECURE_COOKIE=true`.
- Héberger frontend et API sous le même domaine parent HTTPS (par exemple `app.example.com` et `api.example.com`) et définir `SESSION_DOMAIN=.example.com`. Ne pas exposer le cookie à des sous-domaines non fiables.
- Configurer `SANCTUM_STATEFUL_DOMAINS` avec les seuls hôtes frontend autorisés, ports inclus en développement.
- Fixer `FRONTEND_URL` et `NEXT_PUBLIC_BACKEND_URL` sur les origines HTTPS attendues; `API_URL` est l’URL backend accessible par le processus Next.js. Aucun de ces paramètres ne doit être piloté par l’utilisateur.
- Configurer un fournisseur d’e-mail transactionnel réel; `MAIL_MAILER=log` sert au développement uniquement. Surveiller les rebonds et protéger les journaux, qui ne doivent pas exposer les liens ou jetons.
- Exécuter un worker Laravel supervisé pour la queue des notifications; surveiller les échecs et protéger le stockage de la queue, qui contient temporairement le lien de réinitialisation.
- Conserver un moteur de session partagé et durable (base ou Redis) pour une instance multi-réplicas. La suppression directe des sessions lors d’une réinitialisation nécessite le driver de session `database`; avec un autre driver, conserver la vérification `AuthenticateSession` et vérifier l’invalidation globale au déploiement.
- Vérifier la configuration CORS limitée aux origines frontend exactes si des appels cross-origin directs sont autorisés. Ne jamais combiner credentials avec `*`.
- Mettre en place des journaux d’audit sans mot de passe, cookie, jeton CSRF ou jeton de réinitialisation.

## OAuth

Google et Apple démarrent et reviennent sur Laravel, qui valide l’identité sociale, crée ou associe un compte selon les règles de vérification, régénère la session puis redirige vers `FRONTEND_URL`. Ne pas accepter une URL de retour arbitraire du client. Le flux Apple `form_post` conserve son exception CSRF limitée au callback OAuth; les APIs d’authentification ne sont pas exclues de CSRF.
