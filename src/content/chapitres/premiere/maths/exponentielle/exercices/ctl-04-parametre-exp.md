---
titre: Une famille de fonctions avec paramètre
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - exponentielle
  - derivation
  - second-degre
ordre: 4

enonce: |
  Pour tout réel $m$, on considère la fonction $f_m$ définie sur $\R$ par $f_m(x) = (x + m)\mathrm{e}^{x}$.

  1. Montrer que $f_m'(x) = (x + m + 1)\mathrm{e}^{x}$.
  2. Dresser le tableau de variations de $f_m$. On exprimera le minimum en fonction de $m$.
  3. Déterminer l’équation de la tangente à la courbe de $f_m$ au point d’abscisse $0$.
  4. Pour quelle valeur de $m$ cette tangente est-elle horizontale ?
  5. Déterminer les valeurs de $m$ pour lesquelles $f_m(x) \geq -1$ pour tout réel $x$.

indices:
  - |
    Piste générale : $u(x) = x + m$, $u'(x) = 1$ et $v(x) = \mathrm{e}^{x}$. Factorise par $\mathrm{e}^{x}$.
  - |
    Plus précis : $f_m'(x)$ s’annule en $x = -m - 1$. Le minimum est $f_m(-m-1) = (-m-1+m)\mathrm{e}^{-m-1} = -\mathrm{e}^{-m-1}$.
  - |
    Pour la question 5, $f_m(x) \geq -1$ pour tout $x$ équivaut à : le minimum $-\mathrm{e}^{-m-1}$ est supérieur ou égal à $-1$.

correction: |
  > **1. Démarche.** $m$ est un nombre fixé : on le traite comme une constante. On dérive le produit par rapport à $x$.

  **Étape 1 : on pose $u$ et $v$.** $u(x) = x + m$, donc $u'(x) = 1$ ; $v(x) = \mathrm{e}^x$, donc $v'(x) = \mathrm{e}^x$.

  **Étape 2 : dérivée.** $f_m$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f_m'(x) &= 1 \times \mathrm{e}^{x} + (x + m)\,\mathrm{e}^{x} \\
  &= (1 + x + m)\,\mathrm{e}^{x} \\
  &= (x + m + 1)\,\mathrm{e}^{x}.
  \end{aligned}
  $$

  > **2. Démarche.** Comme $\mathrm{e}^x > 0$, le signe de $f_m'(x)$ est celui de $x + m + 1$. On résout une inéquation d’inconnue $x$, dans laquelle $m$ est un nombre connu.

  **Étape 1 : signe.** $x + m + 1 > 0 \iff x > -m - 1$.

  **Étape 2 : valeur du minimum.** On remplace $x$ par $-m - 1$ :

  $$
  \begin{aligned}
  f_m(-m - 1) &= (-m - 1 + m)\,\mathrm{e}^{-m - 1} \\
  &= -\mathrm{e}^{-m - 1}.
  \end{aligned}
  $$

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & -m - 1 & & +\infty \\
  \hline
  f_m'(x) & & - & 0 & + & \\
  \hline
   & & & & & \\
  f_m & & \searrow & & \nearrow & \\
   & & & -\mathrm{e}^{-m - 1} & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** Le minimum de $f_m$ est $-\mathrm{e}^{-m - 1}$, atteint en $x = -m - 1$.

  > **3. Démarche.** On applique $y = f_m'(0)(x - 0) + f_m(0)$.

  $f_m(0) = (0 + m)\,\mathrm{e}^0 = m$ et $f_m'(0) = (0 + m + 1)\,\mathrm{e}^0 = m + 1$. Donc

  $$
  y = (m + 1)x + m.
  $$

  > **4. Démarche.** Une droite est horizontale si et seulement si son coefficient directeur est nul.

  Le coefficient directeur de la tangente est $m + 1$, et $m + 1 = 0 \iff m = -1$.

  **Conclusion.** La tangente est horizontale pour $m = -1$. Son équation est alors $y = -1$.

  > **5. Démarche.** « $f_m(x) \geq -1$ pour tout $x$ » équivaut à dire que le **minimum** de $f_m$ est supérieur ou égal à $-1$. On obtient une inéquation d’inconnue $m$.

  $$
  \begin{aligned}
  -\mathrm{e}^{-m - 1} \geq -1 &\iff \mathrm{e}^{-m - 1} \leq 1 \\
  &\iff \mathrm{e}^{-m - 1} \leq \mathrm{e}^{0} \\
  &\iff -m - 1 \leq 0 \\
  &\iff m \geq -1.
  \end{aligned}
  $$

  À la première ligne, on multiplie par $-1$ : le sens de l’inégalité change. À la troisième, on utilise la croissance de l’exponentielle.

  **Conclusion.** $f_m(x) \geq -1$ pour tout réel $x$ si et seulement si $m \geq -1$, c’est-à-dire $m \in \interfo{-1}{+\infty}$.

  **À retenir.** Avec un paramètre, on garde en tête qui est la variable ($x$) et qui est le nombre fixé ($m$). Une inégalité « pour tout $x$ » se ramène toujours à une condition sur le minimum ou le maximum de la fonction.
---
