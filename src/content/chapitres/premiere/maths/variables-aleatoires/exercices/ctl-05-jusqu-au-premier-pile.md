---
titre: Jusqu’au premier pile
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - variables-aleatoires
  - suites
ordre: 5

enonce: |
  Un joueur lance une pièce équilibrée au plus $n$ fois, où $n$ est un entier supérieur ou égal à $1$ ; il s’arrête dès qu’il obtient pile. S’il obtient le premier pile au $k$-ième lancer, il reçoit $2^k$ euros. S’il n’obtient aucun pile en $n$ lancers, il ne reçoit rien. Les lancers sont indépendants. On note $X$ la somme reçue.

  **Partie A. Le cas $n = 3$**

  1. Représenter la situation par un arbre, puis donner la loi de $X$.
  2. Calculer $E(X)$. Quelle mise rendrait ce jeu équitable ?
  3. Calculer $V(X)$ et $\sigma(X)$.

  **Partie B. Le cas général**

  4. Justifier que, pour $1 \leq k \leq n$, $P(X = 2^k) = \dfrac{1}{2^k}$, et que $P(X = 0) = \dfrac{1}{2^n}$.
  5. À l’aide de la somme des termes d’une suite géométrique, vérifier que la somme de ces probabilités vaut $1$.
  6. Montrer que $E(X) = n$. Quelle est la mise équitable ?
  7. Montrer que $E\left(X^2\right) = 2^{n+1} - 2$, puis exprimer $V(X)$ en fonction de $n$. Calculer $\sigma(X)$ pour $n = 10$.
  8. On prend $n = 10$ et une mise de $10$ €, ce qui rend le jeu équitable. Calculer la probabilité que le joueur perde de l’argent lors d’une partie. Commenter.

indices:
  - |
    Le premier pile arrive au $k$-ième lancer quand les $k - 1$ premiers lancers donnent face et le $k$-ième pile : on multiplie $k$ probabilités égales à $\dfrac{1}{2}$. Pour $n = 3$, $X$ prend les valeurs $2$, $4$, $8$ et $0$.
  - |
    $\dfrac{1}{2} + \dfrac{1}{4} + \dots + \dfrac{1}{2^n} = 1 - \dfrac{1}{2^n}$. Dans $E(X)$, chaque terme vaut $2^k \times \dfrac{1}{2^k} = 1$ ; dans $E\left(X^2\right)$, chaque terme vaut $2^{2k} \times \dfrac{1}{2^k} = 2^k$. Question 8 : le joueur perd de l’argent si $X < 10$.

