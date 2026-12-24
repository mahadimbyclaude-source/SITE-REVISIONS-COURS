---
titre: Extremums d’une fonction polynôme
type: application
notion: Extremums locaux
difficulte: Moyen
ordre: 3

enonce: |
  Soit $f(x) = 2x^3 - 9x^2 + 12x + 1$ sur $\R$.

  1. Montrer que $f'(x) = 6(x - 1)(x - 2)$.
  2. Dresser le tableau de variations de $f$.
  3. Donner les extremums locaux de $f$ et les points où ils sont atteints.

indices:
  - |
    Piste générale : calcule $f'(x) = 6x^2 - 18x + 12$ puis factorise par $6$.
  - |
    Plus précis : $x^2 - 3x + 2 = (x - 1)(x - 2)$. Le signe de $f'$ est celui d’un trinôme de coefficient dominant positif.

correction: |
  > **1. Démarche.** On dérive, puis on factorise le trinôme obtenu. On commence par mettre $6$ en facteur, ce qui donne des coefficients plus simples.

  **Étape 1 : dérivée.** $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= 2 \times 3x^2 - 9 \times 2x + 12 \\
  &= 6x^2 - 18x + 12.
  \end{aligned}
  $$

  **Étape 2 : factorisation.** $f'(x) = 6(x^2 - 3x + 2)$. On cherche deux nombres de somme $3$ et de produit $2$ : ce sont $1$ et $2$. Donc $x^2 - 3x + 2 = (x - 1)(x - 2)$.

  **Conclusion.** $f'(x) = 6(x - 1)(x - 2)$.

  > **2. Démarche.** On étudie le signe du trinôme $f'(x)$, puis on calcule $f$ en ses racines.

  **Étape 1 : signe.** Le coefficient de $x^2$ est $6 > 0$ : $f'(x)$ est positif à l’extérieur de $1$ et $2$, négatif entre ces deux nombres.

  **Étape 2 : valeurs.**

  $$
  \begin{aligned}
  f(1) &= 2 - 9 + 12 + 1 = 6 \\
  f(2) &= 16 - 36 + 24 + 1 = 5
  \end{aligned}
  $$

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 1 & & 2 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 6 & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & 5 & & \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** Il y a un extremum local là où la dérivée s’annule **en changeant de signe**. De « $+$ » à « $-$ », c’est un maximum ; de « $-$ » à « $+$ », c’est un minimum.

  - En $x = 1$, $f'$ passe de positif à négatif : $f$ admet un **maximum local** égal à $6$.
  - En $x = 2$, $f'$ passe de négatif à positif : $f$ admet un **minimum local** égal à $5$.

  *Remarque :* le mot « local » est important. Par exemple, $f(3) = 54 - 81 + 36 + 1 = 10$, qui est plus grand que $6$ : ce n’est pas le maximum sur $\R$ tout entier.

  **À retenir.** Dans une réponse sur les extremums, on donne toujours trois informations : la nature (maximum ou minimum), la valeur et l’abscisse où elle est atteinte.
---
