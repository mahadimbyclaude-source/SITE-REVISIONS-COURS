---
titre: La valeur la plus probable
type: application
notion: Espérance et variance
difficulte: Moyen
ordre: 11

enonce: |
  Soit $X$ une variable aléatoire de loi $\mathcal{B}(n\,;\,p)$, avec $0 < p < 1$. On note $p_k = P(X = k)$.

  1. Montrer que, pour tout entier $k$ compris entre $0$ et $n - 1$ :
     $$
     \frac{p_{k+1}}{p_k} = \frac{(n - k)\,p}{(k + 1)(1 - p)}.
     $$
  2. En déduire que $p_{k+1} > p_k$ si et seulement si $k < (n + 1)p - 1$.
  3. On prend $n = 10$ et $p = 0,3$. Déterminer les valeurs de $k$ pour lesquelles $p_{k+1} > p_k$, puis la valeur la plus probable de $X$. Comparer avec l’espérance.
  4. Même question avec $n = 15$ et $p = 0,4$.
  5. On prend $n = 7$ et $p = 0,5$. Calculer $(n + 1)p - 1$. Que se passe-t-il ?

indices:
  - |
    Écris $p_{k+1}$ et $p_k$ avec la formule de la loi binomiale. Pour le quotient des coefficients binomiaux, utilise $\dbinom{n}{k} = \dfrac{n!}{k!\,(n - k)!}$ : $\dfrac{(n - k)!}{(n - k - 1)!} = n - k$ et $\dfrac{(k + 1)!}{k!} = k + 1$.
  - |
    Question 2 : $p_{k+1} > p_k \iff \dfrac{p_{k+1}}{p_k} > 1 \iff (n - k)p > (k + 1)(1 - p)$ ; développe et simplifie. La suite des $p_k$ croît tant que $k < (n + 1)p - 1$, puis décroît.

correction: |
  > **1. Démarche.** On écrit les deux probabilités et on simplifie le quotient : d’une part les coefficients binomiaux, d’autre part les puissances de $p$ et de $1 - p$.

  $$
  \frac{p_{k+1}}{p_k} = \frac{\binom{n}{k+1}}{\binom{n}{k}} \times \frac{p^{k+1}(1 - p)^{n - k - 1}}{p^k(1 - p)^{n - k}} = \frac{k!\,(n - k)!}{(k + 1)!\,(n - k - 1)!} \times \frac{p}{1 - p} = \frac{n - k}{k + 1} \times \frac{p}{1 - p}.
  $$

  > **2. Démarche.** Les $p_k$ sont strictement positifs : $p_{k+1} > p_k$ équivaut à un quotient supérieur à $1$, puis on développe.

  $$
  p_{k+1} > p_k \iff (n - k)p > (k + 1)(1 - p) \iff np - kp > k + 1 - kp - p \iff k < np + p - 1 = (n + 1)p - 1.
  $$

  > **3. Démarche.** On calcule $(n + 1)p - 1$ et on en déduit où la suite des probabilités monte et où elle descend.

  $(n + 1)p - 1 = 11 \times 0,3 - 1 = 2,3$. Donc $p_{k+1} > p_k$ pour $k \in \{0\,;\,1\,;\,2\}$, et $p_{k+1} < p_k$ pour $k \geq 3$ : $p_0 < p_1 < p_2 < p_3 > p_4 > \dots$ La valeur la plus probable est $3$, égale à l’espérance $np = 3$.

  > **4. Démarche.** Même calcul.

  $(n + 1)p - 1 = 16 \times 0,4 - 1 = 5,4$. La suite croît jusqu’à $p_6$ puis décroît : la valeur la plus probable est $6$, égale à l’espérance $15 \times 0,4 = 6$.

  > **5. Démarche.** Quand $(n + 1)p - 1$ est un entier $m$, on a l’égalité $\dfrac{p_{m+1}}{p_m} = 1$.

  $(n + 1)p - 1 = 8 \times 0,5 - 1 = 3$ : pour $k = 3$, le quotient vaut exactement $1$, donc $p_4 = p_3$. Il y a deux valeurs les plus probables, $3$ et $4$ (de probabilité $\dbinom{7}{3} \times 0,5^7 = \dfrac{35}{128} \approx 0,273$ chacune), symétriques autour de l’espérance $3,5$.

  **À retenir.** Le quotient $\dfrac{p_{k+1}}{p_k}$ permet d’étudier les variations de la suite des probabilités d’une loi binomiale. Elle croît puis décroît, et sa valeur la plus probable est proche de l’espérance $np$.
---
