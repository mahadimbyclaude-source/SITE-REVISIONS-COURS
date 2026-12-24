---
titre: Compter les spectateurs avec des restes
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 3

enonce: |
  Le nombre $n$ de spectateurs d’un concert est compris entre $100$ et $200$. Si on les place par rangées de $5$, il en reste $2$ ; par rangées de $7$, il en reste $3$ ; par rangées de $3$, il en reste $1$.

  1. Traduire les deux premières informations par deux congruences.
  2. Montrer qu’il existe des entiers $a$ et $b$ tels que $n = 5a + 2 = 7b + 3$, puis que $(a\,;\,b)$ est solution de l’équation $(E) : 5a - 7b = 1$.
  3. Résoudre l’équation $(E)$ dans $\Z^2$.
  4. En déduire que $n \equiv 17\;[35]$, puis montrer réciproquement que tout entier congru à $17$ modulo $35$ vérifie les deux premières conditions.
  5. Déterminer le nombre de spectateurs.

indices:
  - |
    « Par rangées de $5$, il en reste $2$ » signifie que le reste de $n$ dans la division par $5$ vaut $2$. Pour $(E)$, $(3\,;\,2)$ est une solution.
  - |
    Solution générale de $(E)$ : soustraire, puis appliquer le théorème de Gauss avec $\operatorname{PGCD}(5\,;\,7) = 1$. Puis $n = 5a + 2$.
  - |
    Liste les entiers congrus à $17$ modulo $35$ entre $100$ et $200$, puis teste la condition modulo $3$.

correction: |
  > **1. Démarche.** Un reste dans une division euclidienne se traduit par une congruence.

  Un reste se traduit par une congruence. On obtient le système :

  $$
  \begin{cases} n \equiv 2\;[5] \\ n \equiv 3\;[7] \end{cases}
  $$

  > **2. Démarche.** On écrit les divisions euclidiennes, puis on égalise.

  **Étape 1 : divisions euclidiennes.** On note $a$ le nombre de rangées complètes de $5$ et $b$ le nombre de rangées complètes de $7$ : $n = 5a + 2$ et $n = 7b + 3$.

  **Étape 2 : égalité.**

  $$
  \begin{aligned}
  & \begin{cases} n = 5a + 2 \\ n = 7b + 3 \end{cases} \\[6pt]
  \iff\ & \begin{cases} n = 5a + 2 \\ 5a + 2 = 7b + 3 \end{cases} \\[6pt]
  \iff\ & \begin{cases} n = 5a + 2 \\ 5a - 7b = 1 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $(a\,;\,b)$ est solution de $(E) : 5a - 7b = 1$.

  > **3. Démarche.** Solution particulière, puis soustraction et théorème de Gauss.

  **Étape 1 : solution particulière.** $5 \times 3 - 7 \times 2 = 15 - 14 = 1$ : $(3\,;\,2)$ est solution.

  **Étape 2 : soustraction.** Si $(a\,;\,b)$ est solution, on soustrait les deux égalités : $5(a - 3) - 7(b - 2) = 0$, donc $5(a - 3) = 7(b - 2)$.

  **Étape 3 : théorème de Gauss.** $7$ divise $5(a - 3)$ et $\operatorname{PGCD}(7\,;\,5) = 1$, donc $7 \mid a - 3$ : $a = 3 + 7k$, avec $k \in \Z$. On remplace : $5 \times 7k = 7(b - 2)$, donc $b = 2 + 5k$.

  **Étape 4 : réciproque.** $5(3 + 7k) - 7(2 + 5k) = 15 + 35k - 14 - 35k = 1$.

  **Conclusion.** Les solutions de $(E)$ sont les couples $(3 + 7k\,;\,2 + 5k)$, avec $k \in \Z$.

  > **4. Démarche.** On reporte $a$ dans $n = 5a + 2$ ; puis on vérifie la réciproque directement.

  **Sens direct.** On remplace $a$ dans $n = 5a + 2$ :

  $$
  \begin{aligned}
  n &= 5(3 + 7k) + 2 \\
  &= 17 + 35k.
  \end{aligned}
  $$

  Donc $n \equiv 17\;[35]$.

  **Réciproque.** Si $n = 17 + 35k$ :

  - $n = 5(3 + 7k) + 2$, donc $n \equiv 2\;[5]$ ;
  - $n = 7(2 + 5k) + 3$, donc $n \equiv 3\;[7]$.

  **Conclusion.** Les deux premières conditions sont vérifiées si et seulement si $n \equiv 17\;[35]$.

  > **5. Démarche.** On liste les entiers $17 + 35k$ entre $100$ et $200$, puis on applique la troisième condition.

  **Étape 1 : encadrement.**

  $$
  \begin{aligned}
  & 100 \leq 17 + 35k \leq 200 \\
  \iff\ & 83 \leq 35k \leq 183 \\
  \iff\ & \frac{83}{35} \leq k \leq \frac{183}{35}.
  \end{aligned}
  $$

  Or $\dfrac{83}{35} \approx 2{,}4$ et $\dfrac{183}{35} \approx 5{,}2$, donc $k = 3$, $4$ ou $5$.

  **Étape 2 : troisième condition.** Le reste dans la division par $3$ doit être $1$ :

  | $k$ | $n = 17 + 35k$ | Reste dans la division par $3$ |
  | --- | --- | --- |
  | $3$ | $122 = 3 \times 40 + 2$ | $2$ |
  | $4$ | $157 = 3 \times 52 + 1$ | $1$ |
  | $5$ | $192 = 3 \times 64$ | $0$ |

  **Conclusion.** Il y a $157$ spectateurs.

  *Vérification :* $157 = 5 \times 31 + 2$ et $157 = 7 \times 22 + 3$.

  **À retenir.** Un système de congruences de modules premiers entre eux se ramène à une équation diophantienne. Ses solutions forment une seule classe modulo le produit des modules (ici $35$) : c’est le principe du « théorème des restes chinois ».
---
