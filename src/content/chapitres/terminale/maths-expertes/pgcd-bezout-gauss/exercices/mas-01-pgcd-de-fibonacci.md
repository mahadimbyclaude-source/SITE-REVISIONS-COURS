---
titre: Le PGCD des nombres de Fibonacci
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - pgcd-bezout-gauss
  - Suites et récurrence (spé maths)
ordre: 1
enonce: |
  La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et, pour tout entier naturel $n$, $F_{n+2} = F_{n+1} + F_n$. Ses premiers termes sont $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, \ldots$

  On va démontrer une propriété remarquable : pour tous entiers $m, n \geq 1$,
  $$
  \operatorname{PGCD}(F_m, F_n) = F_{\operatorname{PGCD}(m, n)}.
  $$

  **Partie A. Deux outils**

  1. Montrer que, pour tout entier naturel $n$, $\operatorname{PGCD}(F_{n+1}, F_n) = 1$.
  2. Soit $m \geq 1$ un entier fixé. Montrer par récurrence sur $n \geq 1$ que
     $$
     F_{m+n} = F_mF_{n+1} + F_{m-1}F_n.
     $$
  3. Soit $a$, $b$, $c$ trois entiers tels que $\operatorname{PGCD}(c, b) = 1$. Montrer que $\operatorname{PGCD}(ac, b) = \operatorname{PGCD}(a, b)$.

  **Partie B. Le théorème**

  4. Déduire des questions précédentes que, pour tous $m, n \geq 1$, $\operatorname{PGCD}(F_{m+n}, F_n) = \operatorname{PGCD}(F_m, F_n)$.
  5. En déduire que, si $a > b \geq 1$, alors $\operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_{a-b}, F_b)$, puis que $\operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_r, F_b)$, où $r$ est le reste de la division euclidienne de $a$ par $b$.
  6. En suivant l’algorithme d’Euclide sur les indices, démontrer que $\operatorname{PGCD}(F_m, F_n) = F_{\operatorname{PGCD}(m, n)}$.

  **Partie C. Applications**

  7. Sans calculer de PGCD « à la main », donner $\operatorname{PGCD}(F_{12}, F_{18})$. Vérifier avec $F_{12} = 144$ et $F_{18} = 2\,584$.
  8. Montrer que, pour $n \geq 3$, $F_n$ divise $F_m$ si et seulement si $n$ divise $m$.
  9. En déduire que si $F_m$ est premier, avec $m \geq 5$, alors $m$ est premier. La réciproque est-elle vraie ? On donne $F_{19} = 4\,181 = 37 \times 113$.
indices:
  - |
    Piste générale : un diviseur commun de $F_{n+2}$ et $F_{n+1}$ divise $F_{n+2} - F_{n+1} = F_n$ ; procède par récurrence. Pour la question 3, un diviseur commun $d$ de $ac$ et $b$ est premier avec $c$ ; utilise le théorème de Gauss.
  - |
    Plus précis : pour la question 4, $\operatorname{PGCD}(F_{m+n}, F_n) = \operatorname{PGCD}(F_mF_{n+1} + F_{m-1}F_n, F_n) = \operatorname{PGCD}(F_mF_{n+1}, F_n)$, car on peut retrancher un multiple de $F_n$. Pour la question 8, si $F_n$ divise $F_m$, alors $F_{\operatorname{PGCD}(m, n)} = F_n$ ; or la suite $(F_k)$ est strictement croissante à partir de $k = 2$.
