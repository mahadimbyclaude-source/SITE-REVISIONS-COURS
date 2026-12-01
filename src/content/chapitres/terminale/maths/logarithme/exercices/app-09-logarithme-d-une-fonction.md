---
titre: Variations du logarithme d’une fonction
type: application
notion: Étude de fonctions
difficulte: Facile
ordre: 9

enonce: |
  Soit $f$ la fonction définie par $f(x) = \ln\left(x^2 - 4x + 5\right)$.

  1. Vérifier que $x^2 - 4x + 5 = (x - 2)^2 + 1$. En déduire que $f$ est définie et dérivable sur $\R$.
  2. Calculer $f'(x)$ et dresser le tableau de variations de $f$, avec la valeur du minimum.
  3. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
  4. Résoudre l’équation $f(x) = \ln 2$.

indices:
  - |
    Un carré est positif, donc $(x - 2)^2 + 1 \geq 1 > 0$. Utilise ensuite $\big(\ln(u)\big)' = \dfrac{u'}{u}$ : le signe de $f'$ est celui de $u'$.
  - |
    Pour les limites, cherche d’abord la limite de $u(x) = x^2 - 4x + 5$, puis compose avec $\ln$. Pour la question 4, $\ln A = \ln 2 \iff A = 2$.

correction: |
  > **1. Démarche.** Pour que $f$ soit définie, ce qui est dans le logarithme doit être strictement positif. La forme canonique montre que c’est toujours le cas.

  $(x - 2)^2 + 1 = x^2 - 4x + 4 + 1 = x^2 - 4x + 5$. Un carré étant positif, $x^2 - 4x + 5 \geq 1 > 0$ pour tout réel $x$. La fonction $u : x \mapsto x^2 - 4x + 5$ est dérivable et strictement positive sur $\R$, donc $f = \ln(u)$ est définie et dérivable sur $\R$.

  > **2. Démarche.** On applique $\big(\ln(u)\big)' = \dfrac{u'}{u}$. Le dénominateur $u(x)$ est strictement positif, donc $f'$ a le signe de $u'$ : $f$ a les mêmes variations que $u$.

  $$
  f'(x) = \frac{2x - 4}{x^2 - 4x + 5}.
  $$

  Le dénominateur est strictement positif, donc $f'(x)$ a le signe de $2x - 4$ : négatif pour $x < 2$, positif pour $x > 2$. La fonction $f$ est décroissante sur $\interof{-\infty}{2}$ et croissante sur $\interfo{2}{+\infty}$.

  Son minimum est $f(2) = \ln(4 - 8 + 5) = \ln 1 = 0$.

  > **3. Démarche.** C’est une limite de composée : on calcule la limite de l’intérieur $u(x)$, puis celle de $\ln$ en ce point.

  En $+\infty$ comme en $-\infty$, $u(x) = x^2 - 4x + 5$ se comporte comme $x^2$ et tend vers $+\infty$. Comme $\lim\limits_{X \to +\infty} \ln X = +\infty$, par composition $\lim\limits_{x \to \pm\infty} f(x) = +\infty$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 2 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & +\infty & & & & +\infty \\
  f & & \searrow & & \nearrow & \\
   & & & 0 & & \\
  \hline
  \end{array}
  $$

  > **4. Démarche.** On compare deux logarithmes : ils sont égaux si et seulement si les nombres sont égaux. On obtient une équation du second degré.

  $$
  f(x) = \ln 2 \iff x^2 - 4x + 5 = 2 \iff x^2 - 4x + 3 = 0 \iff (x - 1)(x - 3) = 0.
  $$

  Les solutions sont $1$ et $3$ (pas de condition à vérifier, puisque $f$ est définie sur $\R$). Elles sont symétriques par rapport à $2$, ce qui est cohérent avec le tableau.

  **À retenir.** Pour $f = \ln(u)$, la dérivée $\dfrac{u'}{u}$ a le signe de $u'$ quand $u > 0$ : $\ln(u)$ a les mêmes variations que $u$. Les limites se calculent par composition : d’abord la limite de $u$, puis celle de $\ln$.
---
