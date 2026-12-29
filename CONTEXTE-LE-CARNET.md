# Le Carnet — journal de projet et contexte IA

Dernière mise à jour : 29 décembre 2026

Ce fichier est le journal de référence du projet. Toute décision importante, toute modification fonctionnelle, toute modification visuelle et toute validation devront y être ajoutées après chaque mise à jour.

## 1. Destination de ce document

- Rendre le projet reprenable par une autre IA ou un autre développeur.
- Conserver les décisions déjà prises.
- Éviter de reconstruire une identité ou une stratégie contradictoire.
- Distinguer strictement ce qui est construit, ce qui reste à construire et ce qui appartient aux phases futures.
- Servir de journal de contexte et de journal de modifications.

## 2. Règle obligatoire pour les prochaines mises à jour

Pour toute nouvelle fonctionnalité, correction ou modification visuelle :

1. Lire ce document avant d'agir.
2. Respecter la vision produit et les limites de la phase actuelle.
3. Ajouter une entrée datée dans la section « Historique chronologique ».
4. Mettre à jour les sections concernées : état actuel, architecture, routes, fichiers modifiés, charte graphique, tests ou prochaines étapes.
5. Ne pas supprimer l'historique précédent.
6. Ajouter les validations réellement exécutées : commandes, résultats, limites et échecs connus.
7. Utiliser des résultats vérifiés plutôt que des affirmations non testées.
8. Après chaque mise à jour livrable, créer un commit local avec un message concis et explicite suivant les conventions du dépôt (type Conventional Commits, par exemple `docs: ...` ou `fix: ...`). Ne jamais pousser ce commit sans demande explicite.

Une bonne entrée contient :

- Date
- Objectif
- Décisions
- Fichiers modifiés
- Comportements ajoutés ou corrigés
- Vérifications
- Points encore ouverts

## 3. Vision produit

### Ambition à long terme

Le Carnet a vocation à devenir un réseau professionnel conçu pour les réalités africaines, permettant aux personnes, indépendants, prestataires et entreprises de développer leur identité professionnelle, leurs relations, leur réputation et leur accès aux opportunités.

Les piliers à long terme sont :

1. Identité et parcours professionnels.
2. Réseau de connexions et d'abonnements.
3. Réputation contextualisée par les recommandations, expériences et réalisations.
4. Opportunités de collaboration, de services et, plus tard, d'emploi.

Cette ambition ne constitue pas le périmètre de la première version.

### Positionnement du MVP

« Trouve un prestataire de confiance, recommandé par quelqu'un. »

Le MVP est un service local de découverte de prestataires à Douala, avec des recommandations nominatives et contextualisées, la possibilité de contacter directement le professionnel et de confirmer une prestation. Il vise à valider le mécanisme de confiance avant de devenir un réseau professionnel plus large.

La différence recherchée dans ce MVP est la recommandation responsable :

- Le recommandeur doit avoir un compte avec son numéro vérifié.
- Son nom reste visible sur la recommandation.
- Après la prestation, le client peut confirmer son expérience.
- Une recommandation et une prestation confirmée sont des preuves distinctes.
- Aucune recommandation ne garantit absolument le résultat d'une prestation.

Une confirmation défavorable ou une contestation doit être examinée selon une procédure équitable; elle ne réduit pas automatiquement une note de réputation. Aucun score global de réputation n'est défini pour le MVP.

## 4. Phase active

### MVP — Prestataires de confiance à Douala

La première version est limitée aux zones suivantes :

- Makepe
- Bonamoussadi
- Akwa
- Bonapriso
- Bonanjo

Catégories de lancement :

1. Plomberie
2. Électricité
3. Climatisation et réfrigération
4. Coiffure et esthétique
5. Photo et vidéo événementiel
6. Services tech : sites web, maintenance PC ou téléphone, réseaux ou Wi-Fi, caméras, graphisme et community management

Objectifs opérationnels du pilote (cibles, pas des résultats déjà atteints) :

- 100 prestataires vérifiés
- 70 prestataires trouvés sur le terrain
- 30 profils tech
- Promotion locale avec mise en avant dans les quartiers

### Écrans MVP de la phase 1

- Recherche : métier et quartier
- Liste : triée par recommandation et proximité
- Profil prestataire
- Recommander quelqu'un

Parcours client :

- Chercher
- Voir les preuves de recommandation
- Contacter le professionnel par appel ou WhatsApp
- Confirmer le travail après réalisation

