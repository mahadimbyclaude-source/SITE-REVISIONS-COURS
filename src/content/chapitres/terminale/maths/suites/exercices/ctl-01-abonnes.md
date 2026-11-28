---
titre: Évolution du nombre d’abonnés d’une plateforme
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - suites
  - Suites (Première)
ordre: 1

enonce: |
  Une plateforme de musique compte $1\,000$ abonnés au départ. Chaque mois, $20\,\%$ des abonnés se désabonnent et $300$ nouveaux abonnés s’inscrivent. On modélise le nombre d’abonnés au bout de $n$ mois par $u_n$, avec $u_0 = 1\,000$.

  1. Calculer $u_1$ et $u_2$. Justifier que, pour tout $n \in \N$, $u_{n+1} = 0,8u_n + 300$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $1\,000 \leq u_n \leq u_{n+1} \leq 1\,500$.
  3. En déduire que la suite $(u_n)$ converge.
  4. Pour tout $n \in \N$, on pose $v_n = u_n - 1\,500$.
     1. Montrer que la suite $(v_n)$ est géométrique. Préciser sa raison et son premier terme.
     2. En déduire l’expression de $u_n$ en fonction de $n$, puis la limite de $(u_n)$. Interpréter ce résultat.
  5. Au bout de combien de mois la plateforme dépasse-t-elle $1\,450$ abonnés ?

indices:
  - |
    Pour la question 2, utilise la fonction $f(x) = 0,8x + 300$, qui est croissante : appliquée aux membres d’un encadrement, elle conserve l’ordre. Calcule $f(1\,000)$ et $f(1\,500)$.
  - |
    Pour la question 4, exprime $v_{n+1} = u_{n+1} - 1\,500$ en remplaçant $u_{n+1}$ par $0,8u_n + 300$, puis factorise par $0,8$.
  - |
    Pour la question 5, l’inéquation $1\,500 - 500 \times 0,8^n > 1\,450$ équivaut à $0,8^n < 0,1$. Teste des valeurs de $n$ à la calculatrice.

correction: |
  **1.** Perdre $20\,\%$ des abonnés revient à multiplier leur nombre par $1 - 0,2 = 0,8$. On ajoute ensuite les $300$ nouveaux abonnés : pour tout $n \in \N$, $u_{n+1} = 0,8u_n + 300$. Ainsi :

  $$
  u_1 = 0,8 \times 1\,000 + 300 = 1\,100
  \qquad\text{et}\qquad
  u_2 = 0,8 \times 1\,100 + 300 = 1\,180.
  $$

  **2.** Soit $f$ la fonction définie sur $\R$ par $f(x) = 0,8x + 300$. C’est une fonction affine de coefficient directeur $0,8 > 0$, donc elle est croissante sur $\R$, et $u_{n+1} = f(u_n)$.

  Pour tout $n \in \N$, on note $P(n)$ : $1\,000 \leq u_n \leq u_{n+1} \leq 1\,500$.

  **Initialisation.** $u_0 = 1\,000$ et $u_1 = 1\,100$, donc $1\,000 \leq u_0 \leq u_1 \leq 1\,500$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $1\,000 \leq u_n \leq u_{n+1} \leq 1\,500$. Comme $f$ est croissante, elle conserve l’ordre :

  $$
  f(1\,000) \leq f(u_n) \leq f(u_{n+1}) \leq f(1\,500).
  $$

  Or $f(1\,000) = 1\,100$ et $f(1\,500) = 1\,200 + 300 = 1\,500$. On obtient $1\,100 \leq u_{n+1} \leq u_{n+2} \leq 1\,500$, et a fortiori $1\,000 \leq u_{n+1} \leq u_{n+2} \leq 1\,500$ : $P(n+1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $1\,000 \leq u_n \leq u_{n+1} \leq 1\,500$.

  **3.** D’après la question 2, la suite $(u_n)$ est croissante et majorée par $1\,500$. D’après le théorème de convergence monotone, elle converge.

  **4.a.** Pour tout $n \in \N$ :

  $$
  v_{n+1} = u_{n+1} - 1\,500 = 0,8u_n + 300 - 1\,500 = 0,8u_n - 1\,200 = 0,8\left(u_n - 1\,500\right) = 0,8v_n.
  $$

  La suite $(v_n)$ est donc géométrique de raison $0,8$ et de premier terme $v_0 = u_0 - 1\,500 = -500$.

  **4.b.** On en déduit $v_n = -500 \times 0,8^n$, puis, pour tout $n \in \N$ :

  $$
  u_n = v_n + 1\,500 = 1\,500 - 500 \times 0,8^n.
  $$

  Comme $-1 < 0,8 < 1$, $\lim\limits_{n \to +\infty} 0,8^n = 0$, donc $\lim\limits_{n \to +\infty} u_n = 1\,500$. Sur le long terme, le nombre d’abonnés se rapproche de $1\,500$, sans jamais dépasser cette valeur.

  **5.** Pour tout $n \in \N$ :

  $$
  u_n > 1\,450 \iff 1\,500 - 500 \times 0,8^n > 1\,450 \iff 500 \times 0,8^n < 50 \iff 0,8^n < 0,1.
  $$

  À la calculatrice, $0,8^{10} \approx 0,107 > 0,1$ et $0,8^{11} \approx 0,086 < 0,1$. Comme la suite $(0,8^n)$ est décroissante, l’inéquation est vérifiée pour tout $n \geq 11$, et seulement pour ces valeurs. On a d’ailleurs $u_{10} \approx 1\,446,3$ et $u_{11} \approx 1\,457,1$.

  La plateforme dépasse $1\,450$ abonnés à partir du $11^{\text{e}}$ mois.
---
