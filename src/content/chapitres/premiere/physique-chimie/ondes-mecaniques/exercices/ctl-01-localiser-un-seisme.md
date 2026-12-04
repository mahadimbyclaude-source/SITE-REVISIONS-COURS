---
titre: Localiser un séisme
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - ondes-mecaniques
ordre: 1

enonce: |
  Données : célérité des ondes P $v_\mathrm{P} = 6,0$ km·s⁻¹ ; célérité des ondes S $v_\mathrm{S} = 3,5$ km·s⁻¹. On considère que le foyer du séisme est proche de la surface.

  Trois stations sismiques A, B et C enregistrent le même séisme. Pour chacune, on mesure le décalage $\Delta t$ entre l’arrivée des ondes P et celle des ondes S.

  <div class="tableau-defilant">

  | Station | A | B | C |
  | --- | --- | --- | --- |
  | $\Delta t$ (s) | $20$ | $30$ | $40$ |

  </div>

  1. Pourquoi les ondes P arrivent-elles toujours avant les ondes S ?
  2. Établir l’expression de la distance $d$ entre une station et l’épicentre en fonction de $\Delta t$, $v_\mathrm{P}$ et $v_\mathrm{S}$.
  3. Calculer les distances $d_\mathrm{A}$, $d_\mathrm{B}$ et $d_\mathrm{C}$.
  4. Expliquer comment on utilise ces trois distances sur une carte pour localiser l’épicentre.
  5. Les ondes P sont arrivées à la station A à $14$ h $32$ min $28$ s. À quelle heure le séisme s’est-il produit ? À quelle heure les ondes P sont-elles arrivées en B ?
  6. Une station proche de l’épicentre, à $30$ km, détecte les ondes P et déclenche aussitôt une alerte transmise par radio, de façon quasi instantanée. De combien de temps dispose une ville située à $252$ km de l’épicentre avant l’arrivée des ondes S, les plus destructrices ?

indices:
  - |
    $\Delta t = \dfrac{d}{v_\mathrm{S}} - \dfrac{d}{v_\mathrm{P}}$ : on factorise par $d$.
  - |
    Chaque distance définit un cercle centré sur la station.
  - |
    L’alerte part quand les ondes P atteignent la station proche ; les ondes S atteignent la ville au bout de $\dfrac{252}{v_\mathrm{S}}$.

correction: |
  > **Démarche générale.** Deux ondes émises en même temps mais de célérités différentes arrivent décalées ; ce décalage est proportionnel à la distance parcourue, ce qui permet de calculer la distance de chaque station à l’épicentre.

  > **1. Démarche.** On compare les célérités.

  Les ondes P sont plus rapides que les ondes S ($6,0$ km·s⁻¹ contre $3,5$ km·s⁻¹) et partent en même temps : elles arrivent toujours les premières.

  > **2. Démarche.** On écrit les durées de trajet, on fait la différence et on isole $d$.

  $$
  \Delta t = \frac{d}{v_\mathrm{S}} - \frac{d}{v_\mathrm{P}} = d\left(\frac{1}{v_\mathrm{S}} - \frac{1}{v_\mathrm{P}}\right) \quad \Longrightarrow \quad d = \frac{\Delta t}{\dfrac{1}{v_\mathrm{S}} - \dfrac{1}{v_\mathrm{P}}}
  $$

  > **3. Démarche.** On calcule le dénominateur une fois pour toutes : $\dfrac{1}{3,5} - \dfrac{1}{6,0} \approx 0,119$ s·km⁻¹.

  $$
  d_\mathrm{A} = \frac{20}{0,119} \approx 168\ \text{km}, \qquad d_\mathrm{B} = \frac{30}{0,119} \approx 252\ \text{km}, \qquad d_\mathrm{C} = \frac{40}{0,119} \approx 336\ \text{km}
  $$

  > **4. Démarche.** On se demande ce que représente l’ensemble des points situés à une distance donnée d’une station.

  Autour de chaque station, on trace un cercle de rayon égal à la distance calculée (à l’échelle de la carte). L’épicentre se trouve sur les trois cercles à la fois : c’est leur point d’intersection commun. Deux cercles ne suffisent pas, car ils se coupent en général en deux points.

  > **5. Démarche.** On retranche la durée de trajet des ondes P jusqu’à A, puis on ajoute celle jusqu’à B.

  $t_\mathrm{P,A} = \dfrac{168}{6,0} = 28$ s : le séisme s’est produit à $14$ h $32$ min $00$ s. Les ondes P atteignent B au bout de $\dfrac{252}{6,0} = 42$ s, soit à $14$ h $32$ min $42$ s.

  > **6. Démarche.** On calcule l’instant de l’alerte et l’instant d’arrivée des ondes S dans la ville, comptés depuis le séisme.

  $$
  t_\text{alerte} = \frac{30}{6,0} = 5,0\ \text{s}, \qquad t_\mathrm{S,ville} = \frac{252}{3,5} = 72\ \text{s}
  $$

  La ville dispose d’environ $72 - 5 = 67$ s, soit plus d’une minute, pour se mettre à l’abri, arrêter les trains, couper le gaz…

  **À retenir.** Le décalage entre deux ondes de célérités différentes donne la distance à la source : $d = \dfrac{\Delta t}{\dfrac{1}{v_\mathrm{S}} - \dfrac{1}{v_\mathrm{P}}}$. Trois distances suffisent pour localiser l’épicentre, et la différence de célérités permet de donner l’alerte.
---
