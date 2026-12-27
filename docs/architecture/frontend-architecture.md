# Architecture frontend — Next.js

## Rôle

Next.js est responsable des interfaces, du rendu, de l’accessibilité et de l’expérience utilisateur. Il ne porte pas les règles métier définitives et ne contourne jamais les autorisations Laravel.

## Structure implémentée

```text
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/login/
│   │   ├── (auth)/register/
│   │   ├── (marketing)/legal/[slug]/
│   │   ├── (marketing)/page.tsx
│   │   ├── (auth)/layout.tsx
│   │   ├── (marketing)/layout.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── brand/
│   │   └── layout/
│   ├── features/
│   │   ├── auth/components/
│   │   └── legal/data/
│   └── lib/api/
├── public/
├── package.json
└── tsconfig.json
```

Les groupes `(marketing)` et `(auth)` séparent les layouts sans changer les URL publiques (`/`, `/legal/[slug]`, `/login` et `/register`). Le layout marketing porte le header et le footer; les pages d’authentification restent sans chrome marketing. Les actifs de marque servis comme fichiers statiques restent dans `public/`, à la racine de l’application.

L’alias `@/*` cible `src/*`. `src/features/` ne contient que les domaines présents; créer un module ou un route group lorsqu’une fonctionnalité réelle le justifie.

## Règles d’organisation

- Les fichiers `app/**/page.tsx` composent des vues et restent minces.
- Les composants de présentation partagés résident sous `components/`; les comportements propres à un domaine sous `features/<domaine>/`.
- Server Components : chargement initial, pages publiques et contenu indexable lorsque cela convient.
- Client Components : formulaires et interactions navigateur.
- `lib/api/config.ts` centralise l’URL de l’API versionnée et l’origine Laravel utilisée pour OAuth.
- TanStack Query, Zod et les autres dépendances ne sont ajoutés que si un besoin concret le justifie.
- Prévoir loading, erreur, vide, réussite, focus visible, clavier, responsive et reduced motion.

## Design et accessibilité

Préserver la direction éditoriale du projet : papier chaud, surfaces crème, encre, terracotta et olive; titres serif et interface sans-serif. Respecter les contrastes WCAG, les labels explicites, la navigation clavier et les préférences de mouvement réduit.

## État et limites

La landing, l’authentification et les documents juridiques sont dans Next.js. Les vues Blade existantes liées aux articles historiques restent temporairement dans Laravel; elles ne font pas partie de la nouvelle interface produit et ne doivent pas recevoir de nouvelles fonctions sans décision produit.

Les routes de recherche, de profils et de recommandations du MVP ne sont pas encore construites. Ne pas créer d’avance les groupes `(platform)`, `(public)` ou des dossiers de fonctionnalités vides.
