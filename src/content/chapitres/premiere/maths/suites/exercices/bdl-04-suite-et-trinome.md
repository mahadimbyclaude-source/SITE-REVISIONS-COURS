---
titre: Une suite définie par un trinôme
type: bordel
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - suites
  - second-degre
  - derivation
ordre: 4

enonce: |
  On considère la suite $(u_n)$ définie pour tout entier naturel $n$ par

  $$
  u_n = n^2 - 9n + 14.
  $$

  **Partie A. Signe et variations**

  1. Calculer $u_0$, $u_1$ et $u_2$.
  2. Déterminer les entiers naturels $n$ pour lesquels $u_n < 0$.
  3. Montrer que, pour tout $n \in \N$, $u_{n+1} - u_n = 2n - 8$. En déduire le sens de variation de la suite $(u_n)$, puis la plus petite valeur prise par $u_n$.
  4. On considère la fonction $f$ définie sur $\interfo{0}{+\infty}$ par $f(x) = x^2 - 9x + 14$, de sorte que $u_n = f(n)$.
     1. Calculer $f'(x)$ et dresser le tableau de variations de $f$.
     2. Expliquer pourquoi on retrouve le résultat de la question 3 pour $n \geq 5$. Pourquoi a-t-on $u_4 = u_5$ ?

  **Partie B. Une suite auxiliaire**

  Pour tout $n \in \N$, on pose $v_n = u_{n+1} - u_n$.

  5. Montrer que la suite $(v_n)$ est arithmétique. Préciser sa raison et son premier terme.
  6. Calculer $S = v_0 + v_1 + \cdots + v_{19}$ de deux façons : avec la formule de la somme des termes d’une suite arithmétique, puis en remarquant que $S = u_{20} - u_0$.

  **Partie C. Un seuil**

  7. Déterminer le plus petit entier $n$ tel que $u_n > 1\,000$.

indices:
  - |
    Le signe de $u_n$ est celui du trinôme $x^2 - 9x + 14$ : cherche ses racines. Pour le sens de variation, étudie le signe de $u_{n+1} - u_n$. Pour la somme $S$, écris les termes $u_1 - u_0$, $u_2 - u_1$, … : presque tout se simplifie.
  - |
    Les racines de $x^2 - 9x + 14$ sont $2$ et $7$. $u_{n+1} - u_n \geq 0 \iff n \geq 4$. $f'(x) = 2x - 9$ s’annule en $4,5$. Pour le seuil, résous $n^2 - 9n - 986 > 0$ : $\Delta = 4\,025$.

