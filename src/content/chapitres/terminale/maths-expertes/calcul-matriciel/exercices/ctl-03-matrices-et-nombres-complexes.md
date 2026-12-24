---
titre: Des matrices qui se comportent comme des nombres complexes
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - calcul-matriciel
  - nombres-complexes-algebrique
  - nombres-complexes-exponentielle
ordre: 3

enonce: |
  Pour tous réels $a$ et $b$, on pose
  $$
  M(a, b) = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}, \qquad J = M(0, 1) = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}.
  $$

  **Partie A. Calculs dans l’ensemble des matrices M(a, b).**

  1. Vérifier que $M(a, b) = aI_2 + bJ$ et calculer $J^2$.
  2. Soit $a$, $b$, $c$, $d$ des réels. Montrer que
     $$
     M(a, b) \times M(c, d) = M(ac - bd,\, ad + bc).
     $$
     En déduire que $M(a, b)$ et $M(c, d)$ commutent.
  3. Calculer le déterminant de $M(a, b)$. À quelle condition $M(a, b)$ est-elle inversible ? Montrer qu’alors $M(a, b)^{-1} = \dfrac{1}{a^2 + b^2}M(a, -b)$. Donner l’inverse de $M(3, 4)$.

  **Partie B. Le lien avec les nombres complexes.**

  4. Calculer le produit $(a + \mathrm{i}b)(c + \mathrm{i}d)$ et comparer avec la question 2.
  5. Soit $z = a + \mathrm{i}b$. Pour tout entier naturel $n$, on note $x_n$ et $y_n$ les parties réelle et imaginaire de $z^n$. Montrer par récurrence que $M(a, b)^n = M(x_n, y_n)$.
  6. En déduire $M(1, 3)^3$, puis $M(1, 1)^8$.
  7. Soit $\theta$ un réel et $R = M(\cos\theta, \sin\theta)$. Montrer que, pour tout entier naturel $n$, $R^n = M(\cos(n\theta), \sin(n\theta))$.

indices:
  - |
    $J^2 = -I_2$ : $J$ joue le rôle de $\mathrm{i}$. Pour la question 2, développe $(aI_2 + bJ)(cI_2 + dJ)$ en utilisant que $I_2$ et $J$ commutent.
  - |
    $\det M(a, b) = a^2 + b^2$, nul seulement si $a = b = 0$. Pour la question 5, $z^{n+1} = z^n \times z = (x_n + \mathrm{i}y_n)(a + \mathrm{i}b)$.
  - |
    $(1 + 3\mathrm{i})^3$ se développe avec la formule du binôme ; $1 + \mathrm{i} = \sqrt{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{4}}$. Pour la question 7, utilise la formule de Moivre.

