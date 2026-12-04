---
titre: La chute libre
type: application
notion: Somme des forces et variation de vitesse
difficulte: Moyen
ordre: 8

enonce: |
  On lâche une pierre sans vitesse initiale du haut d’un pont. On néglige l’action de l’air. Donnée : $g = 9,81$ N·kg⁻¹.

  1. Quelles forces s’exercent sur la pierre ? Pourquoi parle-t-on de chute libre ?
  2. À l’aide de la relation $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$, montrer que $\dfrac{\Delta\vec{v}}{\Delta t} \approx \vec{g}$. En déduire la valeur de la vitesse après $1,0$ s, $2,0$ s et $3,0$ s de chute.
  3. On lâche en même temps un caillou de $50$ g et une pierre de $5,0$ kg. Lequel arrive en bas le premier ?

  Une chronophotographie donne la distance $d$ parcourue depuis le lâcher, toutes les $\Delta t = 0,10$ s :

  <div class="tableau-defilant">

  | Position | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $t$ (s) | $0$ | $0,10$ | $0,20$ | $0,30$ | $0,40$ | $0,50$ |
  | $d$ (m) | $0$ | $0,049$ | $0,196$ | $0,441$ | $0,785$ | $1,226$ |

  </div>

  4. Calculer $v_1$ et $v_3$, puis la valeur de $\dfrac{\Delta v}{\Delta t}$ entre les instants $t_1$ et $t_3$. Comparer à $g$.
  5. En 1971, sur la Lune, un astronaute a lâché en même temps un marteau et une plume. Qu’a-t-il observé ?

indices:
  - |
    En chute libre, $\sum\vec{F} = \vec{P} = m\,\vec{g}$.
  - |
    $v_1 \approx \dfrac{d_2 - d_1}{\Delta t}$ et $v_3 \approx \dfrac{d_4 - d_3}{\Delta t}$ ; la durée entre $t_1$ et $t_3$ vaut $0,20$ s.

correction: |
  > **1. Démarche.** On fait l’inventaire des forces : l’air étant négligé, seule la Terre agit.

  La pierre n’est soumise qu’à son **poids** $\vec{P}$, vertical, vers le bas. On parle de chute libre quand le poids est la seule force.

  > **2. Démarche.** On remplace la somme des forces par le poids, puis on simplifie par la masse.

  $$
  m\,\vec{g} \approx m\,\frac{\Delta\vec{v}}{\Delta t} \quad \Longrightarrow \quad \frac{\Delta\vec{v}}{\Delta t} \approx \vec{g}
  $$

  La vitesse augmente verticalement, vers le bas, de $9,81$ m·s⁻¹ chaque seconde. Partie de zéro, elle vaut environ $9,8$ m·s⁻¹ après $1,0$ s, $19,6$ m·s⁻¹ après $2,0$ s et $29,4$ m·s⁻¹ après $3,0$ s (plus de $100$ km·h⁻¹).

  > **3. Démarche.** On regarde si la masse intervient dans le résultat de la question 2.

  La masse s’est simplifiée : les deux objets ont la même variation de vitesse et arrivent **en même temps**, tant que l’action de l’air reste négligeable.

  > **4. Démarche.** On calcule deux vitesses à partir du tableau, puis leur variation divisée par la durée qui les sépare.

  $$
  v_1 \approx \frac{0,196 - 0,049}{0,10} = 1,47\ \text{m·s}^{-1}, \qquad v_3 \approx \frac{0,785 - 0,441}{0,10} = 3,44\ \text{m·s}^{-1}
  $$

  $$
  \frac{\Delta v}{\Delta t} = \frac{3,44 - 1,47}{0,20} \approx 9,85\ \text{m·s}^{-2}
  $$

  Cette valeur est très proche de $g = 9,81$ N·kg⁻¹ (écart d’environ $0,4$ %), ce qui confirme le modèle de la chute libre.

  > **5. Démarche.** Sur la Lune, il n’y a pas d’atmosphère : tous les objets sont en chute libre.

  Le marteau et la plume sont arrivés au sol **en même temps**. Sur Terre, la plume tombe plus lentement uniquement à cause de l’action de l’air, qui n’est pas négligeable pour elle.

  **À retenir.** En chute libre, $\dfrac{\Delta\vec{v}}{\Delta t} \approx \vec{g}$ : la vitesse varie verticalement, vers le bas, de $9,81$ m·s⁻¹ par seconde, quelle que soit la masse de l’objet. Les différences observées dans la vie courante viennent de l’air.
---
