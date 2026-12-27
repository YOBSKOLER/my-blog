# Le Carnet — Guide d'utilisation du logo

Le logo est un monogramme **« c. »** (un « c » minuscule en Cormorant Garamond SemiBold 600, converti en tracé, un point terracotta et deux filets olive évoquant les lignes d'un carnet) accompagné du nom **LE CARNET**. Le nom s'écrit toujours en entier, avec « LE ». Les SVG canoniques sont les fichiers `le-carnet-*` ci-dessous ; les anciens fichiers `logo-carnet-*` sont des pistes antérieures et ne doivent plus être utilisés dans l'interface.

Dans le lockup, le « c » est dimensionné pour rester lisible dans l'en-tête tout en conservant le tracé minuscule de Cormorant Garamond. Sa présence visuelle est volontairement forte : il doit rester reconnaissable à côté du nom.

## 1. Les variantes

| Fichier | Variante | Fond | Usage principal |
|---|---|---|---|
| `le-carnet-lockup.svg` | Lockup horizontal, couleur | Transparent | Logo principal |
| `le-carnet-lockup-mono.svg` | Lockup horizontal, monochrome charbon | Transparent | Impression noir et blanc, tampons, fonds clairs imposés |
| `le-carnet-monogram.svg` | Monogramme « c. », couleur | Transparent | Espaces carrés ou petits |
| `le-carnet-monogram-mono.svg` | Monogramme « c. », monochrome charbon | Transparent | Petits formats en une seule couleur |
| `le-carnet-lockup-inverse.svg` | Lockup inversé, crème sur charbon | Charbon `#20211F` (fond inclus) | Fonds sombres |
| `le-carnet-monogram-compact.svg` | Monogramme couleur sans filets | Transparent | Favicon et très petits formats |

## 2. Quelle variante pour quel usage

### Lockup couleur — le logo principal
- En-tête du site, page d'accueil, page « À propos »
- Newsletter (bandeau du haut), signature d'e-mail
- Couverture de documents, présentations, dossier de presse
- Image de partage (Open Graph) et miniatures de grande taille

### Lockup monochrome
- Impression en noir et blanc, photocopies, fax, formulaires
- Tampon, gravure, broderie ou marquage sur objet
- Placement sur une photo claire et peu chargée
- Toute situation où l'on ne peut pas garantir la fidélité du terracotta

### Monogramme couleur
- Photo de profil des réseaux sociaux (Instagram, X, LinkedIn, WhatsApp)
- Logo du compte dans les applications et sur les plateformes
- Pastille sur une illustration, filigrane discret, signature d'une image
- Page de chargement, pied de page quand il manque de la largeur

### Monogramme monochrome
- Même rôle que le monogramme couleur, en une seule couleur
- Petit sceau en fin d'article, étiquette, marque-page imprimé

### Favicon (onglet du navigateur)
Utilise `le-carnet-monogram-compact.svg`. Les filets sont supprimés pour que le signe reste lisible à 16–32 px.

### Version inversée
Utilise `le-carnet-lockup-inverse.svg` exclusivement sur un fond charbon `#20211F`. Ne l'utilise pas sur un fond clair.

## 3. Couleurs

| Rôle | Nom | Hex |
|---|---|---|
| Fond principal (60 %) | Papier chaud | `#F5F3ED` |
| Secondaire (30 %) | Crème / Charbon | `#FFFEFA` / `#20211F` |
| Accent (10 %) | Terracotta | `#C44F38` |
| Accent secondaire | Olive | `#55705A` |
| Accent sombre | Terracotta foncé | `#A83C2A` |

Règles :
- Le terracotta sert **uniquement** de point d'accent. Pas de grandes surfaces terracotta, pas de dégradé.
- Dans le lockup couleur, le point est terracotta, le « c » minuscule charbon et les filets olive. Le lockup est transparent afin de se fondre dans le fond du site ; place-le sur papier ou crème.
- Les variantes monochromes remplacent ces trois couleurs par le charbon `#20211F` ; la version inversée est crème sur charbon.

## 4. Fonds autorisés

| Fond | Variante à utiliser |
|---|---|
| Papier `#F5F3ED` ou crème `#FFFEFA` | Couleur |
| Blanc | Couleur ou monochrome |
| Photo claire et calme | Monochrome |
| Fond sombre ou charbon | Version inversée |
| Fond terracotta ou fond coloré | Éviter : le point terracotta disparaît |

## 5. Zone de protection et tailles minimales

- **Zone de protection** : laisse autour du logo un espace libre au moins égal à la hauteur du « c ». Rien d'autre (texte, image, bord de page) ne doit entrer dans cette zone.
- **Lockup** : largeur minimale conseillée de **140 px** à l'écran, **35 mm** à l'impression.
- **Monogramme** : taille minimale conseillée de **32 px** à l'écran avec les filets, **10 mm** à l'impression. En dessous, utilise le monogramme sans filets.
- **Favicon compact** : prévu pour **16 à 32 px** ; ne pas lui réajouter les filets.

Ce sont des valeurs de départ, à ajuster selon tes essais sur le terrain.

## 6. À ne pas faire

- Retirer le « LE » : le nom est « LE CARNET » partout.
- Étirer, incliner, faire pivoter ou compresser le logo.
- Changer les couleurs ou ajouter un contour, une ombre, un dégradé ou un effet de brillance.
- Remplacer la police du mot « LE CARNET » ou le retaper en texte.
- Rapprocher le point du « c » ou le déplacer.
- Placer le logo sur un fond chargé ou sur une photo qui rend le « c » difficile à lire.
- Utiliser le logo couleur sur un fond où le terracotta ne ressort pas.
- Retaper « LE CARNET » à la place du lockup dans un en-tête : utilise le fichier SVG du logo afin de conserver le dessin de lettres approuvé.

## 7. Dans le texte courant

Dans une phrase, écris le nom **Le Carnet** (majuscules sur L et C), sans capitales complètes ni guillemets. Le tout en capitales `LE CARNET` ne s'emploie que dans le logo.

## 8. Fichiers et format

- Tous les logos canoniques sont en **SVG** : ils restent nets à toutes les tailles et le monogramme ainsi que le nom sont convertis en tracés, donc aucune police n'est nécessaire.
- Les fichiers de logo canoniques utilisés par l'interface sont servis depuis `frontend/public/`.
- Pour les réseaux sociaux et les documents qui n'acceptent pas le SVG, les exports **PNG** sont dans `frontend/public/exports/` : monogramme `1024 × 1024 px`, lockup `2000 × 655 px`.
- Les deux exports PNG ont un fond transparent ; compose le lockup sur le fond papier `#F5F3ED` pour les présentations.
- Garde toujours les SVG d'origine comme fichiers de référence.
- Dans le site, le lockup couleur est utilisé dans l'en-tête et sur « À propos », le monogramme couleur dans le pied de page et les écrans de connexion/inscription, et le monogramme compact comme favicon.