Ces écrans décrivent le périmètre autorisé, pas un état déjà livré. La landing actuelle présente le produit; la recherche, les profils de prestataires et le flux complet de recommandation restent à construire.

## 5. Séparation entre MVP et vision long terme

| Périmètre | Fonctionnalités |

|---|---|
| MVP à valider à Douala | Recherche métier/quartier, liste de prestataires, profils professionnels, recommandations nominatives avec contexte, contact direct par appel/WhatsApp, confirmation de prestation, signalement et contestation |
| Phase ultérieure — réseau professionnel | Profils enrichis, connexions, abonnements, publications, fil hybride, compétences, réalisations et réseau élargi |
| Phase ultérieure — écosystème | Pages entreprises et équipes, messagerie, offres d'emploi, candidatures, recherche de talents et opportunités commerciales |
| Ambition d'expansion | Extension à d'autres villes et pays, vérifications renforcées, réputation portable et services complémentaires |

Le MVP n'est pas un réseau social généraliste. Les fonctionnalités futures ne sont pas autorisées implicitement par leur présence dans la vision.

## 6. Hors périmètre tant que le MVP n'est pas validé

Ne pas construire maintenant :

- Fil d'actualité ou système de posts comme objectif principal
- Offres d'emploi
- Candidatures
- CV ou parcours académique
- Certifications comme contenu central
- Messagerie interne
- Application mobile native
- Extension à toutes les villes
- Score global avancé
- Pages entreprises, équipes et recrutement
- Bouton Recommander sur les offres d'emploi

Ces fonctions correspondent aux phases ultérieures. Leur conception peut être documentée, mais leur implémentation attend une décision produit explicite.

## 7. Contraintes fortes

- Mobile d'abord.
- Connexion faible : peu de poids, pas de dépendances lourdes inutiles.
- Inscription par numéro de téléphone dans la vision finale.
- WhatsApp au centre pour l'échange et le partage.
- Mobile Money à privilégier pour les paiements futurs.
- Français simple et compréhensible.
- Design premium, éditorial et local.
- Pas de dégradé violet générique.
- Pas de template IA reconnaissable.
- Pas de données de traction inventées.
- Pas d'emoji dans les interfaces.
- Tous les contenus de démonstration doivent être clairement identifiés comme illustratifs.

## 8. Architecture technique actuelle

### Dépôt

- Frontend Next.js dans `frontend/`
- Backend Laravel dans `backend/`
- Orchestration Docker à la racine
- Dépôt Git : YOBSKOLER/my-blog
- OS de travail principal : Windows

### Frontend Next.js

- Next.js 16.5.3
- React 19.3.1
- Tailwind CSS 4.3.3
- TypeScript strict
- App Router dans `frontend/src/app/`, avec groupes `(marketing)` et `(auth)`
- Composants partagés dans `frontend/src/components/`
- Code produit organisé sous `frontend/src/features/`
- Configuration de l'API et du backend dans `frontend/src/lib/api/config.ts`
- Styles globaux et métadonnées dans `frontend/src/app/`

La landing Next.js utilise principalement du CSS global. L'ancien contenu de blog démarrage Next.js a été remplacé.

Les écrans d'inscription, de connexion, de demande et de réinitialisation de mot de passe sont rendus par Next.js. L'authentification SPA utilise les sessions first-party Laravel Sanctum et une protection CSRF explicite; le frontend proxyfie l'API sous sa propre origine. Les nouveaux endpoints passent par `/api/v1/auth/*`; les anciens chemins `/api/auth/*` restent disponibles comme alias. Les pages juridiques sont également rendues par Next.js.

### Backend Laravel

- Laravel avec API versionnée et quelques routes/vues Blade historiques pour les articles
- Vite pour les assets
- API et logique métier Laravel; les interfaces produit migrées sont rendues par Next.js
- Google et Apple via Socialite
- SQLite est utilisé localement; Docker déclare MySQL. PostgreSQL est une cible proposée, pas encore configurée.
- Les callbacks OAuth restent des routes web Laravel
- Les anciennes routes d'articles Blade sont conservées; leur migration/retrait nécessite une décision explicite

## 9. Routes backend actuelles

### Authentification

