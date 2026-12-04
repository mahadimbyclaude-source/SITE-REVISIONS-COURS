---
titre: Les rebonds d’une balle
type: application
notion: Frottements et dissipation
difficulte: Moyen
ordre: 12

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹. On néglige l’action de l’air.

  On lâche sans vitesse une balle de $60$ g d’une hauteur de $2,0$ m. Après le premier rebond, elle ne remonte qu’à $1,4$ m.

  1. Calculer l’énergie mécanique de la balle au moment du lâcher, puis au sommet du premier rebond (origine des altitudes au sol).
  2. Calculer l’énergie dissipée lors du premier rebond et la fraction d’énergie mécanique perdue.
  3. Pendant la chute, l’énergie mécanique se conserve-t-elle ? Et pendant le choc avec le sol ? Sous quelle forme l’énergie est-elle dissipée ?
  4. On suppose que chaque rebond fait perdre la même fraction de l’énergie mécanique. À quelle hauteur la balle remonte-t-elle après le deuxième rebond ? après le troisième ?
  5. Calculer la vitesse de la balle juste avant le premier choc, puis juste après.

indices:
  - |
    Aux sommets, la vitesse est nulle : $E_\mathrm{m} = m\,g\,z$.
  - |
    Si l’énergie mécanique est multipliée par $0,7$ à chaque rebond, la hauteur atteinte l’est aussi.
  - |
    Juste avant le choc, $E_\mathrm{m}$ est entièrement cinétique et vaut celle du lâcher ; juste après, elle vaut celle du sommet du rebond.

correction: |
  > **1. Démarche.** Aux sommets, la vitesse est nulle : l’énergie mécanique se réduit à l’énergie potentielle.

  $$
  E_\mathrm{m}(\text{lâcher}) = 0,060 \times 9,81 \times 2,0 \approx 1,18\ \text{J}, \qquad E_\mathrm{m}(\text{rebond}) = 0,060 \times 9,81 \times 1,4 \approx 0,82\ \text{J}
  $$

  > **2. Démarche.** On fait la différence, puis on la rapporte à l’énergie initiale.

  Énergie dissipée : $1,18 - 0,82 \approx 0,35$ J. Fraction perdue : $\dfrac{2,0 - 1,4}{2,0} = 0,30$, soit $30$ %.

  > **3. Démarche.** On regarde quelles forces travaillent pendant chaque phase.

  Pendant la chute (et la remontée), seul le poids travaille : l’énergie mécanique se conserve. C’est pendant le **choc** qu’elle diminue : la balle se déforme puis reprend sa forme en s’échauffant légèrement. L’énergie est dissipée sous forme **thermique** (et un peu sous forme sonore).

  > **4. Démarche.** À chaque rebond, l’énergie mécanique, donc la hauteur atteinte, est multipliée par $0,70$.

  Après le deuxième rebond : $1,4 \times 0,70 \approx 0,98$ m ; après le troisième : $0,98 \times 0,70 \approx 0,69$ m.

  > **5. Démarche.** Juste avant le choc, toute l’énergie mécanique du lâcher est cinétique ; juste après, toute celle du rebond.

  $$
  v_\text{avant} = \sqrt{2\,g \times 2,0} \approx 6,3\ \text{m·s}^{-1}, \qquad v_\text{après} = \sqrt{2\,g \times 1,4} \approx 5,2\ \text{m·s}^{-1}
  $$

  **À retenir.** L’énergie mécanique se conserve tant que seul le poids travaille ; elle diminue lors des chocs et des frottements, l’énergie perdue étant dissipée sous forme thermique. La hauteur atteinte mesure directement l’énergie mécanique restante.
---
