---
titre: Les chapeaux mélangés
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - denombrement
  - suites
  - Variables aléatoires (Première)
ordre: 2
enonce: |
  À l’entrée d’une fête, $n$ invités ($n \geq 1$) déposent leur chapeau au vestiaire. À la sortie, le vestiaire, distrait, rend les chapeaux au hasard : chacune des $n!$ façons de répartir les chapeaux a la même probabilité. On numérote invités et chapeaux de $1$ à $n$ : une répartition est une permutation $\sigma$ de $\{1, 2, \ldots, n\}$, l’invité $i$ recevant le chapeau $\sigma(i)$. L’invité $i$ récupère son chapeau si $\sigma(i) = i$ : on dit que $i$ est un **point fixe**.

  On note $d_n$ le nombre de permutations de $\{1, \ldots, n\}$ **sans point fixe** (personne ne récupère son chapeau). On pose $d_0 = 1$.

  **Partie A. Une relation de récurrence**

  1. Déterminer $d_1$, $d_2$ et $d_3$ en écrivant les permutations.
  2. Soit $n \geq 3$ et $k \in \{1, \ldots, n - 1\}$. On compte les permutations $\sigma$ sans point fixe telles que $\sigma(n) = k$.
     1. Montrer que celles qui vérifient en plus $\sigma(k) = n$ (les invités $k$ et $n$ ont échangé leurs chapeaux) sont au nombre de $d_{n-2}$.
     2. Soit $\sigma$ une permutation sans point fixe telle que $\sigma(n) = k$ et $\sigma(k) \neq n$. On note $j$ l’invité qui a reçu le chapeau $n$. On définit $\tau$ sur $\{1, \ldots, n - 1\}$ par $\tau(j) = k$ et $\tau(i) = \sigma(i)$ pour $i \neq j$ : on « donne » à $j$ le chapeau $k$ et on fait sortir l’invité $n$. Montrer que $\tau$ est une permutation sans point fixe de $\{1, \ldots, n - 1\}$, et que l’on peut retrouver $\sigma$ à partir de $\tau$. En déduire que ces permutations $\sigma$ sont au nombre de $d_{n-1}$.
     3. En déduire que, pour tout $n \geq 3$ : $d_n = (n - 1)\left(d_{n-1} + d_{n-2}\right)$. Vérifier que cette relation est aussi vraie pour $n = 2$.
  3. Calculer $d_4$, $d_5$, $d_6$, $d_7$ et $d_8$.

  **Partie B. Une formule explicite**

  4. Montrer que, pour tout $n \geq 1$ : $d_n - n\,d_{n-1} = (-1)^n$.
  5. On note $p_n = \dfrac{d_n}{n!}$ la probabilité que personne ne récupère son chapeau. Montrer que $p_n - p_{n-1} = \dfrac{(-1)^n}{n!}$ pour $n \geq 1$, puis que
     $$
     p_n = \sum_{k=0}^{n} \frac{(-1)^k}{k!} = 1 - 1 + \frac{1}{2!} - \frac{1}{3!} + \cdots + \frac{(-1)^n}{n!}.
     $$
  6. Calculer $p_8$ à $10^{-6}$ près et le comparer à $\dfrac{1}{\mathrm{e}}$. On admet que $p_n$ tend vers $\dfrac{1}{\mathrm{e}}$. Quelle est, environ, la probabilité qu’au moins un invité récupère son chapeau ? Dépend-elle beaucoup de $n$ ?

  **Partie C. Le nombre de chapeaux rendus**

  7. Soit $k \in \{0, \ldots, n\}$. Montrer que le nombre de permutations de $\{1, \ldots, n\}$ ayant exactement $k$ points fixes est $\dbinom{n}{k}\,d_{n-k}$.
  8. Dans cette question, $n = 5$. On note $X$ le nombre d’invités qui récupèrent leur chapeau. Donner la loi de $X$, puis calculer $E(X)$.
indices:
  - |
    Piste générale : pour 2.a, si $k$ et $n$ échangent leurs chapeaux, il reste à répartir les $n - 2$ autres chapeaux entre les $n - 2$ autres invités, sans point fixe. Pour 2.b, vérifie que $j \neq n$, $j \neq k$, puis que $\tau(i) \neq i$ pour tout $i$. Pour reconstruire $\sigma$, il faut retrouver $j$ à partir de $\tau$.
  - |
    Plus précis : $j$ est l’unique invité tel que $\tau(j) = k$. En 2.c, il y a $n - 1$ valeurs possibles de $k$. En B, montre que la suite $\left(d_n - n\,d_{n-1}\right)$ change de signe à chaque rang : $d_n - n\,d_{n-1} = -\left(d_{n-1} - (n - 1)\,d_{n-2}\right)$. En C, choisis d’abord les $k$ points fixes.
