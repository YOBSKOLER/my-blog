# Modèle de données cible — PostgreSQL

> **Statut : conception, non appliquée.** Ce document rassemble les entités attendues et les contraintes de domaine. Il ne constitue pas un lot de migrations prêt à exécuter. Le dépôt courant n’est pas encore uniformisé sur PostgreSQL/UUID.

## Principes

- PostgreSQL comme source relationnelle unique de vérité, sous réserve d’une décision de migration depuis les configurations SQLite/MySQL actuelles.
- UUID pour les entités principales, si toutes les migrations, modèles, notifications, sessions, factories, seeders et références externes sont migrés ensemble.
- Clés étrangères, contraintes uniques et transactions pour préserver les invariants.
- Index sur les clés étrangères, filtres, recherches et ordre des flux; ajouter les index sur la base de requêtes observée.
- Soft delete uniquement lorsque la restauration ou conservation métier le justifie.
- Les fichiers médias restent dans un stockage objet; la base contient les métadonnées.
- Aucun score global de réputation n’est défini.

## Domaines et tables cibles

### Identité et profession

| Table | Rôle et champs principaux |

|---|---|
| `users` | Identité d’accès : UUID, name, username unique, email unique, téléphone, hash password, vérifications, état, timestamps, suppression éventuelle |
| `profiles` | Un profil personnel par user, titre, bio, ville/quartier, médias, visibilité |
| `professional_profiles` | Une ou plusieurs activités professionnelles par user, type, titre, description, disponibilité, indicateur principal |
| `experiences` | Parcours : user, entreprise facultative, titre, description, dates |
| `educations` | Formation : user, institution, diplôme, domaine, dates |
| `skills` / `user_skills` | Référentiel de compétences et association avec niveau facultatif |
| `portfolio_items` | Réalisations : user, titre, description, URL et média |
| `media` | Métadonnées de fichiers, propriétaire, disque, chemin, MIME, taille, collection |

### Localisation et référentiels

| Table | Rôle et contraintes |

|---|---|
| `countries` | Nom, code ISO unique |
| `cities` | FK pays, nom et slug uniques par pays |
| `neighborhoods` | FK ville, nom et slug uniques par ville |
| `professional_categories` | Catégories de métiers |
| `professions` | Métiers liés aux catégories |
| `professional_profile_professions` | Pivot activités/métiers |

Les quartiers doivent être des références contrôlées plutôt que du texte libre partout. Les seeders géographiques devront être vérifiés avant publication.

### Réseau

| Table | Rôle et contraintes |

|---|---|
| `connection_requests` | Expéditeur, destinataire, statut, message, dates; expéditeur différent du destinataire |
| `connections` | Paire réciproque stockée une fois dans un ordre canonique; paire unique |
| `follows` | follower, cible personne/entreprise, unicité par paire; existence de la cible validée métier |
| `blocks` | bloqueur, bloqué; paire unique, identifiants distincts |

Une connexion naît d’une demande acceptée. Un abonnement est indépendant. Le blocage prend priorité sur les interactions. Les entités polymorphiques `follows` ne bénéficient pas d’une FK vers plusieurs tables; prévoir validation et suppression cohérente.

### Entreprises

| Table | Rôle et contraintes |

|---|---|
| `companies` | Page indépendante : nom, slug unique, description, site, coordonnées, ville, logo, statut |
| `company_members` | Utilisateur, entreprise, rôle, état et date d’adhésion; paire entreprise/user unique |
| `company_invitations` | Entreprise, invitation par, cible éventuelle/email, rôle, statut, expiration |
| `company_categories` | Associations entre pages et secteurs, si le besoin est validé |

Rôles : `owner`, `admin`, `editor`, `analyst`. Maintenir au moins un propriétaire actif est une règle transactionnelle, pas seulement une validation de formulaire.

### Publications et interactions

| Table | Rôle et contraintes |

|---|---|
| `posts` | auteur personne obligatoire, entreprise émettrice facultative, contenu, type, visibilité, dates |
| `post_media` | Pivot post/média avec ordre |
| `comments` | post, utilisateur, parent facultatif, contenu |
| `reactions` | post, utilisateur, type; unicité post/user |
| `post_shares` | post, utilisateur, commentaire facultatif |
| `saved_posts` | Pivot utilisateur/post, unique |

Pour une publication personnelle, `company_id` est NULL. Pour une publication entreprise, `author_user_id` conserve la personne réelle et `company_id` désigne la page. Laravel vérifie l’appartenance active et le droit de publier dans une transaction. Ne pas utiliser un acteur polymorphique qui perdrait la provenance de l’auteur.

### Réputation et modération

| Table | Rôle et contraintes |

