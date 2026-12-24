---
titre: La valeur la plus probable
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - loi-binomiale
  - derivation-convexite
ordre: 1
enonce: |
  Soit $n \geq 1$ un entier, $p$ un réel tel que $0 < p < 1$, et $X$ une variable aléatoire qui suit la loi binomiale $\mathcal{B}(n\,;p)$. Pour $k \in \{0, \ldots, n\}$, on note $\pi_k = P(X = k)$. Une valeur $k$ pour laquelle $\pi_k$ est maximal s’appelle un **mode** de $X$ : c’est une valeur la plus probable.

  Pour tout réel $x$, on note $\lfloor x \rfloor$ la **partie entière** de $x$ : le plus grand entier inférieur ou égal à $x$. Par exemple, $\lfloor 3{,}3 \rfloor = 3$ et $\lfloor 4 \rfloor = 4$.

  **Partie A. Le mode d’une loi binomiale**

  1. Montrer que, pour tout $k \in \{0, \ldots, n - 1\}$ :
     $$
     \frac{\pi_{k+1}}{\pi_k} = \frac{(n - k)\,p}{(k + 1)(1 - p)}.
     $$
  2. En déduire que $\pi_{k+1} \geq \pi_k$ si et seulement si $k \leq (n + 1)p - 1$, avec égalité $\pi_{k+1} = \pi_k$ si et seulement si $k = (n + 1)p - 1$.
  3. On pose $m = \lfloor (n + 1)p \rfloor$. Montrer que :
     - si $(n + 1)p$ n’est pas un entier, $X$ a un unique mode, égal à $m$ ;
     - si $(n + 1)p$ est un entier, $X$ a exactement deux modes, $m - 1$ et $m$.
  4. Déterminer le ou les modes dans les cas suivants, et calculer la probabilité correspondante à $10^{-4}$ près : $\mathcal{B}(10\,;0{,}3)$, puis $\mathcal{B}(9\,;0{,}4)$.
  5. Montrer que tout mode $k_0$ de $X$ vérifie $np - 1 < k_0 < np + 1$ : la valeur la plus probable est toujours à moins de $1$ de l’espérance.

  **Partie B. Retrouver $p$**

  6. Dans une usine, le nombre de pièces défectueuses dans un lot de $50$ suit une loi binomiale $\mathcal{B}(50\,;p)$, où $p$ est inconnu. Une longue observation montre que la valeur la plus probable est $4$, et qu’elle est la seule. Que peut-on en déduire sur $p$ ?
  7. On fixe $n$ et un entier $k$ tel que $0 < k < n$, et l’on considère la fonction $f$ définie sur $\interff{0}{1}$ par $f(p) = \dbinom{n}{k}p^k(1 - p)^{n-k}$. Montrer que $f$ admet un maximum en $p = \dfrac{k}{n}$. Interpréter : on a observé $k$ succès en $n$ épreuves ; quelle valeur de $p$ rend cette observation la plus probable ?
indices:
  - |
    Piste générale : écris $\pi_k = \dbinom{n}{k}p^k(1 - p)^{n-k}$ et simplifie le rapport avec les factorielles. Comme $\pi_k > 0$, comparer $\pi_{k+1}$ et $\pi_k$ revient à comparer ce rapport à $1$. La suite $(\pi_k)$ croît tant que $k \leq (n + 1)p - 1$, puis décroît.
  - |
    Plus précis : $\dfrac{\binom{n}{k+1}}{\binom{n}{k}} = \dfrac{n - k}{k + 1}$. Pour la question 5, utilise $x - 1 < \lfloor x \rfloor \leq x$. Pour la question 7, factorise $f'(p)$ par $p^{k-1}(1 - p)^{n-k-1}$ : il reste $k(1 - p) - (n - k)p = k - np$.
