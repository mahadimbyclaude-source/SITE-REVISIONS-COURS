---
titre: Boules numérotées, jeu arithmétique ou jeu géométrique
type: bordel
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - variables-aleatoires
  - suites
  - second-degre
ordre: 5

enonce: |
  Une urne contient $n$ boules indiscernables au toucher, numérotées de $1$ à $n$, où $n$ est un entier supérieur ou égal à $2$. Un joueur paie $10$ euros, tire une boule au hasard et note son numéro $X$. Deux versions du jeu sont proposées.

  - **Jeu A** : le joueur reçoit $X$ euros.
  - **Jeu B** : le joueur reçoit $1$ centime avec la boule $1$, $2$ centimes avec la boule $2$, $4$ centimes avec la boule $3$, et ainsi de suite en doublant à chaque numéro. On note $Y$ la somme reçue, en centimes.

  **Partie A. Avec dix boules**

  Dans cette partie, $n = 10$.

  1. Donner la loi de $X$ et calculer $E(X)$. Le jeu A est-il favorable au joueur ?
  2. Quelle somme le joueur reçoit-il au jeu B s’il tire la boule $10$ ? Calculer $E(Y)$. Le jeu B est-il favorable au joueur ?

  **Partie B. Avec $n$ boules**

  3. Montrer que $E(X) = \dfrac{n + 1}{2}$. À partir de combien de boules le jeu A est-il favorable au joueur ?
  4. Le jeu B.
     1. Justifier que la boule numéro $k$ rapporte $2^{k-1}$ centimes.
     2. Montrer que $E(Y) = \dfrac{2^n - 1}{n}$.
  5. Pour tout entier $n \geq 1$, on pose $e_n = \dfrac{2^n - 1}{n}$. Compléter le programme Python suivant pour qu’il affiche le plus petit entier $n$ pour lequel le jeu B est favorable au joueur, puis donner la valeur affichée.

     ```python
     n = 1
     e = 1
     while ...:
         n = n + 1
         e = ...
     print(n)
     ```

  6. Montrer que, pour tout entier $n \geq 1$, $e_{n+1} - e_n = \dfrac{(n - 1)\,2^n + 1}{n(n + 1)}$. En déduire que le jeu B reste favorable au joueur pour tout nombre de boules supérieur ou égal à la valeur trouvée à la question 5.

  **Partie C. Le risque du jeu A**

  On admet que, pour tout entier $n \geq 1$, $1^2 + 2^2 + \cdots + n^2 = \dfrac{n(n + 1)(2n + 1)}{6}$.

  7. Variance du jeu A.
     1. Montrer que $V(X) = \dfrac{n^2 - 1}{12}$.
     2. On note $G_A = X - 10$ le gain algébrique du joueur au jeu A. Justifier que $\sigma(G_A) = \sigma(X)$.
     3. Pour quelles valeurs de $n$ l’écart-type de $G_A$ est-il inférieur ou égal à $5$ euros ? Un joueur prudent peut-il trouver un jeu A à la fois favorable et d’écart-type inférieur ou égal à $5$ euros ?

indices:
  - |
    Les boules sont équiprobables : chaque espérance est une moyenne simple, donc une **somme de termes** divisée par $n$. Au jeu A, les sommes reçues forment une suite arithmétique ; au jeu B, une suite géométrique. Attention aux unités : $10$ euros font $1\,000$ centimes.
  - |
    $1 + 2 + \cdots + n = \dfrac{n(n + 1)}{2}$ et $1 + 2 + \cdots + 2^{n-1} = \dfrac{1 - 2^n}{1 - 2}$. Dans la boucle, on continue tant que `e <= 1000`. Question 7.a : $V(X) = E\left(X^2\right) - E(X)^2$ ; factorise par $n + 1$. Question 7.c : $\sigma \leq 5 \iff V \leq 25$.

