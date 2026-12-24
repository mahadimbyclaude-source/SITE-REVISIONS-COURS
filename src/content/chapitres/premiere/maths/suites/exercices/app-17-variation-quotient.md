---
titre: Sens de variation avec un quotient
type: application
notion: Sens de variation
difficulte: Moyen
ordre: 17

enonce: |
  Lorsque tous les termes d’une suite sont **strictement positifs**, on peut étudier son sens de variation en comparant le quotient $\dfrac{u_{n+1}}{u_n}$ à $1$.

  1. Soit $(u_n)$ une suite à termes strictement positifs. Justifier que, si $\dfrac{u_{n+1}}{u_n} \geq 1$ pour tout $n$, alors la suite est croissante.
  2. Soit $u_n = \dfrac{3^n}{n + 1}$ pour tout $n \in \N$. Montrer que $\dfrac{u_{n+1}}{u_n} = \dfrac{3(n + 1)}{n + 2}$, puis que la suite $(u_n)$ est strictement croissante.
  3. Soit $v_n = n \times 0,8^n$ pour tout entier $n \geq 1$.
     1. Montrer que $\dfrac{v_{n+1}}{v_n} = \dfrac{0,8(n + 1)}{n}$.
     2. Déterminer les entiers $n \geq 1$ tels que $\dfrac{0,8(n + 1)}{n} \leq 1$.
     3. En déduire les variations de $(v_n)$ et son plus grand terme.

indices:
  - |
    Pour la question 1, multiplie l’inégalité $\dfrac{u_{n+1}}{u_n} \geq 1$ par $u_n$ : son signe décide du sens de l’inégalité.
  - |
    Pour simplifier les quotients, regroupe les puissances : $\dfrac{3^{n+1}}{3^n} = 3$ et $\dfrac{0,8^{n+1}}{0,8^n} = 0,8$.
  - |
    Pour résoudre $\dfrac{0,8(n + 1)}{n} \leq 1$, multiplie par $n > 0$ : tu obtiens une inéquation du premier degré.

