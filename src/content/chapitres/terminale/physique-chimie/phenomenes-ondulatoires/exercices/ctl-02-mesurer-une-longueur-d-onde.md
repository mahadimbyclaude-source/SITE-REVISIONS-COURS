---
titre: Mesurer une longueur d’onde
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - phenomenes-ondulatoires
ordre: 2

enonce: |
  On cherche la longueur d’onde d’un laser vert par deux méthodes. L’écran est à $D = 1,20$ m.

  **Partie A. Diffraction**

  On mesure la largeur $L$ de la tache centrale pour plusieurs fentes :

  | $a$ (µm) | $40$ | $60$ | $80$ | $100$ | $120$ |
  | --- | --- | --- | --- | --- | --- |
  | $L$ (mm) | $31,9$ | $21,3$ | $16,0$ | $12,8$ | $10,6$ |

  1. Montrer que $L = \dfrac{2\,\lambda\,D}{a}$.
  2. Quelle grandeur faut-il porter en abscisse pour obtenir une droite passant par l’origine ?
  3. Calculer $L \times a$ pour chaque mesure. Commenter, puis en déduire $\lambda$.

  **Partie B. Fentes d’Young**

  On remplace la fente par deux fentes distantes de $b = 0,20$ mm. On mesure $10$ interfranges : $31,9$ mm.

  4. Calculer l’interfrange, puis $\lambda$.
  5. La distance entre $11$ franges est mesurée à $1$ mm près, $D$ à $1$ cm près et $b$ à $0,01$ mm près. Quelle mesure contribue le plus à l’incertitude sur $\lambda$ ?
  6. Pourquoi mesure-t-on $10$ interfranges plutôt qu’un seul ?

indices:
  - |
    Si $L = \dfrac{k}{a}$, alors $L$ est proportionnelle à $\dfrac{1}{a}$ et $L \times a = k$.
  - |
    Comparer les incertitudes relatives : $\dfrac{1}{31,9}$, $\dfrac{1}{120}$, $\dfrac{0,01}{0,20}$.

correction: |
  > **1. Démarche.** $\theta = \dfrac{\lambda}{a}$ et $\theta \approx \dfrac{L}{2D}$.

  $L = 2\,D\,\theta = \dfrac{2\,\lambda\,D}{a}$.

  > **2. Démarche.** Proportionnalité.

  $\dfrac{1}{a}$ : $L$ est proportionnelle à $\dfrac1a$, de coefficient $2\,\lambda\,D$.

  > **3. Démarche.** On calcule.

  $L \times a \approx 1,28 \times 10^{-6}$ m² pour toutes les mesures (par exemple $31,9 \times 10^{-3} \times 40 \times 10^{-6} = 1,276 \times 10^{-6}$) : le produit est constant, ce qui valide la loi. $\lambda = \dfrac{1,28 \times 10^{-6}}{2 \times 1,20} \approx 5,3 \times 10^{-7}$ m, soit $532$ nm.

  > **4. Démarche.** $i = 3,19$ mm ; $\lambda = \dfrac{b\,i}{D}$.

  $\lambda = \dfrac{0,20 \times 10^{-3} \times 3,19 \times 10^{-3}}{1,20} \approx 5,3 \times 10^{-7}$ m : même résultat.

  > **5. Démarche.** Incertitudes relatives.

  $10\,i$ : $3$ % ; $D$ : $0,8$ % ; $b$ : $5$ %. La distance entre les fentes est la principale source d’incertitude.

  > **6. Démarche.** Incertitude relative.

  L’incertitude absolue de lecture est la même ; sur une longueur dix fois plus grande, l’incertitude relative est dix fois plus faible.

  **À retenir.** Diffraction et interférences mesurent une longueur d’onde ; un tableau de produits constants ou une droite valident la loi.
---
