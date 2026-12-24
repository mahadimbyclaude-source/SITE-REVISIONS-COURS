---
titre: Une suite qui tend lentement vers l’infini
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - suites
ordre: 5

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = u_n + \dfrac{1}{u_n}$.

  1. Calculer $u_1$, $u_2$ et $u_3$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $u_n \geq 1$.
  3. Montrer que la suite $(u_n)$ est croissante.
  4. Dans cette question, on suppose que la suite $(u_n)$ converge vers un réel $\ell$.
     1. Justifier que $\ell \geq 1$.
     2. On admet que $\ell = \ell + \dfrac{1}{\ell}$. Aboutir à une contradiction.
     3. En déduire la limite de la suite $(u_n)$.
  5. Une minoration plus précise.
     1. Montrer que, pour tout $n \in \N$, $u_{n+1}^2 \geq u_n^2 + 2$.
     2. En déduire par récurrence que, pour tout $n \in \N$, $u_n \geq \sqrt{2n + 1}$. Retrouver la limite de $(u_n)$.
  6. Justifier que $u_n \geq 10$ pour tout $n \geq 50$. Le programme ci-dessous affiche $49$ : que signifie ce résultat ? Est-il en contradiction avec ce qui précède ?

  ```python
  n = 0
  u = 1
  while u < 10:
      n = n + 1
      u = u + 1 / u
  print(n)
  ```

indices:
  - |
    Question 2 : si $u_n \geq 1$, alors $\dfrac{1}{u_n} > 0$. Question 3 : calcule $u_{n+1} - u_n$.
  - |
    Question 4 : la contradiction vient de $\dfrac{1}{\ell} = 0$. Pour conclure, souviens-toi qu’une suite croissante et majorée converge : une suite croissante qui ne converge pas n’est donc pas majorée.
  - |
    Question 5 : développe $u_{n+1}^2 = \left(u_n + \dfrac{1}{u_n}\right)^2$. Dans l’hérédité, raisonne sur les carrés : comme les deux membres sont positifs, $u_n \geq \sqrt{2n + 1}$ équivaut à $u_n^2 \geq 2n + 1$.