correction: |
  > **1. Démarche.** On veut passer d’une comparaison avec $1$ à une comparaison entre $u_{n+1}$ et $u_n$. Il suffit de multiplier par $u_n$, en vérifiant son signe.

  On suppose que $\dfrac{u_{n+1}}{u_n} \geq 1$ pour tout $n$. On multiplie les deux membres par $u_n$. Comme $u_n > 0$, le sens de l’inégalité ne change pas :

  $$
  \begin{aligned}
  \frac{u_{n+1}}{u_n} \geq 1 &\iff \frac{u_{n+1}}{u_n} \times u_n \geq 1 \times u_n \\
  &\iff u_{n+1} \geq u_n.
  \end{aligned}
  $$

  **Conclusion.** On a $u_{n+1} \geq u_n$ pour tout $n$ : la suite est croissante.

  *Remarque :* de la même façon, si $\dfrac{u_{n+1}}{u_n} \leq 1$ pour tout $n$, alors la suite est décroissante.

  > **2. Démarche.** Le terme $u_n$ contient une puissance $3^n$ : dans un quotient, elle se simplifie très bien ($3^{n+1} = 3 \times 3^n$), alors qu’une différence serait plus compliquée. Les termes sont strictement positifs, donc la méthode s’applique.

  **Étape 1 : les termes sont strictement positifs.** Pour tout $n \in \N$, $3^n > 0$ et $n + 1 > 0$, donc $u_n > 0$.

  **Étape 2 : quotient.** On a $u_{n+1} = \dfrac{3^{n+1}}{n + 2}$. Diviser par une fraction revient à multiplier par son inverse :

  $$
  \begin{aligned}
  \frac{u_{n+1}}{u_n} &= \frac{3^{n+1}}{n + 2} \times \frac{n + 1}{3^n} \\
  &= \frac{3^{n+1}}{3^n} \times \frac{n + 1}{n + 2} \\
  &= 3 \times \frac{n + 1}{n + 2} \\
  &= \frac{3(n + 1)}{n + 2}.
  \end{aligned}
  $$

  **Étape 3 : comparaison avec $1$.** Comme $n + 2 > 0$, on peut multiplier par $n + 2$ sans changer le sens :

  $$
  \begin{aligned}
  & \frac{3(n + 1)}{n + 2} > 1 \\
  \iff\ & 3(n + 1) > n + 2 \\
  \iff\ & 3n + 3 > n + 2 \\
  \iff\ & 2n > -1.
  \end{aligned}
  $$

  La dernière inégalité est vraie pour tout $n \in \N$, donc la première aussi.

  **Conclusion.** Pour tout $n \in \N$, $\dfrac{u_{n+1}}{u_n} > 1$ avec $u_n > 0$, donc $u_{n+1} > u_n$ : la suite $(u_n)$ est **strictement croissante**.

  > **3.a. Démarche.** Même idée : les termes sont strictement positifs pour $n \geq 1$, et la puissance $0{,}8^n$ se simplifie dans le quotient.

  Pour tout $n \geq 1$, $n > 0$ et $0{,}8^n > 0$, donc $v_n > 0$. On a $v_{n+1} = (n + 1) \times 0{,}8^{n+1}$, d’où

  $$
  \begin{aligned}
  \frac{v_{n+1}}{v_n} &= \frac{(n + 1) \times 0{,}8^{n+1}}{n \times 0{,}8^n} \\
  &= \frac{n + 1}{n} \times \frac{0{,}8^{n+1}}{0{,}8^n} \\
  &= \frac{n + 1}{n} \times 0{,}8 \\
  &= \frac{0{,}8(n + 1)}{n}.
  \end{aligned}
  $$

  > **3.b. Démarche.** On veut savoir pour quels rangs le quotient est inférieur ou égal à $1$. On se ramène à une inéquation simple en multipliant par $n$, qui est strictement positif.

  Soit $n \geq 1$. Comme $n > 0$, on multiplie par $n$ sans changer le sens de l’inégalité :

  $$
  \begin{aligned}
  & \frac{0{,}8(n + 1)}{n} \leq 1 \\
  \iff\ & 0{,}8(n + 1) \leq n \\
  \iff\ & 0{,}8n + 0{,}8 \leq n \\
  \iff\ & 0{,}8 \leq 0{,}2n \\
  \iff\ & \frac{0{,}8}{0{,}2} \leq n \\
  \iff\ & n \geq 4.
  \end{aligned}
  $$

  **Conclusion.** Les entiers cherchés sont tous les entiers $n \geq 4$. Il y a égalité pour $n = 4$ exactement.

  > **3.c. Démarche.** On traduit le résultat de la question précédente en comparant les termes consécutifs, selon les valeurs de $n$.

  **Étape 1 : comparaison des termes consécutifs.** Comme $v_n > 0$, le quotient $\dfrac{v_{n+1}}{v_n}$ permet de comparer $v_{n+1}$ et $v_n$.

  - Pour $n \in \{1\,;\,2\,;\,3\}$, le quotient est strictement supérieur à $1$, donc $v_{n+1} > v_n$ : $v_1 < v_2 < v_3 < v_4$.
  - Pour $n = 4$, le quotient est égal à $1$, donc $v_5 = v_4$.
  - Pour $n \geq 5$, le quotient est strictement inférieur à $1$, donc $v_{n+1} < v_n$ : $v_5 > v_6 > v_7 > \cdots$

  **Étape 2 : plus grand terme.** La suite augmente jusqu’au rang $4$, garde la même valeur au rang $5$, puis diminue. Le plus grand terme est donc

  $$
  \begin{aligned}
  v_4 = v_5 &= 4 \times 0{,}8^4 \\
  &= 4 \times 0{,}4096 \\
  &= 1{,}6384.
  \end{aligned}
  $$

  *Vérification :* $v_3 = 3 \times 0{,}512 = 1{,}536$ et $v_6 = 6 \times 0{,}262144 = 1{,}572864$ sont bien plus petits.

  **Conclusion.** La suite $(v_n)$ est croissante jusqu’au rang $4$, puis décroissante à partir du rang $4$. Son plus grand terme est $1{,}6384$, atteint aux rangs $4$ et $5$.

  **À retenir.** Pour une suite à termes strictement positifs, surtout quand elle contient des puissances, on compare $\dfrac{u_{n+1}}{u_n}$ à $1$. On ne peut le faire que si les termes sont **strictement positifs**, car on multiplie par $u_n$.
---