- `POST /api/v1/auth/register` : API versionnée d'inscription
- `POST /api/v1/auth/login` : API versionnée de connexion
- `POST /api/v1/auth/logout` : API versionnée de déconnexion
- `GET /api/v1/auth/me` : session courante, versionnée
- `POST /api/v1/auth/forgot-password` : demande anti-énumération d'un lien e-mail
- `POST /api/v1/auth/reset-password` : consommation d'un jeton à usage unique
- `GET /sanctum/csrf-cookie` : initialisation CSRF pour le navigateur
- `POST /api/auth/register` : API d'inscription
- `POST /api/auth/login` : API de connexion
- `POST /api/auth/logout` : API de déconnexion
- `GET /api/auth/me` : session courante
- `GET|POST /auth/{provider}/redirect` : redirection vers Google ou Apple
- `GET|POST /auth/{provider}/callback` : retour Google ou Apple

### Contenu et pages

- `/` : liste des articles
- `/posts/create`
- `/posts`
- `/posts/{post}`
- `/posts/{post}/edit`
- `PATCH /posts/{post}`
- `/delete-post/{post}`
- `/a-propos`

Les routes d'articles et leurs vues Blade sont historiques et conservées dans Laravel. Les pages légales `/legal/{slug}`, la landing `/` et les formulaires `/login` et `/register` sont rendus dans l'application Next.js séparée; les routes Next.js n'apparaissent pas dans le registre des routes Laravel.

Laravel conserve l'API, les callbacks OAuth et les vues d'articles historiques.

## 10. Landing page Next.js

La page d'accueil vend la promesse proprement liée à la phase 1 :

- « Le bon pro. La bonne recommandation. »
- Douala comme zone de lancement
- Recommandation nominative
- Quartiers pilotes
- Métiers pilotes
- Parcours simple en trois étapes

Éléments visuels ajoutés :

- Illustration de réseau éditoriale animée
- Pile de cartes empilées
- Agrandissement au survol
- Agrandissement au focus clavier
- Exemples strictement illustratifs
- Gestion de `prefers-reduced-motion`
- Responsive mobile
- Aucun emoji

Sections principales :

- Hero
- Périmètre du lancement
- Problème du bouche-à-oreille
- Principe de recommandation
- Parcours en trois étapes
- Liste des métiers
- Carte des quartiers
- Appel à l'action
- Footer partagé Next.js

La landing présente le MVP, mais ses exemples de professionnels et sa recherche illustrée ne constituent pas encore un annuaire opérationnel.

## 11. Pages d'authentification

Les formulaires sont rendus par Next.js; Laravel conserve les endpoints d'authentification, les sessions Sanctum et les callbacks OAuth.

Décisions :

- Aucun header sur `/login` et `/register`.
- Aucun footer sur `/login` et `/register`.
- Mise en page desktop en deux colonnes.
- Colonne éditoriale olive avec le nom du produit.
- Colonne formulaire sur fond papier.
- Options Google et Apple visibles.
- Séparateur « ou avec votre adresse e-mail ».
- Bouton principal terracotta.
- Champs avec états de focus et d'erreur.
- Monogramme officiel couleur dans le bloc de marque.
- Inscription avec nom, email, mot de passe et confirmation.
- Connexion avec email, mot de passe et « Se souvenir de moi ».
- Mot de passe oublié par lien e-mail à usage unique, valable 30 minutes; réponse identique pour éviter l'énumération des comptes.
- Réinitialisation sans connexion, suivie d'une connexion explicite; rotation du `remember_token` et invalidation des sessions persistées.
- Mot de passe minimum de 12 caractères lors de l'inscription et de la réinitialisation.
- Protection CSRF Sanctum, cookies de session `HttpOnly`/`SameSite=Lax`, limitation des tentatives d'authentification.
- Liens vers les conditions générales et la confidentialité sur l'inscription.
- Navigation claire entre les deux formulaires.
- Responsive mobile : la colonne de marque devient une bannière compacte.

Fichiers principaux :

- `frontend/src/app/(auth)/login/page.tsx`
- `frontend/src/app/(auth)/register/page.tsx`
- `frontend/src/app/(marketing)/layout.tsx`
- `frontend/src/features/auth/components/`
- `frontend/src/features/auth/components/ForgotPasswordForm.tsx`
- `frontend/src/features/auth/components/ResetPasswordForm.tsx`
- `frontend/src/lib/api/config.ts`
- `backend/app/Http/Controllers/Api/V1/Auth/AuthController.php`
- `backend/app/Http/Requests/Api/V1/Auth/`
- `backend/app/Http/Resources/Api/V1/Auth/UserResource.php`
- `backend/routes/api/v1/auth.php`
- `backend/app/Notifications/Auth/ResetPasswordNotification.php`
- `backend/config/sanctum.php`

