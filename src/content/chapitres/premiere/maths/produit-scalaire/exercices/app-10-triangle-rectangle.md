---
titre: Nature d’un triangle
type: application
notion: Orthogonalité et aire
difficulte: Moyen
ordre: 10

enonce: |
  Dans un repère orthonormé, on donne $A(0\,;\,0)$, $B(4\,;\,2)$ et $C(5\,;\,0)$.

  1. Montrer que le triangle $ABC$ est rectangle en $B$.
  2. Calculer les longueurs $BA$ et $BC$.
  3. En déduire l’aire du triangle $ABC$.

indices:
  - |
    Piste générale : calcule $\overrightarrow{BA} \cdot \overrightarrow{BC}$ avec les coordonnées.
  - |
    Plus précis : $\overrightarrow{BA}(-4\,;\,-2)$ et $\overrightarrow{BC}(1\,;\,-2)$. L’aire d’un triangle rectangle en $B$ est $\dfrac{1}{2} \times BA \times BC$.

correction: |
  > **1. Démarche.** « Rectangle en $B$ » signifie que les côtés $[BA]$ et $[BC]$ sont perpendiculaires. On montre que $\overrightarrow{BA} \cdot \overrightarrow{BC} = 0$, en faisant partir les deux vecteurs du point $B$.

  **Étape 1 : vecteurs.**

  $$
  \begin{aligned}
  \overrightarrow{BA} &: \ (0 - 4\,;\,0 - 2) = (-4\,;\,-2) \\
  \overrightarrow{BC} &: \ (5 - 4\,;\,0 - 2) = (1\,;\,-2)
  \end{aligned}
  $$

  **Étape 2 : produit scalaire.**

  $$
  \begin{aligned}
  \overrightarrow{BA} \cdot \overrightarrow{BC} &= (-4) \times 1 + (-2) \times (-2) \\
  &= -4 + 4 \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** Les vecteurs $\overrightarrow{BA}$ et $\overrightarrow{BC}$ sont orthogonaux : le triangle $ABC$ est rectangle en $B$.

  > **2. Démarche.** Une longueur est la norme d’un vecteur : on réutilise les coordonnées de la question 1.

  $$
  \begin{aligned}
  BA &= \sqrt{(-4)^2 + (-2)^2} \\
  &= \sqrt{16 + 4} \\
  &= \sqrt{20} \\
  &= 2\sqrt{5} \\
  BC &= \sqrt{1^2 + (-2)^2} \\
  &= \sqrt{1 + 4} \\
  &= \sqrt{5}
  \end{aligned}
  $$

  > **3. Démarche.** Dans un triangle rectangle, l’aire est la moitié du produit des deux côtés de l’angle droit.

  $$
  \begin{aligned}
  \mathcal{A} &= \frac{BA \times BC}{2} \\
  &= \frac{2\sqrt{5} \times \sqrt{5}}{2} \\
  &= \frac{2 \times 5}{2} \\
  &= 5.
  \end{aligned}
  $$

  **Conclusion.** L’aire du triangle est de $5$ unités d’aire.

  *Vérification :* avec la base $[AC]$, de longueur $5$ sur l’axe des abscisses, et la hauteur issue de $B$, égale à $2$, on trouve aussi $\dfrac{5 \times 2}{2} = 5$.

  **À retenir.** Pour prouver qu’un triangle est rectangle, le produit scalaire est plus rapide que la réciproque du théorème de Pythagore : un seul calcul suffit. Les deux vecteurs doivent partir du sommet de l’angle droit.
---
