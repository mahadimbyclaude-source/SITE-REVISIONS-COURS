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

  **Étape 1 : trois valeurs.** L’égalité est vraie pour tout réel $x$. Elle l’est donc pour $x = 0$, $x = 1$ et $x = -1$ :

  - $x = 0$ donne $c = 0$ ;
  - $x = 1$ donne $a + b + c = 0$ ;
  - $x = -1$ donne $a - b + c = 0$.

  **Étape 2 : résolution.** On remplace $c$ par $0$, puis on additionne les deux dernières équations :

  $$
  \begin{aligned}
  & \begin{cases} c = 0 \\ a + b = 0 \\ a - b = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} c = 0 \\ a + b = 0 \\ 2a = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = 0 \\ b = 0 \\ c = 0 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $a = b = c = 0$.

  > **2. Démarche.** On cherche un contre-exemple.

  On cherche un contre-exemple. Avec $a = 1$, $b = 0$ et $c = -1$, l’expression est $x^2 - 1$. Elle s’annule pour $x = 1$, donc la condition est vérifiée. Pourtant, $a$ et $c$ ne sont pas nuls.

  **Conclusion.** Non, cette condition ne suffit pas.

  > **3. Démarche.** On écrit le système donné par les trois valeurs.

  **Étape 1 : trois équations.**

  - $x = 0$ donne $c = 0$ ;
  - $x = 1$ donne $a + b + c = 0$ ;
  - $x = 2$ donne $4a + 2b + c = 0$.

  **Étape 2 : résolution.** On remplace $c$ par $0$, puis $L_3$ par $L_3 - 2L_2$ :

  $$
  \begin{aligned}
  & \begin{cases} c = 0 \\ a + b = 0 \\ 4a + 2b = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} c = 0 \\ a + b = 0 \\ 2a = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = 0 \\ b = 0 \\ c = 0 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Ces trois valeurs suffisent pour conclure que $a = b = c = 0$.

  > **4. Démarche.** On se ramène à la question 1.

  **Étape 1 : se ramener à zéro.** On met tout dans le même membre. Pour tout réel $x$ :

  $$
  (a - a')x^2 + (b - b')x + (c - c') = 0.
  $$

  **Étape 2 : question 1.** Les trois coefficients de cette expression sont nuls :

  $$
  a - a' = 0, \quad b - b' = 0 \quad \text{et} \quad c - c' = 0.
  $$

  **Conclusion.** $a = a'$, $b = b'$ et $c = c'$.

  > **5. Démarche.** On développe, puis on identifie les coefficients grâce à la question 4.

  **Étape 1 : développement.**

  $$
  \begin{aligned}
  &\ a(x - 1)^2 + b(x - 1) + c \\
  =&\ a(x^2 - 2x + 1) + bx - b + c \\
  =&\ ax^2 + (b - 2a)x + (a - b + c).
  \end{aligned}
  $$

  **Étape 2 : identification.** Cette expression est égale à $1x^2 + 0x + 0$ pour tout réel $x$. D’après la question 4, les coefficients sont égaux :

  $$
  \begin{aligned}
  & \begin{cases} a = 1 \\ b - 2a = 0 \\ a - b + c = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = 1 \\ b = 2 \\ 1 - 2 + c = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = 1 \\ b = 2 \\ c = 1 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $a = 1$, $b = 2$ et $c = 1$.

  *Vérification :* $(x - 1)^2 + 2(x - 1) + 1 = \big((x - 1) + 1\big)^2 = x^2$.

  > **6.a. Démarche.** On multiplie par le dénominateur commun, qui n’est pas nul.

  **Étape 1 : multiplication.** Pour $x \neq -\dfrac{1}{2}$ et $x \neq \dfrac{1}{2}$, le produit $(2x - 1)(2x + 1)$ n’est pas nul. En multipliant les deux membres par ce produit, on obtient une égalité équivalente :

  $$
  1 = a(2x + 1) + b(2x - 1).
  $$

  **Étape 2 : développement.**

  $$
  \begin{aligned}
  & a(2x + 1) + b(2x - 1) \\
  =\ & 2ax + a + 2bx - b \\
  =\ & 2(a + b)x + (a - b).
  \end{aligned}
  $$

  **Conclusion.** L’égalité équivaut à $2(a + b)x + (a - b) = 1$.

  > **6.b. Démarche.** L’égalité doit être vraie pour tout $x \neq \pm\dfrac{1}{2}$ : on l’écrit pour $x = 0$ et $x = 1$.

  **Étape 1 : deux valeurs de $x$.** L’égalité doit être vraie pour $x = 0$ et pour $x = 1$ :

  - $x = 0$ donne $a - b = 1$ ;
  - $x = 1$ donne $2(a + b) + (a - b) = 1$.

  **Étape 2 : résolution.** On remplace la seconde équation par $L_2 - L_1$ :

  $$
  \begin{aligned}
  & \begin{cases} a - b = 1 \\ 2(a + b) + (a - b) = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a - b = 1 \\ a + b = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = \dfrac{1}{2} \\[4pt] b = -\dfrac{1}{2} \end{cases}
  \end{aligned}
  $$

  **Étape 3 : réciproque.** Avec ces valeurs, $a + b = 0$ et $a - b = 1$. Donc $2(a + b)x + (a - b) = 1$ pour tout $x$ : elles conviennent.

  **Conclusion.** $a = \dfrac{1}{2}$ et $b = -\dfrac{1}{2}$.

  > **7. Démarche.** On écrit chaque terme comme une différence, puis on télescope.

  **Étape 1 : décomposition.** D’après la question 6, avec $x = k$ :

  $$
  \begin{aligned}
  & \frac{1}{(2k - 1)(2k + 1)} \\
  =\ & \frac{1}{2}\left(\frac{1}{2k - 1} - \frac{1}{2k + 1}\right).
  \end{aligned}
  $$

  **Étape 2 : télescopage.** On écrit les termes :

  $$
  S_n = \frac{1}{2}\left[\left(1 - \frac{1}{3}\right) + \left(\frac{1}{3} - \frac{1}{5}\right) + \cdots + \left(\frac{1}{2n - 1} - \frac{1}{2n + 1}\right)\right].
  $$

  Les fractions intermédiaires s’annulent deux à deux :

  $$
  \begin{aligned}
  S_n &= \frac{1}{2}\left(1 - \frac{1}{2n + 1}\right) \\
  &= \frac{1}{2} \times \frac{2n}{2n + 1} \\
  &= \frac{n}{2n + 1}.
  \end{aligned}
  $$

  *Vérification :* pour $n = 1$, $S_1 = \dfrac{1}{1 \times 3} = \dfrac{1}{3}$, et la formule donne $\dfrac{1}{3}$.

  > **8. Démarche.** On écrit la phrase, on résout l’inéquation, puis on vérifie que tous les rangs suivants conviennent.

  **Étape 1 : écriture.** $\exists N \in \N,\ \forall n \geq N,\ S_n > 0{,}49$.

  **Étape 2 : inéquation.** Pour $n \geq 1$, $2n + 1 > 0$ :

  $$
  \begin{aligned}
  & \frac{n}{2n + 1} > 0{,}49 \\
  \iff\ & n > 0{,}49(2n + 1) \\
  \iff\ & n > 0{,}98n + 0{,}49 \\
  \iff\ & 0{,}02n > 0{,}49 \\
  \iff\ & n > 24{,}5.
  \end{aligned}
  $$

  **Conclusion.** $N = 25$ convient : pour tout $n \geq 25$, on a $n > 24{,}5$, donc $S_n > 0{,}49$.

  **À retenir.** Une égalité vraie « pour tout $x$ » peut être appliquée à des valeurs bien choisies : on obtient un système qui donne les coefficients. Il reste ensuite à vérifier que les valeurs trouvées conviennent.
---