## 12. Identité visuelle

### Nom

- Nom de marque : Le Carnet
- Dans le logo : « LE CARNET »
- Dans les textes : « Le Carnet »

### Typographie

- Titres et logo : serif éditorial
- Précision fournie : Cormorant Garamond SemiBold 600 pour le monogramme et le nom du lockup, convertis en tracés
- Interface : sans-serif lisible
- Frontend Next : Georgia, Times New Roman pour les titres ; Arial ou sans-serif système pour l'interface
- Backend : Instrument Sans sur la CSS chargée, avec Georgia pour les titres

### Palette

| Rôle | Couleur | Hex |

|---|---|---|
| Fond principal 60 % | Papier | `#F5F3ED` |
| Surface 30 % | Crème | `#FFFEFA` |
| Texte secondaire 30 % | Charbon | `#20211F` |
| Accent principal 10 % | Terracotta | `#C44F38` |
| Accent secondaire | Olive | `#55705A` |
| Erreur / accent sombre | Terracotta foncé | `#A83C2A` |
| Texte secondaire | Gris chaud | `#65665F` |

Règles :

- Le papier reste la couleur dominante.
- Le terracotta sert aux accents : point du logo, boutons principaux, actions fortes.
- Pas de grandes surfaces terracotta.
- Pas de dégradé.
- L'olive sert au réseau, aux informations de confiance et aux éléments secondaires.
- Les contrastes doivent rester vérifiés sur les boutons, champs et textes.

## 13. Charte du logo

Direction retenue : monogramme « c. » avec deux filets olive, lockup horizontal.

- Le « c » est une lettre minuscule, lisible et distinctive.
- Le point terracotta reste petit et séparé.
- Les filets évoquent les lignes d'un carnet.
- Le mot complet « LE CARNET » est conservé dans le lockup.
- Les anciens logos `logo-carnet-*` ne sont plus les variantes principales.

Variantes :

- `le-carnet-lockup.svg`
- `le-carnet-lockup-mono.svg`
- `le-carnet-lockup-inverse.svg`
- `le-carnet-monogram.svg`
- `le-carnet-monogram-mono.svg`
- `le-carnet-monogram-compact.svg`

Les variantes officielles et les exports PNG sont servis depuis `frontend/public/`; les anciens concepts `logo-carnet-*` restent archivés dans le frontend et ne doivent pas être utilisés dans l'interface.

Emplacements :

- Lockup couleur : en-tête, accueil, documents
- Monogramme couleur : avatars, petites zones
- Monogramme compact : favicon
- Variante inversée : fond sombre uniquement
- Variante monochrome : impression ou contraintes techniques

Référence détaillée :

- `backend/GUIDE-LOGO.md`
- `backend/public/MISES-A-JOUR.md`

## 14. Footer actuel

Un footer LinkedIn-like a été demandé puis revu comme une structure plus ingénierie : moins de colonnes marketing, plus de liens légaux simples.

Les liens légaux actuels sont :

- Politique de confidentialité
- Conditions générales d'utilisation
- Conditions des pages
- Politique relative aux cookies
- Politique de copyright

Le footer classique ne doit pas apparaître sur `/login` et `/register`.

## 15. Historique chronologique

### 25 décembre 2026 — Entretiens de cadrage et vision

- Recadrage du projet : d'un blog personnel vers un carnet de relations professionnelles.
- Définition de la vision long terme pour Douala puis l'Afrique francophone.
- Stratégie en phases adoptée.
- Phase 1 limitée à cinq quartiers et six catégories.
- Décision de ne pas construire les offres d'emploi, CV, messagerie interne ou application native maintenant.

### 25 décembre 2026 — Audit graphique initial

- Analyse de la typographie et des couleurs existantes.
- Adoption d'une règle 60 / 30 / 10.
- 60 % : papier `#F5F3ED`
- 30 % : crème et charbon
- 10 % : terracotta `#C44F38`
- Olive introduite comme accent secondaire.
- Objectif : contraste plus fort, identité éditoriale premium, cohérence.

### 25 décembre 2026 — Création et amélioration du logo

- Plusieurs pistes de monogramme explorées.
- Direction « ligne réglée » retenue.
- Le monogramme « c. » final est accompagné de filets évoquant un carnet.
- Le point est terracotta.
- Le nom « LE CARNET » a été conservé dans le lockup.
- Génération des variantes couleur, monochrome, inversée et compact.
- Augmentation de lisibilité du « c » pour l'en-tête.
- Création du guide détaillé du logo.