correction: |
  > **1. Démarche.** Récurrence : un diviseur commun de deux termes consécutifs divise le terme précédent.

  Pour $n \in \N$, on note $\mathcal{P}(n)$ la propriété : « $\operatorname{PGCD}(F_{n+1}, F_n) = 1$ ».

  **Initialisation.** $\operatorname{PGCD}(F_1, F_0) = \operatorname{PGCD}(1, 0) = 1$ : $\mathcal{P}(0)$ est vraie.

  **Hérédité.** On suppose que $\mathcal{P}(n)$ est vraie pour un entier $n$. Soit $d$ un diviseur commun positif de $F_{n+2}$ et $F_{n+1}$. Il divise leur différence :

  $$
  F_{n+2} - F_{n+1} = F_n.
  $$

  $d$ est donc un diviseur commun de $F_{n+1}$ et $F_n$, qui sont premiers entre eux. Donc $d = 1$ : $\mathcal{P}(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $\operatorname{PGCD}(F_{n+1}, F_n) = 1$ : deux termes consécutifs sont premiers entre eux.

  > **2. Démarche.** Récurrence « double » sur $n$ : on vérifie $n = 1$ et $n = 2$, puis on additionne les formules aux rangs $n$ et $n + 1$.

  On fixe $m \geq 1$, et on raisonne par récurrence sur $n$. Comme chaque terme dépend des deux précédents, on vérifie deux rangs au départ.

  **Initialisation.**

  - Pour $n = 1$ : $F_mF_2 + F_{m-1}F_1 = F_m + F_{m-1} = F_{m+1}$.
  - Pour $n = 2$ : $F_mF_3 + F_{m-1}F_2 = 2F_m + F_{m-1} = F_m + F_{m+1} = F_{m+2}$.

  La formule est vraie aux rangs $1$ et $2$.

  **Hérédité.** On suppose la formule vraie aux rangs $n$ et $n + 1$ :

  $$
  \begin{aligned}
  F_{m+n} &= F_mF_{n+1} + F_{m-1}F_n, \\
  F_{m+n+1} &= F_mF_{n+2} + F_{m-1}F_{n+1}.
  \end{aligned}
  $$

  On additionne ces deux égalités. La somme de deux termes consécutifs est le terme suivant :

  $$
  \begin{aligned}
  F_{m+n+2} &= F_{m+n} + F_{m+n+1} \\
  &= F_m\left(F_{n+1} + F_{n+2}\right) + F_{m-1}\left(F_n + F_{n+1}\right) \\
  &= F_mF_{n+3} + F_{m-1}F_{n+2}.
  \end{aligned}
  $$

  C’est la formule au rang $n + 2$.

  **Conclusion.** Pour tous entiers $m \geq 1$ et $n \geq 1$, $F_{m+n} = F_mF_{n+1} + F_{m-1}F_n$.

  > **3. Démarche.** On montre que $ac$ et $b$ ont les mêmes diviseurs communs que $a$ et $b$ ; le sens difficile utilise le théorème de Gauss.

  On montre que les couples $(ac, b)$ et $(a, b)$ ont les mêmes diviseurs communs.

  **Étape 1 : sens facile.** Un diviseur commun de $a$ et $b$ divise $ac$ et $b$.

  **Étape 2 : réciproque.** Soit $d$ un diviseur commun de $ac$ et $b$.

  - $d$ est premier avec $c$ : un diviseur commun de $d$ et $c$ divise $b$ et $c$, qui sont premiers entre eux, donc il vaut $1$ ou $-1$.
  - $d$ divise $ac$ et est premier avec $c$ : d’après le théorème de Gauss, $d$ divise $a$.

  Donc $d$ est un diviseur commun de $a$ et $b$.

  **Conclusion.** Les deux couples ont les mêmes diviseurs communs, donc le même PGCD : $\operatorname{PGCD}(ac, b) = \operatorname{PGCD}(a, b)$.

  > **4. Démarche.** On remplace $F_{m+n}$ par la formule de la question 2, on retire le multiple de $F_n$, puis on utilise les questions 3 et 1.

  On sait que $\operatorname{PGCD}(x + kb, b) = \operatorname{PGCD}(x, b)$ pour tout entier $k$. Donc

  $$
  \begin{aligned}
  & \operatorname{PGCD}(F_{m+n}, F_n) \\
  =\ & \operatorname{PGCD}(F_mF_{n+1} + F_{m-1}F_n, F_n) \\
  =\ & \operatorname{PGCD}(F_mF_{n+1}, F_n) \\
  =\ & \operatorname{PGCD}(F_m, F_n),
  \end{aligned}
  $$

  la dernière égalité venant de la question 3, puisque $\operatorname{PGCD}(F_{n+1}, F_n) = 1$.

  > **5. Démarche.** On applique la question 4 avec $m = a - b$ et $n = b$, puis on itère : retirer $b$ autant de fois que nécessaire revient à prendre le reste.

  **Étape 1 : retirer $b$ une fois.** On applique la question 4 avec $m = a - b \geq 1$ et $n = b$, donc $m + n = a$ :

  $$
  \operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_{a-b}, F_b).
  $$

  **Étape 2 : recommencer.** Tant que $a - kb \geq 1$, on a de même

  $$
  \operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_{a-kb}, F_b).
  $$

  **Étape 3 : arriver au reste.** On écrit $a = bq + r$, avec $0 \leq r < b$.

  - Si $r \geq 1$, on retire $q$ fois $b$ et on obtient $\operatorname{PGCD}(F_r, F_b)$.
  - Si $r = 0$, on retire $q - 1$ fois $b$ et on obtient $\operatorname{PGCD}(F_b, F_b) = F_b$. Comme $F_0 = 0$, c’est aussi $\operatorname{PGCD}(F_0, F_b)$.

  **Conclusion.** Dans tous les cas, $\operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_r, F_b)$.

  > **6. Démarche.** L’algorithme d’Euclide remplace $(a, b)$ par $(b, r)$ jusqu’à un reste nul ; la question 5 montre que $\operatorname{PGCD}(F_a, F_b)$ ne change pas à chaque étape.

  On suppose $m \geq n$, quitte à échanger les deux nombres.

  **Étape 1 : l’algorithme d’Euclide pour $m$ et $n$.** Il remplace chaque couple $(a, b)$ par $(b, r)$, où $r$ est le reste de la division de $a$ par $b$. Il s’arrête au couple $(d, 0)$, avec $d = \operatorname{PGCD}(m, n)$.

  **Étape 2 : ce qui ne change pas.** D’après la question 5, à chaque étape :

  $$
  \operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_b, F_r).
  $$

  **Étape 3 : dernière étape.** On arrive à

  $$
  \begin{aligned}
  \operatorname{PGCD}(F_d, F_0) &= \operatorname{PGCD}(F_d, 0) \\
  &= F_d.
  \end{aligned}
  $$

  **Conclusion.** $\operatorname{PGCD}(F_m, F_n) = F_{\operatorname{PGCD}(m, n)}$.

  > **7. Démarche.** On applique le théorème : $\operatorname{PGCD}(12, 18) = 6$.

  $\operatorname{PGCD}(F_{12}, F_{18}) = F_6 = 8$. Vérification : $144 = 8 \times 18$ et $2\,584 = 8 \times 323$, avec $\operatorname{PGCD}(18, 323) = 1$ ($323 = 17 \times 19$ n’est pas divisible par $2$ ni par $3$).

  > **8. Démarche.** $F_n$ divise $F_m$ si et seulement si $\operatorname{PGCD}(F_m, F_n) = F_n$ ; on traduit avec le théorème, puis on utilise la stricte croissance de $(F_k)$ à partir de $k = 2$.

  **Étape 1 : la suite prend des valeurs distinctes à partir du rang $2$.** Pour $k \geq 2$, $F_{k+1} = F_k + F_{k-1} > F_k$ : la suite est strictement croissante à partir de ce rang.

  **Étape 2 : si $n$ divise $m$.** Alors $\operatorname{PGCD}(m, n) = n$. D’après la question 6, $\operatorname{PGCD}(F_m, F_n) = F_n$, donc $F_n$ divise $F_m$.

  **Étape 3 : si $F_n$ divise $F_m$, avec $n \geq 3$.** On pose $d = \operatorname{PGCD}(m, n)$. D’après la question 6 :

  $$
  F_d = \operatorname{PGCD}(F_m, F_n) = F_n.
  $$

  - $d$ ne vaut ni $1$ ni $2$ : sinon $F_d = 1$, alors que $F_n \geq F_3 = 2$.
  - Donc $d \geq 3$. D’après l’étape 1, $F_d = F_n$ donne $d = n$.

  Ainsi $n = \operatorname{PGCD}(m, n)$ divise $m$.

  **Conclusion.** Pour $n \geq 3$, $F_n$ divise $F_m$ si et seulement si $n$ divise $m$.

  > **9. Démarche.** Contraposée : si $m \geq 5$ n’est pas premier, on lui trouve un diviseur $k$ avec $3 \leq k < m$, et la question 8 fournit un diviseur $F_k$ de $F_m$.

  On démontre la contraposée : si $m \geq 5$ n’est pas premier, alors $F_m$ n’est pas premier.

  **Étape 1 : un diviseur de $m$.** On écrit $m = nk$ avec $2 \leq n \leq k < m$. Alors $k^2 \geq nk = m \geq 5$, donc $k \geq 3$.

  **Étape 2 : un diviseur de $F_m$.** D’après la question 8, $F_k$ divise $F_m$. Comme $3 \leq k < m$ et que la suite est strictement croissante à partir du rang $2$ :

  $$
  2 \leq F_k < F_m.
  $$

  $F_m$ a donc un diviseur différent de $1$ et de lui-même : il n’est pas premier.

  **Conclusion.** Par contraposée, si $F_m$ est premier avec $m \geq 5$, alors $m$ est premier.

  **Étape 3 : la réciproque est fausse.** $19$ est premier, mais $F_{19} = 37 \times 113$ ne l’est pas.

  *Remarque :* $F_4 = 3$ est premier alors que $4$ ne l’est pas. C’est pourquoi on a supposé $m \geq 5$.

  **À retenir.** Pour calculer un PGCD, on peut retrancher à un nombre un multiple de l’autre ; et si $\operatorname{PGCD}(c, b) = 1$, multiplier un nombre par $c$ ne change pas son PGCD avec $b$ (théorème de Gauss). L’algorithme d’Euclide transporte alors les propriétés d’une étape à l’autre.
---
