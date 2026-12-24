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

  **Étape 1 : quotient des deux probabilités.** On sépare les coefficients binomiaux et les puissances :

  $$
  \frac{p_{k+1}}{p_k} = \frac{\binom{n}{k+1}}{\binom{n}{k}} \times \frac{p^{k+1}(1 - p)^{n - k - 1}}{p^k(1 - p)^{n - k}}.
  $$

  **Étape 2 : coefficients binomiaux.**

  $$
  \begin{aligned}
  \frac{\binom{n}{k+1}}{\binom{n}{k}} &= \frac{n!}{(k + 1)!\,(n - k - 1)!} \times \frac{k!\,(n - k)!}{n!} \\
  &= \frac{n - k}{k + 1},
  \end{aligned}
  $$

  car $(k + 1)! = (k + 1) \times k!$ et $(n - k)! = (n - k) \times (n - k - 1)!$.

  **Étape 3 : puissances.** Il reste un facteur $p$ au numérateur et un facteur $1 - p$ au dénominateur : $\dfrac{p}{1 - p}$.

  **Conclusion.** $\dfrac{p_{k+1}}{p_k} = \dfrac{(n - k)\,p}{(k + 1)(1 - p)}$.

  > **2. Démarche.** Les $p_k$ sont strictement positifs : $p_{k+1} > p_k$ équivaut à un quotient supérieur à $1$, puis on développe.

  **Étape 1 : quotient supérieur à $1$.** Tous ces nombres sont strictement positifs, donc $p_{k+1} > p_k$ équivaut à $(n - k)p > (k + 1)(1 - p)$.

  **Étape 2 : développement.**

  $$
  \begin{aligned}
  &\ np - kp > k + 1 - kp - p \\
  \iff&\ np > k + 1 - p \\
  \iff&\ k < np + p - 1 \\
  \iff&\ k < (n + 1)p - 1.
  \end{aligned}
  $$

  **Conclusion.** $p_{k+1} > p_k$ si et seulement si $k < (n + 1)p - 1$.

  > **3. Démarche.** On calcule $(n + 1)p - 1$ et on en déduit où la suite des probabilités monte et où elle descend.

  **Étape 1 : seuil.** $(n + 1)p - 1 = 11 \times 0{,}3 - 1 = 2{,}3$.

  **Étape 2 : variations.** $p_{k+1} > p_k$ pour $k = 0$, $1$ et $2$. Pour $k \geq 3$, $p_{k+1} < p_k$. Donc :

  $$
  p_0 < p_1 < p_2 < p_3 > p_4 > \dots > p_{10}.
  $$

  **Conclusion.** La valeur la plus probable est $3$. Elle est égale à l’espérance $np = 10 \times 0{,}3 = 3$.

  > **4. Démarche.** Même calcul.

  **Étape 1 : seuil.** $(n + 1)p - 1 = 16 \times 0{,}4 - 1 = 5{,}4$.

  **Étape 2 : variations.** $p_{k+1} > p_k$ pour $k = 0, 1, \dots, 5$ : les probabilités augmentent jusqu’à $p_6$, puis diminuent.

  **Conclusion.** La valeur la plus probable est $6$, égale à l’espérance $15 \times 0{,}4 = 6$.

  > **5. Démarche.** Quand $(n + 1)p - 1$ est un entier $m$, on a l’égalité $\dfrac{p_{m+1}}{p_m} = 1$.

  **Étape 1 : seuil.** $(n + 1)p - 1 = 8 \times 0{,}5 - 1 = 3$ : c’est un entier.

  **Étape 2 : cas $k = 3$.** Le quotient vaut exactement $1$ :

  $$
  \frac{p_4}{p_3} = \frac{(7 - 3) \times 0{,}5}{(3 + 1) \times 0{,}5} = 1.
  $$

  Donc $p_4 = p_3 = \dbinom{7}{3} \times 0{,}5^7 = \dfrac{35}{128} \approx 0{,}273$.

  **Conclusion.** Il y a deux valeurs les plus probables, $3$ et $4$, symétriques autour de l’espérance $3{,}5$.

  **À retenir.** Le quotient $\dfrac{p_{k+1}}{p_k}$ permet d’étudier les variations de la suite des probabilités d’une loi binomiale. Elle croît puis décroît, et sa valeur la plus probable est proche de l’espérance $np$.
---