### 25 décembre 2026 — Adaptation du header

- Header simplifié autour du lockup.
- Navigation éditoriale limitée au contenu utile.
- Décision de garder un header simple pour un produit de réseau professionnel local.

### 25 décembre 2026 — Création du footer

- Mise en place des liens légaux du produit.
- Refus d'une liste LinkedIn trop dense.
- Liens de confidentialité, conditions générales, conditions des pages, cookies et copyright privilégiés.
- Migration des pages juridiques vers Next.js.
- Conserver Laravel pour les API et la logique métier.

### 25 décembre 2026 — Création de la landing Next.js

Fichiers principaux :

- `frontend/app/page.tsx`
- `frontend/app/globals.css`
- `frontend/app/layout.tsx`
- `frontend/app/login/page.tsx`
- `frontend/app/register/page.tsx`
- `frontend/app/legal/[slug]/page.tsx`
- `frontend/components/SiteHeader.tsx`
- `frontend/components/SiteFooter.tsx`
- `frontend/components/legalDocuments.ts`

Décisions :

- Remplacement de la page Next.js de démarrage.
- Contenu centré sur Douala, la recommandation nominative et les prestataires de confiance.
- Ajout d'une illustration de réseau.
- Ajout d'une pile de cartes empilées.
- Effet scale au survol et au focus.
- Réduction du mouvement pour `prefers-reduced-motion`.
- Suppression des emojis.
- Remplacement du caractère `✓` restant par une icône SVG.

Vérifications :

- `npm run build` réussi.
- `npm run lint` réussi.
- Contrôle Playwright sur desktop et mobile.
- Contrôle du survol, du focus et du responsive.
- Correction du débordement horizontal.
- Les huit images de référence n'étaient pas présentes dans le projet.

### 25 décembre 2026 — Création des pages d'authentification

Fichiers modifiés :

- `backend/resources/views/auth/login.blade.php`
- `backend/resources/views/auth/register.blade.php`
- `backend/resources/views/components/layout.blade.php`

Décisions :

- Header supprimé sur la connexion et l'inscription.
- Footer supprimé sur la connexion et l'inscription.
- Mise en page deux colonnes avec colonne de marque olive.
- Ajout de Google et Apple.
- Bouton principal terracotta.
- Champs email, mot de passe, nom et confirmation.
- Amélioration de la hiérarchie mobile.
- Correction de la hauteur de la colonne responsive.

Validation :

- 5 tests SocialAuthenticationTest réussis.
- 35 assertions réussies.
- Compilation Blade réussie avec `php artisan view:cache`.
- Vérification desktop et mobile : aucun débordement horizontal détecté sur la vue testée.
- Aucun header ni footer détecté sur `/login` et `/register`.
- Vérification avec Vite démarré.

### 27 décembre 2026 — Clarification du périmètre MVP et long terme

- Distinction explicite entre le MVP de prestataires de confiance à Douala et l'ambition de réseau professionnel africain.
- Confirmation que le MVP porte sur la recherche métier/quartier, les profils prestataires, les recommandations contextualisées, les contacts directs et les confirmations.
- Maintien hors périmètre du fil d'actualité, des connexions/abonnements, des pages entreprises, de la messagerie et de l'emploi jusqu'à validation du MVP et décision explicite.
- Les objectifs chiffrés terrain sont des cibles, pas des résultats acquis.
- Une recommandation, une confirmation et une réalisation sont des preuves distinctes; aucun score global ni baisse automatique de réputation n'est défini.
- Alignement de la vision et de la roadmap dans `docs/product/`.
- Mise à jour de l'état courant des interfaces d'authentification Next.js.
- Validation : relecture croisée du contexte, de la vision et de la roadmap; pas de code fonctionnel modifié.

### 27 décembre 2026 — Règle de commit et README produit

- Ajout d'une règle de livraison exigeant un commit local après chaque mise à jour, avec un message conventionnel et sans push sans demande explicite.
- Remplacement du README orienté commandes par une présentation professionnelle du produit, de son périmètre MVP, de son architecture et de son état réel.
- Précision que les fonctionnalités de recherche, de profils et de recommandation restent à construire et que les exemples d'interface sont illustratifs.
- Fichiers modifiés : `CONTEXTE-LE-CARNET.md`, `README.md`; intégration au même commit de la clarification du périmètre MVP déjà en attente dans `docs/product/business-rules.md`.
- Vérification : `git diff --check` réussi; Git signale uniquement une conversion potentielle CRLF/LF pour ce fichier. Documentation uniquement, aucun test applicatif requis.

