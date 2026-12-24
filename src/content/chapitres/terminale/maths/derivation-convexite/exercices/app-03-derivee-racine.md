---
titre: Dériver la racine carrée d’une fonction
type: application
notion: Dérivée d’une composée
difficulte: Moyen
ordre: 3

enonce: |
  1. Calculer la dérivée de $f(x) = \sqrt{3x + 6}$ sur $\interoo{-2}{+\infty}$.
  2. Soit $g$ la fonction définie sur $\R$ par $g(x) = \sqrt{x^2 + 2x + 5}$.
     1. Vérifier que $x^2 + 2x + 5 = (x + 1)^2 + 4$. Pourquoi $g$ est-elle définie et dérivable sur $\R$ ?
     2. Montrer que $g'(x) = \dfrac{x + 1}{\sqrt{x^2 + 2x + 5}}$, puis donner les variations de $g$ et son minimum.
  3. Soit $h$ la fonction définie sur $\interof{-\infty}{4}$ par $h(x) = x\sqrt{4 - x}$. On admet qu’elle est dérivable sur $\interoo{-\infty}{4}$.
     1. Montrer que, pour tout $x < 4$, $h'(x) = \dfrac{8 - 3x}{2\sqrt{4 - x}}$.
     2. Dresser le tableau de variations de $h$, avec la limite en $-\infty$ et la valeur exacte du maximum.

indices:
  - |
    Formule : $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$, valable là où $u > 0$. Pour $g$, le dénominateur est strictement positif : le signe de $g'(x)$ est celui de $x + 1$.
  - |
    Pour $h$, c’est un produit : $(uv)' = u'v + uv'$ avec $u(x) = x$ et $v(x) = \sqrt{4 - x}$. Réduis ensuite au même dénominateur $2\sqrt{4 - x}$.

correction: |
  > **1. Démarche.** On utilise $\left(\sqrt{u}\right)' = \dfrac{u'}{2\sqrt{u}}$, valable quand $u > 0$.

  **Étape 1 : fonction $u$.** $u(x) = 3x + 6$ et $u'(x) = 3$. Pour $x > -2$, $3x + 6 > 0$.

  **Étape 2 : dérivée.**

  $$
  f'(x) = \frac{3}{2\sqrt{3x + 6}}.
  $$

  > **2.a. Démarche.** La forme $(x + 1)^2 + 4$ montre que l’expression sous la racine est toujours strictement positive.

  **Étape 1 : vérification.** $(x + 1)^2 + 4 = x^2 + 2x + 1 + 4 = x^2 + 2x + 5$.

  **Étape 2 : signe.** $(x + 1)^2 \geq 0$, donc $x^2 + 2x + 5 \geq 4 > 0$ pour tout réel $x$.

  **Conclusion.** La fonction $u : x \mapsto x^2 + 2x + 5$ est dérivable et strictement positive sur $\R$, donc $g = \sqrt{u}$ est définie et dérivable sur $\R$.

  > **2.b. Démarche.** On dérive avec la même formule, puis on étudie le signe : le dénominateur est positif, seul le numérateur compte.

  **Étape 1 : dérivée.** $u'(x) = 2x + 2 = 2(x + 1)$ :

  $$
  \begin{aligned}
  g'(x) &= \frac{2(x + 1)}{2\sqrt{x^2 + 2x + 5}} \\
  &= \frac{x + 1}{\sqrt{x^2 + 2x + 5}}.
  \end{aligned}
  $$

  **Étape 2 : variations.** $g'(x)$ a le signe de $x + 1$ : négatif si $x < -1$, positif si $x > -1$.

  **Conclusion.** $g$ est décroissante sur $\interof{-\infty}{-1}$ et croissante sur $\interfo{-1}{+\infty}$. Son minimum est $g(-1) = \sqrt{0 + 4} = 2$.

  > **3.a. Démarche.** $h$ est un produit $u \times v$, où $v$ est une racine carrée composée. On dérive, puis on réduit au même dénominateur.

  **Étape 1 : fonctions et dérivées.**

  $$
  \begin{aligned}
  u(x) &= x, & u'(x) &= 1 \\
  v(x) &= \sqrt{4 - x}, & v'(x) &= \frac{-1}{2\sqrt{4 - x}}
  \end{aligned}
  $$

  **Étape 2 : calcul.** Pour tout $x < 4$ :

  $$
  \begin{aligned}
  h'(x) &= \sqrt{4 - x} - \frac{x}{2\sqrt{4 - x}} \\
  &= \frac{2(4 - x)}{2\sqrt{4 - x}} - \frac{x}{2\sqrt{4 - x}} \\
  &= \frac{8 - 2x - x}{2\sqrt{4 - x}} \\
  &= \frac{8 - 3x}{2\sqrt{4 - x}}.
  \end{aligned}
  $$

  > **3.b. Démarche.** On étudie le signe de $8 - 3x$, puis on calcule la limite en $-\infty$, le maximum et $h(4)$.

  **Étape 1 : signe.** Le dénominateur est strictement positif. $8 - 3x > 0 \iff x < \dfrac{8}{3}$.

  **Étape 2 : limite.** En $-\infty$, $x$ tend vers $-\infty$ et $\sqrt{4 - x}$ vers $+\infty$. Par produit, $h(x)$ tend vers $-\infty$.

  **Étape 3 : maximum.** $4 - \dfrac{8}{3} = \dfrac{4}{3}$, donc :

  $$
  \begin{aligned}
  h\left(\frac{8}{3}\right) &= \frac{8}{3}\sqrt{\frac{4}{3}} \\
  &= \frac{8}{3} \times \frac{2}{\sqrt{3}} = \frac{16}{3\sqrt{3}} \\
  &= \frac{16\sqrt{3}}{9} \approx 3{,}08.
  \end{aligned}
  $$

  Pour la dernière ligne, on a multiplié le numérateur et le dénominateur par $\sqrt{3}$. Enfin, $h(4) = 4 \times \sqrt{0} = 0$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & \frac{8}{3} & & 4 \\
  \hline
  h'(x) & & + & 0 & - & \| \\
  \hline
   & & & \frac{16\sqrt{3}}{9} & & \\
  h & & \nearrow & & \searrow & \\
   & -\infty & & & & 0 \\
  \hline
  \end{array}
  $$

  **Conclusion.** $h$ est croissante sur $\interof{-\infty}{\frac{8}{3}}$, décroissante sur $\interff{\frac{8}{3}}{4}$, et son maximum est $\dfrac{16\sqrt{3}}{9}$.

  **À retenir.** Dans $\dfrac{u'}{2\sqrt{u}}$, le $2$ est au dénominateur : il se simplifie souvent avec un $2$ de $u'$. La formule demande $u > 0$, pas seulement $u \geq 0$.
---
