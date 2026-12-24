---
titre: Reconnaître et écrire une fonction composée
type: application
notion: Composée de fonctions
difficulte: Facile
ordre: 1

enonce: |
  1. Pour chacune des fonctions suivantes, donner deux fonctions $u$ et $v$ telles que $f = v \circ u$.
     1. $f(x) = (2x - 5)^3$ sur $\R$.
     2. $g(x) = \sqrt{1 - x}$ sur $\interof{-\infty}{1}$.
     3. $h(x) = \mathrm{e}^{\frac{1}{x}}$ sur $\interoo{0}{+\infty}$.
     4. $k(x) = \dfrac{1}{x^2 + 4}$ sur $\R$.
  2. Soit $u$ et $v$ les fonctions définies sur $\R$ par $u(x) = x^2$ et $v(x) = x + 3$.
     1. Donner l’expression de $(v \circ u)(x)$ et celle de $(u \circ v)(x)$.
     2. Calculer $(v \circ u)(1)$ et $(u \circ v)(1)$. Que remarque-t-on ?
     3. Résoudre l’équation $(v \circ u)(x) = (u \circ v)(x)$.
  3. Soit $u(x) = 2x - 1$ et $v(x) = \dfrac{1}{x}$. Sur quel ensemble la fonction $v \circ u$ est-elle définie ? Donner son expression.

indices:
  - |
    Demande-toi quel calcul on fait **en premier** quand on calcule $f(x)$ : c’est la fonction $u$. La fonction $v$ est ce qu’on applique ensuite au résultat.
  - |
    $(v \circ u)(x) = v\big(u(x)\big)$ : on remplace $x$ par $u(x)$ dans l’expression de $v$. Pour la question 3, il faut que $u(x)$ soit dans l’ensemble de définition de $v$.

correction: |
  > **1. Démarche.** On se demande : « si je calcule $f(x)$ à la calculatrice, quelle opération est-ce que je fais en premier ? » C’est $u$. La dernière opération donne $v$.

  - **1.a.** $f(x) = (2x - 5)^3$ : on calcule d’abord $2x - 5$, puis on met au cube. Donc $u(x) = 2x - 5$ et $v(X) = X^3$.
  - **1.b.** $g(x) = \sqrt{1 - x}$ : on calcule $1 - x$, puis la racine carrée. Donc $u(x) = 1 - x$ et $v(X) = \sqrt{X}$. Pour $x \leq 1$, on a bien $u(x) \geq 0$.
  - **1.c.** $h(x) = \mathrm{e}^{\frac{1}{x}}$ : on calcule l’inverse, puis l’exponentielle. Donc $u(x) = \dfrac{1}{x}$ et $v(X) = \mathrm{e}^X$.
  - **1.d.** $k(x) = \dfrac{1}{x^2 + 4}$ : on calcule $x^2 + 4$, puis l’inverse. Donc $u(x) = x^2 + 4$ et $v(X) = \dfrac{1}{X}$. On a bien $u(x) \geq 4$, donc $u(x) \neq 0$.

  *Remarque :* il existe parfois d’autres décompositions correctes.

  > **2.a. Démarche.** $(v \circ u)(x) = v\big(u(x)\big)$ : on applique $u$ d’abord, $v$ ensuite. Pour $(u \circ v)(x)$, c’est l’inverse.

  $$
  \begin{aligned}
  (v \circ u)(x) &= v(x^2) \\
  &= x^2 + 3 \\
  (u \circ v)(x) &= u(x + 3) \\
  &= (x + 3)^2 \\
  &= x^2 + 6x + 9
  \end{aligned}
  $$

  > **2.b. Démarche.** On remplace $x$ par $1$ dans chaque expression.

  $$
  \begin{aligned}
  (v \circ u)(1) &= 1^2 + 3 = 4 \\
  (u \circ v)(1) &= (1 + 3)^2 = 16
  \end{aligned}
  $$

  **Conclusion.** Les résultats sont différents : l’ordre compte. En général, $v \circ u \neq u \circ v$.

  > **2.c. Démarche.** On égalise les deux expressions développées : les termes en $x^2$ se simplifient.

  $$
  \begin{aligned}
  & x^2 + 3 = x^2 + 6x + 9 \\
  \iff\ & 3 = 6x + 9 \\
  \iff\ & 6x = -6 \\
  \iff\ & x = -1.
  \end{aligned}
  $$

  *Vérification :* $(v \circ u)(-1) = 1 + 3 = 4$ et $(u \circ v)(-1) = 2^2 = 4$.

  **Conclusion.** L’unique solution est $-1$.

  > **3. Démarche.** Pour que $v\big(u(x)\big)$ existe, il faut que $u(x)$ soit dans l’ensemble de définition de $v$, c’est-à-dire $u(x) \neq 0$.

  **Étape 1 : condition.** $2x - 1 = 0 \iff x = \dfrac{1}{2}$ : cette valeur est interdite.

  **Étape 2 : expression.** Pour $x \neq \dfrac{1}{2}$, $(v \circ u)(x) = v(2x - 1) = \dfrac{1}{2x - 1}$.

  **Conclusion.** $v \circ u$ est définie sur $\interoo{-\infty}{\frac{1}{2}}$ et sur $\interoo{\frac{1}{2}}{+\infty}$.

  **À retenir.** Dans $v \circ u$, la fonction écrite **à droite** s’applique en premier. Savoir reconnaître $u$ est indispensable pour dériver ensuite.
---