### 27 décembre 2026 — Centralisation des logos dans Next.js

- Déplacement des variantes SVG canoniques, des anciens concepts graphiques et des exports PNG depuis `backend/public/` vers `frontend/public/`.
- Utilisation des SVG officiels dans le header, le footer, les écrans d'authentification et le favicon Next.js.
- Maintien des vues Blade existantes sans assets locaux : leurs références de logo pointent maintenant vers `FRONTEND_URL`.
- Mise à jour du guide des logos, du journal visuel et de la configuration d'environnement backend.
- Fichiers modifiés : `frontend/public/`, `frontend/components/BrandMark.tsx`, `frontend/components/SiteFooter.tsx`, `frontend/app/login/page.tsx`, `frontend/app/register/page.tsx`, `frontend/app/layout.tsx`, `frontend/app/globals.css`, `frontend/AGENTS.md` (métadonnées générées par Next.js), `backend/config/app.php`, `backend/resources/views/`, `backend/.env.example`, `backend/GUIDE-LOGO.md`, `backend/public/MISES-A-JOUR.md`, `CONTEXTE-LE-CARNET.md`.
- Vérification : `npm run lint`, `npm run build` et `php artisan view:cache` réussis; les huit variantes et exports PNG répondent en HTTP 200 depuis Next.js, la page Blade `/a-propos` répond en HTTP 200 et pointe sur les logos frontend. Contrôle navigateur de `/`, `/login` et `/register`; aucun débordement horizontal stable aux largeurs 360–1536 px. Le build affiche un avertissement non bloquant car un `package-lock.json` parent est hors du dépôt.

### 27 décembre 2026 — Structuration scalable Next.js et Laravel

- Migration des routes et composants Next.js vers `frontend/src/`, avec séparation par route groups `(marketing)` et `(auth)` sans changement des URLs publiques. Suppression du routage conditionnel du chrome : header/footer sont portés par le layout marketing; l'authentification conserve son layout sans chrome.
- Conservation du favicon seal choisi précédemment et des actifs statiques sous `frontend/public/`.
- Organisation des composants partagés, fonctionnalités réellement existantes (`auth`, `legal`) et configuration API sous `src/components/`, `src/features/` et `src/lib/api/`; aucun dossier de fonctionnalité future vide n'a été ajouté.
- Versionnement des endpoints d'authentification sous `/api/v1/auth/*`, alias `/api/auth/*` préservés, demandes de validation et Resource utilisateur explicites. Les exceptions CSRF restent limitées aux routes de mutation d'authentification.
- Déplacement des contrôleurs OAuth et des articles historiques sous `Controllers/Web/`, des requêtes correspondantes sous `Requests/Web/Posts/`; conservation des routes et vues Blade existantes, sans les confondre avec l'interface produit migrée.
- Mise à jour des architectures frontend/backend, des conventions API, de la configuration Docker et du README produit; les limites et fonctionnalités non construites restent explicites.
- Fichiers principaux : `frontend/src/`, `frontend/tsconfig.json`, `.env.example`, `docker-compose.yml`, `backend/app/Http/`, `backend/routes/`, `backend/bootstrap/app.php`, `backend/tests/Feature/Http/Controllers/Api/V1/Auth/AuthControllerTest.php`, `docs/architecture/`, `docs/api/`, `README.md`.
- Vérifications : `npm run lint` réussi; `npm run build` réussi avec `/`, `/login`, `/register` et `/legal/[slug]` présents. Le premier build a révélé un ancien dossier racine `frontend/app` vide qui masquait `src/app`; le dossier confirmé vide a été retiré puis le build relancé et contrôlé.
- Vérifications backend : `php artisan test --compact` réussi (12 tests, 52 assertions); `php artisan route:list --path=api -v` affiche les 8 routes versionnées et rétrocompatibles; `php vendor/bin/pint --test ...` réussi. Aucune migration de base de données ou dépendance ajoutée.
- Limite : Next.js signale encore un `package-lock.json` parent à `C:\Users\dell`; l'avertissement Turbopack n'empêche pas le build. Les sessions SPA, les paramètres production CSRF/CORS/cookies et le sort futur des vues d'articles Blade restent à décider.

