---
titre: La grue d’atelier
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - actions-mecaniques-et-statique
ordre: 1

enonce: |
  Une grue d’atelier soulève un moteur de voiture de $300$ kg. Sa flèche $OB$, horizontale dans la position étudiée, est articulée sur le mât par une liaison pivot en $O$. Le moteur est suspendu en $B$, avec $OB = 1,20$ m. La flèche, de $20$ kg, a son centre de gravité au milieu de $OB$.

  Un vérin hydraulique est articulé (liaisons pivots) sur le pied du mât et sur la flèche, en un point $C$ tel que $OC = 0,40$ m ; dans cette position, l’axe du vérin fait un angle de $60°$ avec la flèche et le vérin pousse la flèche vers le haut. On néglige le poids du vérin. On prend $g = 9,81$ N·kg⁻¹.

  Donnée : un vérin dont le piston a une surface $S$ exerce une force $F = p \times S$, où $p$ est la pression de l’huile.

  **Partie A. Le vérin**

  1. On isole le vérin. Montrer que la force qu’il exerce sur la flèche est dirigée selon son axe.

  **Partie B. Équilibre de la flèche**

  2. On isole la flèche. Faire le bilan des actions mécaniques extérieures, en précisant ce qui est connu et inconnu.
  3. Calculer le bras de levier de la force du vérin par rapport à $O$.
  4. Écrire l’équation des moments par rapport à $O$ et calculer la force $F_v$ exercée par le vérin.
  5. Calculer les composantes horizontale et verticale de la force exercée par le pivot $O$ sur la flèche. Commenter le sens de la composante verticale.

  **Partie C. Le circuit hydraulique**

  6. Le piston du vérin a un diamètre de $40$ mm. Calculer la pression de l’huile, en bars ($1$ bar $= 10^{5}$ Pa).
  7. La pression maximale de la pompe est de $150$ bar. Quelle est la masse maximale que la grue peut soulever dans cette position ?

indices:
  - |
    Un solide soumis à deux forces (ici aux deux liaisons pivots) est en équilibre si elles ont la même droite d’action : celle qui passe par les deux articulations. Bras de levier du vérin : $OC \times \sin 60°$.
  - |
    Moments en $O$ : $F_v \times OC\sin 60° = m\,g \times OB + m_f\,g \times \dfrac{OB}{2}$. Surface du piston : $S = \pi\,r^2$.

correction: |
  > **1. Démarche.** Le vérin, de poids négligé, ne subit que deux actions, aux deux liaisons pivots.

  Le vérin est soumis à deux forces seulement : l’une au pied du mât, l’autre en $C$. À l’équilibre, elles ont la même droite d’action, qui passe par leurs deux points d’application : l’axe du vérin. Par actions réciproques, la force du vérin sur la flèche est donc dirigée selon son axe.

  > **2. Démarche.** On liste le poids et une action à chaque contact.

  | Action | Point | Direction et sens | Norme |
  | --- | --- | --- | --- |
  | poids du moteur | $B$ | verticale, vers le bas | $300 \times 9,81 = 2\,943$ N |
  | poids de la flèche | milieu de $OB$ | verticale, vers le bas | $20 \times 9,81 = 196,2$ N |
  | vérin | $C$ | axe du vérin, à $60°$, vers le haut | $F_v$ inconnue |
  | pivot | $O$ | inconnue | inconnue |

  > **3. Démarche.** Distance de $O$ à la droite d’action du vérin : $d = OC\sin 60°$.

  $d = 0,40 \times \sin 60° \approx 0,346$ m.

  > **4. Démarche.** Moments en $O$ : l’action du pivot disparaît ; le vérin fait tourner la flèche dans un sens, les poids dans l’autre.

  $$
  F_v \times 0,346 = 2\,943 \times 1,20 + 196,2 \times 0,60 \approx 3\,649\ \text{N·m} \iff F_v \approx 1,05 \times 10^{4}\ \text{N}.
  $$

  Le vérin pousse avec environ $10\,500$ N, plus de trois fois le poids du moteur : il agit avec un petit bras de levier.

  > **5. Démarche.** Composantes de la force du vérin, puis somme des forces nulle sur $x$ et sur $y$.

  Vérin : horizontale $F_v\cos 60° \approx 5\,270$ N, verticale $F_v\sin 60° \approx 9\,120$ N vers le haut.

  - Horizontale : $O_x + 5\,270 = 0$, donc $O_x \approx -5\,270$ N (de sens opposé à la composante horizontale du vérin).
  - Verticale : $O_y + 9\,120 - 2\,943 - 196 = 0$, donc $O_y \approx -5\,980$ N.

  La composante verticale est négative : le pivot tire la flèche **vers le bas**. En effet, le vérin pousse vers le haut avec bien plus que le poids total ; l’axe $O$ retient la flèche, qui sinon serait soulevée.

  > **6. Démarche.** $p = \dfrac{F}{S}$ avec $S = \pi \times 0,020^2$.

  $S \approx 1,26 \times 10^{-3}$ m², donc $p = \dfrac{10\,500}{1,26 \times 10^{-3}} \approx 8,4 \times 10^{6}$ Pa $\approx 84$ bar.

  > **7. Démarche.** Force maximale du vérin, puis équation des moments résolue en $m$.

  $F_\text{max} = 150 \times 10^{5} \times 1,26 \times 10^{-3} \approx 18\,800$ N. Alors $m \times 9,81 \times 1,20 = 18\,800 \times 0,346 - 196,2 \times 0,60$, soit $m \approx 545$ kg.

  **À retenir.** Un solide soumis à deux forces aux deux bouts (biellette, vérin) transmet une force selon la droite qui joint ces deux points. On écrit les moments à l’articulation pour éliminer l’action inconnue du pivot.
---
