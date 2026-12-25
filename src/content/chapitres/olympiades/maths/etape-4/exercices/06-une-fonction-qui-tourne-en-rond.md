---
titre: Une fonction qui tourne en rond
type: olympiade
theme: Suites
difficulte: Difficile
duree_estimee: 40
ordre: 6
enonce: |
  Soit $f$ la fonction définie pour $x \neq 1$ par $f(x) = \dfrac{1}{1 - x}$. La suite $(u_n)$ est définie par $u_0 = 2\,027$ et $u_{n + 1} = f(u_n)$ pour tout $n \in \N$.

  1. Calculer $f(2)$, puis l’image du résultat, puis encore l’image du résultat. Que remarque-t-on ?
  2. Soit $x$ un réel différent de $0$ et de $1$. Montrer que $f(f(x)) = \dfrac{x - 1}{x}$, puis que $f(f(f(x))) = x$.
  3. Calculer $u_{2027}$.
  4. Calculer le produit $u_0 \times u_1 \times u_2 \times \cdots \times u_{2027}$.
  5. Trouver la fonction $g$, définie pour $x$ différent de $0$ et de $1$, telle que, pour tout $x$ de cet ensemble, $g(x) + g(f(x)) = x$.
indices:
  - |
    Piste générale : la question 2 dit qu’au bout de trois fois, on revient au point de départ. Pour les questions 3 et 4, range donc les termes par paquets de $3$.
  - |
    Plus précis : pour la question 4, calcule d’abord $u_0 \times u_1 \times u_2$. Pour la question 5, écris l’égalité avec $x$, puis avec $f(x)$, puis avec $f(f(x))$ : tu obtiens trois équations dont les inconnues sont $g(x)$, $g(f(x))$ et $g(f(f(x)))$.
correction: |
  > **1. Démarche.** On applique la fonction trois fois de suite.

  - $f(2) = \dfrac{1}{1 - 2} = -1$
  - $f(-1) = \dfrac{1}{1 + 1} = \dfrac{1}{2}$
  - $f\left(\dfrac{1}{2}\right) = \dfrac{1}{1 - \frac{1}{2}} = 2$

  **Conclusion.** Au bout de trois fois, on est revenu à $2$.

  > **2. Démarche.** On remplace $x$ par $f(x)$ dans la formule, puis on simplifie les fractions.

  **Étape 1 : deux fois.** On calcule d’abord le dénominateur :

  $$
  \begin{aligned}
  1 - f(x) &= 1 - \frac{1}{1 - x} \\
  &= \frac{1 - x - 1}{1 - x} \\
  &= \frac{-x}{1 - x}
  \end{aligned}
  $$

  Comme $x \neq 0$, ce nombre n’est pas nul, et on peut prendre son inverse :

  $$
  \begin{aligned}
  f(f(x)) &= \frac{1 - x}{-x} \\
  &= \frac{x - 1}{x}
  \end{aligned}
  $$

  **Étape 2 : trois fois.** On calcule encore le dénominateur :

  $$
  \begin{aligned}
  1 - \frac{x - 1}{x} &= \frac{x - (x - 1)}{x} \\
  &= \frac{1}{x}
  \end{aligned}
  $$

  L’inverse de $\dfrac{1}{x}$ est $x$.

  **Conclusion.** $f(f(x)) = \dfrac{x - 1}{x}$ et $f(f(f(x))) = x$.

  > **3. Démarche.** La suite se répète tous les trois termes. On divise l’indice $2\,027$ par $3$.

  **Étape 1 : la répétition.** D’après la question 2, $u_3 = u_0$, $u_4 = u_1$, et ainsi de suite.

  **Étape 2 : la division.** $2\,027 = 3 \times 675 + 2$, donc $u_{2027} = u_2$.

  **Étape 3 : le calcul.** $u_2 = f(f(u_0))$ :

  $$
  \begin{aligned}
  u_2 &= \frac{2\,027 - 1}{2\,027} \\
  &= \frac{2\,026}{2\,027}
  \end{aligned}
  $$

  **Conclusion.** $u_{2027} = \dfrac{2\,026}{2\,027}$.

  > **4. Démarche.** On calcule le produit de trois termes consécutifs, puis on compte les paquets.

  **Étape 1 : un paquet.** Avec $x = u_0$ :

  $$
  \begin{aligned}
  u_0 \times u_1 \times u_2 &= x \times \frac{1}{1 - x} \times \frac{x - 1}{x} \\
  &= \frac{x - 1}{1 - x} \\
  &= -1
  \end{aligned}
  $$

  **Étape 2 : le nombre de paquets.** De $u_0$ à $u_{2027}$, il y a $2\,028$ termes, et $2\,028 = 3 \times 676$. Il y a donc $676$ paquets, qui valent tous $-1$.

  **Étape 3 : le produit.** $(-1)^{676} = 1$, car $676$ est pair.

  **Conclusion.** Le produit vaut $1$.

  > **5. Démarche.** On écrit l’égalité pour $x$, pour $f(x)$ et pour $f(f(x))$. Comme $f(f(f(x))) = x$, on obtient seulement trois inconnues.

  **Étape 1 : le système.** On note $a = g(x)$, $b = g(f(x))$ et $c = g(f(f(x)))$ :

  $$
  \begin{cases}
  a + b = x \\
  b + c = f(x) \\
  c + a = f(f(x))
  \end{cases}
  $$

  **Étape 2 : isoler $a$.** On additionne la première et la troisième équation, puis on soustrait la deuxième :

  $$
  \begin{aligned}
  2a &= x + f(f(x)) - f(x) \\
  &= x + \frac{x - 1}{x} - \frac{1}{1 - x}
  \end{aligned}
  $$

  **Étape 3 : vérifier.** Posons $g(x) = \dfrac{1}{2}\left(x + f(f(x)) - f(x)\right)$. En remplaçant $x$ par $f(x)$, on obtient $g(f(x)) = \dfrac{1}{2}\left(f(x) + x - f(f(x))\right)$. Dans la somme $g(x) + g(f(x))$, les termes en $f(x)$ et en $f(f(x))$ s’annulent, et il reste $\dfrac{1}{2}(x + x) = x$.

  **Conclusion.** Il y a une seule fonction qui convient :

  $$
  g(x) = \frac{1}{2}\left(x + \frac{x - 1}{x} - \frac{1}{1 - x}\right).
  $$

  **À retenir.** Quand une transformation revient au départ après $3$ étapes, on range tout par paquets de $3$. Et si une fonction inconnue apparaît en $x$ et en $f(x)$, on remplace $x$ par $f(x)$ autant de fois qu’il le faut pour obtenir un système.
---
