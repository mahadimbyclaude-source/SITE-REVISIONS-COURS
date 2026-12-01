---
titre: La suite de Fibonacci et le nombre d’or
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - suites
  - second-degre
ordre: 9

enonce: |
  La suite de Fibonacci $(F_n)$ est définie par $F_0 = 0$, $F_1 = 1$ et, pour tout $n \in \N$ :

  $$
  F_{n+2} = F_{n+1} + F_n.
  $$

  Chaque terme est donc la somme des deux termes qui le précèdent.

  1. Calculer les termes $F_2$ à $F_{10}$.
  2. La suite $(F_n)$ est-elle arithmétique ? géométrique ? Justifier.
  3. Compléter la fonction Python suivante pour qu’elle renvoie la liste $[F_0, F_1, \ldots, F_n]$, pour un entier $n \geq 1$.

     ```python
     def fibonacci(n):
         termes = [0, 1]
         for k in range(2, n + 1):
             termes.append(...)
         return termes
     ```

  4. Pour tout entier $n \geq 1$, on pose $q_n = \dfrac{F_{n+1}}{F_n}$. Calculer $q_1$, $q_2$, …, $q_9$ (arrondis à $10^{-4}$ si besoin). Que peut-on conjecturer ?
  5. On cherche les suites géométriques $(g_n)$ de premier terme $g_0 = 1$ et de raison $q \neq 0$ qui vérifient la même relation que la suite de Fibonacci : $g_{n+2} = g_{n+1} + g_n$ pour tout $n \in \N$.
     1. Montrer qu’une telle suite convient si et seulement si $q^2 = q + 1$.
     2. Résoudre cette équation. On note $\varphi$ sa solution positive, appelée **nombre d’or**. Donner une valeur approchée de $\varphi$ à $10^{-4}$ près et faire le lien avec la question 4.
  6. Montrer que, pour tout entier $n \geq 1$, $F_1 + F_2 + \cdots + F_n = F_{n+2} - 1$.

indices:
  - |
    Question 2 : pour prouver qu’une suite n’est **pas** arithmétique (ou géométrique), il suffit de trouver deux écarts (ou deux quotients) consécutifs différents. Question 3 : le nouveau terme est la somme des deux derniers termes de la liste.
  - |
    Question 5 : avec $g_n = q^n$, la relation s’écrit $q^{n+2} = q^{n+1} + q^n$. Factorise par $q^n$, qui n’est pas nul.
  - |
    Question 6 : la relation de récurrence donne $F_k = F_{k+2} - F_{k+1}$. Écris cette égalité pour $k = 1$, $2$, …, $n$ les unes sous les autres, puis additionne : presque tous les termes se simplifient.

