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
  > **1. Démarche.** On traduit chaque mois en deux opérations : perdre $20\,\%$ des abonnés, c’est multiplier par $1 - 0{,}2 = 0{,}8$ ; gagner $300$ abonnés, c’est ajouter $300$.

  **Étape 1 : calcul des premiers termes.**

  $$
  \begin{aligned}
  u_1 &= 0{,}8 \times 1\,000 + 300 \\
  &= 800 + 300 \\
  &= 1\,100 \\
  u_2 &= 0{,}8 \times 1\,100 + 300 \\
  &= 880 + 300 \\
  &= 1\,180
  \end{aligned}
  $$

  **Étape 2 : cas général.** Au bout de $n$ mois, il y a $u_n$ abonnés. Le mois suivant, il en reste $0{,}8u_n$, auxquels s’ajoutent $300$ nouveaux.

  **Conclusion.** Pour tout $n \in \N$, $u_{n+1} = 0{,}8u_n + 300$.

  > **2. Démarche.** La suite est de la forme $u_{n+1} = f(u_n)$. Si $f$ est croissante, on peut appliquer $f$ à toute l’inégalité dans l’hérédité.

  **Étape 1 : la fonction $f$.** Soit $f(x) = 0{,}8x + 300$. C’est une fonction affine de coefficient directeur $0{,}8 > 0$ : elle est croissante sur $\R$, et $u_{n+1} = f(u_n)$.

  **Étape 2 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $1\,000 \leq u_n \leq u_{n+1} \leq 1\,500$ ».

  **Étape 3 : initialisation.** $u_0 = 1\,000$ et $u_1 = 1\,100$. On a bien $1\,000 \leq 1\,000 \leq 1\,100 \leq 1\,500$ : $P(0)$ est vraie.

  **Étape 4 : hérédité.** Soit $n \in \N$ tel que $1\,000 \leq u_n \leq u_{n+1} \leq 1\,500$. Comme $f$ est croissante :

  $$
  f(1\,000) \leq f(u_n) \leq f(u_{n+1}) \leq f(1\,500).
  $$

  On calcule les deux extrémités :

  $$
  \begin{aligned}
  f(1\,000) &= 800 + 300 = 1\,100 \\
  f(1\,500) &= 1\,200 + 300 = 1\,500
  \end{aligned}
  $$

  Donc $1\,100 \leq u_{n+1} \leq u_{n+2} \leq 1\,500$. Comme $1\,000 \leq 1\,100$, on a bien $1\,000 \leq u_{n+1} \leq u_{n+2} \leq 1\,500$ : $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $1\,000 \leq u_n \leq u_{n+1} \leq 1\,500$.

  > **3. Démarche.** On lit dans l’encadrement les deux hypothèses du théorème de convergence monotone.

  - $u_n \leq u_{n+1}$ pour tout $n$ : la suite est croissante.
  - $u_n \leq 1\,500$ pour tout $n$ : la suite est majorée.

  **Conclusion.** D’après le théorème de convergence monotone, la suite $(u_n)$ converge.

  > **4.a. Démarche.** Pour montrer que $(v_n)$ est géométrique, on exprime $v_{n+1}$ et on cherche à faire apparaître $v_n$ en factorisant par $0{,}8$.

  **Étape 1 : calcul de $v_{n+1}$.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  v_{n+1} &= u_{n+1} - 1\,500 \\
  &= 0{,}8u_n + 300 - 1\,500 \\
  &= 0{,}8u_n - 1\,200 \\
  &= 0{,}8\left(u_n - 1\,500\right) \\
  &= 0{,}8v_n,
  \end{aligned}
  $$

  car $\dfrac{1\,200}{0{,}8} = 1\,500$.

  **Étape 2 : premier terme.** $v_0 = u_0 - 1\,500 = 1\,000 - 1\,500 = -500$.

  **Conclusion.** $(v_n)$ est géométrique de raison $0{,}8$ et de premier terme $v_0 = -500$.

  > **4.b. Démarche.** On écrit $v_n$ avec la formule des suites géométriques, puis on revient à $u_n = v_n + 1\,500$.

  **Étape 1 : expressions.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  v_n &= -500 \times 0{,}8^n \\
  u_n &= 1\,500 - 500 \times 0{,}8^n
  \end{aligned}
  $$

  **Étape 2 : limite.** $-1 < 0{,}8 < 1$, donc $0{,}8^n$ tend vers $0$. Par produit et somme, $\lim\limits_{n \to +\infty} u_n = 1\,500$.

  **Conclusion.** À long terme, le nombre d’abonnés se rapproche de $1\,500$ sans jamais dépasser cette valeur. À ce niveau, les $20\,\%$ de départs ($300$ abonnés) sont exactement compensés par les $300$ arrivées.

  > **5. Démarche.** On traduit « dépasse $1\,450$ » par $u_n > 1\,450$, on isole $0{,}8^n$, puis on cherche le premier rang à la calculatrice.

  **Étape 1 : on isole la puissance.**

  $$
  \begin{aligned}
  & u_n > 1\,450 \\
  \iff\ & 1\,500 - 500 \times 0{,}8^n > 1\,450 \\
  \iff\ & -500 \times 0{,}8^n > -50 \\
  \iff\ & 0{,}8^n < 0{,}1.
  \end{aligned}
  $$

  À la dernière ligne, on a divisé par $-500 < 0$ : le sens change.

  **Étape 2 : recherche du rang.** $0{,}8^{10} \approx 0{,}107 > 0{,}1$ et $0{,}8^{11} \approx 0{,}086 < 0{,}1$. La suite $(0{,}8^n)$ est décroissante, donc l’inégalité est vraie exactement pour $n \geq 11$.

  *Vérification :* $u_{10} \approx 1\,446{,}3$ et $u_{11} \approx 1\,457{,}1$.

  **Conclusion.** La plateforme dépasse $1\,450$ abonnés au bout de $11$ mois.

  **À retenir.** Pour une suite $u_{n+1} = au_n + b$, la suite auxiliaire $v_n = u_n - c$ est géométrique quand $c$ est la solution de $c = ac + b$. Ici, $c = 0{,}8c + 300$ donne bien $c = 1\,500$.
---
