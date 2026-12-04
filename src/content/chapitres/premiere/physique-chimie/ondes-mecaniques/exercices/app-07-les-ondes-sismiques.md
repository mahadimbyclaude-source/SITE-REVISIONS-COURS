---
titre: Les ondes sismiques
type: application
notion: Célérité et retard
difficulte: Moyen
ordre: 7

enonce: |
  Lors d’un séisme, deux types d’ondes partent en même temps du foyer : les ondes P, de célérité $v_\mathrm{P} = 6,0$ km·s⁻¹, et les ondes S, de célérité $v_\mathrm{S} = 3,5$ km·s⁻¹.

  1. Les ondes P sont longitudinales, les ondes S transversales. Expliquer ces deux termes.
  2. Une station sismique est située à $210$ km du foyer. Calculer la durée de trajet des ondes P, puis celle des ondes S. En déduire le décalage $\Delta t$ entre leurs arrivées.
  3. Une autre station enregistre un décalage de $30$ s. Montrer que sa distance au foyer vaut $d = \dfrac{\Delta t}{\dfrac{1}{v_\mathrm{S}} - \dfrac{1}{v_\mathrm{P}}}$ et la calculer.
  4. Les ondes P sont arrivées à cette station à $10$ h $15$ min $42$ s. À quelle heure le séisme s’est-il produit ?
  5. Pourquoi faut-il au moins trois stations pour localiser l’épicentre ?

indices:
  - |
    Durée de trajet : $t = \dfrac{d}{v}$ ; le décalage vaut $\Delta t = \dfrac{d}{v_\mathrm{S}} - \dfrac{d}{v_\mathrm{P}}$.
  - |
    Une station ne donne que la distance au foyer : l’épicentre est quelque part sur un cercle.

correction: |
  > **1. Démarche.** On compare la direction de la perturbation à celle de la propagation.

  Dans une onde P, les roches sont comprimées et dilatées dans la direction de propagation (longitudinale, comme le son). Dans une onde S, elles sont cisaillées perpendiculairement à la direction de propagation (transversale).

  > **2. Démarche.** $t = \dfrac{d}{v}$ pour chaque onde, puis on fait la différence.

  $$
  t_\mathrm{P} = \frac{210}{6,0} = 35\ \text{s}, \qquad t_\mathrm{S} = \frac{210}{3,5} = 60\ \text{s}, \qquad \Delta t = 60 - 35 = 25\ \text{s}
  $$

  > **3. Démarche.** On factorise $d$ dans l’expression du décalage, puis on isole $d$.

  $$
  \Delta t = d\left(\frac{1}{v_\mathrm{S}} - \frac{1}{v_\mathrm{P}}\right) \quad \Longrightarrow \quad d = \frac{\Delta t}{\dfrac{1}{v_\mathrm{S}} - \dfrac{1}{v_\mathrm{P}}} = \frac{30}{\dfrac{1}{3,5} - \dfrac{1}{6,0}} \approx 252\ \text{km}
  $$

  > **4. Démarche.** On retranche la durée de trajet des ondes P à leur heure d’arrivée.

  $t_\mathrm{P} = \dfrac{252}{6,0} = 42$ s : le séisme s’est produit à $10$ h $15$ min $00$ s.

  > **5. Démarche.** On se demande ce que donne la connaissance d’une seule distance.

  Une station fournit seulement sa distance à l’épicentre : celui-ci se trouve sur un cercle centré sur la station. Deux cercles se coupent en général en deux points ; un troisième cercle permet de choisir le bon.

  **À retenir.** Deux ondes de célérités différentes, émises en même temps, arrivent avec un décalage proportionnel à la distance parcourue : mesurer ce décalage permet de calculer la distance à la source, puis, avec trois stations, de la localiser.
---