correction: |
  > **1. Démarche.** On applique la relation de récurrence trois fois, avec des fractions exactes.

  $$
  \begin{aligned}
  u_1 &= 1 + \frac{1}{1} = 2 \\
  u_2 &= 2 + \frac{1}{2} = \frac{5}{2} \\
  u_3 &= \frac{5}{2} + \frac{2}{5} = \frac{25}{10} + \frac{4}{10} = \frac{29}{10} = 2{,}9
  \end{aligned}
  $$

  > **2. Démarche.** On raisonne par récurrence : si $u_n \geq 1$, on lui ajoute un nombre positif, donc le terme suivant est encore supérieur à $1$.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $u_n \geq 1$ ».

  **Étape 2 : initialisation.** $u_0 = 1 \geq 1$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $u_n \geq 1$. Alors $u_n \neq 0$, donc $u_{n+1}$ est bien défini, et $\dfrac{1}{u_n} > 0$. On obtient

  $$
  u_{n+1} = u_n + \frac{1}{u_n} > u_n \geq 1.
  $$

  Donc $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $u_n \geq 1$.

  > **3. Démarche.** On étudie le signe de la différence $u_{n+1} - u_n$, donnée directement par la relation de récurrence.

  Pour tout $n \in \N$, $u_{n+1} - u_n = \dfrac{1}{u_n}$. Or $u_n \geq 1 > 0$, donc $\dfrac{1}{u_n} > 0$.

  **Conclusion.** La suite $(u_n)$ est strictement croissante.

  > **4.a. Démarche.** On passe à la limite dans une inégalité vraie pour tous les rangs.

  Pour tout $n \in \N$, $u_n \geq 1$. Si $(u_n)$ converge vers $\ell$, alors par passage à la limite, $\ell \geq 1$.

  > **4.b. Démarche.** On simplifie l’égalité admise et on montre qu’elle est impossible.

  Comme $\ell \geq 1$, on a $\ell \neq 0$. On retranche $\ell$ aux deux membres :

  $$
  \ell = \ell + \frac{1}{\ell} \iff 0 = \frac{1}{\ell}.
  $$

  Or un quotient de numérateur $1$ n’est jamais nul : c’est une contradiction.

  **Conclusion.** L’hypothèse « $(u_n)$ converge » est fausse : la suite $(u_n)$ ne converge pas.

  > **4.c. Démarche.** Une suite croissante a seulement deux comportements possibles : elle est majorée et elle converge, ou elle n’est pas majorée et elle tend vers $+\infty$.

  **Étape 1 : elle n’est pas majorée.** Si $(u_n)$ était majorée, comme elle est croissante, elle convergerait d’après le théorème de convergence monotone. C’est impossible d’après la question 4.b.

  **Étape 2 : limite.** Une suite croissante et non majorée tend vers $+\infty$.

  **Conclusion.** $\lim\limits_{n \to +\infty} u_n = +\infty$.

  > **5.a. Démarche.** On développe le carré de $u_{n+1}$ avec $(a + b)^2 = a^2 + 2ab + b^2$. Le double produit se simplifie, car $u_n \times \dfrac{1}{u_n} = 1$.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1}^2 &= \left(u_n + \frac{1}{u_n}\right)^2 \\
  &= u_n^2 + 2 \times u_n \times \frac{1}{u_n} + \frac{1}{u_n^2} \\
  &= u_n^2 + 2 + \frac{1}{u_n^2}.
  \end{aligned}
  $$

  Comme $\dfrac{1}{u_n^2} > 0$, on obtient $u_{n+1}^2 \geq u_n^2 + 2$.

  > **5.b. Démarche.** À chaque rang, le carré augmente d’au moins $2$. On le démontre par récurrence en travaillant sur les carrés, puis on reprend la racine carrée.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $Q(n)$ : « $u_n \geq \sqrt{2n + 1}$ ».

  **Étape 2 : initialisation.** $u_0 = 1$ et $\sqrt{2 \times 0 + 1} = 1$ : $Q(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $u_n \geq \sqrt{2n + 1}$. Les deux membres sont positifs, donc on peut élever au carré : $u_n^2 \geq 2n + 1$. Avec la question 5.a :

  $$
  \begin{aligned}
  u_{n+1}^2 &\geq u_n^2 + 2 \\
  &\geq 2n + 1 + 2 \\
  &= 2(n + 1) + 1.
  \end{aligned}
  $$

  La fonction racine carrée est croissante et $u_{n+1} > 0$, donc $u_{n+1} \geq \sqrt{2(n + 1) + 1}$ : $Q(n + 1)$ est vraie.

  **Étape 4 : limite.** Pour tout $n \in \N$, $u_n \geq \sqrt{2n + 1} \geq \sqrt{n}$, et $\lim\limits_{n \to +\infty} \sqrt{n} = +\infty$. Par comparaison, $\lim\limits_{n \to +\infty} u_n = +\infty$.

  **Conclusion.** Pour tout $n \in \N$, $u_n \geq \sqrt{2n + 1}$, et on retrouve la limite de la question 4.

  > **6. Démarche.** On utilise la minoration avec $n \geq 50$, puis on compare ce qu’elle garantit avec ce que le programme calcule réellement.

  **Étape 1 : justification.** Si $n \geq 50$, alors $2n + 1 \geq 101$, donc

  $$
  u_n \geq \sqrt{2n + 1} \geq \sqrt{101} > \sqrt{100} = 10.
  $$

  **Étape 2 : sens du programme.** La boucle continue tant que $u_n < 10$. Le programme affiche donc le plus petit entier $n$ tel que $u_n \geq 10$. Le calcul donne $u_{48} \approx 9{,}98$ et $u_{49} \approx 10{,}08$, d’où l’affichage $49$.

  **Étape 3 : comparaison.** La minoration assure que le seuil est atteint **au plus tard** au rang $50$. Le programme montre qu’il est atteint un rang plus tôt.

  **Conclusion.** Il n’y a pas de contradiction : $u_n \geq \sqrt{2n + 1}$ est une inégalité, pas une égalité, donc le rang obtenu peut être un peu trop grand.

  **À retenir.** Pour montrer qu’une suite croissante tend vers $+\infty$, on peut raisonner par l’absurde (elle ne peut pas converger) ou trouver une minoration qui tend vers $+\infty$. La seconde méthode donne en plus une idée de la vitesse.
---
