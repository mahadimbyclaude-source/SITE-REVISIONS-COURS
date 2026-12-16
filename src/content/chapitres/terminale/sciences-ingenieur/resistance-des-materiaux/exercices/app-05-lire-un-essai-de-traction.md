---
titre: Lire un essai de traction
type: application
notion: Essai de traction
difficulte: Moyen
ordre: 5

enonce: |
  Un essai de traction sur une éprouvette d’acier de longueur utile $L_0 = 100$ mm a donné les résultats suivants :

  - la courbe est rectiligne jusqu’à $\sigma = 300$ MPa, atteinte pour $\varepsilon = 0,15$ % ;
  - la contrainte maximale vaut $450$ MPa ;
  - l’éprouvette casse alors qu’elle mesure $125$ mm.

  1. Calculer le module d’Young de cet acier.
  2. Donner la limite élastique et la résistance à la rupture.
  3. Calculer l’allongement à la rupture, en pourcentage. Ce matériau est-il fragile ou ductile ?
  4. Une pièce de cet acier subit une contrainte de $150$ MPa. Calculer son coefficient de sécurité. Que se passerait-il si la contrainte atteignait $350$ MPa ?

indices:
  - |
    $E = \dfrac{\sigma}{\varepsilon}$ dans le domaine élastique, avec $\varepsilon = 0,0015$.
  - |
    Allongement à la rupture $= \dfrac{L_\text{rupture} - L_0}{L_0}$. Un matériau ductile se déforme beaucoup avant de casser.

correction: |
  > **1. Démarche.** Pente de la partie rectiligne.

  $E = \dfrac{300}{0,0015} = 200\,000$ MPa.

  > **2. Démarche.** Lecture des valeurs caractéristiques.

  $R_e = 300$ MPa (fin de la partie rectiligne) et $R_m = 450$ MPa (maximum).

  > **3. Démarche.** Allongement relatif à la rupture.

  $\dfrac{125 - 100}{100} = 25$ % : l’acier s’est beaucoup déformé avant de casser, il est **ductile** (un verre ou une fonte casseraient presque sans déformation : ils sont fragiles).

  > **4. Démarche.** $s = \dfrac{R_e}{\sigma}$ ; on compare $350$ MPa à $R_e$ et $R_m$.

  $s = \dfrac{300}{150} = 2,0$. À $350$ MPa, on dépasse $R_e$ sans atteindre $R_m$ : la pièce ne casse pas, mais elle se déforme de façon permanente, ce qui la rend inutilisable.

  **À retenir.** L’essai de traction donne $E$ (rigidité), $R_e$ (limite de l’élasticité, qui sert au dimensionnement) et $R_m$ (rupture).
---
