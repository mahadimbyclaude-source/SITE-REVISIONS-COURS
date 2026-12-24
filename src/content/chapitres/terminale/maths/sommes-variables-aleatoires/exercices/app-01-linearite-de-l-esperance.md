---
titre: La linéarité de l’espérance
type: application
notion: Somme de variables aléatoires
difficulte: Facile
ordre: 1

enonce: |
  1. On lance deux dés équilibrés. Calculer l’espérance de la somme des résultats, sans déterminer sa loi. Même question avec $10$ dés.
  2. La note de maths $X$ d’un élève a pour espérance $12$, sa note de physique $Y$ a pour espérance $11$. Calculer l’espérance de sa moyenne pondérée $\dfrac{2X + Y}{3}$.
  3. Un joueur lance $10$ fois une pièce équilibrée. Il gagne $2$ € par « pile », et il a payé $8$ € pour jouer. Exprimer son gain algébrique $G$ en fonction du nombre $X$ de « pile », puis calculer $E(G)$.
  4. Vingt personnes déposent leur chapeau dans une boîte, puis chacune en reprend un au hasard. Pour $i$ allant de $1$ à $20$, on note $X_i$ la variable qui vaut $1$ si la personne numéro $i$ récupère son propre chapeau, et $0$ sinon.
     1. Justifier que $P(X_i = 1) = \dfrac{1}{20}$, et en déduire $E(X_i)$.
     2. Exprimer le nombre $N$ de personnes qui récupèrent leur chapeau en fonction des $X_i$, puis calculer $E(N)$.
     3. Les variables $X_i$ sont-elles indépendantes ? Cela empêche-t-il le calcul précédent ?

indices:
  - |
    $E(X + Y) = E(X) + E(Y)$ et $E(aX + b) = aE(X) + b$, sans aucune condition d’indépendance. L’espérance du résultat d’un dé est $3,5$.
  - |
    Question 4 : la personne $i$ a autant de chances de tirer chacun des $20$ chapeaux. $N = X_1 + X_2 + \dots + X_{20}$. Si l’on sait que les $19$ premières personnes ont leur chapeau, la dernière a forcément le sien.

correction: |
  > **1. Démarche.** La somme est une somme de variables dont on connaît l’espérance : on additionne les espérances (linéarité).

  **Étape 1 : espérance d’un dé.** Les six faces sont équiprobables :

  $$
  \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac{21}{6} = 3{,}5.
  $$

  **Étape 2 : deux dés.** La somme s’écrit $X_1 + X_2$, donc son espérance est $3{,}5 + 3{,}5 = 7$.

  **Étape 3 : dix dés.** De même, $10 \times 3{,}5 = 35$.

  **Conclusion.** L’espérance de la somme est $7$ avec deux dés, et $35$ avec dix dés.

  > **2. Démarche.** Linéarité de l’espérance, avec les coefficients $\dfrac{2}{3}$ et $\dfrac{1}{3}$.

  $$
  \begin{aligned}
  E\left(\frac{2X + Y}{3}\right) &= \frac{2E(X) + E(Y)}{3} \\
  &= \frac{2 \times 12 + 11}{3} \\
  &= \frac{35}{3}.
  \end{aligned}
  $$

  **Conclusion.** L’espérance de la moyenne pondérée est $\dfrac{35}{3} \approx 11{,}67$.

  > **3. Démarche.** On écrit le gain comme une fonction affine de $X$, puis on utilise $E(X) = np$ ($X$ suit $\mathcal{B}(10\,;\,0{,}5)$).

  **Étape 1 : gain en fonction de $X$.** Le joueur reçoit $2X$ € et a payé $8$ € : $G = 2X - 8$.

  **Étape 2 : espérance de $X$.** $X$ compte les « pile » en $10$ lancers indépendants : $X$ suit la loi $\mathcal{B}(10\,;\,0{,}5)$, donc $E(X) = 10 \times 0{,}5 = 5$.

  **Étape 3 : espérance du gain.** $E(G) = 2E(X) - 8 = 2 \times 5 - 8 = 2$.

  **Conclusion.** $G = 2X - 8$ et $E(G) = 2$ € : le jeu est favorable au joueur.

  > **4. Démarche.** On décompose $N$ en somme d’indicatrices (variables valant $0$ ou $1$), dont l’espérance est la probabilité de valoir $1$.

  **4.a.** La personne numéro $i$ reçoit un chapeau au hasard parmi les $20$, et un seul est le sien : $P(X_i = 1) = \dfrac{1}{20}$. $X_i$ suit la loi de Bernoulli de paramètre $\dfrac{1}{20}$, donc $E(X_i) = \dfrac{1}{20}$.

  **4.b.** Chaque personne qui récupère son chapeau ajoute $1$, les autres ajoutent $0$ : $N = X_1 + X_2 + \dots + X_{20}$. Par linéarité :

  $$
  \begin{aligned}
  E(N) &= E(X_1) + \dots + E(X_{20}) \\
  &= 20 \times \frac{1}{20} \\
  &= 1.
  \end{aligned}
  $$

  En moyenne, une seule personne retrouve son chapeau. Ce résultat ne dépend pas du nombre de personnes !

  **4.c.** Les $X_i$ ne sont pas indépendantes : par exemple, si les $19$ premières personnes ont leur propre chapeau, la vingtième a forcément le sien. Mais la linéarité de l’espérance est vraie **sans** hypothèse d’indépendance : le calcul de $E(N)$ est correct. En revanche, on n’aurait pas le droit d’additionner les variances.

  **À retenir.** L’espérance d’une somme est la somme des espérances, toujours. Pour calculer l’espérance d’un nombre d’objets vérifiant une propriété, on l’écrit comme une somme de variables qui valent $1$ ou $0$ : son espérance est la somme des probabilités.
---
