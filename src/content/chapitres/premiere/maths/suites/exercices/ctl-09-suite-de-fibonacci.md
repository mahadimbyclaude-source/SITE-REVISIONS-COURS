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

  | Terme | Calcul | Valeur |
  | --- | --- | --- |
  | $F_2$ | $F_1 + F_0 = 1 + 0$ | $1$ |
  | $F_3$ | $F_2 + F_1 = 1 + 1$ | $2$ |
  | $F_4$ | $F_3 + F_2 = 2 + 1$ | $3$ |
  | $F_5$ | $F_4 + F_3 = 3 + 2$ | $5$ |
  | $F_6$ | $F_5 + F_4 = 5 + 3$ | $8$ |
  | $F_7$ | $F_6 + F_5 = 8 + 5$ | $13$ |
  | $F_8$ | $F_7 + F_6 = 13 + 8$ | $21$ |
  | $F_9$ | $F_8 + F_7 = 21 + 13$ | $34$ |
  | $F_{10}$ | $F_9 + F_8 = 34 + 21$ | $55$ |

  > **2. Démarche.** Pour montrer qu’une suite **n’est pas** arithmétique ou géométrique, un contre-exemple suffit : on calcule quelques écarts et quelques quotients entre termes consécutifs.

  **Étape 1 : arithmétique ?** On calcule deux écarts entre termes consécutifs :

  $$
  F_2 - F_1 = 1 - 1 = 0
  $$

  et

  $$
  F_3 - F_2 = 2 - 1 = 1.
  $$

  Les écarts ne sont pas constants.

  **Étape 2 : géométrique ?** On calcule deux quotients de termes consécutifs. On ne part pas de $F_0$, car $F_0 = 0$ et on ne peut pas diviser par $0$ :

  $$
  \frac{F_3}{F_2} = \frac{2}{1} = 2
  \qquad\text{et}\qquad
  \frac{F_4}{F_3} = \frac{3}{2} = 1{,}5.
  $$

  Les quotients ne sont pas constants.

  **Conclusion.** La suite $(F_n)$ n’est ni arithmétique, ni géométrique.

  > **3. Démarche.** Au moment où l’on calcule $F_k$, la liste contient déjà $F_0$, …, $F_{k-1}$. Le terme $F_k$ est la somme des deux derniers éléments, qui sont aux positions $k - 1$ et $k - 2$.

  Au tour où `k` vaut $k$, la liste `termes` contient $F_0$, …, $F_{k-1}$. L’élément de position $k - 1$ est $F_{k-1}$ et celui de position $k - 2$ est $F_{k-2}$ : on ajoute leur somme à la fin de la liste.

  ```python
  def fibonacci(n):
      termes = [0, 1]
      for k in range(2, n + 1):
          termes.append(termes[k - 1] + termes[k - 2])
      return termes
  ```

  La boucle va jusqu’à `k = n`, donc le dernier terme ajouté est bien $F_n$.

  *Exemple :* `fibonacci(6)` renvoie `[0, 1, 1, 2, 3, 5, 8]`.

  > **4. Démarche.** On calcule les quotients avec les termes de la question 1, et on observe leur évolution.

  **Étape 1 : calculs.** Par exemple, $q_4 = \dfrac{F_5}{F_4} = \dfrac{5}{3} \approx 1{,}6667$.

  | $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $q_n$ | $1$ | $2$ | $1{,}5$ | $1{,}6667$ | $1{,}6$ | $1{,}625$ | $1{,}6154$ | $1{,}6190$ | $1{,}6176$ |

  **Étape 2 : observation.** Les quotients passent alternativement au-dessus et en dessous d’une même valeur, en s’en rapprochant de plus en plus.

  **Conclusion.** On conjecture que la suite $(q_n)$ se rapproche d’un nombre proche de $1{,}618$.

  > **5.a. Démarche.** On écrit la relation de Fibonacci avec $g_n = q^n$, puis on simplifie par $q^n$. Il faut traiter les deux sens du « si et seulement si ».

  **Étape 1 : traduction.** La suite géométrique de premier terme $1$ et de raison $q$ s’écrit $g_n = q^n$. Elle convient si et seulement si, pour tout $n \in \N$, $q^{n+2} = q^{n+1} + q^n$. Or

  $$
  \begin{aligned}
  & q^{n+2} = q^{n+1} + q^n \\
  \iff\ & q^{n+2} - q^{n+1} - q^n = 0 \\
  \iff\ & q^n\left(q^2 - q - 1\right) = 0.
  \end{aligned}
  $$

  **Étape 2 : sens direct.** Si la relation est vraie pour tout $n$, elle est vraie en particulier pour $n = 0$. Comme $q^0 = 1$, on obtient $q^2 - q - 1 = 0$, c’est-à-dire $q^2 = q + 1$.

  **Étape 3 : réciproque.** Si $q^2 = q + 1$, alors $q^2 - q - 1 = 0$, donc $q^n\left(q^2 - q - 1\right) = 0$ pour tout $n$ : la relation est vérifiée à tous les rangs.

  **Conclusion.** La suite convient si et seulement si $q^2 = q + 1$.

  > **5.b. Démarche.** L’équation $q^2 - q - 1 = 0$ est du second degré : on calcule le discriminant.

  **Étape 1 : résolution.** L’équation s’écrit $q^2 - q - 1 = 0$, avec $a = 1$, $b = -1$ et $c = -1$ :

  $$
  \Delta = (-1)^2 - 4 \times 1 \times (-1) = 5 > 0.
  $$

  Elle a deux solutions :

  $$
  \psi = \frac{1 - \sqrt{5}}{2} \approx -0{,}6180
  $$

  et

  $$
  \varphi = \frac{1 + \sqrt{5}}{2} \approx 1{,}6180.
  $$

  Aucune n’est nulle : les deux raisons conviennent.

  **Étape 2 : lien avec la question 4.** La valeur $\varphi \approx 1{,}6180$ est celle dont semblent se rapprocher les quotients $q_n = \dfrac{F_{n+1}}{F_n}$.

  **Conclusion.** Le nombre d’or est $\varphi = \dfrac{1 + \sqrt{5}}{2} \approx 1{,}6180$. Pour $n$ grand, la suite de Fibonacci se comporte presque comme une suite géométrique de raison $\varphi$.

  > **6. Démarche.** On ne connaît pas de formule de somme pour cette suite. L’astuce est d’écrire chaque terme comme une **différence** de deux termes, grâce à la relation de récurrence : en additionnant, les termes intermédiaires se compensent.

  **Étape 1 : chaque terme est une différence.** Pour tout entier $k \geq 1$, la relation $F_{k+2} = F_{k+1} + F_k$ donne $F_k = F_{k+2} - F_{k+1}$. On l’écrit pour $k = 1$, $2$, …, $n$ :

  $$
  \begin{aligned}
  F_1 &= F_3 - F_2 \\
  F_2 &= F_4 - F_3 \\
  &\;\;\vdots \\
  F_{n-1} &= F_{n+1} - F_n \\
  F_n &= F_{n+2} - F_{n+1}
  \end{aligned}
  $$

  **Étape 2 : addition membre à membre.** Chaque terme $F_3$, $F_4$, …, $F_{n+1}$ apparaît une fois avec le signe $+$ et une fois avec le signe $-$ : il se simplifie. Il ne reste que $F_{n+2}$ et $-F_2$ :

  $$
  \begin{aligned}
  F_1 + F_2 + \cdots + F_n &= F_{n+2} - F_2 \\
  &= F_{n+2} - 1.
  \end{aligned}
  $$

  **Conclusion.** Pour tout entier $n \geq 1$, $F_1 + F_2 + \cdots + F_n = F_{n+2} - 1$.

  *Vérification pour $n = 5$ :* $1 + 1 + 2 + 3 + 5 = 12$ et $F_7 - 1 = 13 - 1 = 12$.

  **À retenir.** Pour prouver qu’une suite n’est pas arithmétique ou géométrique, un contre-exemple suffit. Chercher une suite géométrique qui vérifie une relation de récurrence mène à une équation sur la raison $q$, ici du second degré. Pour une somme sans formule, on peut écrire chaque terme comme une différence et laisser les termes se simplifier.
---
