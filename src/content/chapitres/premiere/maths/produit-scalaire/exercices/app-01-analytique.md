---
titre: Produit scalaire avec les coordonnées
type: application
notion: Produit scalaire analytique
difficulte: Facile
ordre: 1

enonce: |
  Dans un repère orthonormé, on donne $\vec{u}(3\,;\,-2)$, $\vec{v}(4\,;\,5)$, $\vec{w}(1\,;\,2)$ et $\vec{t}(-2\,;\,1)$.

  1. Calculer $\vec{u} \cdot \vec{v}$.
  2. Calculer $\vec{w} \cdot \vec{t}$. Que peut-on en conclure ?
  3. Calculer $\|\vec{u}\|$ et $\|\vec{w}\|$.

indices:
  - |
    Piste générale : $\vec{u} \cdot \vec{v} = xx' + yy'$ dans un repère orthonormé.
  - |
    Plus précis : $\|\vec{u}\| = \sqrt{x^2 + y^2}$, ce qui s’obtient aussi avec $\|\vec{u}\|^2 = \vec{u} \cdot \vec{u}$.

correction: |
  > **1. Démarche.** Le repère est orthonormé : le produit scalaire se calcule avec les coordonnées, $\vec{u} \cdot \vec{v} = xx' + yy'$. On multiplie les abscisses entre elles, les ordonnées entre elles, puis on additionne.

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{v} &= 3 \times 4 + (-2) \times 5 \\
  &= 12 - 10 \\
  &= 2.
  \end{aligned}
  $$

  **Conclusion.** $\vec{u} \cdot \vec{v} = 2$. Le résultat est un **nombre**, pas un vecteur.

  > **2. Démarche.** Même formule. On se rappelle ensuite que deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.

  $$
  \begin{aligned}
  \vec{w} \cdot \vec{t} &= 1 \times (-2) + 2 \times 1 \\
  &= -2 + 2 \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** Le produit scalaire est nul : les vecteurs $\vec{w}$ et $\vec{t}$ sont **orthogonaux**.

  > **3. Démarche.** La norme est la longueur du vecteur : $\|\vec{u}\| = \sqrt{x^2 + y^2}$, d’après le théorème de Pythagore.

  $$
  \begin{aligned}
  \|\vec{u}\| &= \sqrt{3^2 + (-2)^2} \\
  &= \sqrt{9 + 4} \\
  &= \sqrt{13} \\
  \|\vec{w}\| &= \sqrt{1^2 + 2^2} \\
  &= \sqrt{1 + 4} \\
  &= \sqrt{5}
  \end{aligned}
  $$

  **Conclusion.** $\|\vec{u}\| = \sqrt{13}$ et $\|\vec{w}\| = \sqrt{5}$.

  **À retenir.** Ces formules ne sont valables que dans un repère **orthonormé**. Pour la norme, on met les coordonnées négatives entre parenthèses : $(-2)^2 = 4$, et non $-4$.
---
