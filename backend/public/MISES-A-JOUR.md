# Le Carnet — Journal des mises à jour du logo

Ce document résume les décisions prises et les changements faits sur l'identité visuelle, dans l'ordre. Il complète `GUIDE-LOGO.md` (le mode d'emploi des variantes).

---

## État actuel en un coup d'œil

| Sujet | Décision |
|---|---|
| Nom dans le logo | **LE CARNET** (le « LE » est conservé) |
| Direction retenue | **05 — Ligne réglée** (type seul, sans contenant) |
| Logo principal | Monogramme « c. » + filets olive + lockup horizontal |
| Avatar | Monogramme couleur `le-carnet-monogram.svg` |
| Favicon | Monogramme sans filets `le-carnet-monogram-compact.svg` |
| Police | Cormorant Garamond (lettre et nom convertis en tracés) |
| Palette | Papier `#F5F3ED`, crème `#FFFEFA`, charbon `#20211F`, terracotta `#C44F38`, olive `#55705A`, terracotta foncé `#A83C2A` |

---

## Historique des changements

### 1. Exploration : 5 directions

Présentation de 5 pistes autour du monogramme « c. », chacune avec grande version, lockup, monochrome, 48 px, 24 px et version inversée :

1. **Sceau** — disque terracotta, affinement du logo d'origine
2. **Page pliée** — le « c. » sur une page au coin replié
3. **Marque-page** — ruban charbon avec encoche
4. **Livre ouvert** — le « c » sur la page de gauche, le point sur celle de droite
5. **Ligne réglée** — type seul, deux filets de carnet

### 2. Premier choix : direction 04 (rejetée)

J'avais proposé la direction 04, la plus distinctive. Tu ne l'as pas aimée. Raisons que tu as cochées :

- la forme du « c » ;
- la place du point ;
- l'ensemble trop lourd ou trop plat ;
- le contenant (le livre).

### 3. Nouveau choix : direction 05 (retenue)

Refonte complète pour répondre à ces critiques :

- **Le « c »** : vraie lettre minuscule Cormorant Garamond (graisse 600), convertie en tracé, avec pleins et déliés.
- **Le point** : cercle terracotta posé sur la ligne de base, avec un espace après le « c » pour ne pas toucher la terminaison basse.
- **Légèreté** : plus de contenant, deux filets olive fins.
- **Le nom** : « LE CARNET » en Cormorant Garamond, espacé, sur la même ligne de base que le « c ».
- **Fichiers** : tout est en tracés SVG, aucune police nécessaire.

Fichiers livrés :

- `le-carnet-lockup.svg` (couleur, fond transparent)
- `le-carnet-lockup-mono.svg`
- `le-carnet-monogram.svg`
- `le-carnet-monogram-mono.svg`

### 4. Garder ou retirer « LE »

Question posée à partir de la suggestion de retirer « LE » (comparaison avec « The Facebook »). Après discussion, **on le garde** :

- « Facebook » était un mot inventé, alors que « Le Carnet » est un nom propre fait d'un nom commun, où l'article joue un vrai rôle ;
- dans l'édition française, les titres gardent leur article (Le Monde, Le Figaro) ;
- à l'oral on dit « Le Carnet », donc l'écrit doit dire la même chose ;
- le monogramme « c. » couvre déjà les petits formats où la place manque.

Si le logo doit un jour s'alléger : mettre « le » en petit et plus fin devant « CARNET », sans le supprimer.

### 5. Comparaison avec l'ancien sceau (`logo-carnet.svg`)

Ton fichier : disque terracotta, cercle clair à 32 % d'opacité, « C » majuscule en Georgia gras, point crème.

**Points forts** : très lisible à petite taille, reconnaissable, proche de l'ancien logo.

**Limites** :

- « C » majuscule alors que le brief demande un « c » minuscule en serif de style Garamond ;
- trait épais et uniforme, sans le contraste d'un vrai serif éditorial ;
- terracotta sur toute la surface, alors qu'il devait rester un accent d'environ 10 % ;
- lettre en texte Georgia avec repli : le rendu change sans la police ;
- le cercle clair disparaît à petite taille ;
- allure d'icône d'application, que le brief excluait.

**Verdict** : la direction ligne réglée est l'identité principale. L'ancien sceau n'est plus utilisé dans l'interface.

---

## Rôles retenus pour chaque variante

| Usage | Variante |
|---|---|
| Site, newsletter, documents, présentation | Lockup couleur |
| Noir et blanc, tampon, fonds clairs imposés | Lockup ou monogramme monochrome |
| Espaces carrés ou petits | Monogramme couleur |
| Avatar carré / petit espace | Monogramme couleur |
| Favicon | Monogramme couleur sans filets |
| Fonds sombres | Version inversée |

---

## État des livrables

- [x] Lockup couleur, lockup monochrome, monogramme couleur et monogramme monochrome.
- [x] Version inversée pour fonds charbon.
- [x] Monogramme compact sans filets pour le favicon.
- [x] Guide `GUIDE-LOGO.md` synchronisé avec les fichiers canoniques et leurs usages.
- [x] Exports PNG de diffusion : `frontend/public/exports/le-carnet-monogram-1024.png` et `frontend/public/exports/le-carnet-lockup-2000.png`.

Les variantes SVG et les exports PNG ont été déplacés dans `frontend/public/`, qui est désormais leur emplacement de référence pour le produit.

---

## Points à surveiller

- Le glyphe « c » a été remplacé par le vrai c minuscule de Cormorant Garamond SemiBold 600, converti en tracé. Son échelle a été augmentée pour qu'il reste lisible et reconnaissable dans l'en-tête.
- Le fond papier a été retiré du lockup couleur ; SVG et PNG sont transparents pour se fondre dans le fond texturé du site.
- Le lockup du header a été agrandi à 260 px sur desktop et 205 px sur mobile pour mieux rendre le monogramme.
- Le guide a été synchronisé et les exports PNG ont été régénérés.
- À 24 px, les filets olive deviennent des traits gris et le point est minuscule : le favicon utilise donc le monogramme compact sans filets.
- Les tailles minimales du guide (140 px pour le lockup, 32 px pour le monogramme) sont des estimations à vérifier sur tes vrais supports.
- Le terracotta reste un accent : pas de grandes surfaces, pas de dégradé.
