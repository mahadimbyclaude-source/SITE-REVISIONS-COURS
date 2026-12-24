---
titre: Démontrer une égalité par récurrence
type: application
notion: Raisonnement par récurrence
difficulte: Facile
ordre: 1

enonce: |
  Montrer par récurrence que, pour tout entier $n \geq 1$ :

  $$
  1 + 2 + 2^2 + \cdots + 2^{n-1} = 2^n - 1.
  $$

indices:
  - |
    Pour l’hérédité, écris la somme au rang $n + 1$ : c’est la somme au rang $n$, à laquelle on ajoute le terme $2^n$.
  - |
    Avec l’hypothèse de récurrence, la somme au rang $n + 1$ vaut $(2^n - 1) + 2^n$. Regroupe les deux $2^n$.

correction: |
  > **Démarche.** L’égalité doit être vraie pour **tous** les entiers $n \geq 1$ : on la démontre par récurrence. On suit toujours trois temps : initialisation, hérédité, conclusion. On commence par nommer la propriété.

  **Étape 1 : on énonce la propriété.** Pour tout entier $n \geq 1$, on note $P(n)$ : « $1 + 2 + 2^2 + \cdots + 2^{n-1} = 2^n - 1$ ».

  **Étape 2 : initialisation.** On vérifie $P(1)$, car le premier rang est $1$.

  - Membre de gauche : la somme s’arrête à $2^{1-1} = 2^0 = 1$, donc elle vaut $1$.
  - Membre de droite : $2^1 - 1 = 1$.

  Les deux membres sont égaux : $P(1)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \geq 1$ un entier tel que $P(n)$ est vraie (hypothèse de récurrence). On veut montrer $P(n + 1)$, c’est-à-dire

  $$
  1 + 2 + \cdots + 2^{n-1} + 2^n = 2^{n+1} - 1.
  $$

  On part du membre de gauche. Les $n$ premiers termes sont connus grâce à l’hypothèse de récurrence :

  $$
  \begin{aligned}
  \left(1 + 2 + \cdots + 2^{n-1}\right) + 2^n &= (2^n - 1) + 2^n \\
  &= 2 \times 2^n - 1 \\
  &= 2^{n+1} - 1.
  \end{aligned}
  $$

  Donc $P(n + 1)$ est vraie.

  **Conclusion.** La propriété est vraie au rang $1$ et elle est héréditaire. Pour tout entier $n \geq 1$, $1 + 2 + 2^2 + \cdots + 2^{n-1} = 2^n - 1$.

  *Autre méthode :* c’est la somme de $n$ termes d’une suite géométrique de raison $2$, égale à $\dfrac{1 - 2^n}{1 - 2} = 2^n - 1$.

  **À retenir.** Dans l’hérédité, écrire à l’avance ce que l’on veut démontrer aide à savoir où aller. Pour une somme, on isole toujours le **dernier terme** afin de faire apparaître la somme du rang précédent.
---
