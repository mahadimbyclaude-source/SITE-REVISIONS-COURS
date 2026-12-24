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
  > **Démarche générale.** Pour une fonction continue et **positive** sur $\interff{a}{b}$, l’intégrale est l’aire du domaine limité par la courbe, l’axe des abscisses et les droites $x = a$ et $x = b$. À chaque question, on suit trois étapes : vérifier la positivité, reconnaître la figure sur un croquis, appliquer la formule d’aire. Le repère est orthonormé, donc $1$ u.a. est l’aire d’un carré de côté $1$.

  **1.** **Étape 1 : positivité.** La fonction constante $x \mapsto 3$ est positive sur $\interff{0}{4}$.

  **Étape 2 : figure.** Sa courbe est une droite horizontale. Le domaine est un rectangle de largeur $4 - 0 = 4$ et de hauteur $3$.

  **Étape 3 : aire.**

  $$
  \int_0^4 3\,\mathrm{d}x = 4 \times 3 = 12.
  $$

  **2.** **Étape 1 : positivité.** Pour $x \in \interff{0}{3}$, $2x \geq 0$.

  **Étape 2 : figure.** La courbe est une droite qui passe par l’origine. Le domaine est un triangle rectangle de base $3$ et de hauteur $2 \times 3 = 6$ (la valeur de la fonction en $x = 3$).

  **Étape 3 : aire.**

  $$
  \int_0^3 2x\,\mathrm{d}x = \frac{3 \times 6}{2} = 9.
  $$

  **3.** **Étape 1 : positivité.** Pour $x \in \interff{1}{3}$, $x + 1 \geq 2 > 0$.

  **Étape 2 : figure.** Le domaine est un trapèze couché sur l’axe. Ses deux bases sont verticales : elles mesurent $1 + 1 = 2$ (en $x = 1$) et $3 + 1 = 4$ (en $x = 3$). Sa hauteur est la distance entre elles : $3 - 1 = 2$.

  **Étape 3 : aire.** L’aire d’un trapèze est $\dfrac{(\text{somme des bases}) \times \text{hauteur}}{2}$ :

  $$
  \int_1^3 (x + 1)\,\mathrm{d}x = \frac{(2 + 4) \times 2}{2} = 6.
  $$

  **4.** **Étape 1 : positivité.** Une valeur absolue est toujours positive.

  **Étape 2 : figure.** $|x| = -x$ si $x \leq 0$ et $|x| = x$ si $x \geq 0$ : la courbe forme un « V » de sommet $O$. Le domaine est fait de deux triangles rectangles de base $2$ et de hauteur $|2| = |-2| = 2$, symétriques par rapport à l’axe des ordonnées.

  **Étape 3 : aire.** Chaque triangle a pour aire $\dfrac{2 \times 2}{2} = 2$, donc :

  $$
  \int_{-2}^{2} |x|\,\mathrm{d}x = 2 + 2 = 4.
  $$

  **5.** **Étape 1 : positivité.** Pour $x \in \interff{-3}{3}$, $x^2 \leq 9$ : la racine carrée existe, et elle est positive.

  **Étape 2 : figure.** On pose $y = \sqrt{9 - x^2}$. Alors $y \geq 0$ et :

  $$
  y^2 = 9 - x^2 \iff x^2 + y^2 = 9.
  $$

  Le point $(x\,;\,y)$ est donc sur le cercle de centre $O$ et de rayon $\sqrt{9} = 3$, au-dessus de l’axe des abscisses. La courbe est un demi-cercle et le domaine est un demi-disque de rayon $3$.

  **Étape 3 : aire.** C’est la moitié de $\pi R^2$ :

  $$
  \begin{aligned}
  \int_{-3}^{3} \sqrt{9 - x^2}\,\mathrm{d}x &= \frac{\pi \times 3^2}{2} \\
  &= \frac{9\pi}{2} \approx 14{,}1.
  \end{aligned}
  $$

  *Vérification* des questions 2 et 3 avec une primitive : $\Big[x^2\Big]_0^3 = 9 - 0 = 9$ et $\left[\dfrac{x^2}{2} + x\right]_1^3 = 7{,}5 - 1{,}5 = 6$.

  **À retenir.** Une intégrale de fonction positive est une aire. Quand le domaine est une figure simple, on peut la calculer sans primitive ; c’est aussi un bon moyen de vérifier un calcul ou d’estimer un ordre de grandeur.
---
