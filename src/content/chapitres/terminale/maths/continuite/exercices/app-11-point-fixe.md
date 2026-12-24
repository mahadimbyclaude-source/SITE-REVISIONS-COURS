---
titre: Trouver la limite avec le point fixe
type: application
notion: Continuité et suites
difficulte: Moyen
ordre: 11

enonce: |
  1. Soit $(u_n)$ la suite définie par $u_0 = 0$ et $u_{n+1} = 0,5u_n + 3$. On admet qu’elle converge. Déterminer sa limite.
  2. Soit $(v_n)$ la suite définie par $v_0 = 0$ et $v_{n+1} = \sqrt{v_n + 6}$. On admet qu’elle converge et que $v_n \geq 0$ pour tout $n$. Déterminer sa limite.
  3. Soit $(w_n)$ la suite définie par $w_0 = 2$ et $w_{n+1} = w_n^2$.
     1. Résoudre l’équation $x^2 = x$.
     2. Calculer $w_1$, $w_2$ et $w_3$.
     3. Montrer par récurrence que $w_n \geq 2 + 2n$ pour tout entier naturel $n$. Quelle est la limite de $(w_n)$ ?
     4. Quelle erreur commettrait-on en cherchant la limite de $(w_n)$ comme aux questions 1 et 2 ?

indices:
  - |
    Si $u_{n+1} = f(u_n)$, que la suite converge vers $\ell$ et que $f$ est continue en $\ell$, alors $f(\ell) = \ell$. Pour la question 2, élève au carré et n’oublie pas que $\ell \geq 0$.
  - |
    Question 3.c : pour l’hérédité, comme $w_n \geq 2$, on a $w_n^2 \geq 2w_n$, et $2w_n = w_n + w_n \geq w_n + 2$.

correction: |
  > **1. Démarche.** Si une suite $u_{n+1} = f(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors $\ell = f(\ell)$. On résout cette équation.

  **Étape 1 : hypothèses.** La fonction $f : x \mapsto 0{,}5x + 3$ est affine, donc continue sur $\R$. La convergence est admise.

  **Étape 2 : équation.**

  $$
  \begin{aligned}
  \ell = 0{,}5\ell + 3 &\iff 0{,}5\ell = 3 \\
  &\iff \ell = 6.
  \end{aligned}
  $$

  **Conclusion.** La suite $(u_n)$ converge vers $6$.

  > **2. Démarche.** Même méthode. L’équation contient une racine carrée : on élève au carré, puis on élimine la solution qui ne convient pas.

  **Étape 1 : hypothèses.** La fonction $g : x \mapsto \sqrt{x + 6}$ est continue sur $\interfo{-6}{+\infty}$. Comme $v_n \geq 0$ pour tout $n$, la limite vérifie $\ell \geq 0$, donc $g$ est continue en $\ell$ et $\ell = \sqrt{\ell + 6}$.

  **Étape 2 : équation.** En élevant au carré, $\ell^2 = \ell + 6$, soit

  $$
  \begin{aligned}
  & \ell^2 - \ell - 6 = 0 \\
  \iff\ & (\ell - 3)(\ell + 2) = 0.
  \end{aligned}
  $$

  Donc $\ell = 3$ ou $\ell = -2$.

  **Étape 3 : choix.** On sait que $\ell \geq 0$, donc $\ell = 3$.

  **Conclusion.** La suite $(v_n)$ converge vers $3$.

  *Vérification :* $\sqrt{3 + 6} = \sqrt{9} = 3$.

  > **3.a. Démarche.** On passe tout dans le même membre et on factorise par $x$, sans diviser par $x$ (on perdrait la solution $0$).

  $$
  \begin{aligned}
  & x^2 = x \\
  \iff\ & x^2 - x = 0 \\
  \iff\ & x(x - 1) = 0.
  \end{aligned}
  $$

  **Conclusion.** Les solutions sont $0$ et $1$.

  > **3.b. Démarche.** Chaque terme est le carré du précédent.

  $$
  \begin{aligned}
  w_1 &= 2^2 = 4 \\
  w_2 &= 4^2 = 16 \\
  w_3 &= 16^2 = 256
  \end{aligned}
  $$

  > **3.c. Démarche.** On démontre la minoration par récurrence, puis on utilise le théorème de comparaison.

  **Étape 1 : initialisation.** $w_0 = 2$ et $2 + 2 \times 0 = 2$ : la propriété est vraie au rang $0$.

  **Étape 2 : hérédité.** Soit $n \in \N$ tel que $w_n \geq 2 + 2n$. En particulier, $w_n \geq 2$. Alors :

  $$
  \begin{aligned}
  w_{n+1} &= w_n \times w_n \\
  &\geq 2w_n && \text{(car } w_n \geq 2) \\
  &= w_n + w_n \\
  &\geq (2 + 2n) + 2 \\
  &= 2 + 2(n + 1).
  \end{aligned}
  $$

  La propriété est vraie au rang $n + 1$.

  **Étape 3 : limite.** Pour tout $n \in \N$, $w_n \geq 2 + 2n$, et $\lim\limits_{n \to +\infty} (2 + 2n) = +\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{n \to +\infty} w_n = +\infty$.

  > **3.d. Démarche.** On regarde ce que donnerait l’équation $\ell = \ell^2$ et on compare avec le vrai comportement de la suite.

  En résolvant $\ell^2 = \ell$, on trouverait $\ell = 0$ ou $\ell = 1$. Or la suite tend vers $+\infty$ : ces réponses sont fausses.

  **Conclusion.** L’erreur serait d’écrire $\ell = f(\ell)$ sans savoir que la suite converge. Cette égalité n’est valable que **si** la limite existe et est finie.

  **À retenir.** L’ordre est toujours le même : d’abord on **prouve** la convergence (ou elle est admise), ensuite on résout $\ell = f(\ell)$. L’équation donne seulement les limites possibles.
---
