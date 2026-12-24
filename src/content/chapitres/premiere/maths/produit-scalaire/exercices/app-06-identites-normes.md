---
titre: Normes d’une somme et d’une différence
type: application
notion: Identités remarquables
difficulte: Moyen
ordre: 6

enonce: |
  Soit $\vec{u}$ et $\vec{v}$ deux vecteurs tels que $\|\vec{u}\| = 3$, $\|\vec{v}\| = 4$ et $\vec{u} \cdot \vec{v} = -5$.

  1. Calculer $\|\vec{u} + \vec{v}\|^2$.
  2. Calculer $\|\vec{u} - \vec{v}\|^2$.
  3. Calculer $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v})$.

indices:
  - |
    Piste générale : $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$.
  - |
    Plus précis : pour la 3, développe avec la bilinéarité : $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v}) = \|\vec{u}\|^2 - \|\vec{v}\|^2$.

correction: |
  > **1. Démarche.** On développe $\|\vec{u} + \vec{v}\|^2$ comme une identité remarquable, en remplaçant le double produit par $2\,\vec{u} \cdot \vec{v}$.

  $$
  \begin{aligned}
  \|\vec{u} + \vec{v}\|^2 &= \|\vec{u}\|^2 + 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2 \\
  &= 3^2 + 2 \times (-5) + 4^2 \\
  &= 9 - 10 + 16 \\
  &= 15.
  \end{aligned}
  $$

  > **2. Démarche.** Même méthode, avec un signe « $-$ » devant le double produit.

  $$
  \begin{aligned}
  \|\vec{u} - \vec{v}\|^2 &= \|\vec{u}\|^2 - 2\,\vec{u} \cdot \vec{v} + \|\vec{v}\|^2 \\
  &= 3^2 - 2 \times (-5) + 4^2 \\
  &= 9 + 10 + 16 \\
  &= 35.
  \end{aligned}
  $$

  > **3. Démarche.** On développe avec la double distributivité, comme pour $(a + b)(a - b) = a^2 - b^2$. On utilise $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$ et $\vec{v} \cdot \vec{u} = \vec{u} \cdot \vec{v}$.

  $$
  \begin{aligned}
  & (\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v}) \\
  =\ & \vec{u} \cdot \vec{u} - \vec{u} \cdot \vec{v} + \vec{v} \cdot \vec{u} - \vec{v} \cdot \vec{v} \\
  =\ & \|\vec{u}\|^2 - \|\vec{v}\|^2 \\
  =\ & 9 - 16 \\
  =\ & -7.
  \end{aligned}
  $$

  **Conclusion.** $\|\vec{u} + \vec{v}\|^2 = 15$, $\|\vec{u} - \vec{v}\|^2 = 35$ et $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v}) = -7$.

  **À retenir.** La norme d’une somme n’est pas la somme des normes : ici, $\|\vec{u} + \vec{v}\| = \sqrt{15} \approx 3{,}9$, alors que $\|\vec{u}\| + \|\vec{v}\| = 7$. On passe toujours par le **carré** de la norme.
---
