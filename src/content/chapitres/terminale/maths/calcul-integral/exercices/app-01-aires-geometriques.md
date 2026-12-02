---
titre: Intégrales et aires de figures connues
type: application
notion: Intégrale et aire
difficulte: Facile
ordre: 1

enonce: |
  Le plan est muni d’un repère orthonormé. Sans chercher de primitive, calculer les intégrales suivantes en les interprétant comme des aires. On fera à chaque fois un croquis du domaine.

  1. $\displaystyle\int_0^4 3\,\mathrm{d}x$
  2. $\displaystyle\int_0^3 2x\,\mathrm{d}x$
  3. $\displaystyle\int_1^3 (x + 1)\,\mathrm{d}x$
  4. $\displaystyle\int_{-2}^{2} |x|\,\mathrm{d}x$
  5. $\displaystyle\int_{-3}^{3} \sqrt{9 - x^2}\,\mathrm{d}x$

indices:
  - |
    Chaque fonction est continue et positive sur l’intervalle : l’intégrale est l’aire du domaine sous la courbe. Trace la courbe, puis reconnais un rectangle, un triangle, un trapèze ou un morceau de disque.
  - |
    Aire d’un trapèze : $\dfrac{(\text{petite base} + \text{grande base}) \times \text{hauteur}}{2}$. Pour la question 5, élève au carré : $y = \sqrt{9 - x^2}$ équivaut à $x^2 + y^2 = 9$ avec $y \geq 0$.

correction: |
  > **Démarche générale.** Pour une fonction continue et positive sur $\interff{a}{b}$, l’intégrale est l’aire du domaine limité par la courbe, l’axe des abscisses et les droites $x = a$ et $x = b$. On vérifie la positivité, on dessine le domaine et on utilise une formule d’aire connue. Le repère est orthonormé, donc $1$ u.a. est l’aire d’un carré de côté $1$.

  **1.** La fonction constante $3$ est positive. Le domaine est un rectangle de largeur $4$ et de hauteur $3$ :

  $$
  \int_0^4 3\,\mathrm{d}x = 4 \times 3 = 12.
  $$

  **2.** Sur $\interff{0}{3}$, $2x \geq 0$. Le domaine est un triangle rectangle de base $3$ et de hauteur $2 \times 3 = 6$ :

  $$
  \int_0^3 2x\,\mathrm{d}x = \frac{3 \times 6}{2} = 9.
  $$

  **3.** Sur $\interff{1}{3}$, $x + 1 > 0$. Le domaine est un trapèze (couché sur l’axe) de bases verticales $1 + 1 = 2$ et $3 + 1 = 4$, et de hauteur $3 - 1 = 2$ :

  $$
  \int_1^3 (x + 1)\,\mathrm{d}x = \frac{(2 + 4) \times 2}{2} = 6.
  $$

  **4.** La fonction valeur absolue est positive. Sa courbe forme un « V » : le domaine est fait de deux triangles rectangles isocèles de côté $2$, chacun d’aire $\dfrac{2 \times 2}{2} = 2$ :

  $$
  \int_{-2}^{2} |x|\,\mathrm{d}x = 2 + 2 = 4.
  $$

  **5.** Pour $x \in \interff{-3}{3}$, posons $y = \sqrt{9 - x^2}$. Alors $y \geq 0$ et $y^2 = 9 - x^2$, soit $x^2 + y^2 = 9$ : le point $(x\,;\,y)$ est sur le cercle de centre $O$ et de rayon $3$, dans le demi-plan $y \geq 0$. La courbe est un demi-cercle, et le domaine un demi-disque :

  $$
  \int_{-3}^{3} \sqrt{9 - x^2}\,\mathrm{d}x = \frac{\pi \times 3^2}{2} = \frac{9\pi}{2} \approx 14,1.
  $$

  *Vérification* pour les questions 2 et 3 avec une primitive : $\Big[x^2\Big]_0^3 = 9$ et $\left[\dfrac{x^2}{2} + x\right]_1^3 = 7,5 - 1,5 = 6$.

  **À retenir.** Une intégrale de fonction positive est une aire. Quand le domaine est une figure simple, on peut la calculer sans primitive ; c’est aussi un bon moyen de vérifier un calcul ou d’estimer un ordre de grandeur.
---
