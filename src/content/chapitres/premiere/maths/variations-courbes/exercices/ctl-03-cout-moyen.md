---
titre: Coût moyen minimal
type: controle
difficulte: Difficile
duree_estimee: 30
chapitres_mobilises:
  - variations-courbes
  - derivation
  - second-degre
ordre: 3

enonce: |
  Une entreprise fabrique $x$ centaines d’objets, avec $x \in \interfo{0}{+\infty}$. Le coût moyen, en euros par objet, est modélisé par

  $$
  f(x) = \frac{x^2 + 3}{x + 1}.
  $$

  1. Montrer que $f'(x) = \dfrac{(x + 3)(x - 1)}{(x + 1)^2}$.
  2. Dresser le tableau de variations de $f$. Pour quelle production le coût moyen est-il minimal ? Quel est-il ?
  3. Montrer que, pour tout $x \geq 0$, on a $x^2 + 3 \geq 2(x + 1)$.
  4. Résoudre l’équation $f(x) = 3$ puis l’inéquation $f(x) \leq 3$. Interpréter le résultat.

indices:
  - |
    Piste générale : dérivée d’un quotient avec $u(x) = x^2 + 3$ et $v(x) = x + 1$.
  - |
    Plus précis : $u'v - uv' = 2x(x + 1) - (x^2 + 3) = x^2 + 2x - 3$, qui se factorise en $(x + 3)(x - 1)$.
  - |
    Pour la question 4, $f(x) \leq 3$ équivaut à $x^2 + 3 \leq 3(x + 1)$ car $x + 1 > 0$.

correction: |
  > **1. Démarche.** $f$ est un quotient : on utilise $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$, puis on factorise le numérateur.

  **Étape 1 : on pose $u$ et $v$.** $u(x) = x^2 + 3$, donc $u'(x) = 2x$ ; $v(x) = x + 1$, donc $v'(x) = 1$. Pour $x \geq 0$, $v(x) \geq 1$ : le dénominateur ne s’annule pas et $f$ est dérivable.

  **Étape 2 : on applique la formule.**

  $$
  \begin{aligned}
  f'(x) &= \frac{2x(x + 1) - (x^2 + 3) \times 1}{(x + 1)^2} \\
  &= \frac{2x^2 + 2x - x^2 - 3}{(x + 1)^2} \\
  &= \frac{x^2 + 2x - 3}{(x + 1)^2}.
  \end{aligned}
  $$

  **Étape 3 : on factorise.** Deux nombres de somme $-2$ et de produit $-3$ : $-3$ et $1$. Donc $x^2 + 2x - 3 = (x + 3)(x - 1)$.

  **Conclusion.** $f'(x) = \dfrac{(x + 3)(x - 1)}{(x + 1)^2}$.

  > **2. Démarche.** Sur $\interfo{0}{+\infty}$, deux facteurs sont toujours positifs : il ne reste que le signe de $x - 1$.

  **Étape 1 : signe.** Pour $x \geq 0$, $x + 3 > 0$ et $(x + 1)^2 > 0$. Donc $f'(x)$ est du signe de $x - 1$.

  **Étape 2 : valeurs.** $f(0) = \dfrac{3}{1} = 3$ et $f(1) = \dfrac{1 + 3}{1 + 1} = 2$.

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & 1 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & 3 & & & & \\
  f & & \searrow & & \nearrow & \\
   & & & 2 & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** Le coût moyen est minimal pour $x = 1$, c’est-à-dire pour $100$ objets fabriqués. Il est alors de $2$ euros par objet.

  > **3. Démarche.** On étudie le signe de la différence des deux membres, en espérant reconnaître un carré.

  Pour tout $x \geq 0$ :

  $$
  \begin{aligned}
  x^2 + 3 - 2(x + 1) &= x^2 + 3 - 2x - 2 \\
  &= x^2 - 2x + 1 \\
  &= (x - 1)^2 \geq 0.
  \end{aligned}
  $$

  **Conclusion.** $x^2 + 3 \geq 2(x + 1)$ pour tout $x \geq 0$.

  *Lien avec la question 2 :* en divisant par $x + 1 > 0$, on retrouve $f(x) \geq 2$. Le minimum du coût moyen est bien $2$.

  > **4. Démarche.** Comme $x + 1 > 0$, on peut multiplier les deux membres par $x + 1$ sans changer le sens de l’inégalité. On obtient une équation, puis une inéquation du second degré.

  **Étape 1 : équation.**

  $$
  \begin{aligned}
  f(x) = 3 &\iff x^2 + 3 = 3(x + 1) \\
  &\iff x^2 + 3 = 3x + 3 \\
  &\iff x^2 - 3x = 0 \\
  &\iff x(x - 3) = 0 \\
  &\iff x = 0 \ \text{ ou } \ x = 3.
  \end{aligned}
  $$

  **Étape 2 : inéquation.** Avec les mêmes calculs, $f(x) \leq 3 \iff x(x - 3) \leq 0$. Ce trinôme est négatif ou nul entre ses racines $0$ et $3$.

  **Conclusion.** $f(x) = 3$ pour $x = 0$ ou $x = 3$, et $f(x) \leq 3$ pour $x \in \interff{0}{3}$. Le coût moyen ne dépasse pas $3$ euros par objet tant que l’entreprise fabrique au plus $300$ objets.

  **À retenir.** Avant de multiplier une inégalité par une expression, on vérifie qu’elle est positive. Et on fait attention aux unités de l’énoncé : ici, $x = 1$ signifie $100$ objets.
---
