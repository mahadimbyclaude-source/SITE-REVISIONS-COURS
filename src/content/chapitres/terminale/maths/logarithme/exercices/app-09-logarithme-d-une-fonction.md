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

  **Étape 1 : forme canonique.** On développe :

  $$
  \begin{aligned}
  (x - 2)^2 + 1 &= x^2 - 4x + 4 + 1 \\
  &= x^2 - 4x + 5.
  \end{aligned}
  $$

  **Étape 2 : signe.** Un carré est positif, donc $(x - 2)^2 + 1 \geq 1 > 0$ pour tout réel $x$.

  **Conclusion.** La fonction $u : x \mapsto x^2 - 4x + 5$ est dérivable et strictement positive sur $\R$, donc $f = \ln(u)$ est définie et dérivable sur $\R$.

  > **2. Démarche.** On applique $\big(\ln(u)\big)' = \dfrac{u'}{u}$. Le dénominateur $u(x)$ est strictement positif, donc $f'$ a le signe de $u'$ : $f$ a les mêmes variations que $u$.

  **Étape 1 : dérivée.** Avec $u(x) = x^2 - 4x + 5$ et $u'(x) = 2x - 4$ :

  $$
  f'(x) = \frac{2x - 4}{x^2 - 4x + 5}.
  $$

  **Étape 2 : signe.** Le dénominateur est strictement positif, donc $f'(x)$ a le signe de $2x - 4$, qui s’annule en $2$ : négatif pour $x < 2$, positif pour $x > 2$.

  **Étape 3 : minimum.** $f(2) = \ln(4 - 8 + 5) = \ln 1 = 0$.

  **Conclusion.** $f$ est décroissante sur $\interof{-\infty}{2}$ et croissante sur $\interfo{2}{+\infty}$. Son minimum est $0$, atteint en $2$.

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

  Les limites du tableau sont calculées à la question 3.

  > **3. Démarche.** C’est une limite de composée : on calcule la limite de l’intérieur $u(x)$, puis celle de $\ln$ en ce point.

  **Étape 1 : limite de l’intérieur.** Pour $x \neq 0$, $u(x) = x^2\left(1 - \dfrac{4}{x} + \dfrac{5}{x^2}\right)$. La parenthèse tend vers $1$ et $x^2$ tend vers $+\infty$, en $+\infty$ comme en $-\infty$. Donc $u(x)$ tend vers $+\infty$.

  **Étape 2 : limite du logarithme.** $\lim\limits_{X \to +\infty} \ln X = +\infty$.

  **Conclusion.** Par composition, $\lim\limits_{x \to -\infty} f(x) = +\infty$ et $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  > **4. Démarche.** On compare deux logarithmes : ils sont égaux si et seulement si les nombres sont égaux. On obtient une équation du second degré.

  **Étape 1 : supprimer les logarithmes.**

  $$
  \begin{aligned}
  f(x) = \ln 2 &\iff x^2 - 4x + 5 = 2 \\
  &\iff x^2 - 4x + 3 = 0.
  \end{aligned}
  $$

  **Étape 2 : résolution.** $\Delta = (-4)^2 - 4 \times 3 = 4$, donc $x = \dfrac{4 - 2}{2} = 1$ ou $x = \dfrac{4 + 2}{2} = 3$.

  **Conclusion.** Les solutions sont $1$ et $3$. Il n’y a pas de condition à vérifier, car $f$ est définie sur $\R$. Elles sont symétriques par rapport à $2$, ce qui est cohérent avec le tableau.

  **À retenir.** Pour $f = \ln(u)$, la dérivée $\dfrac{u'}{u}$ a le signe de $u'$ quand $u > 0$ : $\ln(u)$ a les mêmes variations que $u$. Les limites se calculent par composition : d’abord la limite de $u$, puis celle de $\ln$.
---
