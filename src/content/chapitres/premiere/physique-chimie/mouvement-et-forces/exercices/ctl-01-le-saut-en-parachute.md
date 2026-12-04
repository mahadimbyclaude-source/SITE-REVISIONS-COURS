---
titre: Le saut en parachute
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - mouvement-et-forces
ordre: 1

enonce: |
  Un parachutiste saute d’un hélicoptère immobile. Son mouvement est vertical. Masse du parachutiste et de son équipement : $m = 80$ kg ; $g = 9,81$ N·kg⁻¹.

  Le saut comporte quatre phases :

  - **phase 1** : juste après le saut, la vitesse est encore faible et l’action de l’air est négligeable ;
  - **phase 2** : après une quinzaine de secondes, la vitesse reste constante, égale à environ $55$ m·s⁻¹ ;
  - **phase 3** : le parachute s’ouvre ; la vitesse passe de $55$ m·s⁻¹ à $5,0$ m·s⁻¹ en $3,0$ s ;
  - **phase 4** : le parachutiste descend à la vitesse constante de $5,0$ m·s⁻¹ jusqu’au sol.

  1. Phase 1. Quelle force s’exerce sur le parachutiste ? Que vaut $\dfrac{\Delta v}{\Delta t}$ ? Estimer sa vitesse au bout de $1,0$ s.
  2. Phase 2. Convertir $55$ m·s⁻¹ en km·h⁻¹. Que dit le principe d’inertie ? En déduire la valeur de la force exercée par l’air.
  3. La force exercée par l’air augmente avec la vitesse. Expliquer pourquoi la vitesse finit par ne plus augmenter.
  4. Phase 3.
     - a. Donner la direction, le sens et la valeur de $\Delta\vec{v}$.
     - b. En déduire la somme des forces, puis la valeur de la force exercée par l’air.
     - c. Combien de fois cette force est-elle plus grande que le poids ?
  5. Phase 4. Que vaut la force exercée par l’air ?
  6. Résumer, dans un tableau, le sens de la somme des forces et l’évolution de la vitesse au cours des quatre phases.

indices:
  - |
    Phases 2 et 4 : vitesse constante en ligne droite, donc les forces se compensent.
  - |
    Phase 3 : le parachutiste descend, mais ralentit ; $\Delta\vec{v}$ est donc orienté vers le haut.
  - |
    Avec un axe vertical orienté vers le haut, $\sum F = F_\text{air} - P$.

correction: |
  > **Démarche générale.** Pour chaque phase, on regarde comment évolue le vecteur vitesse, on en déduit la somme des forces (principe d’inertie ou $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$), puis la force exercée par l’air.

  > **1. Démarche.** L’air étant négligé, c’est une chute libre.

  Seul le poids s’exerce, vertical, vers le bas : $\dfrac{\Delta v}{\Delta t} \approx g = 9,81$ m·s⁻² (vers le bas). Partant d’une vitesse verticale nulle, le parachutiste atteint environ $9,8$ m·s⁻¹ au bout de $1,0$ s.

  > **2. Démarche.** On multiplie par $3,6$, puis on applique le principe d’inertie à un mouvement rectiligne uniforme.

  $55 \times 3,6 \approx 198$ km·h⁻¹, soit près de $200$ km·h⁻¹. Le mouvement est rectiligne uniforme : les forces se compensent, donc la force exercée par l’air est verticale, vers le haut, et égale au poids.

  $$
  F_\text{air} = P = m\,g = 80 \times 9,81 \approx 785\ \text{N}
  $$

  > **3. Démarche.** On compare le poids, constant, et la force de l’air, qui croît avec la vitesse.

  Au début, la force de l’air est plus faible que le poids : la somme des forces est vers le bas et la vitesse augmente. Mais en augmentant, la vitesse fait croître la force de l’air, jusqu’à ce qu’elle compense le poids. La somme des forces devient nulle et la vitesse cesse d’augmenter : c’est la **vitesse limite**.

  > **4. Démarche.** On calcule $\Delta\vec{v}$, puis la somme des forces, puis on isole $F_\text{air}$.

  - a. La vitesse diminue de $55 - 5,0 = 50$ m·s⁻¹ alors que le mouvement est vers le bas : $\Delta\vec{v}$ est vertical, **vers le haut**, de valeur $50$ m·s⁻¹.
  - b. La somme des forces est verticale, vers le haut, de valeur

  $$
  \sum F \approx m\,\frac{\Delta v}{\Delta t} = 80 \times \frac{50}{3,0} \approx 1\,333\ \text{N}
  $$

  Avec un axe vertical vers le haut, $\sum F = F_\text{air} - P$, donc

  $$
  F_\text{air} = \sum F + P \approx 1\,333 + 785 \approx 2,1 \times 10^{3}\ \text{N}
  $$

  - c. $\dfrac{2\,118}{785} \approx 2,7$ : la force exercée par l’air vaut près de trois fois le poids, d’où la forte secousse ressentie à l’ouverture.

  > **5. Démarche.** Vitesse constante : les forces se compensent de nouveau.

  $F_\text{air} = P \approx 785$ N, vers le haut. À vitesse beaucoup plus faible, le parachute ouvert compense le même poids.

  > **6. Démarche.** On rassemble les conclusions de chaque phase.

  <div class="tableau-defilant">

  | Phase | Vitesse | Somme des forces |
  | --- | --- | --- |
  | 1 | augmente | vers le bas, égale au poids |
  | 2 | constante ($55$ m·s⁻¹) | nulle |
  | 3 | diminue | vers le haut |
  | 4 | constante ($5,0$ m·s⁻¹) | nulle |

  </div>

  **À retenir.** La somme des forces ne donne pas le sens du mouvement, mais celui de la **variation** de la vitesse : pendant l’ouverture du parachute, le parachutiste descend alors que la somme des forces est vers le haut. Quand la vitesse est constante, les forces se compensent, quelle que soit cette vitesse.
---
