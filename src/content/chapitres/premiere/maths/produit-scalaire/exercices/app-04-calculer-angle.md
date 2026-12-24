---
titre: Calculer un angle
type: application
notion: Angle entre deux vecteurs
difficulte: Moyen
ordre: 4

enonce: |
  Dans un repère orthonormé, déterminer une mesure de l’angle formé par les vecteurs suivants.

  1. $\vec{u}(1\,;\,1)$ et $\vec{v}(0\,;\,2)$.
  2. $\vec{a}(1\,;\,\sqrt{3})$ et $\vec{b}(-1\,;\,0)$.

indices:
  - |
    Piste générale : $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\|\,\|\vec{v}\|}$.
  - |
    Plus précis : identifie ensuite l’angle avec les valeurs remarquables : $\cos 45^\circ = \dfrac{\sqrt{2}}{2}$ et $\cos 120^\circ = -\dfrac{1}{2}$.

correction: |
  > **1. Démarche.** On calcule le produit scalaire de deux façons : avec les coordonnées, et avec $\|\vec{u}\| \times \|\vec{v}\| \times \cos\theta$. On en tire $\cos\theta = \dfrac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \times \|\vec{v}\|}$, puis l’angle.

  **Étape 1 : produit scalaire et normes.**

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{v} &= 1 \times 0 + 1 \times 2 = 2 \\
  \|\vec{u}\| &= \sqrt{1^2 + 1^2} = \sqrt{2} \\
  \|\vec{v}\| &= \sqrt{0^2 + 2^2} = 2
  \end{aligned}
  $$

  **Étape 2 : cosinus.** On multiplie en haut et en bas par $\sqrt{2}$ pour supprimer la racine du dénominateur :

  $$
  \cos\theta = \frac{2}{\sqrt{2} \times 2} = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}.
  $$

  **Étape 3 : angle.** Entre $0^\circ$ et $180^\circ$, le seul angle dont le cosinus vaut $\dfrac{\sqrt{2}}{2}$ est $45^\circ$.

  **Conclusion.** L’angle formé par $\vec{u}$ et $\vec{v}$ mesure $45^\circ$.

  > **2. Démarche.** Même méthode avec $\vec{a}$ et $\vec{b}$.

  **Étape 1 : produit scalaire et normes.**

  $$
  \begin{aligned}
  \vec{a} \cdot \vec{b} &= 1 \times (-1) + \sqrt{3} \times 0 = -1 \\
  \|\vec{a}\| &= \sqrt{1^2 + \left(\sqrt{3}\right)^2} = \sqrt{1 + 3} = 2 \\
  \|\vec{b}\| &= \sqrt{(-1)^2 + 0^2} = 1
  \end{aligned}
  $$

  **Étape 2 : cosinus.**

  $$
  \cos\theta = \frac{-1}{2 \times 1} = -\frac{1}{2}.
  $$

  **Étape 3 : angle.** Le cosinus est négatif, donc l’angle est obtus. Comme $\cos 60^\circ = \dfrac{1}{2}$, on a $\cos 120^\circ = -\dfrac{1}{2}$.

  **Conclusion.** L’angle formé par $\vec{a}$ et $\vec{b}$ mesure $120^\circ$.

  **À retenir.** Pour trouver un angle, on suit toujours les mêmes étapes : produit scalaire, deux normes, cosinus, angle. Si le cosinus n’est pas une valeur connue, on utilise la touche $\cos^{-1}$ de la calculatrice.
---
