---
titre: Le pendule
type: application
notion: Conservation de l’énergie mécanique
difficulte: Moyen
ordre: 10

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹.

  Un pendule est formé d’une bille de $500$ g suspendue à un fil de longueur $L = 2,0$ m. On écarte le fil de $60^\circ$ par rapport à la verticale et on lâche la bille sans vitesse. On néglige d’abord les frottements.

  1. Faire l’inventaire des forces qui s’exercent sur la bille. Pourquoi la force exercée par le fil ne travaille-t-elle pas ?
  2. Montrer que la bille est lâchée à une hauteur $h = L\,(1 - \cos 60^\circ) = 1,0$ m au-dessus de sa position la plus basse.
  3. Calculer la vitesse de la bille quand elle passe par la position la plus basse.
  4. Jusqu’à quelle hauteur remonte-t-elle de l’autre côté ?
  5. En réalité, l’amplitude des oscillations diminue peu à peu. Expliquer.
  6. Après quelques oscillations, la bille ne remonte plus qu’à $0,80$ m au-dessus de sa position la plus basse. Calculer l’énergie dissipée depuis le lâcher.

indices:
  - |
    Le fil est toujours perpendiculaire à la trajectoire circulaire de la bille.
  - |
    Dans la position écartée, la bille se trouve à la distance $L\,\cos 60^\circ$ sous le point d’attache, contre $L$ dans la position la plus basse.

correction: |
  > **1. Démarche.** On fait l’inventaire, puis on compare la direction du fil à celle du déplacement.

  La bille est soumise à son poids et à la force exercée par le fil. La trajectoire est un arc de cercle centré sur le point d’attache ; le fil, dirigé vers ce centre, est toujours **perpendiculaire** au déplacement : son travail est nul. Seul le poids travaille, et l’énergie mécanique se conserve.

  > **2. Démarche.** On compare les distances verticales entre le point d’attache et la bille dans les deux positions.

  En position écartée, la bille est à $L\,\cos 60^\circ = 2,0 \times 0,50 = 1,0$ m sous le point d’attache ; en position basse, à $L = 2,0$ m. La différence vaut $h = L - L\,\cos 60^\circ = L\,(1 - \cos 60^\circ) = 1,0$ m.

  > **3. Démarche.** On écrit la conservation de l’énergie mécanique, avec l’origine des altitudes en position basse.

  $$
  m\,g\,h = \frac{1}{2}\,m\,v^2 \quad \Longrightarrow \quad v = \sqrt{2\,g\,h} = \sqrt{2 \times 9,81 \times 1,0} \approx 4,4\ \text{m·s}^{-1}
  $$

  > **4. Démarche.** Au point le plus haut de l’autre côté, la vitesse est nulle : toute l’énergie est redevenue potentielle.

  L’énergie mécanique se conservant, la bille remonte à la **même hauteur**, $1,0$ m, soit un écart de $60^\circ$ de l’autre côté.

  > **5. Démarche.** On cherche ce que le modèle a négligé.

  Les frottements de l’air (et au point d’attache) ont un travail négatif : l’énergie mécanique diminue à chaque oscillation, et la bille remonte de moins en moins haut. L’énergie perdue est dissipée sous forme thermique.

  > **6. Démarche.** Aux points les plus hauts, l’énergie mécanique est uniquement potentielle : on compare les deux.

  $$
  \Delta E_\mathrm{m} = m\,g\,(0,80 - 1,0) = 0,500 \times 9,81 \times (-0,20) \approx -0,98\ \text{J}
  $$

  Environ $0,98$ J ont été dissipés, soit $20$ % de l’énergie mécanique initiale.

  **À retenir.** Une force perpendiculaire au déplacement, comme la tension d’un fil, ne travaille pas : si les frottements sont négligeables, l’énergie mécanique d’un pendule se conserve et il remonte toujours à la même hauteur.
---
