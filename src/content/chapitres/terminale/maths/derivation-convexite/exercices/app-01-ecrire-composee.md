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
  **1.** On donne une décomposition possible ; il en existe parfois d’autres.

  1. $u(x) = 2x - 5$ et $v(X) = X^3$.
  2. $u(x) = 1 - x$ et $v(X) = \sqrt{X}$. Pour $x \leq 1$, on a bien $u(x) \geq 0$.
  3. $u(x) = \dfrac{1}{x}$ et $v(X) = \mathrm{e}^X$.
  4. $u(x) = x^2 + 4$ et $v(X) = \dfrac{1}{X}$. On a bien $u(x) \geq 4 > 0$, donc $u(x) \neq 0$.

  **2.a.** $(v \circ u)(x) = v(x^2) = x^2 + 3$ et $(u \circ v)(x) = u(x + 3) = (x + 3)^2 = x^2 + 6x + 9$.

  **2.b.** $(v \circ u)(1) = 1 + 3 = 4$ et $(u \circ v)(1) = 4^2 = 16$. Les deux résultats sont différents : en général, $v \circ u \neq u \circ v$.

  **2.c.** $x^2 + 3 = x^2 + 6x + 9 \iff 6x = -6 \iff x = -1$. Vérification : $(v \circ u)(-1) = 4$ et $(u \circ v)(-1) = 2^2 = 4$.

  **3.** La fonction $v$ est définie pour $X \neq 0$, donc $v \circ u$ est définie lorsque $2x - 1 \neq 0$, c’est-à-dire $x \neq \dfrac{1}{2}$. Elle est définie sur $\interoo{-\infty}{\frac{1}{2}}$ et sur $\interoo{\frac{1}{2}}{+\infty}$, avec $(v \circ u)(x) = \dfrac{1}{2x - 1}$.
---