correction: |
  > **1. Démarche.** La suite est définie par une récurrence « à deux termes » : pour calculer un terme, on additionne les deux précédents. On avance donc pas à pas.

  $F_2 = 1 + 0 = 1$, $F_3 = 1 + 1 = 2$, $F_4 = 2 + 1 = 3$, $F_5 = 3 + 2 = 5$, $F_6 = 5 + 3 = 8$, $F_7 = 8 + 5 = 13$, $F_8 = 13 + 8 = 21$, $F_9 = 21 + 13 = 34$ et $F_{10} = 34 + 21 = 55$.

  > **2. Démarche.** Pour montrer qu’une suite **n’est pas** arithmétique ou géométrique, un contre-exemple suffit : on calcule quelques écarts et quelques quotients entre termes consécutifs.

  $F_2 - F_1 = 0$ mais $F_3 - F_2 = 1$ : les écarts ne sont pas constants, donc la suite n’est pas arithmétique.

  $\dfrac{F_3}{F_2} = 2$ mais $\dfrac{F_4}{F_3} = 1,5$ : les quotients ne sont pas constants, donc la suite n’est pas géométrique. (On ne peut pas utiliser $F_0 = 0$ dans un quotient.)

  > **3. Démarche.** Au moment où l’on calcule $F_k$, la liste contient déjà $F_0$, …, $F_{k-1}$. Le terme $F_k$ est la somme des deux derniers éléments, qui sont aux positions $k - 1$ et $k - 2$.

  ```python
  def fibonacci(n):
      termes = [0, 1]
      for k in range(2, n + 1):
          termes.append(termes[k - 1] + termes[k - 2])
      return termes
  ```

  Par exemple, `fibonacci(6)` renvoie `[0, 1, 1, 2, 3, 5, 8]`.

  > **4. Démarche.** On calcule les quotients avec les termes de la question 1, et on observe leur évolution.

  | $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $q_n$ | $1$ | $2$ | $1,5$ | $1,6667$ | $1,6$ | $1,625$ | $1,6154$ | $1,6190$ | $1,6176$ |

  Les quotients oscillent, alternativement au-dessus et en dessous d’une valeur, de plus en plus près de $1,618$ environ. On conjecture que la suite $(q_n)$ se rapproche d’un nombre proche de $1,618$.

  > **5.a. Démarche.** On écrit la relation de Fibonacci avec $g_n = q^n$, puis on simplifie par $q^n$. Il faut traiter les deux sens du « si et seulement si ».

  La suite géométrique de premier terme $1$ et de raison $q$ s’écrit $g_n = q^n$. Elle vérifie la relation si et seulement si, pour tout $n \in \N$ :

  $$
  q^{n+2} = q^{n+1} + q^n \iff q^n\left(q^2 - q - 1\right) = 0.
  $$

  - Si la relation est vraie pour tout $n$, elle l’est pour $n = 0$ : $q^2 = q + 1$.
  - Réciproquement, si $q^2 = q + 1$, alors $q^n\left(q^2 - q - 1\right) = 0$ pour tout $n$, et la relation est vérifiée.

  La suite convient donc si et seulement si $q^2 = q + 1$.

  > **5.b. Démarche.** L’équation $q^2 - q - 1 = 0$ est du second degré : on calcule le discriminant.

  $\Delta = (-1)^2 - 4 \times 1 \times (-1) = 5 > 0$. L’équation a deux solutions : $\psi = \dfrac{1 - \sqrt{5}}{2} \approx -0,6180$ et $\varphi = \dfrac{1 + \sqrt{5}}{2} \approx 1,6180$.

  Elles sont toutes les deux non nulles, donc conviennent. La valeur de $\varphi$ correspond à la valeur dont semblent se rapprocher les quotients $q_n = \dfrac{F_{n+1}}{F_n}$ de la question 4 : pour $n$ grand, la suite de Fibonacci se comporte presque comme une suite géométrique de raison $\varphi$.

  > **6. Démarche.** On ne connaît pas de formule de somme pour cette suite. L’astuce est d’écrire chaque terme comme une **différence** de deux termes, grâce à la relation de récurrence : en additionnant, les termes intermédiaires se compensent.

  La relation $F_{k+2} = F_{k+1} + F_k$ donne $F_k = F_{k+2} - F_{k+1}$ pour tout $k$. On l’écrit pour $k = 1$, $2$, …, $n$ :

  $$
  \begin{aligned}
  F_1 &= F_3 - F_2 \\
  F_2 &= F_4 - F_3 \\
  &\;\;\vdots \\
  F_{n-1} &= F_{n+1} - F_n \\
  F_n &= F_{n+2} - F_{n+1}
  \end{aligned}
  $$

  En additionnant ces égalités membre à membre, chaque terme $F_3$, $F_4$, …, $F_{n+1}$ apparaît une fois avec le signe $+$ et une fois avec le signe $-$ : il se simplifie. Il ne reste que $-F_2$ et $F_{n+2}$ :

  $$
  F_1 + F_2 + \cdots + F_n = F_{n+2} - F_2 = F_{n+2} - 1.
  $$

  Vérification pour $n = 5$ : $1 + 1 + 2 + 3 + 5 = 12$ et $F_7 - 1 = 13 - 1 = 12$.

  **À retenir.** Pour prouver qu’une suite n’est pas arithmétique ou géométrique, un contre-exemple suffit. Chercher une suite géométrique qui vérifie une relation de récurrence mène à une équation sur la raison $q$, ici du second degré. Pour une somme sans formule, on peut écrire chaque terme comme une différence et laisser les termes se simplifier.
---