### 27 décembre 2026 — Authentification SPA Sanctum et récupération sécurisée

- Installation de Laravel Sanctum pour les sessions SPA first-party; aucun bearer token d'authentification n'est stocké dans le navigateur. Aucun schéma de jetons personnels inutilisé n'est conservé.
- Activation de `statefulApi()` et du cookie CSRF Sanctum. Les exceptions CSRF globales des anciens endpoints login/register/logout ont été supprimées; seule l'exception existante du retour Apple `form_post` est conservée.
- Mise en place des vues Next.js de mot de passe oublié et de réinitialisation; API `forgot-password` et `reset-password` appuyées sur le broker officiel Laravel.
- Choix du lien e-mail à jeton haché, à usage unique et valable 30 minutes; réponse anti-énumération, URL frontend fixe en configuration, throttling, jeton transporté dans le fragment URL non envoyé au serveur, effacement après lecture, référent désactivé et connexion explicite après réinitialisation.
- L'e-mail de récupération est envoyé par la queue Laravel. Lors d'un changement réussi : mot de passe minimum 12 caractères, rotation du `remember_token`, purge des sessions stockées en base et déclenchement de l'événement Laravel `PasswordReset`.
- Ajout des requêtes CSRF du frontend, proxy Next.js de l'API et endpoint Sanctum sous la même origine; configuration CORS avec méthodes et headers autorisés explicites. Recommandations de déploiement HTTPS, cookies Secure et e-mail transactionnel consignées.
- Fichiers modifiés : `backend/composer.json`, `backend/composer.lock`, `backend/bootstrap/app.php`, `backend/app/`, `backend/config/auth.php`, `backend/config/cors.php`, `backend/config/sanctum.php`, `backend/routes/api/`, `backend/tests/Feature/Http/Controllers/Api/V1/Auth/AuthControllerTest.php`, `frontend/src/app/`, `frontend/src/features/auth/`, `frontend/src/lib/api/config.ts`, `frontend/next.config.ts`, `frontend/dockerfile`, `.env.example`, `docker-compose.yml`, `docs/api/authentication.md`, `docs/architecture/`, `README.md`.
- Vérifications : `php artisan test --compact` réussi (18 tests, 74 assertions); `npm run lint` et `npm run build` réussis, avec `/forgot-password` et `/reset-password` générées; `php vendor/bin/pint --test ...` réussi; les routes Sanctum CSRF et API versionnées sont enregistrées.
- Points ouverts : définir les domaines HTTPS de production, cookies, fournisseur e-mail transactionnel et déploiement de sessions partagées; le worker de queue est inclus dans Docker Compose mais doit être supervisé en production; `composer audit` relève 88 avis sur 14 paquets existants, à traiter séparément sans mise à jour automatique dans cette intervention.

### 28 décembre 2026 — Correctifs des dépendances d'authentification

- Mise à jour du lockfile Composer pour appliquer les correctifs de sécurité des dépendances, notamment Laravel Framework 13.49.0, `egulias/email-validator` 4.0.7 et `league/commonmark` 2.12.0. Ces deux dernières mises à niveau corrigent les avis identifiés après la première actualisation.
- Le contrôle de sécurité exécuté à la fin de `composer update` n'a signalé aucun avis. Les exécutions indépendantes ultérieures de `composer audit` ont échoué à cause des délais DNS/HTTP vers Packagist; elles ne constituent pas une confirmation indépendante.
- Vérifications après les mises à niveau : `php artisan test --compact` réussi (18 tests, 74 assertions); Pint réussi; `npm run lint` et `npm run build` réussis; `docker compose config --quiet` et `git diff --check` réussis.
- Un avertissement Next.js non bloquant signale le `package-lock.json` situé hors du dépôt (`C:\\Users\\dell`).
- Fichiers livrés pour cette mise à jour : `backend/composer.lock`, `CONTEXTE-LE-CARNET.md`.
- Aucun push effectué; le commit local de cette mise à jour doit être créé après validation finale.

### 29 décembre 2026 — Interfaces Next.js d'authentification