correction: |
  **Partie A**

  > **1. Démarche.** On remplace $n$ par $0$, $1$ puis $2$ dans la formule explicite.

  $u_0 = 14$, $u_1 = 1 - 9 + 14 = 6$ et $u_2 = 4 - 18 + 14 = 0$.

  > **2. Démarche.** $u_n$ est la valeur en $n$ du trinôme $x^2 - 9x + 14$ : on cherche ses racines, on dresse son tableau de signes, puis on ne garde que les entiers naturels.

  $\Delta = 81 - 56 = 25$, et $\sqrt{25} = 5$ : les racines sont $\dfrac{9 - 5}{2} = 2$ et $\dfrac{9 + 5}{2} = 7$, donc $x^2 - 9x + 14 = (x - 2)(x - 7)$.

  Comme $a = 1 > 0$, le trinôme est strictement négatif entre ses racines :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & 0 & & 2 & & 7 & & +\infty \\
  \hline
  x^2 - 9x + 14 & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  $u_n < 0 \iff 2 < n < 7$, c’est-à-dire $n \in \{3, 4, 5, 6\}$.

  > **3. Démarche.** On calcule $u_{n+1}$ en remplaçant $n$ par $n + 1$ (avec des parenthèses), on soustrait $u_n$, puis on étudie le signe du résultat.

  $$
  u_{n+1} - u_n = (n + 1)^2 - 9(n + 1) + 14 - \left(n^2 - 9n + 14\right) = n^2 + 2n + 1 - 9n - 9 + 14 - n^2 + 9n - 14 = 2n - 8.
  $$

  - Si $n \leq 3$, $2n - 8 < 0$ : $u_{n+1} < u_n$.
  - Si $n = 4$, $2n - 8 = 0$ : $u_5 = u_4$.
  - Si $n \geq 5$, $2n - 8 > 0$ : $u_{n+1} > u_n$.

  La suite est décroissante jusqu’au rang $4$, puis croissante à partir du rang $4$ :

  $$
  u_0 > u_1 > u_2 > u_3 > u_4 = u_5 < u_6 < u_7 < \cdots
  $$

  La plus petite valeur prise par $u_n$ est $u_4 = u_5 = 16 - 36 + 14 = -6$.

  > **4.a. Démarche.** On dérive terme à terme, puis le signe de $f'(x)$ donne les variations de $f$.

  $f'(x) = 2x - 9$, qui s’annule en $x = 4,5$, est négatif avant et positif après. Le minimum vaut $f(4,5) = 20,25 - 40,5 + 14 = -6,25$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 4,5 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & 14 & & & & \\
  f & & \searrow & & \nearrow & \\
   & & & -6,25 & & \\
  \hline
  \end{array}
  $$

  > **4.b. Démarche.** Si $f$ est croissante sur un intervalle $\interfo{k}{+\infty}$, alors la suite $u_n = f(n)$ est croissante à partir du rang $k$. Pour $u_4 = u_5$, on utilise la symétrie de la parabole.

  $f$ est strictement croissante sur $\interfo{4,5}{+\infty}$, qui contient tous les entiers $n \geq 5$ : donc $u_5 < u_6 < u_7 < \cdots$, comme à la question 3.

  La parabole est symétrique par rapport à la droite d’équation $x = 4,5$. Les entiers $4$ et $5$ sont à égale distance de $4,5$, donc $f(4) = f(5)$, c’est-à-dire $u_4 = u_5$.

  *Attention :* le minimum de $f$ ($-6,25$, atteint en $4,5$) n’est pas une valeur de la suite, car $4,5$ n’est pas un entier.

  **Partie B**

  > **5. Démarche.** On a déjà calculé $v_n = u_{n+1} - u_n = 2n - 8$. Une suite est arithmétique si $v_{n+1} - v_n$ est constant.

  $v_{n+1} - v_n = 2(n + 1) - 8 - (2n - 8) = 2$. La suite $(v_n)$ est arithmétique de raison $2$ et de premier terme $v_0 = -8$.

  > **6. Démarche.** Première méthode : (nombre de termes) $\times \dfrac{\text{premier} + \text{dernier}}{2}$, en comptant bien les termes (de $v_0$ à $v_{19}$, il y en a $20$). Seconde méthode : on écrit la somme en remplaçant chaque $v_k$ par $u_{k+1} - u_k$, et les termes intermédiaires s’annulent deux à deux.

  Avec $v_{19} = 38 - 8 = 30$ :

  $$
  S = 20 \times \frac{v_0 + v_{19}}{2} = 20 \times \frac{-8 + 30}{2} = 220.
  $$

  Autre méthode :

  $$
  S = (u_1 - u_0) + (u_2 - u_1) + \cdots + (u_{20} - u_{19}) = u_{20} - u_0.
  $$

  Or $u_{20} = 400 - 180 + 14 = 234$ et $u_0 = 14$, donc $S = 234 - 14 = 220$. Les deux méthodes donnent le même résultat.

  **Partie C**

  > **7. Démarche.** On traduit la condition par une inéquation du second degré en $n$, on la résout avec le discriminant, puis on cherche le premier entier qui convient. On vérifie en calculant deux termes.

  $u_n > 1\,000 \iff n^2 - 9n + 14 > 1\,000 \iff n^2 - 9n - 986 > 0$.

  $\Delta = 81 + 4 \times 986 = 4\,025$, et $\sqrt{4\,025} \approx 63,44$. Les racines sont

  $$
  n_1 = \frac{9 - \sqrt{4\,025}}{2} \approx -27,22
  \qquad\text{et}\qquad
  n_2 = \frac{9 + \sqrt{4\,025}}{2} \approx 36,22.
  $$

  Le trinôme est positif à l’extérieur de ses racines. Pour $n$ entier naturel, la condition est donc $n > n_2$, soit $n \geq 37$.

  *Vérification :* $u_{36} = 1\,296 - 324 + 14 = 986 \leq 1\,000$ et $u_{37} = 1\,369 - 333 + 14 = 1\,050 > 1\,000$. Le plus petit entier cherché est $37$.

  **À retenir.** Une suite définie par $u_n = f(n)$ hérite des propriétés de la fonction $f$ : signe (racines du trinôme), variations (signe de $f'$, ou de $u_{n+1} - u_n$), seuil (inéquation du second degré). Mais la suite ne prend que les valeurs aux **entiers** : son minimum n’est pas forcément celui de $f$. Enfin, une somme de différences $u_{k+1} - u_k$ se simplifie en « dernier moins premier ».
---
