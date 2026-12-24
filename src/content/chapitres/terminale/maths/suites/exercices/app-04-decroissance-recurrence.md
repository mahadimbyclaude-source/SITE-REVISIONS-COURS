---
titre: Montrer par récurrence qu’une suite est décroissante
type: application
notion: Raisonnement par récurrence
difficulte: Moyen
ordre: 4

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \dfrac{1}{2}x + 1$, et $(u_n)$ la suite définie par $u_0 = 5$ et, pour tout $n \in \N$, $u_{n+1} = f(u_n)$.

  1. Justifier que $f$ est croissante sur $\R$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $2 \leq u_{n+1} \leq u_n$.
  3. Que peut-on en déduire pour la suite $(u_n)$ ?

indices:
  - |
    Une fonction croissante conserve l’ordre : applique $f$ aux trois membres de l’encadrement $2 \leq u_{n+1} \leq u_n$.
  - |
    Calcule $f(2)$ : tu dois trouver $2$. Pour la question 3, pense au théorème de convergence monotone.

correction: |
  > **1. Démarche.** $f$ est une fonction affine : son sens de variation est donné par le signe de son coefficient directeur.

  Le coefficient directeur de $f$ est $\dfrac{1}{2} > 0$.

  **Conclusion.** $f$ est croissante sur $\R$.

  > **2. Démarche.** La suite vérifie $u_{n+1} = f(u_n)$ avec $f$ croissante. Dans l’hérédité, on applique $f$ à tous les membres de l’inégalité : chaque terme avance alors d’un rang.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $2 \leq u_{n+1} \leq u_n$ ».

  **Étape 2 : initialisation.** $u_0 = 5$ et $u_1 = \dfrac{1}{2} \times 5 + 1 = 3{,}5$. On a bien $2 \leq 3{,}5 \leq 5$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $2 \leq u_{n+1} \leq u_n$. Comme $f$ est croissante sur $\R$, elle conserve l’ordre :

  $$
  f(2) \leq f(u_{n+1}) \leq f(u_n).
  $$

  On calcule chaque membre : $f(2) = \dfrac{1}{2} \times 2 + 1 = 2$, $f(u_{n+1}) = u_{n+2}$ et $f(u_n) = u_{n+1}$. Donc

  $$
  2 \leq u_{n+2} \leq u_{n+1}.
  $$

  C’est exactement $P(n + 1)$.

  **Conclusion.** Pour tout $n \in \N$, $2 \leq u_{n+1} \leq u_n$.

  > **3. Démarche.** L’inégalité démontrée contient deux informations : $u_{n+1} \leq u_n$ (variations) et $2 \leq u_n$ (minorant). On pense au théorème de convergence monotone.

  **Étape 1 : convergence.** $(u_n)$ est décroissante et minorée par $2$. D’après le théorème de convergence monotone, elle converge vers un réel $\ell$.

  **Étape 2 : valeur de la limite.** La fonction $f$ est continue sur $\R$, donc la limite vérifie $\ell = f(\ell)$ :

  $$
  \begin{aligned}
  \ell = \frac{1}{2}\ell + 1 &\iff \frac{1}{2}\ell = 1 \\
  &\iff \ell = 2.
  \end{aligned}
  $$

  **Conclusion.** $(u_n)$ est décroissante, minorée par $2$, et converge vers $2$.

  **À retenir.** Quand $f$ est croissante, la récurrence « on applique $f$ partout » donne à la fois les variations et un encadrement. Une suite décroissante minorée par $2$ converge, mais sa limite n’est pas forcément $2$ : il faut la calculer.
---
