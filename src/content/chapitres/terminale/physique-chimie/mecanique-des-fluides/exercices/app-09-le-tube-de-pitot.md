---
titre: Le tube de Pitot
type: application
notion: Relation de Bernoulli
difficulte: Moyen
ordre: 9

enonce: |
  Un tube de Pitot mesure la vitesse d’un avion. Il comporte une prise de pression face au vent, où l’air est arrêté (point A, $v_A = 0$), et une prise latérale, où l’air passe à la vitesse $v$ de l’avion (point B). On suppose A et B à la même altitude. Masse volumique de l’air : $\rho = 1,2$ kg·m⁻³.

  1. Montrer que $p_A - p_B = \tfrac12\,\rho\,v^2$.
  2. L’écart de pression mesuré vaut $2,4$ kPa. Calculer la vitesse de l’avion, en m·s⁻¹ et en km·h⁻¹.
  3. En altitude, la masse volumique de l’air est plus faible. Si l’instrument utilise toujours $\rho = 1,2$ kg·m⁻³, la vitesse affichée est-elle trop grande ou trop petite ?

indices:
  - |
    Bernoulli entre A et B : $p_A + 0 = p_B + \tfrac12\,\rho\,v^2$.
  - |
    $v = \sqrt{\dfrac{2\,\Delta p}{\rho}}$.

correction: |
  > **1. Démarche.** Bernoulli à altitude égale.

  $p_A = p_B + \tfrac12\,\rho\,v^2$, d’où le résultat.

  > **2. Démarche.** $v = \sqrt{\dfrac{2 \times 2\,400}{1,2}}$.

  $v \approx 63$ m·s⁻¹, soit environ $230$ km·h⁻¹.

  > **3. Démarche.** À vitesse donnée, $\Delta p$ est proportionnel à $\rho$.

  En altitude, pour une même vitesse, $\Delta p$ est plus petit ; l’instrument, qui suppose $\rho = 1,2$ kg·m⁻³, affiche une vitesse trop petite. (Les pilotes distinguent d’ailleurs vitesse indiquée et vitesse vraie.)

  **À retenir.** Une différence de pression entre un point d’arrêt et l’écoulement libre mesure la vitesse : $\Delta p = \tfrac12\,\rho\,v^2$.
---