correction: |
  > **1. Démarche.** On écrit les deux probabilités et on simplifie le quotient des coefficients binomiaux avec les factorielles.

  $$
  \begin{aligned}
  \frac{\pi_{k+1}}{\pi_k} &= \frac{\binom{n}{k+1}p^{k+1}(1 - p)^{n-k-1}}{\binom{n}{k}p^k(1 - p)^{n-k}} \\
  &= \frac{\binom{n}{k+1}}{\binom{n}{k}} \times \frac{p}{1 - p},
  \end{aligned}
  $$

  et

  $$
  \begin{aligned}
  \frac{\binom{n}{k+1}}{\binom{n}{k}} &= \frac{n!}{(k + 1)!\,(n - k - 1)!} \times \frac{k!\,(n - k)!}{n!} \\
  &= \frac{n - k}{k + 1}.
  \end{aligned}
  $$

  D’où $\dfrac{\pi_{k+1}}{\pi_k} = \dfrac{(n - k)\,p}{(k + 1)(1 - p)}$.

  > **2. Démarche.** $\pi_k > 0$, donc $\pi_{k+1} \geq \pi_k$ équivaut à un rapport supérieur ou égal à $1$ ; on multiplie par le dénominateur, qui est positif.

  **Étape 1 : passer au rapport.** Comme $\pi_k > 0$ :

  $$
  \pi_{k+1} \geq \pi_k \iff \frac{\pi_{k+1}}{\pi_k} \geq 1.
  $$

  **Étape 2 : résoudre.** On remplace le rapport par l’expression de la question 1, puis on multiplie par $(k + 1)(1 - p) > 0$ :

  $$
  \begin{aligned}
  & \pi_{k+1} \geq \pi_k \\
  \iff\ & (n - k)\,p \geq (k + 1)(1 - p) \\
  \iff\ & np - kp \geq k + 1 - kp - p \\
  \iff\ & np + p - 1 \geq k \\
  \iff\ & k \leq (n + 1)p - 1.
  \end{aligned}
  $$

  **Conclusion.** $\pi_{k+1} \geq \pi_k \iff k \leq (n + 1)p - 1$. Les mêmes équivalences, avec des égalités, donnent $\pi_{k+1} = \pi_k \iff k = (n + 1)p - 1$.

  > **3. Démarche.** La question 2 dit que la suite $(\pi_k)$ croît, puis décroît ; on regarde où se fait le changement, selon que $(n + 1)p$ est entier ou non.

  On pose $x = (n + 1)p$, avec $0 < x < n + 1$, et $m = \lfloor x \rfloor$, donc $0 \leq m \leq n$. D’après la question 2, $\pi_{k+1} > \pi_k$ si $k < x - 1$, et $\pi_{k+1} < \pi_k$ si $k > x - 1$.

  **Étape 1 : $x$ n’est pas entier.** Alors $m < x < m + 1$.

  - Pour $k \leq m - 1$, on a $k < x - 1$, donc $\pi_{k+1} > \pi_k$.
  - Pour $k \geq m$, on a $k > x - 1$, donc $\pi_{k+1} < \pi_k$.

  Ainsi $\pi_0 < \pi_1 < \cdots < \pi_m$ et $\pi_m > \pi_{m+1} > \cdots > \pi_n$ : $m$ est l’unique mode.

  **Étape 2 : $x$ est entier.** Alors $x = m$, avec $1 \leq m \leq n$.

  - Pour $k \leq m - 2$, on a $k < x - 1$, donc $\pi_{k+1} > \pi_k$.
  - Pour $k = m - 1$, on a $k = x - 1$, donc $\pi_m = \pi_{m-1}$.
  - Pour $k \geq m$, on a $k > x - 1$, donc $\pi_{k+1} < \pi_k$.

  Le maximum est atteint exactement en $m - 1$ et en $m$.

  **Conclusion.** Si $(n + 1)p$ n’est pas entier, l’unique mode est sa partie entière. S’il est entier, il y a deux modes : $(n + 1)p - 1$ et $(n + 1)p$.

  > **4. Démarche.** On calcule $(n + 1)p$, puis les probabilités à la calculatrice.

  **Étape 1 : loi $\mathcal{B}(10\,;\,0{,}3)$.** $(n + 1)p = 11 \times 0{,}3 = 3{,}3$ n’est pas entier : le mode est $3$. À la calculatrice :

  $$
  P(X = 3) = \binom{10}{3}0{,}3^3 \times 0{,}7^7 \approx 0{,}266\,8.
  $$

  **Étape 2 : loi $\mathcal{B}(9\,;\,0{,}4)$.** $(n + 1)p = 10 \times 0{,}4 = 4$ est entier : il y a deux modes, $3$ et $4$. À la calculatrice, $P(X = 3) = P(X = 4) \approx 0{,}250\,8$.

  *Vérification de l’égalité :*

  $$
  \begin{aligned}
  P(X = 3) &= \binom{9}{3}0{,}4^3 \times 0{,}6^6 \\
  &= 84 \times 0{,}4^3 \times 0{,}6^6,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  P(X = 4) &= \binom{9}{4}0{,}4^4 \times 0{,}6^5 \\
  &= 126 \times 0{,}4^4 \times 0{,}6^5.
  \end{aligned}
  $$

  Leur quotient vaut

  $$
  \begin{aligned}
  \frac{P(X = 4)}{P(X = 3)} &= \frac{126 \times 0{,}4}{84 \times 0{,}6} \\
  &= \frac{50{,}4}{50{,}4} \\
  &= 1.
  \end{aligned}
  $$

  > **5. Démarche.** Un mode vaut $m$ ou $m - 1$, avec $x - 1 < m \leq x$ ; on écrit $x = np + p$ et on utilise $0 < p < 1$.

  Avec $x = (n + 1)p = np + p$ :

  - si $k_0 = m$ : $x - 1 < m \leq x$, donc $np + p - 1 < k_0 \leq np + p$. Comme $p - 1 > -1$ et $p < 1$ : $np - 1 < k_0 < np + 1$ ;
  - si $k_0 = m - 1$ (cas où $x = m$ est entier) : $k_0 = np + p - 1$, et $-1 < p - 1 < 0$, donc $np - 1 < k_0 < np$.

  Dans tous les cas, $|k_0 - np| < 1$ : la valeur la plus probable est l’entier, ou l’un des deux entiers, le plus proche de l’espérance $E(X) = np$, à une unité près.

  > **6. Démarche.** Le mode est unique et vaut $4$ : d’après la question 3, $51p$ n’est pas entier et $\lfloor 51p \rfloor = 4$.

  D’après la question 3 avec $n = 50$ : l’unicité du mode impose que $51p$ ne soit pas un entier, et le mode vaut alors $\lfloor 51p \rfloor = 4$. Donc $4 < 51p < 5$, soit :

  $$
  \frac{4}{51} < p < \frac{5}{51},
  $$

  $$
  \text{c’est-à-dire environ } 0{,}078\,4 < p < 0{,}098\,0.
  $$

  Si l’on avait $51p = 4$ ou $51p = 5$, il y aurait deux modes ($3$ et $4$, ou $4$ et $5$).

  > **7. Démarche.** On dérive $f$ comme un produit, on factorise, et on étudie le signe de la dérivée.

  **Étape 1 : dérivée.** $f$ est dérivable sur $\interff{0}{1}$, et $1 \leq k \leq n - 1$. On dérive le produit, puis on factorise :

  $$
  \begin{aligned}
  f'(p) &= \binom{n}{k}\left[k\,p^{k-1}(1 - p)^{n-k} - (n - k)\,p^k(1 - p)^{n-k-1}\right] \\
  &= \binom{n}{k}p^{k-1}(1 - p)^{n-k-1}\big[k(1 - p) - (n - k)p\big] \\
  &= \binom{n}{k}p^{k-1}(1 - p)^{n-k-1}(k - np).
  \end{aligned}
  $$

  **Étape 2 : signe.** Sur $\interoo{0}{1}$, $p^{k-1}(1 - p)^{n-k-1} > 0$, donc $f'(p)$ a le signe de $k - np$ :

  - $f'(p) > 0$ pour $p < \dfrac{k}{n}$ ;
  - $f'(p) < 0$ pour $p > \dfrac{k}{n}$.

  **Étape 3 : maximum.** $f$ est croissante sur $\interff{0}{\frac{k}{n}}$ et décroissante sur $\interff{\frac{k}{n}}{1}$ : elle a un maximum en $p = \dfrac{k}{n}$.

  **Conclusion.** Si l’on a observé $k$ succès en $n$ épreuves, la valeur de $p$ qui rend cette observation la plus probable est la fréquence observée $\dfrac{k}{n}$. C’est le principe du **maximum de vraisemblance** : il justifie que l’on estime une probabilité inconnue par une fréquence.

  **À retenir.** Pour trouver le maximum d’une suite de termes positifs, on compare le rapport de deux termes consécutifs à $1$ : la suite croît tant que ce rapport est supérieur à $1$. Pour une loi binomiale, la valeur la plus probable est à moins d’une unité de l’espérance $np$.
---
