# Règles métier

Ce document exprime les règles cibles communes aux interfaces et aux API. Laravel est la source de vérité pour leur application; les contrôles Next.js servent uniquement à l’expérience utilisateur.

**Périmètre :** les règles de recherche, profils prestataires, recommandations, contact, confirmation, signalement et contestation s’appliquent au MVP. Les sections connexions, abonnements, entreprises, publications et fil décrivent des phases ultérieures et ne doivent pas être implémentées avant validation du MVP et décision produit explicite. Voir [la feuille de route](roadmap.md).

## Comptes et identités

- Un compte utilisateur possède une adresse e-mail unique et un identifiant public unique.
- Un compte personnel peut porter plusieurs activités professionnelles et appartenir à plusieurs entreprises.
- Le compte, le profil personnel, les activités professionnelles et les pages entreprises sont des concepts distincts.
- Le profil et chaque publication ont des réglages de visibilité indépendants.
- L’identité vérifiée d’un numéro de téléphone ne signifie pas que ce numéro est publiquement visible.

## Relations

### Connexions

- Une connexion est réciproque et naît d’une demande acceptée.
- Il ne peut exister qu’une demande en attente par paire et un utilisateur ne peut pas s’inviter lui-même.
- Seul l’expéditeur peut annuler une demande en attente; le destinataire peut l’accepter ou la refuser.
- Une connexion acceptée est stockée une seule fois, dans un ordre canonique stable.

### Abonnements

- Un abonnement est unidirectionnel et peut viser une personne ou une entreprise.
- Un abonnement n’implique pas une connexion réciproque.
- Une paire abonné/cible ne doit pas être dupliquée.

### Blocage

- Le blocage prend priorité sur invitations, abonnements, découverte et interactions autorisées.
- Un utilisateur ne peut pas se bloquer lui-même.
- Les données déjà publiées doivent être filtrées conformément aux règles de visibilité et de modération.

## Entreprises et rôles

- Une entreprise possède une page indépendante d’un profil personnel.
- Une entreprise peut avoir plusieurs administrateurs; un utilisateur peut administrer plusieurs entreprises.
- Rôles cibles : `owner`, `admin`, `editor`, `analyst`.
- `owner` contrôle la propriété et son transfert; `admin` gère les paramètres, membres et publications; `editor` gère les publications; `analyst` consulte les statistiques.
- Une entreprise doit toujours conserver au moins un propriétaire actif.
- Le dernier propriétaire ne peut pas quitter ou être supprimé sans transfert préalable.
- Les actions sensibles et les changements de rôles sont auditables.
- Une publication entreprise expose à la fois la page émettrice et la personne qui l’a réellement publiée.

## Publications et interactions

- Une publication peut être personnelle ou publiée au nom d’une entreprise.
- L’auteur personne (`author_user_id`) est toujours conservé; l’entreprise émettrice est facultative.
- Pour publier au nom d’une entreprise, l’auteur doit être un membre actif doté du rôle adéquat. Cette vérification est transactionnelle et appliquée par Laravel.
- Types envisagés : texte, image, galerie, vidéo, lien, réalisation.
- Les réactions, commentaires/réponses, partages, favoris et signalements sont des interactions distinctes.
- Une seule réaction active par utilisateur et publication.
- Les publications supprimées ou non publiées ne sont pas incluses dans les flux publics.

## Recommandations et réputation

- La recommandation principale est nominative; elle n’est pas anonyme.
- Auteur et destinataire doivent être distincts.
- Une relation professionnelle et un contexte sont obligatoires.
- Le destinataire doit accepter la publication avant qu’elle devienne publique. Il peut demander une révision, répondre ou contester.
- Statuts cibles : `draft`, `pending_recipient`, `pending_revision`, `rejected`, `published`, `disputed`, `reported`, `withdrawn`, `archived` (la liste finale doit être normalisée en enums et transitions autorisées).
- Une contestation n’entraîne pas automatiquement une suppression; elle déclenche une procédure d’examen.
- Les expériences confirmées restent distinctes des recommandations déclaratives et des réalisations présentées par l’utilisateur.
- Une recommandation n’est pas une garantie absolue de qualité ou de résultat.
- Le professionnel ne peut ni s’approprier une recommandation faite par autrui, ni modifier l’identité ou le sens du recommandeur.
- Les accusations non vérifiées, recommandations abusives et confirmations fictives sont interdites et signalables.
- Aucun score réputationnel global n’est défini pour le MVP. Toute proposition future de score nécessite une décision produit explicite et des règles testables, explicables et contestables. En attendant, afficher les preuves, leur origine et leur niveau de vérification séparément.

## Fil hybride

- Le fil fusionne les contenus du réseau (connexions, personnes et entreprises suivies) et la découverte pertinente (profils publics, intérêts professionnels et contexte géographique).
- L’autorisation et la visibilité sont évaluées avant classement.
- Exclure les contenus supprimés, les doublons et les auteurs bloqués.
- Le classement initial peut combiner récence, relation, pertinence métier, engagement authentique, diversité des auteurs et préférences.
- La popularité n’est jamais l’unique facteur; un mode chronologique doit rester disponible.
- Tout contenu sponsorisé futur doit être clairement identifié.

## Confidentialité, modération et suppression

- Le backend vérifie les permissions pour chaque lecture et mutation, pas seulement au rendu frontend.
- Les données privées, les coordonnées non autorisées et les relations non publiques ne sont pas exposées dans les ressources API.
- Toute personne concernée peut signaler ou contester les contenus selon une procédure documentée.
- Les règles de conservation, suppression, archivage et traitement d’incident doivent être définies par catégorie de donnée.
- Les relations polymorphiques (par exemple abonnement ou signalement) nécessitent une validation côté serveur et une stratégie de suppression cohérente.
