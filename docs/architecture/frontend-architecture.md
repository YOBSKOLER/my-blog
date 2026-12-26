# Architecture frontend — Next.js

## Rôle

Next.js est responsable des interfaces, du rendu, de l’accessibilité et de l’expérience utilisateur. Il ne porte pas les règles métier définitives et ne contourne jamais les autorisations Laravel.

## Structure recommandée

L’arborescence ci-dessous est une cible fonctionnelle. Elle sera matérialisée au rythme des fonctionnalités, sans créer de dossiers vides :

```text
frontend/
├── app/
│   ├── (marketing)/
│   ├── (auth)/
│   ├── (platform)/
│   ├── (public)/
│   ├── loading.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   ├── layout/
│   ├── navigation/
│   └── feedback/
├── features/
│   ├── auth/
│   ├── profiles/
│   ├── professionals/
│   ├── network/
│   ├── companies/
│   ├── posts/
│   ├── feed/
│   ├── recommendations/
│   ├── reputation/
│   ├── search/
│   ├── notifications/
│   └── settings/
├── lib/
│   ├── api/
│   ├── auth/
│   ├── constants/
│   └── utils/
└── tests/
```

### Routes indicatives

- Marketing : accueil, principe et présentation.
- Authentification : connexion, inscription, vérification, récupération de mot de passe.
- Plateforme : accueil/fil, réseau, découverte, notifications, profil, recommandations, entreprises, paramètres.
- Pages publiques : `/u/[username]`, `/entreprise/[slug]`, pages légales.

Les routes et libellés existants peuvent évoluer; les route groups Next.js n’ajoutent pas de segments visibles.

## Règles d’organisation

- Les fichiers `app/**/page.tsx` composent des vues; la logique métier d’interface appartient aux fonctionnalités concernées.
- Server Components : chargement initial, pages publiques et contenu indexable lorsque cela convient.
- Client Components : formulaires, interactions, commentaires, réactions et filtres interactifs.
- Utiliser un client API centralisé pour les URL, credentials, erreurs et types; ne pas éparpiller les appels HTTP.
- TanStack Query peut être introduit si le cache/mutations interactives le justifient. Ne pas l’ajouter par défaut.
- Zod peut partager la validation de présentation, mais la validation serveur Laravel reste obligatoire.
- React Context est réservé aux vrais états transversaux.
- Prévoir loading, erreur, vide, réussite, focus visible, clavier, responsive et reduced motion.

## Design et accessibilité

Préserver la direction éditoriale du projet : papier chaud, surfaces crème, encre, terracotta et olive; titres serif et interface sans-serif. Respecter les contrastes WCAG, les labels explicites, la navigation clavier et les préférences de mouvement réduit.

## État courant

Le dépôt utilise actuellement `frontend/app`, `frontend/components` et `frontend/app/globals.css`. La structure par `features/` ci-dessus est une évolution cible, pas une instruction de déplacer immédiatement les fichiers.
