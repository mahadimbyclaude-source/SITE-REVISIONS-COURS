---
titre: Le champ de gravitation en altitude
type: application
notion: Champ de gravitation
difficulte: Moyen
ordre: 10

enonce: |
  Données : $G = 6,67 \times 10^{-11}$ N·m²·kg⁻² ; $M_\mathrm{T} = 5,97 \times 10^{24}$ kg ; $R_\mathrm{T} = 6,37 \times 10^{3}$ km.

  1. Donner l’expression de la valeur du champ de gravitation terrestre à l’altitude $h$, en fonction de $G$, $M_\mathrm{T}$, $R_\mathrm{T}$ et $h$.
  2. Calculer sa valeur au niveau du sol, puis à bord de la Station spatiale internationale ($h = 400$ km), puis à l’altitude des satellites géostationnaires ($h = 35\,800$ km).
  3. Calculer la valeur de la force de gravitation exercée par la Terre sur un astronaute de $75$ kg, au sol puis dans la station. Les astronautes sont-ils en « apesanteur » parce que la gravitation est nulle ?
  4. À quelle altitude le champ de gravitation vaut-il le quart de sa valeur au sol ?

indices:
  - |
    La distance à prendre en compte est la distance au **centre** de la Terre : $d = R_\mathrm{T} + h$.
  - |
    Pour que le champ soit divisé par $4$, la distance au centre doit être multipliée par $2$.

correction: |
  > **1. Démarche.** On écrit le champ d’un astre à répartition sphérique de masse, avec la distance au centre $d = R_\mathrm{T} + h$.

  $$
  \mathcal{G}(h) = G\,\frac{M_\mathrm{T}}{(R_\mathrm{T} + h)^2}
  $$

  > **2. Démarche.** On convertit les longueurs en mètres et on applique la formule.

  - Au sol ($h = 0$) : $\mathcal{G} = 6,67 \times 10^{-11} \times \dfrac{5,97 \times 10^{24}}{(6,37 \times 10^{6})^2} \approx 9,81$ N·kg⁻¹.
  - Station ($d = 6,77 \times 10^{6}$ m) : $\mathcal{G} = 6,67 \times 10^{-11} \times \dfrac{5,97 \times 10^{24}}{(6,77 \times 10^{6})^2} \approx 8,69$ N·kg⁻¹.
  - Satellite géostationnaire ($d = 6,37 \times 10^{6} + 3,58 \times 10^{7} \approx 4,22 \times 10^{7}$ m) : $\mathcal{G} \approx 0,224$ N·kg⁻¹.

  > **3. Démarche.** On multiplie la masse par la valeur du champ.

  Au sol : $F = 75 \times 9,81 \approx 736$ N. Dans la station : $F = 75 \times 8,69 \approx 652$ N.

  Dans la station, la force de gravitation est encore près de $90$ % de sa valeur au sol : elle n’est pas nulle du tout. Les astronautes flottent parce qu’eux et la station tombent ensemble en permanence autour de la Terre, en chute libre : rien ne les plaque au plancher.

  > **4. Démarche.** Le champ varie comme l’inverse du carré de la distance au centre : pour le diviser par $4$, il faut doubler cette distance.

  $d = 2\,R_\mathrm{T}$, donc $h = d - R_\mathrm{T} = R_\mathrm{T} = 6\,370$ km.

  **À retenir.** Le champ de gravitation d’un astre se calcule avec la distance au **centre**, $d = R + h$. Il diminue avec l’altitude, mais reste important en orbite basse.
---
