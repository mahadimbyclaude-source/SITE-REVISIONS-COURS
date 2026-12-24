---
titre: Étude de fonction avec trinôme et exponentielle
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - exponentielle
  - derivation
  - second-degre
ordre: 1

enonce: |
  Soit $f(x) = (x^2 - 3x + 1)\mathrm{e}^{x}$ définie sur $\R$.

  1. Montrer que $f'(x) = (x - 2)(x + 1)\mathrm{e}^{x}$.
  2. Dresser le tableau de variations de $f$. On donnera les valeurs exactes des extremums.
  3. Déterminer l’équation de la tangente à la courbe au point d’abscisse $0$.
  4. Résoudre $f(x) = 0$ puis étudier le signe de $f(x)$ sur $\R$.
  5. Combien de solutions l’équation $f(x) = -1$ possède-t-elle ? (On remarquera que $f(2) = -\mathrm{e}^{2} < -1$.)

indices:
  - |
    Piste générale : $u(x) = x^2 - 3x + 1$, $u'(x) = 2x - 3$ et $v(x) = \mathrm{e}^{x}$. Factorise par $\mathrm{e}^{x}$.
  - |
    Plus précis : $2x - 3 + x^2 - 3x + 1 = x^2 - x - 2 = (x - 2)(x + 1)$.
  - |
    Pour la dernière question, utilise le tableau : sur $\interff{-1}{2}$, $f$ décroît de $\dfrac{5}{\mathrm{e}}$ à $-\mathrm{e}^{2}$ ; sur $\interfo{2}{+\infty}$, elle croît de $-\mathrm{e}^{2}$ vers $+\infty$. Regarde aussi le signe de $f$ sur $\interof{-\infty}{-1}$.

correction: |
  > **1. Démarche.** $f$ est un produit : on utilise $(uv)' = u'v + uv'$, on factorise par $\mathrm{e}^x$, puis on factorise le trinôme obtenu.

  **Étape 1 : on pose $u$ et $v$.** $u(x) = x^2 - 3x + 1$, donc $u'(x) = 2x - 3$ ; $v(x) = \mathrm{e}^x$, donc $v'(x) = \mathrm{e}^x$.

  **Étape 2 : dérivée.** $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= (2x - 3)\,\mathrm{e}^{x} + (x^2 - 3x + 1)\,\mathrm{e}^{x} \\
  &= (2x - 3 + x^2 - 3x + 1)\,\mathrm{e}^{x} \\
  &= (x^2 - x - 2)\,\mathrm{e}^{x}.
  \end{aligned}
  $$

  **Étape 3 : factorisation.** On développe la forme demandée : $(x - 2)(x + 1) = x^2 + x - 2x - 2 = x^2 - x - 2$. C’est bien le trinôme trouvé.

  **Conclusion.** Pour tout réel $x$, $f'(x) = (x - 2)(x + 1)\,\mathrm{e}^{x}$.

  > **2. Démarche.** Comme $\mathrm{e}^x > 0$, le signe de $f'(x)$ est celui du trinôme $(x - 2)(x + 1)$. On en déduit les variations, puis on calcule les extremums.

  **Étape 1 : signe de $f'(x)$.** Le trinôme a pour racines $-1$ et $2$, et son coefficient dominant est $1 > 0$ : il est positif à l’extérieur des racines et négatif entre elles.

  **Étape 2 : valeurs exactes des extremums.**

  $$
  \begin{aligned}
  f(-1) &= (1 + 3 + 1)\,\mathrm{e}^{-1} = \frac{5}{\mathrm{e}} \\
  f(2) &= (4 - 6 + 1)\,\mathrm{e}^{2} = -\mathrm{e}^{2}
  \end{aligned}
  $$

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 2 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & \dfrac{5}{\mathrm{e}} & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & -\mathrm{e}^{2} & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ admet un maximum local $\dfrac{5}{\mathrm{e}}$ en $-1$ et un minimum local $-\mathrm{e}^2$ en $2$.

  > **3. Démarche.** On applique $y = f'(a)(x - a) + f(a)$ avec $a = 0$.

  $f(0) = (0 - 0 + 1)\,\mathrm{e}^0 = 1$ et $f'(0) = (0 - 2)(0 + 1)\,\mathrm{e}^0 = -2$. Donc

  $$
  y = -2(x - 0) + 1 = -2x + 1.
  $$

  **Conclusion.** La tangente a pour équation $y = -2x + 1$.

  > **4. Démarche.** L’exponentielle est strictement positive : $f(x)$ s’annule et change de signe exactement comme le trinôme $x^2 - 3x + 1$.

  **Étape 1 : racines.** $f(x) = 0 \iff x^2 - 3x + 1 = 0$, car $\mathrm{e}^x \neq 0$. On calcule $\Delta = (-3)^2 - 4 \times 1 \times 1 = 5 > 0$. Donc

  $$
  \begin{aligned}
  x_1 &= \frac{3 - \sqrt{5}}{2} \approx 0{,}38 \\
  x_2 &= \frac{3 + \sqrt{5}}{2} \approx 2{,}62
  \end{aligned}
  $$

  **Étape 2 : signe.** Le coefficient de $x^2$ est positif :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & x_1 & & x_2 & & +\infty \\
  \hline
  f(x) & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f(x) = 0$ a deux solutions, $x_1$ et $x_2$. $f$ est strictement négative entre elles et strictement positive à l’extérieur.

  > **5. Démarche.** On compte les solutions de $f(x) = -1$ sur chaque intervalle où $f$ est monotone, en comparant $-1$ aux valeurs du tableau.

  - **Sur $\interof{-\infty}{-1}$ :** ces nombres sont inférieurs à $x_1$, donc $f(x) > 0$ d’après la question 4. L’égalité $f(x) = -1$ est impossible : aucune solution.
  - **Sur $\interff{-1}{2}$ :** $f$ décroît strictement de $\dfrac{5}{\mathrm{e}} \approx 1{,}84$ à $-\mathrm{e}^2 \approx -7{,}39$. La courbe est d’un seul tenant et $-1$ est compris entre ces deux valeurs : $f$ prend la valeur $-1$ exactement une fois.
  - **Sur $\interfo{2}{+\infty}$ :** $f$ croît strictement à partir de $-\mathrm{e}^2 < -1$, et elle dépasse $-1$, car $f(3) = \mathrm{e}^3 > 0$. Elle prend donc la valeur $-1$ exactement une fois.

  **Conclusion.** L’équation $f(x) = -1$ possède **deux solutions**. *Remarque :* on justifiera « la courbe est d’un seul tenant » en Terminale, avec la continuité et le théorème des valeurs intermédiaires.

  **À retenir.** Pour une fonction de la forme $f(x) = P(x)\,\mathrm{e}^x$, le facteur $\mathrm{e}^x$ ne change ni les racines ni le signe. Pour compter les solutions d’une équation $f(x) = k$, on raisonne intervalle par intervalle sur le tableau de variations.
---
