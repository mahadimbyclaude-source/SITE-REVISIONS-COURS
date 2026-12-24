---
titre: Une suite définie par un trinôme
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - suites
  - second-degre
  - derivation
ordre: 4

enonce: |
  Soit $(u_n)$ la suite définie pour tout $n \in \N$ par $u_n = n^2 - 8n + 10$. On note $f$ la fonction définie sur $\R$ par $f(x) = x^2 - 8x + 10$.

  1. Calculer $u_0$, $u_1$, $u_2$ et $u_3$.
  2. Montrer que $u_{n+1} - u_n = 2n - 7$ pour tout $n \in \N$.
  3. En déduire les variations de $(u_n)$. La suite est-elle monotone ?
  4. Calculer $f'(x)$ puis retrouver, avec la fonction $f$, la valeur minimale de la suite.
  5. Existe-t-il un entier $n$ tel que $u_n = 0$ ?
  6. Déterminer les entiers $n$ tels que $u_n < 0$.
  7. Déterminer les entiers $n$ tels que $u_n \geq 10$.

indices:
  - |
    $u_n = f(n)$, donc on peut étudier la suite avec le signe de la différence $u_{n+1} - u_n$ et la fonction avec son sommet.
  - |
    Pour la question 5, résous $n^2 - 8n + 10 = 0$ avec $\Delta$ et regarde si les racines sont des entiers. Pour la question 7, $u_n \geq 10$ équivaut à $n^2 - 8n \geq 0$.
  - |
    Pour la question 6, le trinôme est négatif **entre** les racines $4 - \sqrt{6}$ et $4 + \sqrt{6}$. Encadre $\sqrt{6}$ entre $2$ et $3$ pour trouver les entiers concernés.

correction: |
  > **1. Démarche.** La formule est explicite : on remplace $n$ par $0$, $1$, $2$ et $3$.

  - $u_0 = 0 - 0 + 10 = 10$ ;
  - $u_1 = 1 - 8 + 10 = 3$ ;
  - $u_2 = 4 - 16 + 10 = -2$ ;
  - $u_3 = 9 - 24 + 10 = -5$.

  > **2. Démarche.** On écrit $u_{n+1}$ en remplaçant $n$ par $n + 1$, puis on soustrait $u_n$ entre parenthèses.

  **Étape 1 : $u_{n+1}$.**

  $$
  \begin{aligned}
  u_{n+1} &= (n + 1)^2 - 8(n + 1) + 10 \\
  &= n^2 + 2n + 1 - 8n - 8 + 10 \\
  &= n^2 - 6n + 3.
  \end{aligned}
  $$

  **Étape 2 : différence.**

  $$
  \begin{aligned}
  u_{n+1} - u_n &= n^2 - 6n + 3 - (n^2 - 8n + 10) \\
  &= n^2 - 6n + 3 - n^2 + 8n - 10 \\
  &= 2n - 7.
  \end{aligned}
  $$

  > **3. Démarche.** Le signe de $2n - 7$ donne les variations. Il dépend de $n$, qui est un entier.

  $2n - 7 > 0 \iff n > 3{,}5$. Comme $n$ est un entier :

  - pour $n \leq 3$, $u_{n+1} - u_n < 0$, donc $u_0 > u_1 > u_2 > u_3 > u_4$ ;
  - pour $n \geq 4$, $u_{n+1} - u_n > 0$, donc $u_4 < u_5 < u_6 < \cdots$

  **Conclusion.** La suite est strictement décroissante jusqu’au rang $4$, puis strictement croissante à partir du rang $4$. Elle n’est donc pas monotone.

  > **4. Démarche.** On étudie la fonction $f$ avec sa dérivée. Comme $u_n = f(n)$, on relie ensuite le minimum de $f$ à celui de la suite.

  **Étape 1 : dérivée et signe.** $f$ est dérivable sur $\R$ et $f'(x) = 2x - 8$. On a $2x - 8 > 0 \iff x > 4$.

  **Étape 2 : variations de $f$.** On calcule $f(4) = 16 - 32 + 10 = -6$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 4 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & & & & & \\
  f & & \searrow & & \nearrow & \\
   & & & -6 & & \\
  \hline
  \end{array}
  $$

  **Étape 3 : retour à la suite.** $f$ a pour minimum $-6$, atteint en $4$. Comme $4$ est un entier, cette valeur est aussi atteinte par la suite.

  **Conclusion.** La valeur minimale de la suite est $u_4 = f(4) = -6$.

  > **5. Démarche.** On résout $n^2 - 8n + 10 = 0$ dans $\R$, puis on regarde si l’une des solutions est un entier.

  **Étape 1 : racines.** $\Delta = (-8)^2 - 4 \times 1 \times 10 = 64 - 40 = 24 > 0$ et $\sqrt{24} = \sqrt{4 \times 6} = 2\sqrt{6}$. Donc

  $$
  \begin{aligned}
  x_1 &= \frac{8 - 2\sqrt{6}}{2} = 4 - \sqrt{6} \\
  x_2 &= \frac{8 + 2\sqrt{6}}{2} = 4 + \sqrt{6}
  \end{aligned}
  $$

  **Étape 2 : ce ne sont pas des entiers.** Comme $4 < 6 < 9$, on a $2 < \sqrt{6} < 3$. Donc

  $$
  1 < 4 - \sqrt{6} < 2,
  $$

  $$
  6 < 4 + \sqrt{6} < 7.
  $$

  Chaque racine est strictement comprise entre deux entiers consécutifs : aucune n’est un entier.

  **Conclusion.** Il n’existe aucun entier $n$ tel que $u_n = 0$.

  > **6. Démarche.** Le trinôme a deux racines, trouvées à la question 5. On utilise la règle du signe, puis on ne garde que les entiers.

  Le coefficient de $n^2$ est positif : le trinôme est strictement négatif **entre** ses racines, donc pour $4 - \sqrt{6} < n < 4 + \sqrt{6}$. D’après les encadrements précédents, le premier entier qui convient est $2$ et le dernier est $6$.

  **Conclusion.** $u_n < 0$ pour $n \in \{2\,;\,3\,;\,4\,;\,5\,;\,6\}$.

  *Vérification aux limites :* $u_1 = 3 > 0$, $u_2 = -2 < 0$, $u_6 = 36 - 48 + 10 = -2 < 0$ et $u_7 = 49 - 56 + 10 = 3 > 0$.

  > **7. Démarche.** On se ramène à une comparaison avec $0$. Il n’y a plus de constante : on factorise par $n$, sans calculer de discriminant.

  $$
  \begin{aligned}
  u_n \geq 10 &\iff n^2 - 8n + 10 \geq 10 \\
  &\iff n^2 - 8n \geq 0 \\
  &\iff n(n - 8) \geq 0.
  \end{aligned}
  $$

  Les racines sont $0$ et $8$, et le coefficient de $n^2$ est positif : le trinôme est positif ou nul pour $n \leq 0$ ou $n \geq 8$. Comme $n \in \N$, « $n \leq 0$ » signifie $n = 0$.

  **Conclusion.** $u_n \geq 10$ pour $n = 0$ et pour tous les entiers $n \geq 8$.

  **À retenir.** Pour une suite $u_n = f(n)$, on peut étudier la fonction $f$ sur $\interfo{0}{+\infty}$. Mais attention : $n$ ne prend que des valeurs entières. Le minimum de $f$ n’est celui de la suite que s’il est atteint en un entier.
---
