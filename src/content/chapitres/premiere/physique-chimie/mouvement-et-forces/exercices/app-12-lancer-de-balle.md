---
titre: Le lancer d’une balle
type: application
notion: Somme des forces et variation de vitesse
difficulte: Moyen
ordre: 12

enonce: |
  Une balle de tennis de masse $m = 58$ g est lancée. Sur sa chronophotographie ($\Delta t = 0,10$ s), on a déterminé deux vecteurs vitesse, en m·s⁻¹, dans un repère dont l’axe $x$ est horizontal et l’axe $y$ vertical, orienté vers le haut :

  $$
  \vec{v}_2\ (3,0\ ;\ 2,0) \qquad \text{et} \qquad \vec{v}_4\ (3,0\ ;\ 0)
  $$

  Donnée : $g = 9,81$ N·kg⁻¹.

  1. Calculer les coordonnées et la valeur du vecteur $\Delta\vec{v}_3 = \vec{v}_4 - \vec{v}_2$. Décrire sa direction et son sens.
  2. Quelle durée sépare les instants $t_2$ et $t_4$ ? Calculer $\dfrac{\Delta v}{\Delta t}$.
  3. En déduire la direction, le sens et la valeur de la somme des forces qui s’exercent sur la balle.
  4. Calculer le poids de la balle et le comparer à la somme des forces. Que peut-on conclure sur l’action de l’air ?
  5. Pourquoi la coordonnée horizontale de la vitesse reste-t-elle la même ?
  6. Au point $M_4$, la balle est au sommet de sa trajectoire. Sa vitesse y est-elle nulle ?

indices:
  - |
    On soustrait les coordonnées : $\Delta v_x = v_{4x} - v_{2x}$ et $\Delta v_y = v_{4y} - v_{2y}$.
  - |
    $\Delta\vec{v}$ a la même direction et le même sens que la somme des forces.

correction: |
  > **1. Démarche.** On soustrait les coordonnées des deux vecteurs.

  $$
  \Delta\vec{v}_3\ (3,0 - 3,0\ ;\ 0 - 2,0) = (0\ ;\ -2,0)
  $$

  $\Delta\vec{v}_3$ est **vertical, orienté vers le bas**, de valeur $2,0$ m·s⁻¹.

  > **2. Démarche.** Deux intervalles de $0,10$ s séparent $t_2$ et $t_4$.

  $$
  \Delta t = 2 \times 0,10 = 0,20\ \text{s}, \qquad \frac{\Delta v}{\Delta t} = \frac{2,0}{0,20} = 10\ \text{m·s}^{-2}
  $$

  > **3. Démarche.** La somme des forces a la direction et le sens de $\Delta\vec{v}$, et pour valeur $m\,\dfrac{\Delta v}{\Delta t}$.

  $$
  \sum F \approx 0,058 \times 10 \approx 0,58\ \text{N}
  $$

  La somme des forces est verticale, vers le bas.

  > **4. Démarche.** On compare deux vecteurs de même direction et de même sens par leurs valeurs.

  $P = m\,g = 0,058 \times 9,81 \approx 0,57$ N, vertical, vers le bas. La somme des forces est pratiquement égale au poids : l’action de l’air est **négligeable**, la balle est en chute libre.

  > **5. Démarche.** On se demande s’il existe une force horizontale.

  La seule force notable, le poids, est verticale : $\Delta\vec{v}$ est donc vertical, et la vitesse ne varie pas horizontalement. La coordonnée horizontale reste égale à $3,0$ m·s⁻¹.

  > **6. Démarche.** On lit les coordonnées de $\vec{v}_4$.

  Non : au sommet, seule la coordonnée verticale s’annule. La vitesse vaut $3,0$ m·s⁻¹, horizontale. Elle ne serait nulle au sommet que pour un lancer parfaitement vertical.

  **À retenir.** En construisant $\Delta\vec{v}$ sur une chronophotographie, on retrouve la direction et la valeur de la somme des forces. Pour une balle lancée, $\Delta\vec{v}$ est vertical, vers le bas, avec $\dfrac{\Delta v}{\Delta t} \approx g$ : c’est la signature de la chute libre.
---
