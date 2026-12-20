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

  Les deux premières informations forment un système de congruences :

  $$
  \begin{cases} n \equiv 2\;[5] \\ n \equiv 3\;[7] \end{cases}
  $$

  > **2. Démarche.** On écrit les divisions euclidiennes, puis on égalise.

  D’après la question 1, il existe des entiers $a$ et $b$ tels que

  $$
  \begin{cases} n = 5a + 2 \\ n = 7b + 3 \end{cases}
  \iff
  \begin{cases} n = 5a + 2 \\ 5a + 2 = 7b + 3 \end{cases}
  \iff
  \begin{cases} n = 5a + 2 \\ 5a - 7b = 1 \end{cases}
  $$

  Donc $(a\,;\,b)$ est solution de $(E)$.

  > **3. Démarche.** Solution particulière, puis soustraction et théorème de Gauss.

  $(3\,;\,2)$ est solution : $15 - 14 = 1$. Si $5a - 7b = 1$, alors $5(a - 3) = 7(b - 2)$. $7$ divise $5(a - 3)$ et est premier avec $5$, donc $7 \mid a - 3$ : $a = 3 + 7k$. Alors $35k = 7(b - 2)$, soit $b = 2 + 5k$.

  Réciproquement, $5(3 + 7k) - 7(2 + 5k) = 15 - 14 = 1$. Les solutions sont les $(3 + 7k\,;\,2 + 5k)$, $k \in \Z$.

  > **4. Démarche.** On reporte $a$ dans $n = 5a + 2$ ; puis on vérifie la réciproque directement.

  $n = 5(3 + 7k) + 2 = 17 + 35k$, donc $n \equiv 17\;[35]$.

  Réciproquement, si $n = 17 + 35k$ : $n = 5(3 + 7k) + 2$, donc $n \equiv 2\;[5]$ ; et $n = 7(2 + 5k) + 3$, donc $n \equiv 3\;[7]$.

  > **5. Démarche.** On liste les entiers $17 + 35k$ entre $100$ et $200$, puis on applique la troisième condition.

  $100 \leq 17 + 35k \leq 200 \iff \dfrac{83}{35} \leq k \leq \dfrac{183}{35}$, soit $k \in \{3, 4, 5\}$ : $n \in \{122, 157, 192\}$.

  Modulo $3$ : $122 = 3 \times 40 + 2$, $157 = 3 \times 52 + 1$, $192 = 3 \times 64$. Seul $157$ a pour reste $1$.

  Conclusion : il y a $157$ spectateurs.

  **À retenir.** Un système de congruences de modules premiers entre eux se ramène à une équation diophantienne. Ses solutions forment une seule classe modulo le produit des modules (ici $35$) : c’est le principe du « théorème des restes chinois ».
---
