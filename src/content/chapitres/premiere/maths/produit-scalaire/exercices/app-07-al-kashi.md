---
titre: Théorème d’Al-Kashi
type: application
notion: Al-Kashi
difficulte: Moyen
ordre: 7

enonce: |
  1. Dans un triangle $ABC$, on a $AB = 5$, $AC = 7$ et $\widehat{BAC} = 60^\circ$. Calculer $BC$.
  2. Dans un triangle $ABC$, on a $AB = 3$, $AC = 5$ et $BC = 7$. Déterminer l’angle $\widehat{BAC}$.

indices:
  - |
    Piste générale : $BC^2 = AB^2 + AC^2 - 2\,AB \times AC \times \cos\widehat{BAC}$.
  - |
    Plus précis : pour la 2, isole le cosinus : $\cos\widehat{BAC} = \dfrac{AB^2 + AC^2 - BC^2}{2 \times AB \times AC}$.

correction: |
  > **1. Démarche.** On connaît deux côtés et l’angle qu’ils forment : le théorème d’Al-Kashi donne le troisième côté.

  **Étape 1 : on applique la formule,** avec $\cos 60^\circ = \dfrac{1}{2}$ :

  $$
  \begin{aligned}
  BC^2 &= AB^2 + AC^2 - 2 \times AB \times AC \times \cos\widehat{BAC} \\
  &= 5^2 + 7^2 - 2 \times 5 \times 7 \times \frac{1}{2} \\
  &= 25 + 49 - 35 \\
  &= 39.
  \end{aligned}
  $$

  **Étape 2 : longueur.** Une longueur est positive, donc $BC = \sqrt{39}$.

  **Conclusion.** $BC = \sqrt{39} \approx 6{,}24$.

  > **2. Démarche.** On connaît les trois côtés : on utilise la même formule, mais on isole $\cos\widehat{BAC}$. Le côté $BC$, opposé à l’angle cherché, est seul dans son membre.

  **Étape 1 : on isole le cosinus.**

  $$
  \begin{aligned}
  7^2 &= 3^2 + 5^2 - 2 \times 3 \times 5 \times \cos\widehat{BAC} \\
  49 &= 34 - 30\cos\widehat{BAC} \\
  30\cos\widehat{BAC} &= 34 - 49 \\
  &= -15 \\
  \cos\widehat{BAC} &= -\frac{15}{30} \\
  &= -\frac{1}{2}
  \end{aligned}
  $$

  **Étape 2 : angle.** Un angle de triangle est compris entre $0^\circ$ et $180^\circ$, et $\cos 120^\circ = -\dfrac{1}{2}$.

  **Conclusion.** $\widehat{BAC} = 120^\circ$.

  **À retenir.** Le théorème d’Al-Kashi généralise celui de Pythagore : si l’angle est droit, son cosinus est nul et l’on retrouve $BC^2 = AB^2 + AC^2$. Attention à calculer le produit avant la soustraction : $34 - 30\cos\theta$ n’est pas $4\cos\theta$.
---