correction: |
  **Partie A**

  > **1. Démarche.** La boule est tirée au hasard : chaque numéro a la même probabilité $\dfrac{1}{10}$. Le gain algébrique est $X - 10$, donc le jeu est favorable au joueur si $E(X - 10) > 0$, c’est-à-dire si $E(X) > 10$.

  $X$ prend les valeurs $1$, $2$, …, $10$, chacune avec la probabilité $\dfrac{1}{10}$.

  $$
  E(X) = \frac{1 + 2 + \cdots + 10}{10} = \frac{55}{10} = 5,5.
  $$

  Le gain moyen vaut $E(X - 10) = E(X) - 10 = -4,5$ euros : le jeu A est défavorable au joueur.

  > **2. Démarche.** Les sommes reçues doublent à chaque numéro. L’espérance est la moyenne des $10$ sommes, toutes équiprobables : on additionne des puissances de $2$ avec la formule de la somme géométrique.

  Avec la boule $10$, le joueur reçoit $2^9 = 512$ centimes, soit $5,12$ euros.

  $$
  E(Y) = \frac{1 + 2 + 2^2 + \cdots + 2^9}{10} = \frac{1}{10} \times \frac{1 - 2^{10}}{1 - 2} = \frac{1\,023}{10} = 102,3.
  $$

  Le joueur reçoit en moyenne $102,3$ centimes, environ $1,02$ euro, pour une mise de $1\,000$ centimes : le jeu B est très défavorable.

  **Partie B**

  > **3. Démarche.** Même raisonnement qu’en partie A, avec la formule $1 + 2 + \cdots + n = \dfrac{n(n + 1)}{2}$. Puis on résout $E(X) > 10$.

  $$
  E(X) = \frac{1}{n}(1 + 2 + \cdots + n) = \frac{1}{n} \times \frac{n(n + 1)}{2} = \frac{n + 1}{2}.
  $$

  Le jeu A est favorable si $\dfrac{n + 1}{2} > 10 \iff n + 1 > 20 \iff n > 19$ : il faut au moins $20$ boules.

  > **4.a. Démarche.** On traduit « en doublant à chaque numéro » par une suite géométrique de raison $2$, puis on utilise la formule explicite.

  Notons $y_k$ la somme reçue avec la boule $k$. On a $y_1 = 1$ et $y_{k+1} = 2\,y_k$ : la suite $(y_k)$ est géométrique de raison $2$ et de premier terme $y_1 = 1$. Donc $y_k = y_1 \times 2^{k-1} = 2^{k-1}$.

  > **4.b. Démarche.** Chaque boule a la probabilité $\dfrac{1}{n}$. On additionne les $n$ termes $2^0$, $2^1$, …, $2^{n-1}$ avec la formule de la somme géométrique.

  $$
  E(Y) = \frac{1}{n}\left(1 + 2 + \cdots + 2^{n-1}\right) = \frac{1}{n} \times \frac{1 - 2^n}{1 - 2} = \frac{2^n - 1}{n}.
  $$

  *Vérification :* pour $n = 10$, on retrouve $\dfrac{1\,023}{10}$.

  > **5. Démarche.** Le jeu B est favorable si $E(Y) > 1\,000$ (en centimes). La boucle `while` tourne tant que la condition cherchée n’est **pas** atteinte, donc tant que $e_n \leq 1\,000$. À chaque tour, on augmente $n$ de $1$ et on recalcule $e_n$ avec la formule explicite.

  ```python
  n = 1
  e = 1
  while e <= 1000:
      n = n + 1
      e = (2**n - 1) / n
  print(n)
  ```

  Au départ, $e = e_1 = \dfrac{2 - 1}{1} = 1$. Pour trouver la valeur affichée, on calcule les termes à la calculatrice :

  | $n$ | $12$ | $13$ | $14$ |
  | --- | --- | --- | --- |
  | $e_n$ (arrondi) | $341,25$ | $630,08$ | $1\,170,21$ |

  On a $e_{13} \leq 1\,000$ et $e_{14} > 1\,000$ : le programme affiche $14$. Avec $14$ boules, le joueur reçoit en moyenne environ $11,70$ euros pour $10$ euros misés.

  > **6. Démarche.** On étudie le sens de variation de la suite $(e_n)$ : on calcule $e_{n+1} - e_n$ en réduisant au même dénominateur, puis on étudie le signe du résultat. Si la suite est croissante, une fois le seuil dépassé, il le reste.

  $$
  e_{n+1} - e_n = \frac{2^{n+1} - 1}{n + 1} - \frac{2^n - 1}{n} = \frac{n\left(2^{n+1} - 1\right) - (n + 1)\left(2^n - 1\right)}{n(n + 1)}.
  $$

  Au numérateur, avec $2^{n+1} = 2 \times 2^n$ :

  $$
  2n \times 2^n - n - \left(n \times 2^n - n + 2^n - 1\right) = n \times 2^n - 2^n + 1 = (n - 1)\,2^n + 1.
  $$

  Pour $n \geq 1$, on a $n - 1 \geq 0$ et $2^n > 0$, donc le numérateur est supérieur ou égal à $1$ ; le dénominateur $n(n + 1)$ est strictement positif. Ainsi $e_{n+1} - e_n > 0$ : la suite $(e_n)$ est strictement croissante.

  Pour tout $n \geq 14$, on a donc $e_n \geq e_{14} > 1\,000$ : le jeu B est favorable dès $14$ boules, et le reste avec plus de boules.

  **Partie C**

  > **7.a. Démarche.** On utilise la formule de König-Huygens $V(X) = E\left(X^2\right) - E(X)^2$. Comme les boules sont équiprobables, $E\left(X^2\right)$ est la moyenne des carrés $1^2$, …, $n^2$, calculée avec la formule admise. On factorise ensuite par $n + 1$.

  $$
  E\left(X^2\right) = \frac{1}{n}\left(1^2 + \cdots + n^2\right) = \frac{(n + 1)(2n + 1)}{6}.
  $$

  $$
  V(X) = \frac{(n + 1)(2n + 1)}{6} - \frac{(n + 1)^2}{4} = (n + 1) \times \frac{2(2n + 1) - 3(n + 1)}{12} = \frac{(n + 1)(n - 1)}{12} = \frac{n^2 - 1}{12}.
  $$

  *Vérification :* pour $n = 10$, $V(X) = \dfrac{99}{12} = 8,25$.

  > **7.b. Démarche.** On applique la propriété de la transformation affine : $\sigma(aX + b) = |a|\,\sigma(X)$.

  $G_A = 1 \times X - 10$, donc $\sigma(G_A) = |1| \times \sigma(X) = \sigma(X)$. Retirer la mise décale toutes les valeurs, sans changer leur dispersion.

  > **7.c. Démarche.** Un écart-type et le nombre $5$ sont positifs, donc $\sigma \leq 5 \iff \sigma^2 \leq 25$, c’est-à-dire $V \leq 25$. On obtient une inéquation du second degré en $n$, puis on compare avec la question 3.

  $$
  \sigma(G_A) \leq 5 \iff \frac{n^2 - 1}{12} \leq 25 \iff n^2 - 301 \leq 0.
  $$

  Le trinôme $n^2 - 301 = \left(n - \sqrt{301}\right)\left(n + \sqrt{301}\right)$ est négatif ou nul entre ses racines $-\sqrt{301}$ et $\sqrt{301} \approx 17,35$. Pour un entier $n \geq 2$, la condition est donc $n \leq 17$.

  *Vérification :* pour $n = 17$, $V(X) = \dfrac{288}{12} = 24 \leq 25$ ; pour $n = 18$, $V(X) = \dfrac{323}{12} \approx 26,9 > 25$.

  Le jeu A est favorable seulement pour $n \geq 20$, et son écart-type ne dépasse pas $5$ euros seulement pour $n \leq 17$ : c’est **impossible**. Un jeu A favorable au joueur est forcément risqué.

  **À retenir.** Avec des issues équiprobables, une espérance est une moyenne simple, donc une **somme de termes** : les formules de somme des suites arithmétiques et géométriques deviennent des outils de probabilités. La croissance géométrique finit par écraser la croissance arithmétique : le jeu B démarre à $1$ centime, mais devient favorable avant le jeu A. Enfin, pour affirmer qu’un seuil reste dépassé pour tous les rangs suivants, il faut montrer que la suite est **croissante**.
---
