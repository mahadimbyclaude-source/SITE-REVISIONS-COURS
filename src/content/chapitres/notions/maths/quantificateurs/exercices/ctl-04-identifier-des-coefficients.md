---
titre: Identifier des coefficients
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - quantificateurs
  - systemes-equations
  - sommes
ordre: 4

enonce: |
  **Partie A. Un polynôme nul en tout point**

  Soient $a$, $b$, $c$ trois réels.

  1. On suppose que $\forall x \in \R,\ ax^2 + bx + c = 0$. En choisissant trois valeurs de $x$, montrer que $a = b = c = 0$.
  2. La condition « $\exists x \in \R,\ ax^2 + bx + c = 0$ » suffit-elle pour conclure que $a = b = c = 0$ ?
  3. Montrer qu’il suffit en fait que l’égalité $ax^2 + bx + c = 0$ soit vraie pour $x = 0$, $x = 1$ et $x = 2$.
  4. En déduire que si $\forall x \in \R,\ ax^2 + bx + c = a'x^2 + b'x + c'$, alors $a = a'$, $b = b'$ et $c = c'$.

  **Partie B. Deux identifications**

  5. Déterminer les réels $a$, $b$, $c$ tels que $\forall x \in \R,\ x^2 = a(x - 1)^2 + b(x - 1) + c$.
  6. On cherche deux réels $a$ et $b$ tels que, pour tout réel $x$ différent de $-\dfrac{1}{2}$ et de $\dfrac{1}{2}$,
     $$
     \frac{1}{(2x - 1)(2x + 1)} = \frac{a}{2x - 1} + \frac{b}{2x + 1}.
     $$
     - **a.** Montrer que cette égalité équivaut à $2(a + b)x + (a - b) = 1$.
     - **b.** En utilisant deux valeurs de $x$ bien choisies, trouver $a$ et $b$, puis vérifier que ces valeurs conviennent.

  **Partie C. Une somme**

  Pour $n \geq 1$, on pose $S_n = \displaystyle\sum_{k=1}^{n} \frac{1}{(2k - 1)(2k + 1)}$.

  7. Montrer que $S_n = \dfrac{n}{2n + 1}$.
  8. Écrire avec des quantificateurs « à partir d’un certain rang, $S_n > 0,49$ », et le démontrer.

indices:
  - |
    Question 1 : prends $x = 0$, $x = 1$, $x = -1$ et résous le système obtenu. Question 2 : pense à $x^2 - 1$. Question 4 : applique la question 1 à la différence des deux membres.
  - |
    Question 5 : développe le membre de droite et identifie. Question 6 : multiplie par $(2x - 1)(2x + 1)$, puis prends $x = 0$ et $x = 1$. Question 7 : la somme est télescopique.

