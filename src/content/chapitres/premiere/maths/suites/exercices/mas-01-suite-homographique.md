---
titre: Une suite homographique
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - suites
ordre: 1
enonce: |
  On considère la suite $(u_n)$ définie par $u_0 = 0$ et, pour tout $n \in \N$,

  $$
  u_{n+1} = \frac{2u_n + 1}{u_n + 2}.
  $$

  On admet que, pour tout $n \in \N$, $u_n$ existe et $u_n \geq 0$.

  1. Calculer $u_1$, $u_2$ et $u_3$. La suite $(u_n)$ est-elle arithmétique ? géométrique ?
  2. On pose, pour tout $n \in \N$, $v_n = \dfrac{u_n - 1}{u_n + 1}$.
     1. Justifier que $v_n$ existe, puis montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme.
     2. En déduire $v_n$ en fonction de $n$.
  3. Exprimer $u_n$ en fonction de $v_n$, puis montrer que, pour tout $n \in \N$, $u_n = \dfrac{3^n - 1}{3^n + 1}$.
  4. Montrer que $u_n = 1 - \dfrac{2}{3^n + 1}$. En déduire le sens de variation de $(u_n)$, puis la valeur dont $u_n$ se rapproche quand $n$ devient grand.
  5. Déterminer le plus petit entier $n$ tel que $u_n > 0{,}999$.
  6. Calculer $v_0 + v_1 + \cdots + v_n$ en fonction de $n$.
  7. D’où vient la suite $(v_n)$ ? Résoudre l’équation $\ell = \dfrac{2\ell + 1}{\ell + 2}$, d’inconnue $\ell \neq -2$, et faire le lien avec la définition de $v_n$.
indices:
  - |
    Piste générale : pour montrer que $(v_n)$ est géométrique, exprime $v_{n+1}$ avec $u_{n+1}$, puis remplace $u_{n+1}$ par sa formule. Calcule séparément $u_{n+1} - 1$ et $u_{n+1} + 1$ en les mettant au même dénominateur $u_n + 2$.
  - |
    Plus précis : $u_{n+1} - 1 = \dfrac{u_n - 1}{u_n + 2}$ et $u_{n+1} + 1 = \dfrac{3(u_n + 1)}{u_n + 2}$. Pour la question 3, part de $v_n(u_n + 1) = u_n - 1$ et isole $u_n$. Pour la question 5, transforme l’inéquation en une condition sur $3^n$, puis teste les puissances de $3$.
