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

  Soit $\mathcal{P}(n)$ : « $\operatorname{PGCD}(F_{n+1}, F_n) = 1$ ». $\mathcal{P}(0)$ est vraie : $\operatorname{PGCD}(1, 0) = 1$. Si $\mathcal{P}(n)$ est vraie, soit $d$ un diviseur commun positif de $F_{n+2}$ et $F_{n+1}$ : il divise $F_{n+2} - F_{n+1} = F_n$, donc il divise $F_{n+1}$ et $F_n$, donc $d = 1$. $\mathcal{P}(n + 1)$ est vraie.

  > **2. Démarche.** Récurrence « double » sur $n$ : on vérifie $n = 1$ et $n = 2$, puis on additionne les formules aux rangs $n$ et $n + 1$.

  Pour $n = 1$ : $F_mF_2 + F_{m-1}F_1 = F_m + F_{m-1} = F_{m+1}$. Pour $n = 2$ : $F_mF_3 + F_{m-1}F_2 = 2F_m + F_{m-1} = F_m + F_{m+1} = F_{m+2}$.

  Si la formule est vraie aux rangs $n$ et $n + 1$, on les additionne :

  $$
  F_{m+n} + F_{m+n+1} = F_m\left(F_{n+1} + F_{n+2}\right) + F_{m-1}\left(F_n + F_{n+1}\right), \quad \text{soit} \quad F_{m+n+2} = F_mF_{n+3} + F_{m-1}F_{n+2}.
  $$

  C’est la formule au rang $n + 2$. Elle est donc vraie pour tout $n \geq 1$.

  > **3. Démarche.** On montre que $ac$ et $b$ ont les mêmes diviseurs communs que $a$ et $b$ ; le sens difficile utilise le théorème de Gauss.

  Tout diviseur commun de $a$ et $b$ divise $ac$ et $b$. Réciproquement, soit $d$ un diviseur commun de $ac$ et $b$. Un diviseur commun de $d$ et $c$ divise $b$ et $c$, donc vaut $\pm 1$ : $d$ est premier avec $c$. Comme $d$ divise $ac$ et est premier avec $c$, le théorème de Gauss donne que $d$ divise $a$. Les deux couples ont les mêmes diviseurs communs, donc le même PGCD.

  > **4. Démarche.** On remplace $F_{m+n}$ par la formule de la question 2, on retire le multiple de $F_n$, puis on utilise les questions 3 et 1.

  On sait que $\operatorname{PGCD}(x + kb, b) = \operatorname{PGCD}(x, b)$ pour tout entier $k$. Donc

  $$
  \operatorname{PGCD}(F_{m+n}, F_n) = \operatorname{PGCD}(F_mF_{n+1} + F_{m-1}F_n, F_n) = \operatorname{PGCD}(F_mF_{n+1}, F_n) = \operatorname{PGCD}(F_m, F_n),
  $$

  la dernière égalité venant de la question 3, puisque $\operatorname{PGCD}(F_{n+1}, F_n) = 1$.

  > **5. Démarche.** On applique la question 4 avec $m = a - b$ et $n = b$, puis on itère : retirer $b$ autant de fois que nécessaire revient à prendre le reste.

  Avec $m = a - b \geq 1$ et $n = b$ : $\operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_{a-b}, F_b)$. En répétant, $\operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_{a-qb}, F_b)$ tant que $a - qb \geq 1$. Si $a = bq + r$ avec $1 \leq r < b$, on obtient $\operatorname{PGCD}(F_r, F_b)$. Si $r = 0$, on arrive à $\operatorname{PGCD}(F_b, F_b) = F_b = \operatorname{PGCD}(F_0, F_b)$, car $F_0 = 0$. Dans tous les cas, $\operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_r, F_b)$.

  > **6. Démarche.** L’algorithme d’Euclide remplace $(a, b)$ par $(b, r)$ jusqu’à un reste nul ; la question 5 montre que $\operatorname{PGCD}(F_a, F_b)$ ne change pas à chaque étape.

  Supposons $m \geq n$ (le cas $m = n$ est immédiat). L’algorithme d’Euclide produit une suite de couples $(a, b) \to (b, r)$ qui se termine par $(d, 0)$, avec $d = \operatorname{PGCD}(m, n)$. À chaque étape, d’après la question 5, $\operatorname{PGCD}(F_a, F_b) = \operatorname{PGCD}(F_b, F_r)$. À la fin, on obtient $\operatorname{PGCD}(F_d, F_0) = \operatorname{PGCD}(F_d, 0) = F_d$. Donc $\operatorname{PGCD}(F_m, F_n) = F_{\operatorname{PGCD}(m, n)}$.

  > **7. Démarche.** On applique le théorème : $\operatorname{PGCD}(12, 18) = 6$.

  $\operatorname{PGCD}(F_{12}, F_{18}) = F_6 = 8$. Vérification : $144 = 8 \times 18$ et $2\,584 = 8 \times 323$, avec $\operatorname{PGCD}(18, 323) = 1$ ($323 = 17 \times 19$ n’est pas divisible par $2$ ni par $3$).

  > **8. Démarche.** $F_n$ divise $F_m$ si et seulement si $\operatorname{PGCD}(F_m, F_n) = F_n$ ; on traduit avec le théorème, puis on utilise la stricte croissance de $(F_k)$ à partir de $k = 2$.

  La suite est strictement croissante à partir du rang $2$ : $F_{k+1} = F_k + F_{k-1} > F_k$ pour $k \geq 2$. Elle prend donc des valeurs distinctes sur les indices $k \geq 2$.

  - Si $n$ divise $m$, $\operatorname{PGCD}(m, n) = n$, donc $\operatorname{PGCD}(F_m, F_n) = F_n$ : $F_n$ divise $F_m$.
  - Si $F_n$ divise $F_m$ ($n \geq 3$), alors $F_d = \operatorname{PGCD}(F_m, F_n) = F_n$, avec $d = \operatorname{PGCD}(m, n)$. Si $d$ valait $1$ ou $2$, on aurait $F_d = 1 < 2 = F_3 \leq F_n$ : impossible. Donc $d \geq 3$, et comme la suite prend des valeurs distinctes sur les indices $\geq 2$, $F_d = F_n$ donne $d = n$ : $n$ divise $m$.

  > **9. Démarche.** Contraposée : si $m \geq 5$ n’est pas premier, on lui trouve un diviseur $k$ avec $3 \leq k < m$, et la question 8 fournit un diviseur $F_k$ de $F_m$.

  Soit $m \geq 5$ non premier : $m = nk$ avec $2 \leq n \leq k < m$. Alors $k^2 \geq nk = m \geq 5$, donc $k \geq 3$. D’après la question 8, $F_k$ divise $F_m$, et $2 \leq F_k < F_m$ (stricte croissance) : $F_m$ n’est pas premier. Par contraposée, si $F_m$ est premier avec $m \geq 5$, alors $m$ est premier.

  La réciproque est fausse : $19$ est premier, mais $F_{19} = 37 \times 113$ ne l’est pas. (Et $F_4 = 3$ est premier alors que $4$ ne l’est pas : c’est pourquoi on a supposé $m \geq 5$.)

  **À retenir.** Pour calculer un PGCD, on peut retrancher à un nombre un multiple de l’autre ; et si $\operatorname{PGCD}(c, b) = 1$, multiplier un nombre par $c$ ne change pas son PGCD avec $b$ (théorème de Gauss). L’algorithme d’Euclide transporte alors les propriétés d’une étape à l’autre.
---
