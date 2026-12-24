---
titre: Suites et exponentielle
type: application
notion: Suites géométriques
difficulte: Moyen
ordre: 9

enonce: |
  On considère les suites $(u_n)$, $(v_n)$ et $(w_n)$ définies pour tout $n \in \N$ par $u_n = \mathrm{e}^{2n}$, $v_n = 3\mathrm{e}^{-n}$ et $w_n = \mathrm{e}^{n + 1}$.

  1. Montrer que chacune de ces suites est géométrique et préciser sa raison et son premier terme.
  2. Donner le sens de variation de chacune.
  3. Calculer $u_0 + u_1 + u_2$ sous forme d’une expression en $\mathrm{e}$ (sans la calculer numériquement).

indices:
  - |
    Piste générale : calcule le quotient $\dfrac{u_{n+1}}{u_n}$ avec les propriétés de l’exponentielle.
  - |
    Plus précis : $\mathrm{e}^{2(n+1)} = \mathrm{e}^{2n} \times \mathrm{e}^{2}$. Une suite géométrique de raison $q > 1$ et de premier terme positif est croissante, de raison $0 < q < 1$ elle est décroissante.

correction: |
  > **1. Démarche.** Une suite est géométrique si $u_{n+1} = q \times u_n$ avec $q$ constant. On calcule donc le terme de rang $n + 1$, et on sépare l’exposant avec $\mathrm{e}^{a+b} = \mathrm{e}^a \times \mathrm{e}^b$ pour faire apparaître le terme de rang $n$.

  **Suite $(u_n)$.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1} &= \mathrm{e}^{2(n+1)} \\
  &= \mathrm{e}^{2n + 2} \\
  &= \mathrm{e}^{2n} \times \mathrm{e}^{2} \\
  &= \mathrm{e}^{2}\,u_n.
  \end{aligned}
  $$

  $(u_n)$ est géométrique, de raison $\mathrm{e}^2$ et de premier terme $u_0 = \mathrm{e}^0 = 1$.

  **Suite $(v_n)$.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  v_{n+1} &= 3\,\mathrm{e}^{-(n+1)} \\
  &= 3\,\mathrm{e}^{-n - 1} \\
  &= 3\,\mathrm{e}^{-n} \times \mathrm{e}^{-1} \\
  &= \mathrm{e}^{-1}\,v_n.
  \end{aligned}
  $$

  $(v_n)$ est géométrique, de raison $\mathrm{e}^{-1} = \dfrac{1}{\mathrm{e}}$ et de premier terme $v_0 = 3\,\mathrm{e}^0 = 3$.

  **Suite $(w_n)$.** Pour tout $n \in \N$ :

  $$
  w_{n+1} = \mathrm{e}^{(n+1) + 1} = \mathrm{e}^{n + 1} \times \mathrm{e}^{1} = \mathrm{e}\,w_n.
  $$

  $(w_n)$ est géométrique, de raison $\mathrm{e}$ et de premier terme $w_0 = \mathrm{e}^{0 + 1} = \mathrm{e}$.

  > **2. Démarche.** Les trois premiers termes sont strictement positifs. Dans ce cas, la suite est croissante si $q > 1$ et décroissante si $0 < q < 1$. On compare donc chaque raison à $1$, avec $\mathrm{e} \approx 2{,}718$.

  - $(u_n)$ : $u_0 = 1 > 0$ et $q = \mathrm{e}^2 > 1$, donc la suite est strictement croissante.
  - $(v_n)$ : $v_0 = 3 > 0$ et $0 < q = \dfrac{1}{\mathrm{e}} < 1$, donc la suite est strictement décroissante.
  - $(w_n)$ : $w_0 = \mathrm{e} > 0$ et $q = \mathrm{e} > 1$, donc la suite est strictement croissante.

  > **3. Démarche.** Il n’y a que trois termes : on les calcule et on les additionne.

  $u_0 = \mathrm{e}^0 = 1$, $u_1 = \mathrm{e}^2$ et $u_2 = \mathrm{e}^4$. Donc

  $$
  u_0 + u_1 + u_2 = 1 + \mathrm{e}^{2} + \mathrm{e}^{4}.
  $$

  On ne peut pas simplifier davantage : les exposants s’additionnent dans un **produit**, pas dans une somme.

  **À retenir.** Pour tout réel $a$, la suite $\left(\mathrm{e}^{na}\right)$ est géométrique de raison $\mathrm{e}^a$ : croissante si $a > 0$, décroissante si $a < 0$.
---
