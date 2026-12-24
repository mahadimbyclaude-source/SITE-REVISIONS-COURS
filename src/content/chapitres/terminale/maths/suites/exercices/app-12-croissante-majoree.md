---
titre: Convergence d’une suite croissante et majorée
type: application
notion: Convergence monotone
difficulte: Moyen
ordre: 12

enonce: |
  Soit $f$ la fonction définie sur $\interfo{-6}{+\infty}$ par $f(x) = \sqrt{x + 6}$, et $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = f(u_n)$.

  1. Justifier que $f$ est croissante sur $\interfo{-6}{+\infty}$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 3$.
  3. En déduire que la suite $(u_n)$ converge.
  4. On admet que sa limite $\ell$ vérifie $\ell = \sqrt{\ell + 6}$. Déterminer $\ell$.

indices:
  - |
    Pour l’hérédité, applique la fonction croissante $f$ aux trois membres de l’encadrement $0 \leq u_n \leq u_{n+1} \leq 3$. Calcule $f(0)$ et $f(3)$.
  - |
    Pour la question 4, élève au carré : $\ell^2 = \ell + 6$. Parmi les deux solutions, garde celle qui est compatible avec $0 \leq \ell \leq 3$.

correction: |
  > **1. Démarche.** On prend deux réels rangés dans l’ordre et on applique les opérations qui composent $f$ : ajouter $6$, puis prendre la racine carrée. Chacune conserve l’ordre.

  Soit $a$ et $b$ deux réels tels que $-6 \leq a \leq b$. On ajoute $6$ :

  $$
  0 \leq a + 6 \leq b + 6.
  $$

  La fonction racine carrée est croissante sur $\interfo{0}{+\infty}$, donc $\sqrt{a + 6} \leq \sqrt{b + 6}$, c’est-à-dire $f(a) \leq f(b)$.

  **Conclusion.** $f$ est croissante sur $\interfo{-6}{+\infty}$.

  > **2. Démarche.** On montre tout en une seule récurrence. Dans l’hérédité, on applique la fonction croissante $f$ à chaque membre.

  **Étape 1 : propriété.** Pour tout $n \in \N$, on note $P(n)$ : « $0 \leq u_n \leq u_{n+1} \leq 3$ ».

  **Étape 2 : initialisation.** $u_0 = 1$ et $u_1 = \sqrt{1 + 6} = \sqrt{7} \approx 2{,}65$. On a bien $0 \leq 1 \leq \sqrt{7} \leq 3$ : $P(0)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \in \N$ tel que $0 \leq u_n \leq u_{n+1} \leq 3$. Comme $f$ est croissante sur $\interfo{-6}{+\infty}$ :

  $$
  f(0) \leq f(u_n) \leq f(u_{n+1}) \leq f(3).
  $$

  Or $f(0) = \sqrt{6}$, $f(u_n) = u_{n+1}$, $f(u_{n+1}) = u_{n+2}$ et $f(3) = \sqrt{9} = 3$. Donc

  $$
  0 \leq \sqrt{6} \leq u_{n+1} \leq u_{n+2} \leq 3.
  $$

  Ainsi $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $0 \leq u_n \leq u_{n+1} \leq 3$.

  > **3. Démarche.** L’encadrement donne les deux hypothèses du théorème de convergence monotone.

  - $u_n \leq u_{n+1}$ pour tout $n$ : la suite est croissante.
  - $u_n \leq 3$ pour tout $n$ : la suite est majorée par $3$.

  **Conclusion.** D’après le théorème de convergence monotone, $(u_n)$ converge vers un réel $\ell$. De plus, comme $0 \leq u_n \leq 3$ pour tout $n$, on a $0 \leq \ell \leq 3$.

  > **4. Démarche.** On résout l’équation vérifiée par $\ell$. En élevant au carré, on peut introduire une solution en trop : on utilise $\ell \geq 0$ pour choisir.

  **Étape 1 : équation du second degré.** Si $\ell = \sqrt{\ell + 6}$, alors $\ell^2 = \ell + 6$, soit

  $$
  \ell^2 - \ell - 6 = 0.
  $$

  $\Delta = (-1)^2 - 4 \times 1 \times (-6) = 25$ et $\sqrt{\Delta} = 5$. Donc

  $$
  \begin{aligned}
  \ell_1 &= \frac{1 - 5}{2} = -2 \\
  \ell_2 &= \frac{1 + 5}{2} = 3
  \end{aligned}
  $$

  **Étape 2 : choix de la solution.** On sait que $\ell \geq 0$, donc $-2$ est exclu. Et $3$ convient : $\sqrt{3 + 6} = 3$.

  **Conclusion.** $\ell = 3$ : la suite $(u_n)$ converge vers $3$.

  **À retenir.** Le plan est classique : fonction croissante, encadrement par récurrence, convergence monotone, puis calcul de la limite. Le théorème dit que la suite converge, mais il ne donne pas la limite.
---
