---
titre: Le lancer du poids
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - mouvement-et-forces
ordre: 3

enonce: |
  Lors d’un lancer du poids, la boule, de masse $m = 7,26$ kg, quitte la main de l’athlète au point $M_0$, à $2,0$ m du sol. Une chronophotographie relève ses positions toutes les $\Delta t = 0,10$ s, dans un repère dont l’axe $x$ est horizontal et l’axe $y$ vertical, orienté vers le haut (origine au sol, aux pieds de l’athlète).

  <div class="tableau-defilant">

  | Position | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ | $M_6$ | $M_7$ | $M_8$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $x$ (m) | $0$ | $0,90$ | $1,80$ | $2,70$ | $3,60$ | $4,50$ | $5,40$ | $6,30$ | $7,20$ |
  | $y$ (m) | $2,00$ | $2,85$ | $3,60$ | $4,26$ | $4,82$ | $5,27$ | $5,63$ | $5,90$ | $6,06$ |

  </div>

  Donnée : $g = 9,81$ N·kg⁻¹.

  1. Calculer les coordonnées, puis la valeur, des vecteurs vitesse $\vec{v}_1$ et $\vec{v}_5$.
  2. Comment évolue la coordonnée horizontale de la vitesse ? Que peut-on en déduire sur la direction de la somme des forces ?
  3. Calculer les coordonnées et la valeur du vecteur $\Delta\vec{v} = \vec{v}_5 - \vec{v}_1$. Décrire sa direction et son sens.
  4. Estimer la valeur de la somme des forces qui s’exercent sur la boule pendant son vol. La comparer au poids et conclure.
  5. Estimer la valeur de la vitesse de la boule au point $M_0$.
  6. Un élève affirme : « au sommet de la trajectoire, la vitesse de la boule est nulle ». Qu’en pensez-vous ?
  7. Pendant la poussée, l’athlète fait passer la boule de l’immobilité à la vitesse trouvée à la question 5 en $0,25$ s environ. Estimer la valeur de la somme des forces qui s’exercent alors sur la boule et la comparer à son poids.

indices:
  - |
    Les coordonnées de $\vec{v}_i$ sont $\left(\dfrac{x_{i+1} - x_i}{\Delta t}\ ;\ \dfrac{y_{i+1} - y_i}{\Delta t}\right)$ ; sa valeur s’obtient avec le théorème de Pythagore.
  - |
    La durée entre $t_1$ et $t_5$ vaut $4\,\Delta t = 0,40$ s.
  - |
    $\Delta\vec{v}$ a la même direction et le même sens que la somme des forces.

correction: |
  > **Démarche générale.** On calcule des vecteurs vitesse à partir des positions, on en déduit $\Delta\vec{v}$, puis la somme des forces grâce à $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$, que l’on compare au poids.

  > **1. Démarche.** On divise par $\Delta t$ les écarts de coordonnées, puis on applique le théorème de Pythagore.

  $$
  \vec{v}_1\ \left(\frac{1,80 - 0,90}{0,10}\ ;\ \frac{3,60 - 2,85}{0,10}\right) = (9,0\ ;\ 7,5), \qquad v_1 = \sqrt{9,0^2 + 7,5^2} \approx 11,7\ \text{m·s}^{-1}
  $$

  $$
  \vec{v}_5\ \left(\frac{5,40 - 4,50}{0,10}\ ;\ \frac{5,63 - 5,27}{0,10}\right) = (9,0\ ;\ 3,6), \qquad v_5 = \sqrt{9,0^2 + 3,6^2} \approx 9,7\ \text{m·s}^{-1}
  $$

  > **2. Démarche.** On regarde les écarts entre abscisses successives.

  Les abscisses augmentent toujours de $0,90$ m : la coordonnée horizontale de la vitesse reste égale à $9,0$ m·s⁻¹. La vitesse ne varie donc pas horizontalement : la somme des forces n’a **pas de composante horizontale**, elle est verticale.

  > **3. Démarche.** On soustrait les coordonnées.

  $$
  \Delta\vec{v}\ (9,0 - 9,0\ ;\ 3,6 - 7,5) = (0\ ;\ -3,9)
  $$

  $\Delta\vec{v}$ est **vertical, vers le bas**, de valeur $3,9$ m·s⁻¹.

  > **4. Démarche.** On divise $\Delta v$ par la durée entre $t_1$ et $t_5$, on multiplie par la masse, puis on compare au poids.

  $$
  \sum F \approx m\,\frac{\Delta v}{\Delta t} = 7,26 \times \frac{3,9}{0,40} \approx 71\ \text{N}
  $$

  $$
  P = m\,g = 7,26 \times 9,81 \approx 71,2\ \text{N}
  $$

  La somme des forces a la direction, le sens et la valeur du poids : pendant le vol, la boule n’est pratiquement soumise qu’à son poids. L’action de l’air est négligeable pour cet objet lourd et compact : c’est une chute libre.

  > **5. Démarche.** On estime $\vec{v}_0$ avec les positions $M_0$ et $M_1$.

  $$
  \vec{v}_0\ \left(\frac{0,90 - 0}{0,10}\ ;\ \frac{2,85 - 2,00}{0,10}\right) = (9,0\ ;\ 8,5), \qquad v_0 = \sqrt{9,0^2 + 8,5^2} \approx 12,4\ \text{m·s}^{-1}
  $$

  > **6. Démarche.** On se demande quelle coordonnée de la vitesse s’annule au sommet.

  L’élève a tort. Au sommet, seule la coordonnée **verticale** de la vitesse s’annule ; la coordonnée horizontale reste égale à $9,0$ m·s⁻¹. La vitesse au sommet vaut donc $9,0$ m·s⁻¹, horizontale.

  > **7. Démarche.** Partant du repos, $\Delta v$ est égal à la vitesse finale ; on applique $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$.

  $$
  \sum F \approx 7,26 \times \frac{12,4}{0,25} \approx 3,6 \times 10^{2}\ \text{N}
  $$

  C’est environ $5$ fois le poids ($\dfrac{360}{71,2} \approx 5,1$). Cette somme des forces est dirigée comme la vitesse de sortie, puisque la boule part du repos.

  **À retenir.** Sur une chronophotographie, la construction de $\Delta\vec{v}$ révèle la somme des forces : verticale, vers le bas, égale au poids pendant le vol. La vitesse horizontale se conserve car aucune force n’agit horizontalement, et la vitesse n’est jamais nulle au sommet d’un lancer oblique.
---