correction: |
  > **1. Démarche.** On écrit une permutation comme la liste $\big(\sigma(1), \ldots, \sigma(n)\big)$ et on élimine celles qui ont un point fixe.

  - $n = 1$ : la seule permutation, $(1)$, a un point fixe : $d_1 = 0$.
  - $n = 2$ : $(1, 2)$ a deux points fixes, $(2, 1)$ aucun : $d_2 = 1$.
  - $n = 3$ : parmi les $6$ permutations, seules $(2, 3, 1)$ et $(3, 1, 2)$ n’ont pas de point fixe : $d_3 = 2$.

  > **2.a. Démarche.** Les invités $k$ et $n$ sont « réglés » ; les autres forment un problème identique de taille $n - 2$.

  Si $\sigma(n) = k$ et $\sigma(k) = n$, les invités $k$ et $n$ n’ont pas leur chapeau ($k \neq n$). Les $n - 2$ autres invités se partagent les $n - 2$ autres chapeaux, et aucun ne doit recevoir le sien : c’est une permutation sans point fixe d’un ensemble à $n - 2$ éléments. Il y en a $d_{n-2}$.

  > **2.b. Démarche.** On vérifie que $\tau$ est bien définie, à valeurs dans $\{1, \ldots, n - 1\}$, bijective et sans point fixe ; puis on écrit l’opération inverse.

  **Étape 1 : $\tau$ est bien définie sur $\{1, \ldots, n - 1\}$.** L’entier $j$ est celui pour lequel $\sigma(j) = n$. Comme $\sigma(n) = k \neq n$, on a $j \neq n$, donc $j \in \{1, \ldots, n - 1\}$. Comme $\sigma(k) \neq n$, on a aussi $j \neq k$.

  **Étape 2 : $\tau$ est une permutation de $\{1, \ldots, n - 1\}$.**

  - Pour $i \leq n - 1$ et $i \neq j$, $\tau(i) = \sigma(i)$. Ce nombre n’est pas $n$ (seul $j$ reçoit le chapeau $n$), ni $k$ (le chapeau $k$ est à l’invité $n$).
  - De plus $\tau(j) = k$.

  Les valeurs de $\tau$ sont donc deux à deux distinctes et toutes dans $\{1, \ldots, n - 1\}$.

  **Étape 3 : $\tau$ n’a pas de point fixe.** D’une part $\tau(j) = k \neq j$. D’autre part, pour $i \neq j$, $\tau(i) = \sigma(i) \neq i$.

  **Étape 4 : l’opération inverse.** On part d’une permutation $\tau$ sans point fixe de $\{1, \ldots, n - 1\}$, et de $k$.

  - On retrouve $j$ : c’est l’unique invité tel que $\tau(j) = k$.
  - On pose $\sigma(j) = n$, $\sigma(n) = k$, et $\sigma(i) = \tau(i)$ pour les autres.

  On obtient une permutation $\sigma$ sans point fixe, avec $\sigma(n) = k$. De plus $j \neq k$, car $\tau$ n’a pas de point fixe, donc $\sigma(k) = \tau(k) \neq n$ : $\sigma$ est bien du type étudié.

  **Conclusion.** On a une bijection : il y a $d_{n-1}$ permutations $\sigma$ de ce type.

  > **2.c. Démarche.** On additionne les deux cas, puis on multiplie par le nombre de choix de $k = \sigma(n)$.

  **Étape 1 : à $k$ fixé.** Pour chaque $k \in \{1, \ldots, n - 1\}$, les cas des questions 2.a et 2.b s’excluent. D’après le principe additif, il y a $d_{n-2} + d_{n-1}$ permutations sans point fixe telles que $\sigma(n) = k$.

  **Étape 2 : choix de $k$.** Dans une permutation sans point fixe, $\sigma(n) \neq n$ : $k$ peut prendre $n - 1$ valeurs, et chacune donne le même nombre de permutations.

  **Conclusion.**

  $$
  d_n = (n - 1)\left(d_{n-1} + d_{n-2}\right).
  $$

  *Vérification pour $n = 2$ :* $(2 - 1)(d_1 + d_0) = 0 + 1 = 1 = d_2$.

  > **3. Démarche.** On applique la relation de proche en proche.

  $d_4 = 3(2 + 1) = 9$, $d_5 = 4(9 + 2) = 44$, $d_6 = 5(44 + 9) = 265$, $d_7 = 6(265 + 44) = 1\,854$, $d_8 = 7(1\,854 + 265) = 14\,833$.

  > **4. Démarche.** On transforme la relation de récurrence : la suite $e_n = d_n - n\,d_{n-1}$ est géométrique de raison $-1$.

  Pour $n \geq 2$ : $d_n - n\,d_{n-1} = (n - 1)d_{n-1} + (n - 1)d_{n-2} - n\,d_{n-1} = -\big(d_{n-1} - (n - 1)\,d_{n-2}\big)$.

  En posant $e_n = d_n - n\,d_{n-1}$ pour $n \geq 1$, on a $e_n = -e_{n-1}$ pour $n \geq 2$, et $e_1 = d_1 - d_0 = -1$. La suite $(e_n)$ est géométrique de raison $-1$, donc $e_n = (-1)^{n-1} \times (-1) = (-1)^n$.

  > **5. Démarche.** On divise l’égalité de la question 4 par $n!$, puis on additionne les égalités obtenues : la somme est télescopique.

  **Étape 1 : diviser par $n!$.** L’égalité de la question 4, $d_n - n\,d_{n-1} = (-1)^n$, devient

  $$
  \frac{d_n}{n!} - \frac{n\,d_{n-1}}{n!} = \frac{(-1)^n}{n!}.
  $$

  Comme $n! = n \times (n - 1)!$, on a $\dfrac{n\,d_{n-1}}{n!} = \dfrac{d_{n-1}}{(n - 1)!} = p_{n-1}$. Donc, pour tout $n \geq 1$ :

  $$
  p_n - p_{n-1} = \frac{(-1)^n}{n!}.
  $$

  **Étape 2 : additionner.** On additionne ces égalités pour $1$, $2$, …, $n$. À gauche, les termes se simplifient deux à deux :

  $$
  p_n - p_0 = \sum_{k=1}^{n} \frac{(-1)^k}{k!}.
  $$

  **Étape 3 : intégrer $p_0$ à la somme.** On a $p_0 = \dfrac{d_0}{0!} = 1 = \dfrac{(-1)^0}{0!}$ : c’est le terme d’indice $k = 0$.

  **Conclusion.** $p_n = \displaystyle\sum_{k=0}^{n} \frac{(-1)^k}{k!}$.

  > **6. Démarche.** Calcul numérique ; l’événement « au moins un invité récupère son chapeau » est le contraire de « personne ».

  **Étape 1 : comparer avec $\dfrac{1}{\mathrm{e}}$.** $p_8 = \dfrac{14\,833}{40\,320} \approx 0{,}367\,882$, et $\dfrac{1}{\mathrm{e}} \approx 0{,}367\,879$ : l’écart est inférieur à $3 \times 10^{-6}$.

  **Étape 2 : revenir aux chapeaux.** La probabilité qu’au moins un invité récupère son chapeau est $1 - p_n \approx 1 - \dfrac{1}{\mathrm{e}} \approx 0{,}632$, soit environ $63\,\%$. Elle ne dépend presque pas de $n$ dès que $n \geq 5$ ($1 - p_5 = \dfrac{76}{120} \approx 0{,}633$) : il y a à peu près autant de chances avec $10$ invités qu’avec $1\,000$.

  > **7. Démarche.** On choisit d’abord les points fixes, puis on répartit les autres chapeaux sans point fixe : principe multiplicatif.

  Une permutation avec exactement $k$ points fixes est déterminée par :

  - l’ensemble de ses $k$ points fixes : $\dbinom{n}{k}$ choix ;
  - la permutation des $n - k$ autres éléments entre eux, qui ne doit avoir aucun point fixe : $d_{n-k}$ choix.

  Il y en a donc $\dbinom{n}{k}\,d_{n-k}$.

  > **8. Démarche.** Équiprobabilité sur les $5! = 120$ permutations, avec la formule de la question 7.

  **Étape 1 : loi de $X$.** On choisit les $k$ points fixes, puis un dérangement des $5 - k$ autres éléments.

  | $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | Nombre de permutations | $d_5 = 44$ | $5 \times d_4 = 45$ | $10 \times d_3 = 20$ | $10 \times d_2 = 10$ | $5 \times d_1 = 0$ | $1 \times d_0 = 1$ |
  | $P(X = k)$ | $\dfrac{44}{120}$ | $\dfrac{45}{120}$ | $\dfrac{20}{120}$ | $\dfrac{10}{120}$ | $0$ | $\dfrac{1}{120}$ |

  On vérifie que $44 + 45 + 20 + 10 + 0 + 1 = 120$. Il est impossible d’avoir exactement $4$ points fixes : le cinquième chapeau est alors forcément à son propriétaire.

  **Étape 2 : espérance.**

  $$
  \begin{aligned}
  E(X) &= \frac{0 \times 44 + 1 \times 45 + 2 \times 20 + 3 \times 10 + 4 \times 0 + 5 \times 1}{120} \\
  &= \frac{120}{120} \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** En moyenne, un seul invité récupère son chapeau. (C’est vrai pour tout $n$ : chacun des $n$ invités récupère son chapeau avec probabilité $\dfrac{1}{n}$.)

  **À retenir.** Pour établir une relation de récurrence entre des nombres d’objets, on distingue des cas selon ce que devient le dernier élément, et on construit une bijection avec des objets plus petits. Une relation de récurrence d’ordre $2$ peut parfois se transformer en une suite géométrique, qui donne une formule explicite.
---
