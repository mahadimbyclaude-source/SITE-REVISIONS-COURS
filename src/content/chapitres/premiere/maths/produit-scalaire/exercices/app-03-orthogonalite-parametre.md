---
titre: Orthogonalité et paramètre
type: application
notion: Orthogonalité
difficulte: Facile
ordre: 3

enonce: |
  Dans un repère orthonormé, on donne $\vec{u}(m\,;\,3)$ et $\vec{v}(2\,;\,-4)$ où $m$ est un réel.

  1. Pour quelle valeur de $m$ les vecteurs $\vec{u}$ et $\vec{v}$ sont-ils orthogonaux ?
  2. Pour $m = 1$, calculer $\vec{u} \cdot \vec{v}$. Les vecteurs sont-ils orthogonaux ?

indices:
  - |
    Piste générale : $\vec{u} \perp \vec{v}$ équivaut à $\vec{u} \cdot \vec{v} = 0$.
  - |
    Plus précis : $\vec{u} \cdot \vec{v} = 2m + 3 \times (-4) = 2m - 12$.

correction: |
  > **1. Démarche.** Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul. On calcule ce produit en fonction de $m$, puis on résout une équation.

  **Étape 1 : produit scalaire.**

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{v} &= m \times 2 + 3 \times (-4) \\
  &= 2m - 12.
  \end{aligned}
  $$

  **Étape 2 : équation.**

  $$
  \begin{aligned}
  & \vec{u} \cdot \vec{v} = 0 \\
  \iff\ & 2m - 12 = 0 \\
  \iff\ & 2m = 12 \\
  \iff\ & m = 6.
  \end{aligned}
  $$

  **Conclusion.** Les vecteurs sont orthogonaux si et seulement si $m = 6$.

  *Vérification :* pour $m = 6$, $6 \times 2 + 3 \times (-4) = 12 - 12 = 0$.

  > **2. Démarche.** On remplace $m$ par $1$ dans l’expression trouvée.

  $$
  \vec{u} \cdot \vec{v} = 2 \times 1 - 12 = -10.
  $$

  **Conclusion.** Le produit scalaire n’est pas nul : pour $m = 1$, les vecteurs ne sont pas orthogonaux. Comme il est négatif, l’angle entre eux est obtus.

  **À retenir.** Une condition d’orthogonalité se traduit toujours par une équation « produit scalaire $= 0$ ». C’est l’outil principal pour travailler avec des angles droits et des coordonnées.
---
