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

  Le joueur obtient pile au premier lancer (probabilité $\dfrac{1}{2}$, il reçoit $2$ €), ou face puis pile ($\dfrac{1}{4}$, il reçoit $4$ €), ou face, face, pile ($\dfrac{1}{8}$, il reçoit $8$ €), ou trois faces ($\dfrac{1}{8}$, il ne reçoit rien).

  | $x_i$ | $2$ | $4$ | $8$ | $0$ |
  | --- | --- | --- | --- | --- |
  | $P(X = x_i)$ | $\dfrac{1}{2}$ | $\dfrac{1}{4}$ | $\dfrac{1}{8}$ | $\dfrac{1}{8}$ |

  > **2. Démarche.** On calcule l’espérance de la somme reçue ; le jeu est équitable si la mise est égale à cette espérance (le gain moyen est alors nul).

  $E(X) = 2 \times \dfrac{1}{2} + 4 \times \dfrac{1}{4} + 8 \times \dfrac{1}{8} + 0 = 1 + 1 + 1 = 3$. Une mise de $3$ € rend le jeu équitable.

  > **3. Démarche.** Formule de König-Huygens.

  $E\left(X^2\right) = 4 \times \dfrac{1}{2} + 16 \times \dfrac{1}{4} + 64 \times \dfrac{1}{8} = 2 + 4 + 8 = 14$, donc $V(X) = 14 - 3^2 = 5$ et $\sigma(X) = \sqrt{5} \approx 2,24$ €.

  > **4. Démarche.** On décrit le chemin qui mène à chaque valeur, puis on utilise l’indépendance des lancers.

  $X = 2^k$ quand les $k - 1$ premiers lancers donnent face et le $k$-ième pile. Ces $k$ résultats sont indépendants et ont chacun la probabilité $\dfrac{1}{2}$, donc $P(X = 2^k) = \left(\dfrac{1}{2}\right)^k = \dfrac{1}{2^k}$. De même, $X = 0$ quand les $n$ lancers donnent face : $P(X = 0) = \dfrac{1}{2^n}$.

  > **5. Démarche.** Les probabilités $\dfrac{1}{2^k}$ sont les termes d’une suite géométrique de raison $\dfrac{1}{2}$ : on utilise la formule de la somme.

  $$
  \sum_{k=1}^{n} \frac{1}{2^k} = \frac{1}{2} \times \frac{1 - \left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} = 1 - \frac{1}{2^n}, \qquad \text{donc} \qquad \sum_{k=1}^{n} \frac{1}{2^k} + \frac{1}{2^n} = 1.
  $$

  > **6. Démarche.** Dans la formule de l’espérance, chaque produit valeur × probabilité se simplifie.

  $$
  E(X) = \sum_{k=1}^{n} 2^k \times \frac{1}{2^k} + 0 \times \frac{1}{2^n} = \sum_{k=1}^{n} 1 = n.
  $$

  La mise équitable est de $n$ euros.

  > **7. Démarche.** On calcule $E\left(X^2\right)$ : on obtient la somme des termes d’une suite géométrique de raison $2$. Puis König-Huygens.

  $$
  E\left(X^2\right) = \sum_{k=1}^{n} \left(2^k\right)^2 \times \frac{1}{2^k} = \sum_{k=1}^{n} 2^k = 2 \times \frac{2^n - 1}{2 - 1} = 2^{n+1} - 2.
  $$

  Donc $V(X) = 2^{n+1} - 2 - n^2$. On retrouve $V(X) = 16 - 2 - 9 = 5$ pour $n = 3$. Pour $n = 10$ : $V(X) = 2\,048 - 2 - 100 = 1\,946$ et $\sigma(X) = \sqrt{1\,946} \approx 44,1$ €.

  > **8. Démarche.** Avec une mise de $10$ €, le joueur perd de l’argent quand il reçoit moins de $10$ €, c’est-à-dire quand $X$ vaut $0$, $2$, $4$ ou $8$.

  $$
  P(X < 10) = \frac{1}{2^{10}} + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} = \frac{1}{1\,024} + 0,875 \approx 0,876.
  $$

  Le jeu est équitable, et pourtant le joueur perd de l’argent dans près de $88\,\%$ des parties ! Ses pertes sont petites mais fréquentes ; elles sont compensées en moyenne par des gains rares mais énormes (jusqu’à $2^{10} = 1\,024$ €). C’est ce que traduit l’écart-type très grand ($44$ € environ) : une espérance seule ne suffit pas à décrire un jeu.

  **À retenir.** Quand une variable prend les valeurs $2^k$ avec les probabilités $\dfrac{1}{2^k}$, les calculs d’espérance et de variance font apparaître des sommes de suites géométriques. Un jeu équitable peut être très risqué : il faut regarder aussi l’écart-type et les probabilités de perte.
---