- Harmonisation des parcours Next.js de connexion, inscription, demande de réinitialisation et nouveau mot de passe, y compris les états de chargement et de lien invalide.
- Ajout des icônes Google et Apple aux boutons OAuth existants, sans modifier les callbacks ni la logique d'authentification Laravel.
- Association des erreurs de validation aux champs avec `aria-invalid` et `aria-describedby`; ajout d'un état occupé sur les boutons de soumission et d'un focus visible pour les champs.
- Vérification visuelle dans le navigateur des écrans de connexion, mot de passe oublié et lien de réinitialisation invalide. Les URLs locales `/login`, `/forgot-password` et `/reset-password` répondent en HTTP 200.
- Vérifications finales : `npm run lint` et `npm run build` réussis; `php artisan test --compact` réussi (18 tests, 74 assertions); les six routes `/api/v1/auth/*` attendues sont enregistrées; `git diff --check` réussi.
- Le build Next.js affiche toujours un avertissement non bloquant sur un `package-lock.json` hors du dépôt (`C:\\Users\\dell`).
- Fichiers modifiés : `frontend/src/app/(auth)/reset-password/page.tsx`, `frontend/src/app/globals.css`, `frontend/src/features/auth/components/`, `CONTEXTE-LE-CARNET.md`.
- Commit local demandé; aucun push.

## 16. État actuel du dépôt

Fichiers UI importants :

- `frontend/src/app/(marketing)/page.tsx`
- `frontend/src/app/globals.css`
- `frontend/src/app/layout.tsx`
- `frontend/src/app/(auth)/login/page.tsx`
- `frontend/src/app/(auth)/register/page.tsx`
- `frontend/src/app/(marketing)/legal/[slug]/page.tsx`
- `frontend/src/components/layout/SiteHeader.tsx`
- `frontend/src/components/layout/SiteFooter.tsx`
- `backend/resources/views/components/layout.blade.php`
- `backend/resources/views/components/footer.blade.php`
- `backend/resources/views/components/header.blade.php`

Fichiers de logo :

- `frontend/public/le-carnet-lockup.svg`
- `frontend/public/le-carnet-lockup-mono.svg`
- `frontend/public/le-carnet-lockup-inverse.svg`
- `frontend/public/le-carnet-monogram.svg`
- `frontend/public/le-carnet-monogram-mono.svg`
- `frontend/public/le-carnet-monogram-compact.svg`
- `frontend/public/exports/le-carnet-lockup-2000.png`
- `frontend/public/exports/le-carnet-monogram-1024.png`
- `backend/GUIDE-LOGO.md`
- `backend/public/MISES-A-JOUR.md`

La documentation centrale est indexée dans `docs/README.md`. Les spécifications produit et techniques y décrivent une cible; elles ne signifient pas que les fonctionnalités sont déjà implémentées.

## 17. Points ouverts

- La recherche métier/quartier n'est pas encore une vraie fonctionnalité dans la phase 1.
- Les profils prestataires ne sont pas encore gérés.
- La recommandation responsable n'est pas encore un flux complet.
- L'inscription reste basée sur email/mot de passe côté Laravel ; la vision finale prévoit aussi le numéro vérifié.
- La réinitialisation du mot de passe utilise un lien e-mail en développement; la livraison effective dépend d'une configuration SMTP/API transactionnelle propre à l'environnement.
- Le parcours WhatsApp n'est pas encore implémenté.
- Mobile Money n'est pas encore intégré.
- Les pages légales existent, mais leur contenu doit être vérifié juridiquement.
- Les données visibles restent des exemples illustratifs ou du contenu de développement.
- Vérifier les vrais actifs logo dans les composants d'authentification : certaines pages avaient auparavant utilisé une variante inversée dont le fichier ne correspond pas exactement à un fond olive.
- Vérifier les erreurs de validation sur tous les formulaires avec des soumissions réelles.
- Vérifier les callbacks Google et Apple avec de vraies configurations.

## 18. Prochaines étapes recommandées

1. Construire la recherche métier/quartier.
2. Construire la liste des prestataires.
3. Construire le profil prestataire.
4. Construire le flux de recommandation avec nom engagé.
5. Ajouter la confirmation du travail.
6. Ajouter appel et WhatsApp.
7. Garder toutes les fonctionnalités hors du périmètre MVP exclues.
8. Mettre ce journal à jour après chaque étape.

## 19. Commandes utiles

Frontend Next.js :

```powershell
cd frontend
npm run dev
npm run lint
npm run build
```

Backend Laravel :

```powershell
cd backend
php artisan serve --host=127.0.0.1 --port=8000
npm run dev
php artisan test --filter=SocialAuthenticationTest
php artisan view:cache
```

Docker :

```powershell
docker compose up
```