correction: |
  **Partie A.**

  > **1. Démarche.** On décompose la matrice, puis calcul direct.

  **Étape 1 : décomposition.**

  $$
  \begin{aligned}
  aI_2 + bJ &= \begin{pmatrix} a & 0 \\ 0 & a \end{pmatrix} + \begin{pmatrix} 0 & -b \\ b & 0 \end{pmatrix} \\
  &= \begin{pmatrix} a & -b \\ b & a \end{pmatrix} \\
  &= M(a, b).
  \end{aligned}
  $$

  **Étape 2 : carré de $J$.**

  $$
  \begin{aligned}
  J^2 &= \begin{pmatrix} 0 - 1 & 0 + 0 \\ 0 + 0 & -1 + 0 \end{pmatrix} \\
  &= \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} \\
  &= -I_2.
  \end{aligned}
  $$

  > **2. Démarche.** On développe avec la distributivité ; $I_2$ commute avec toute matrice, ce qui autorise à regrouper.

  **Étape 1 : produit.** On développe, avec $J^2 = -I_2$ :

  $$
  \begin{aligned}
  &\ (aI_2 + bJ)(cI_2 + dJ) \\
  =&\ acI_2 + adJ + bcJ + bdJ^2 \\
  =&\ acI_2 + (ad + bc)J - bdI_2 \\
  =&\ (ac - bd)I_2 + (ad + bc)J \\
  =&\ M(ac - bd,\, ad + bc).
  \end{aligned}
  $$

  **Étape 2 : produit dans l’autre ordre.** On échange $(a, b)$ et $(c, d)$ :

  $$
  M(c, d) \times M(a, b) = M(ca - db,\, cb + da).
  $$

  Or $ca - db = ac - bd$ et $cb + da = ad + bc$ : c’est la même matrice.

  **Conclusion.** $M(a, b)$ et $M(c, d)$ commutent.

  > **3. Démarche.** Déterminant, puis formule de l’inverse d’une matrice $2 \times 2$.

  **Étape 1 : déterminant.** $\det M(a, b) = a \times a - (-b) \times b = a^2 + b^2$.

  **Étape 2 : condition.** Une somme de deux carrés est nulle si et seulement si les deux carrés sont nuls. $M(a, b)$ est donc inversible si et seulement si $(a, b) \neq (0, 0)$.

  **Étape 3 : inverse.** Avec la formule de l’inverse d’une matrice d’ordre $2$ :

  $$
  \begin{aligned}
  M(a, b)^{-1} &= \frac{1}{a^2 + b^2}\begin{pmatrix} a & b \\ -b & a \end{pmatrix} \\
  &= \frac{1}{a^2 + b^2}M(a, -b).
  \end{aligned}
  $$

  **Étape 4 : exemple.** $3^2 + 4^2 = 25$ :

  $$
  \begin{aligned}
  M(3, 4)^{-1} &= \frac{1}{25}M(3, -4) \\
  &= \frac{1}{25}\begin{pmatrix} 3 & 4 \\ -4 & 3 \end{pmatrix}.
  \end{aligned}
  $$

  **Partie B.**

  > **4. Démarche.** Calcul algébrique avec $\mathrm{i}^2 = -1$.

  **Étape 1 : produit.** Avec $\mathrm{i}^2 = -1$ :

  $$
  \begin{aligned}
  (a + \mathrm{i}b)(c + \mathrm{i}d) &= ac + \mathrm{i}ad + \mathrm{i}bc + \mathrm{i}^2bd \\
  &= (ac - bd) + \mathrm{i}(ad + bc).
  \end{aligned}
  $$

  **Étape 2 : comparaison.** La partie réelle et la partie imaginaire sont exactement les deux paramètres de $M(a, b) \times M(c, d)$.

  **Conclusion.** Multiplier les matrices $M(a, b)$ revient à multiplier les nombres complexes $a + \mathrm{i}b$. De même, l’inverse $\dfrac{1}{a^2 + b^2}M(a, -b)$ correspond à $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$.

  > **5. Démarche.** Récurrence, en utilisant la question 2 à l’hérédité.

  **Étape 1 : initialisation.** $z^0 = 1$, donc $x_0 = 1$ et $y_0 = 0$. Or $M(1, 0) = I_2 = M(a, b)^0$ : l’égalité est vraie pour $n = 0$.

  **Étape 2 : hérédité.** On suppose que $M(a, b)^n = M(x_n, y_n)$ pour un certain entier $n$. D’après la question 2 :

  $$
  \begin{aligned}
  M(a, b)^{n+1} &= M(x_n, y_n) \times M(a, b) \\
  &= M(x_na - y_nb,\, x_nb + y_na).
  \end{aligned}
  $$

  D’autre part, d’après la question 4 :

  $$
  \begin{aligned}
  z^{n+1} &= (x_n + \mathrm{i}y_n)(a + \mathrm{i}b) \\
  &= (x_na - y_nb) + \mathrm{i}(x_nb + y_na).
  \end{aligned}
  $$

  Donc $x_{n+1} = x_na - y_nb$ et $y_{n+1} = x_nb + y_na$ : $M(a, b)^{n+1} = M(x_{n+1}, y_{n+1})$.

  **Conclusion.** Pour tout entier naturel $n$, $M(a, b)^n = M(x_n, y_n)$.

  > **6. Démarche.** On calcule la puissance du nombre complexe associé, sous la forme la plus adaptée.

  **Calcul de $M(1, 3)^3$.** On calcule $(1 + 3\mathrm{i})^3$ avec la formule du binôme :

  $$
  \begin{aligned}
  (1 + 3\mathrm{i})^3 &= 1 + 3 \times 3\mathrm{i} + 3 \times (3\mathrm{i})^2 + (3\mathrm{i})^3 \\
  &= 1 + 9\mathrm{i} - 27 - 27\mathrm{i} \\
  &= -26 - 18\mathrm{i}.
  \end{aligned}
  $$

  Donc :

  $$
  \begin{aligned}
  M(1, 3)^3 &= M(-26, -18) \\
  &= \begin{pmatrix} -26 & 18 \\ -18 & -26 \end{pmatrix}.
  \end{aligned}
  $$

  **Calcul de $M(1, 1)^8$.** $1 + \mathrm{i} = \sqrt{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{4}}$, donc :

  $$
  (1 + \mathrm{i})^8 = \left(\sqrt{2}\right)^8\mathrm{e}^{2\mathrm{i}\pi} = 16.
  $$

  Donc $M(1, 1)^8 = M(16, 0) = 16I_2$.

  > **7. Démarche.** On applique la question 5 avec $z = \cos\theta + \mathrm{i}\sin\theta = \mathrm{e}^{\mathrm{i}\theta}$, puis la formule de Moivre.

  **Étape 1 : nombre complexe associé.** C’est $z = \cos\theta + \mathrm{i}\sin\theta = \mathrm{e}^{\mathrm{i}\theta}$.

  **Étape 2 : formule de Moivre.** Pour tout entier naturel $n$ :

  $$
  z^n = \mathrm{e}^{\mathrm{i}n\theta} = \cos(n\theta) + \mathrm{i}\sin(n\theta).
  $$

  Donc $x_n = \cos(n\theta)$ et $y_n = \sin(n\theta)$.

  **Conclusion.** D’après la question 5, $R^n = M(\cos(n\theta), \sin(n\theta))$.

  **À retenir.** La matrice $J$ vérifie $J^2 = -I_2$ et joue le rôle de $\mathrm{i}$ : les matrices $aI_2 + bJ$ forment une « copie » des nombres complexes. On peut alors calculer leurs puissances avec la forme exponentielle.
---
