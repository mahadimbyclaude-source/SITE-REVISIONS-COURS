---
titre: Le curling
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - mouvement-et-forces
ordre: 2

enonce: |
  Au curling, un joueur lance une pierre de masse $m = 20$ kg qui glisse en ligne droite sur la glace.

  **Partie A — Le lancer.** Le joueur pousse la pierre horizontalement et la fait passer de l’immobilité à $3,0$ m·s⁻¹ en $2,0$ s. On néglige les frottements pendant cette phase.

  1. Calculer la valeur de la force exercée par le joueur sur la pierre. Quel est son sens ?

  **Partie B — La glissade.** Après le lâcher, on relève la position $x$ de la pierre toutes les $\Delta t = 2,0$ s :

  <div class="tableau-defilant">

  | $t$ (s) | $0$ | $2,0$ | $4,0$ | $6,0$ | $8,0$ | $10$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $x$ (m) | $0$ | $5,70$ | $10,80$ | $15,30$ | $19,20$ | $22,50$ |

  </div>

  2. Faire l’inventaire des forces qui s’exercent sur la pierre pendant la glissade. Lesquelles se compensent ?
  3. Calculer les vitesses $v_0$ à $v_4$ correspondant aux intervalles successifs.
  4. Montrer que la vitesse diminue toujours de la même quantité. En déduire la valeur de $\dfrac{\Delta v}{\Delta t}$.
  5. En déduire la valeur de la force de frottement exercée par la glace. Quel est son sens ?
  6. Que se passerait-il sur une glace sans aucun frottement ?
  7. Les joueurs balaient la glace devant la pierre, ce qui réduit la force de frottement à $2,0$ N.
     - a. De combien la vitesse diminue-t-elle alors chaque seconde ?
     - b. Partant de $3,0$ m·s⁻¹ au lâcher, combien de temps la pierre met-elle à s’arrêter, avec et sans balayage ?
     - c. La vitesse diminuant régulièrement, sa valeur moyenne est la moyenne de la vitesse initiale et de la vitesse finale. Estimer la distance parcourue avec et sans balayage.

indices:
  - |
    $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$, donc $\Delta v = \dfrac{\sum F\,\Delta t}{m}$ et $\Delta t = \dfrac{m\,\Delta v}{\sum F}$.
  - |
    $v_i \approx \dfrac{x_{i+1} - x_i}{\Delta t}$ avec $\Delta t = 2,0$ s.
  - |
    Distance parcourue $=$ vitesse moyenne $\times$ durée.

correction: |
  > **Démarche générale.** On relie la variation de la vitesse à la somme des forces : au lancer pour trouver la poussée, pendant la glissade pour trouver les frottements.

  > **1. Démarche.** Les forces verticales se compensent ; la poussée est la seule force horizontale.

  $$
  F \approx m\,\frac{\Delta v}{\Delta t} = 20 \times \frac{3,0}{2,0} = 30\ \text{N}
  $$

  La poussée est horizontale, dans le sens du mouvement.

  > **2. Démarche.** On liste la Terre et tout ce qui touche la pierre.

  Le poids (vertical, vers le bas) et la réaction normale de la glace (verticale, vers le haut) se compensent. Il reste la force de frottement de la glace, horizontale, opposée au mouvement (l’action de l’air est négligeable à ces vitesses).

  > **3. Démarche.** On divise chaque distance parcourue par $2,0$ s.

  <div class="tableau-defilant">

  | Vitesse | $v_0$ | $v_1$ | $v_2$ | $v_3$ | $v_4$ |
  | --- | --- | --- | --- | --- | --- |
  | distance parcourue (m) | $5,70$ | $5,10$ | $4,50$ | $3,90$ | $3,30$ |
  | valeur (m·s⁻¹) | $2,85$ | $2,55$ | $2,25$ | $1,95$ | $1,65$ |

  </div>

  > **4. Démarche.** On calcule les écarts entre vitesses successives.

  La vitesse diminue de $0,30$ m·s⁻¹ toutes les $2,0$ s, donc

  $$
  \frac{\Delta v}{\Delta t} = \frac{0,30}{2,0} = 0,15\ \text{m·s}^{-2}
  $$

  > **5. Démarche.** La force de frottement est la seule force non compensée : elle est égale à la somme des forces.

  $$
  f \approx m\,\frac{\Delta v}{\Delta t} = 20 \times 0,15 = 3,0\ \text{N}
  $$

  Elle est opposée au mouvement, comme $\Delta\vec{v}$.

  > **6. Démarche.** On applique le principe d’inertie.

  Sans frottement, les forces se compenseraient : la pierre continuerait indéfiniment en ligne droite à vitesse constante.

  > **7. Démarche.** On reprend les relations précédentes avec la nouvelle force, puis on utilise la vitesse moyenne.

  - a. $\dfrac{\Delta v}{\Delta t} \approx \dfrac{2,0}{20} = 0,10$ m·s⁻² : la vitesse diminue de $0,10$ m·s⁻¹ chaque seconde.
  - b. Sans balayage : $\dfrac{3,0}{0,15} = 20$ s ; avec balayage : $\dfrac{3,0}{0,10} = 30$ s.
  - c. La vitesse moyenne vaut $\dfrac{3,0 + 0}{2} = 1,5$ m·s⁻¹ dans les deux cas. Sans balayage : $1,5 \times 20 = 30$ m ; avec balayage : $1,5 \times 30 = 45$ m.

  En diminuant les frottements, le balayage permet à la pierre d’aller nettement plus loin.

  **À retenir.** Une chronophotographie permet de mesurer $\dfrac{\Delta v}{\Delta t}$, et donc d’estimer une force inconnue, comme un frottement, grâce à $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$. Moins de frottement, c’est une vitesse qui diminue moins vite, pas une force qui « pousse » la pierre.
---