correction: |
  > **1. Démarche.** On construit l’arbre lancer par lancer, en s’arrêtant au premier pile ; chaque chemin donne une valeur de $X$, et l’on multiplie les probabilités le long du chemin.

  **Étape 1 : arbre.** On note $P$ « pile » et $F$ « face ». À chaque lancer, les deux branches ont la probabilité $\dfrac{1}{2}$. On ne prolonge l’arbre qu’après un face :

  $$
  \begin{array}{ccccccc}
   & \overset{\frac{1}{2}}{\nearrow} & P & & & & \\
  \bullet & & & \overset{\frac{1}{2}}{\nearrow} & P & & \\
   & \underset{\frac{1}{2}}{\searrow} & F & & & \overset{\frac{1}{2}}{\nearrow} & P \\
   & & & \underset{\frac{1}{2}}{\searrow} & F & & \\
   & & & & & \underset{\frac{1}{2}}{\searrow} & F
  \end{array}
  $$

  **Étape 2 : chemins.**

  - Pile au premier lancer : il reçoit $2^1 = 2$ €, avec la probabilité $\dfrac{1}{2}$.
  - Face puis pile : il reçoit $2^2 = 4$ €, avec la probabilité $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$.
  - Face, face, puis pile : il reçoit $2^3 = 8$ €, avec la probabilité $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$.
  - Trois fois face : il ne reçoit rien, avec la probabilité $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$.

  **Conclusion.** La loi de $X$ est :

  | $x_i$ | $2$ | $4$ | $8$ | $0$ |
  | --- | --- | --- | --- | --- |
  | $P(X = x_i)$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ | $\dfrac{1}{8}$ |

  *Vérification :* $\dfrac{4 + 2 + 1 + 1}{8} = 1$.

  > **2. Démarche.** On calcule l’espérance de la somme reçue ; le jeu est équitable si la mise est égale à cette espérance (le gain moyen est alors nul).

  **Étape 1 : espérance.**

  $$
  \begin{aligned}
  E(X) &= 2 \times \frac{1}{2} + 4 \times \frac{1}{4} + 8 \times \frac{1}{8} + 0 \times \frac{1}{8} \\
  &= 1 + 1 + 1 + 0 \\
  &= 3.
  \end{aligned}
  $$

  **Étape 2 : mise équitable.** Pour une mise $m$, le gain algébrique est $X - m$, d’espérance $3 - m$. Elle est nulle pour $m = 3$.

  **Conclusion.** $E(X) = 3$, et une mise de $3$ € rend le jeu équitable.

  > **3. Démarche.** Formule de König-Huygens.

  **Étape 1 : espérance de $X^2$.** Les carrés des valeurs sont $4$, $16$, $64$ et $0$ :

  $$
  \begin{aligned}
  E\left(X^2\right) &= 4 \times \frac{1}{2} + 16 \times \frac{1}{4} + 64 \times \frac{1}{8} + 0 \times \frac{1}{8} \\
  &= 2 + 4 + 8 \\
  &= 14.
  \end{aligned}
  $$

  **Étape 2 : variance et écart-type.**

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - \left(E(X)\right)^2 \\
  &= 14 - 3^2 \\
  &= 5,
  \end{aligned}
  $$

  $$
  \sigma(X) = \sqrt{5} \approx 2{,}24.
  $$

  **Conclusion.** $V(X) = 5$ et $\sigma(X) = \sqrt{5}$, soit environ $2{,}24$ €.

  > **4. Démarche.** On décrit le chemin qui mène à chaque valeur, puis on utilise l’indépendance des lancers.

  **Étape 1 : l’événement $\{X = 2^k\}$.** Le joueur reçoit $2^k$ euros quand le premier pile apparaît au $k$-ième lancer : les $k - 1$ premiers lancers donnent face, puis le $k$-ième donne pile. Cela impose le résultat de $k$ lancers. Ils sont indépendants et chacun de ces résultats a la probabilité $\dfrac{1}{2}$, donc

  $$
  P(X = 2^k) = \underbrace{\frac{1}{2} \times \cdots \times \frac{1}{2}}_{k \text{ facteurs}} = \frac{1}{2^k}.
  $$

  **Étape 2 : l’événement $\{X = 0\}$.** Le joueur ne reçoit rien quand les $n$ lancers donnent face, ce qui impose le résultat de $n$ lancers :

  $$
  P(X = 0) = \left(\frac{1}{2}\right)^n = \frac{1}{2^n}.
  $$

  > **5. Démarche.** Les probabilités $\dfrac{1}{2^k}$ sont les termes d’une suite géométrique de raison $\dfrac{1}{2}$ : on utilise la formule de la somme.

  **Étape 1 : somme des $\dfrac{1}{2^k}$.** C’est la somme de $n$ termes consécutifs d’une suite géométrique de raison $\dfrac{1}{2}$, dont le premier terme est $\dfrac{1}{2}$ :

  $$
  \begin{aligned}
  \sum_{k=1}^{n} \frac{1}{2^k} &= \frac{1}{2} \times \frac{1 - \left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} \\
  &= \frac{1}{2} \times \frac{1 - \left(\frac{1}{2}\right)^n}{\frac{1}{2}} \\
  &= 1 - \frac{1}{2^n}.
  \end{aligned}
  $$

  **Étape 2 : somme de toutes les probabilités.** On ajoute $P(X = 0) = \dfrac{1}{2^n}$ :

  $$
  1 - \frac{1}{2^n} + \frac{1}{2^n} = 1.
  $$

  **Conclusion.** La somme des probabilités vaut bien $1$.

  > **6. Démarche.** Dans la formule de l’espérance, chaque produit valeur × probabilité se simplifie.

  $$
  \begin{aligned}
  E(X) &= \sum_{k=1}^{n} 2^k \times P(X = 2^k) + 0 \times P(X = 0) \\
  &= \sum_{k=1}^{n} 2^k \times \frac{1}{2^k} + 0 \\
  &= \sum_{k=1}^{n} 1 \\
  &= n.
  \end{aligned}
  $$

  La dernière somme contient $n$ fois le nombre $1$, donc elle vaut $n$.

  **Conclusion.** $E(X) = n$ : la mise équitable est de $n$ euros. Pour $n = 3$, on retrouve la mise de $3$ € de la partie A.

  > **7. Démarche.** On calcule $E\left(X^2\right)$ : on obtient la somme des termes d’une suite géométrique de raison $2$. Puis König-Huygens.

  **Étape 1 : $E\left(X^2\right)$.** Comme $\left(2^k\right)^2 = 2^k \times 2^k$, chaque produit se simplifie :

  $$
  \begin{aligned}
  E\left(X^2\right) &= \sum_{k=1}^{n} \left(2^k\right)^2 \times \frac{1}{2^k} \\
  &= \sum_{k=1}^{n} 2^k.
  \end{aligned}
  $$

  C’est la somme de $n$ termes d’une suite géométrique de raison $2$ et de premier terme $2$ :

  $$
  \begin{aligned}
  \sum_{k=1}^{n} 2^k &= 2 \times \frac{2^n - 1}{2 - 1} \\
  &= 2 \times 2^n - 2 \\
  &= 2^{n+1} - 2.
  \end{aligned}
  $$

  **Étape 2 : variance.** D’après la formule de König-Huygens et $E(X) = n$ :

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - \left(E(X)\right)^2 \\
  &= 2^{n+1} - 2 - n^2.
  \end{aligned}
  $$

  *Vérification :* pour $n = 3$, $V(X) = 16 - 2 - 9 = 5$, comme à la question 3.

  **Étape 3 : cas $n = 10$.**

  $$
  \begin{aligned}
  V(X) &= 2^{11} - 2 - 10^2 \\
  &= 2\,048 - 2 - 100 \\
  &= 1\,946,
  \end{aligned}
  $$

  $$
  \sigma(X) = \sqrt{1\,946} \approx 44{,}1.
  $$

  **Conclusion.** $E\left(X^2\right) = 2^{n+1} - 2$ et $V(X) = 2^{n+1} - 2 - n^2$. Pour $n = 10$, l’écart-type est d’environ $44{,}1$ €.

  > **8. Démarche.** Avec une mise de $10$ €, le joueur perd de l’argent quand il reçoit moins de $10$ €, c’est-à-dire quand $X$ vaut $0$, $2$, $4$ ou $8$.

  **Étape 1 : traduction.** Les sommes possibles sont $0$, $2$, $4$, $8$, $16$, et ainsi de suite jusqu’à $2^{10} = 1\,024$. Celles qui sont inférieures à la mise de $10$ € sont $0$, $2$, $4$ et $8$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  P(X < 10) &= P(X = 0) + P(X = 2) + P(X = 4) + P(X = 8) \\
  &= \frac{1}{2^{10}} + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} \\
  &= \frac{1}{1\,024} + 0{,}875 \\
  &\approx 0{,}876.
  \end{aligned}
  $$

  **Conclusion.** Le jeu est équitable, et pourtant le joueur perd de l’argent dans près de $88\,\%$ des parties ! Ses pertes sont petites mais fréquentes ; elles sont compensées en moyenne par des gains rares mais énormes (jusqu’à $1\,024$ € reçus). C’est ce que traduit l’écart-type très grand, environ $44$ € : l’espérance seule ne suffit pas à décrire un jeu.

  **À retenir.** Quand une variable prend les valeurs $2^k$ avec les probabilités $\dfrac{1}{2^k}$, les calculs d’espérance et de variance font apparaître des sommes de suites géométriques. Un jeu équitable peut être très risqué : il faut regarder aussi l’écart-type et les probabilités de perte.
---