correction: |
  > **1. Démarche.** On applique la relation de récurrence terme après terme. Pour montrer qu’une suite n’est ni arithmétique ni géométrique, un contre-exemple sur les premiers termes suffit.

  $$
  u_1 = \frac{0 + 1}{0 + 2} = \frac{1}{2},
  $$

  $$
  \begin{aligned}
  u_2 &= \frac{1 + 1}{\frac{1}{2} + 2} \\
  &= \frac{2}{\frac{5}{2}} \\
  &= \frac{4}{5},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  u_3 &= \frac{\frac{8}{5} + 1}{\frac{4}{5} + 2} \\
  &= \frac{\frac{13}{5}}{\frac{14}{5}} \\
  &= \frac{13}{14}.
  \end{aligned}
  $$

  - Pas arithmétique : $u_1 - u_0 = \dfrac{1}{2}$ mais $u_2 - u_1 = \dfrac{3}{10}$.
  - Pas géométrique : si elle l’était, comme $u_0 = 0$, tous ses termes seraient nuls ; or $u_1 \neq 0$.

  > **2.a. Démarche.** $v_n$ existe si $u_n + 1 \neq 0$. Pour la nature de $(v_n)$, on exprime $v_{n+1}$ à l’aide de $u_n$ et on cherche à faire apparaître $v_n$.

  **Étape 1 : $v_n$ existe.** Comme $u_n \geq 0$, on a $u_n + 1 \geq 1 > 0$ : $v_n$ existe.

  **Étape 2 : numérateur et dénominateur de $v_{n+1}$.** On calcule séparément le numérateur et le dénominateur de $v_{n+1}$ :

  $$
  \begin{aligned}
  u_{n+1} - 1 &= \frac{2u_n + 1 - (u_n + 2)}{u_n + 2} \\
  &= \frac{u_n - 1}{u_n + 2},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  u_{n+1} + 1 &= \frac{2u_n + 1 + u_n + 2}{u_n + 2} \\
  &= \frac{3(u_n + 1)}{u_n + 2}.
  \end{aligned}
  $$

  **Étape 3 : le quotient.** On divise, puis on simplifie par $u_n + 2$ :

  $$
  \begin{aligned}
  v_{n+1} &= \frac{u_{n+1} - 1}{u_{n+1} + 1} \\
  &= \frac{u_n - 1}{u_n + 2} \times \frac{u_n + 2}{3(u_n + 1)} \\
  &= \frac{1}{3} \times \frac{u_n - 1}{u_n + 1} \\
  &= \frac{1}{3} v_n.
  \end{aligned}
  $$

  **Conclusion.** La suite $(v_n)$ est géométrique de raison $\dfrac{1}{3}$ et de premier terme $v_0 = \dfrac{0 - 1}{0 + 1} = -1$.

  > **2.b. Démarche.** On applique la formule du terme général d’une suite géométrique : $v_n = v_0 \times q^n$.

  $$
  v_n = -\left(\frac{1}{3}\right)^n = -\frac{1}{3^n}.
  $$

  > **3. Démarche.** On isole $u_n$ dans la relation $v_n = \dfrac{u_n - 1}{u_n + 1}$, puis on remplace $v_n$ par son expression.

  **Étape 1 : exprimer $u_n$ avec $v_n$.**

  $$
  \begin{aligned}
  & v_n(u_n + 1) = u_n - 1 \\
  \iff\ & v_n u_n - u_n = -1 - v_n \\
  \iff\ & u_n(1 - v_n) = 1 + v_n \\
  \iff\ & u_n = \frac{1 + v_n}{1 - v_n},
  \end{aligned}
  $$

  Cette division est possible : $v_n < 0$, donc $1 - v_n \neq 0$.

  **Étape 2 : remplacer $v_n$.** On sait que $v_n = -\dfrac{1}{3^n}$. On multiplie ensuite le numérateur et le dénominateur par $3^n$ :

  $$
  u_n = \frac{1 - \frac{1}{3^n}}{1 + \frac{1}{3^n}} = \frac{3^n - 1}{3^n + 1}.
  $$

  Vérification : $u_2 = \dfrac{9 - 1}{9 + 1} = \dfrac{4}{5}$.

  > **4. Démarche.** On réduit $1 - \dfrac{2}{3^n + 1}$ au même dénominateur. Ensuite, la forme $1 - \dfrac{2}{3^n + 1}$ se prête bien à l’étude des variations : quand $n$ augmente, on suit l’effet sur chaque morceau.

  **Étape 1 : vérifier l’égalité.**

  $$
  \begin{aligned}
  1 - \frac{2}{3^n + 1} &= \frac{3^n + 1 - 2}{3^n + 1} \\
  &= \frac{3^n - 1}{3^n + 1} \\
  &= u_n.
  \end{aligned}
  $$

  **Étape 2 : sens de variation.** Quand $n$ augmente, $3^n + 1$ augmente (et reste positif), donc $\dfrac{2}{3^n + 1}$ diminue, donc $u_n = 1 - \dfrac{2}{3^n + 1}$ augmente : la suite $(u_n)$ est strictement croissante. Plus précisément,

  $$
  u_{n+1} - u_n = \frac{2}{3^n + 1} - \frac{2}{3^{n+1} + 1} > 0
  $$

  car

  $$
  3^{n+1} + 1 > 3^n + 1 > 0.
  $$

  **Étape 3 : comportement quand $n$ devient grand.** Quand $n$ devient grand, $3^n$ devient aussi grand que l’on veut, donc $\dfrac{2}{3^n + 1}$ se rapproche de $0$ : $u_n$ se rapproche de $1$, en restant inférieur à $1$.

  **Conclusion.** La suite $(u_n)$ est strictement croissante, et ses termes se rapprochent de $1$.

  > **5. Démarche.** On transforme l’inéquation en une condition sur $3^n$, puis on cherche le plus petit $n$ qui la vérifie, en utilisant que $3^n$ augmente avec $n$.

  $$
  \begin{aligned}
  u_n > 0{,}999 &\iff \frac{2}{3^n + 1} < 0{,}001 \\
  &\iff 3^n + 1 > 2000 \\
  &\iff 3^n > 1999.
  \end{aligned}
  $$

  Or $3^6 = 729$ et $3^7 = 2187$. Comme $3^n$ augmente avec $n$, le plus petit entier cherché est $n = 7$.

  > **6. Démarche.** On applique la formule de la somme des termes consécutifs d’une suite géométrique de raison $q \neq 1$ : premier terme $\times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$.

  La somme compte $n + 1$ termes, de premier terme $v_0 = -1$ et de raison $\dfrac{1}{3}$ :

  $$
  \begin{aligned}
  v_0 + v_1 + \cdots + v_n &= -1 \times \frac{1 - \left(\frac{1}{3}\right)^{n+1}}{1 - \frac{1}{3}} \\
  &= -\frac{3}{2}\left(1 - \frac{1}{3^{n+1}}\right).
  \end{aligned}
  $$

  > **7. Démarche.** On résout l’équation en multipliant par $\ell + 2 \neq 0$, puis on compare les solutions avec les nombres qui apparaissent dans $v_n$.

  $$
  \begin{aligned}
  \ell = \frac{2\ell + 1}{\ell + 2} &\iff \ell(\ell + 2) = 2\ell + 1 \\
  &\iff \ell^2 = 1 \\
  &\iff \ell = 1 \text{ ou } \ell = -1.
  \end{aligned}
  $$

  Ce sont les valeurs « fixes » de la relation de récurrence : si un terme valait $1$, tous les suivants vaudraient $1$. On retrouve $1$ et $-1$ dans $v_n = \dfrac{u_n - 1}{u_n + 1}$ : on compare l’écart de $u_n$ à $1$ et son écart à $-1$. C’est ce rapport d’écarts qui est géométrique.

  **À retenir.** Pour une suite définie par $u_{n+1} = f(u_n)$ qui n’est ni arithmétique ni géométrique, l’énoncé guide vers une suite auxiliaire géométrique. On prouve sa nature en exprimant $v_{n+1}$ en fonction de $v_n$, puis on revient à $u_n$ en isolant $u_n$. Les nombres qui apparaissent dans la suite auxiliaire sont souvent les solutions de $\ell = f(\ell)$.
---