|---|---|
| `recommendations` | auteur, destinataire distinct, activité éventuelle, relation, contexte obligatoire, témoignage, visibilité, statut et dates |
| `recommendation_responses` | Réponse du destinataire ou d’un acteur autorisé |
| `recommendation_reports` | Signalement spécialisé |
| `experience_confirmations` | Confirmation d’une expérience/collaboration, distincte d’une recommandation déclarative |
| `reports` | Signalement d’une entité, cible polymorphique validée côté serveur |

Cycle cible de recommandation : `draft → pending_recipient → published`, avec branches `pending_revision`, `rejected`, `disputed`, `withdrawn`, `archived`. Les transitions doivent être explicites. Le destinataire accepte avant publication; un litige ne supprime pas automatiquement le contenu.

### Fil et plateforme

| Table | Rôle |

|---|---|
| `feed_preferences` | Mode de fil, choix découverte |
| `feed_impressions` | Publication montrée à un utilisateur et date; ne signifie pas une lecture |
| `notifications` | Notifications Laravel avec identifiants adaptés aux UUID |
| `audit_logs` | Acteur, action, sujet, métadonnées JSONB, date |

Les conversations/messages sont un module ultérieur. Ne pas créer de table de feed pré-calculée au MVP sans besoin mesuré.

## Relations essentielles

```mermaid
erDiagram
  USERS ||--|| PROFILES : owns
  USERS ||--o{ PROFESSIONAL_PROFILES : has
  USERS ||--o{ EXPERIENCES : records
  USERS ||--o{ COMPANY_MEMBERS : joins
  COMPANIES ||--o{ COMPANY_MEMBERS : employs
  USERS ||--o{ POSTS : authors
  COMPANIES o|--o{ POSTS : publishes_as
  POSTS ||--o{ COMMENTS : receives
  POSTS ||--o{ REACTIONS : receives
  USERS ||--o{ RECOMMENDATIONS : writes
  USERS ||--o{ RECOMMENDATIONS : receives
  PROFESSIONAL_PROFILES o|--o{ RECOMMENDATIONS : contextualizes
```

Le diagramme est un résumé; les règles de visibilité et relations polymorphiques requièrent des validations et Policies.

## Ordre indicatif des migrations

1. Utilisateurs et authentification.
2. Médias et référentiels géographiques.
3. Profils personnels.
4. Entreprises et membres.
5. Activités professionnelles et expériences (après `companies` si FK).
6. Compétences, formations, portfolio et métiers.
7. Demandes, connexions, abonnements et blocages.
8. Publications, médias, commentaires, réactions, partages, favoris.
9. Recommandations, réponses, confirmations et signalements.
10. Préférences/impressions du fil.
11. Notifications et audit.
12. Contraintes PostgreSQL spécifiques.

Les noms et ordre exacts doivent suivre les dépendances des clés étrangères. Dans les exemples initiaux, `experiences` référence `companies`; séparer les migrations pour que l’entreprise existe avant les expériences.

## Contraintes à couvrir

- Email et username uniques.
- Un profil personnel par user.
- Un seul profil professionnel principal actif par user (index unique partiel PostgreSQL).
- Connexion canonique et paire unique; demandes et blocages entre utilisateurs distincts.
- Abonnement unique par cible et type.
- Slug entreprise unique et paire membre/entreprise unique.
- Au moins un owner actif par entreprise.
- Réaction unique par utilisateur/post.
- Recommandation auteur différent du destinataire et contexte non vide.
- Autorisation d’entreprise, visibilité et transitions d’état appliquées côté Laravel.
- Index des flux sur `published_at DESC, id DESC` avec filtre des contenus non supprimés.

## Choix et erreurs à résoudre avant migrations

1. **Moteur** : cible PostgreSQL contre SQLite actuel et MySQL dockerisé. Décider, configurer local/Docker/test/CI et tester avant d’écrire le schéma.
2. **Identifiants** : les utilisateurs actuels peuvent déjà utiliser des clés numériques. UUID requiert stratégie de migration des données et impacts sur OAuth, sessions, notifications, tests et FK.
3. **Ordre** : les entreprises précèdent expériences si celles-ci les référencent.
4. **Relations de suivi/signalement** : polymorphisme implique absence de FK classique vers cible.
5. **Visibility** : figer les valeurs (`public`, `connections`, `private`) et leurs permissions exactes.
6. **Statuts** : finaliser enums et matrice des transitions plutôt que copier une liste de statuts incohérente.
7. **Sessions/notifications** : adapter les migrations natives aux identifiants décidés.
8. **Effacement** : définir conservation légale, suppression des médias orphelins et effets sur contenu/recommandations.
9. **Portée du MVP** : ne pas créer d’emblée les tables messagerie/emploi si ces modules sont reportés.

Les blocs de migrations d’exemple fournis dans les notes d’origine sont des illustrations, pas des fichiers prêts à appliquer. Ne pas lancer `migrate:fresh` sur une base à conserver.

## État actuel

Ce schéma est documentaire et cible. Aucune des tables proposées ici ne doit être considérée comme migrée sans fichier sous `backend/database/migrations/` et tests correspondants.