correction: |
  > **1. Démarche.** Un « pour tout » peut être appliqué à n’importe quelle valeur : chaque valeur de $x$ donne une équation.

  Avec $x = 0$, $x = 1$ et $x = -1$, on obtient un système. On remplace la deuxième équation par $L_2 - L_1$, la troisième par $L_3 - L_1$, puis on additionne les deux dernières :

  $$
  \begin{cases} c = 0 \\ a + b + c = 0 \\ a - b + c = 0 \end{cases}
  \iff
  \begin{cases} c = 0 \\ a + b = 0 \\ a - b = 0 \end{cases}
  \iff
  \begin{cases} c = 0 \\ a + b = 0 \\ 2a = 0 \end{cases}
  \iff
  \begin{cases} a = 0 \\ b = 0 \\ c = 0 \end{cases}
  $$

  > **2. Démarche.** On cherche un contre-exemple.

  Non : avec $a = 1$, $b = 0$, $c = -1$, on a $1^2 - 1 = 0$, donc il existe $x$ tel que $ax^2 + bx + c = 0$, mais $a$, $b$, $c$ ne sont pas tous nuls.

  > **3. Démarche.** On écrit le système donné par les trois valeurs.

  Avec $x = 0$, $x = 1$ et $x = 2$ : $c = 0$, $a + b + c = 0$ et $4a + 2b + c = 0$. On remplace $c$ par $0$, puis la troisième équation par $L_3 - 2L_2$ :

  $$
  \begin{cases} c = 0 \\ a + b = 0 \\ 4a + 2b = 0 \end{cases}
  \iff
  \begin{cases} c = 0 \\ a + b = 0 \\ 2a = 0 \end{cases}
  \iff
  \begin{cases} a = 0 \\ b = 0 \\ c = 0 \end{cases}
  $$

  > **4. Démarche.** On se ramène à la question 1.

  Si $\forall x \in \R,\ ax^2 + bx + c = a'x^2 + b'x + c'$, alors $\forall x \in \R,\ (a - a')x^2 + (b - b')x + (c - c') = 0$. D’après la question 1, $a - a' = b - b' = c - c' = 0$.

  > **5. Démarche.** On développe, puis on identifie les coefficients grâce à la question 4.

  $a(x - 1)^2 + b(x - 1) + c = ax^2 + (b - 2a)x + (a - b + c)$. Par identification avec $x^2 = 1x^2 + 0x + 0$ :

  $$
  \begin{cases} a = 1 \\ b - 2a = 0 \\ a - b + c = 0 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = 2 \\ 1 - 2 + c = 0 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = 2 \\ c = 1 \end{cases}
  $$

  Vérification : $(x - 1)^2 + 2(x - 1) + 1 = \big((x - 1) + 1\big)^2 = x^2$.

  > **6.a. Démarche.** On multiplie par le dénominateur commun, qui n’est pas nul.

  Pour $x \neq \pm\dfrac{1}{2}$, en multipliant par $(2x - 1)(2x + 1) \neq 0$, l’égalité équivaut à $1 = a(2x + 1) + b(2x - 1)$, soit $2(a + b)x + (a - b) = 1$.

  > **6.b. Démarche.** L’égalité doit être vraie pour tout $x \neq \pm\dfrac{1}{2}$ : on l’écrit pour $x = 0$ et $x = 1$.

  $x = 0$ donne $a - b = 1$ ; $x = 1$ donne $2(a + b) + a - b = 1$. On remplace la deuxième équation par $L_2 - L_1$, puis on additionne et on soustrait :

  $$
  \begin{cases} a - b = 1 \\ 2(a + b) + a - b = 1 \end{cases}
  \iff
  \begin{cases} a - b = 1 \\ 2(a + b) = 0 \end{cases}
  \iff
  \begin{cases} a = \dfrac{1}{2} \\[4pt] b = -\dfrac{1}{2} \end{cases}
  $$

  Réciproquement, avec ces valeurs, $2(a + b)x + (a - b) = 0 + 1 = 1$ pour tout $x$ : elles conviennent.

  > **7. Démarche.** On écrit chaque terme comme une différence, puis on télescope.

  D’après la question 6 :

  $$
  S_n = \frac{1}{2}\sum_{k=1}^{n} \left(\frac{1}{2k - 1} - \frac{1}{2k + 1}\right) = \frac{1}{2}\left(1 - \frac{1}{2n + 1}\right) = \frac{1}{2} \times \frac{2n}{2n + 1} = \frac{n}{2n + 1}.
  $$

  > **8. Démarche.** On écrit la phrase, on résout l’inéquation, puis on vérifie que tous les rangs suivants conviennent.

  La phrase s’écrit $\exists N \in \N,\ \forall n \geq N,\ S_n > 0,49$. Pour $n \geq 1$ : $\dfrac{n}{2n + 1} > 0,49 \iff n > 0,98n + 0,49 \iff 0,02n > 0,49 \iff n > 24,5$. Donc $N = 25$ convient : pour tout $n \geq 25$, $S_n > 0,49$.

  **À retenir.** Une égalité vraie « pour tout $x$ » peut être appliquée à des valeurs bien choisies : on obtient un système qui donne les coefficients. Il reste ensuite à vérifier que les valeurs trouvées conviennent.
---
