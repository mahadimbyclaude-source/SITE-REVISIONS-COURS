---
titre: Le débitmètre de Venturi
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - mecanique-des-fluides
ordre: 2

enonce: |
  Pour mesurer le débit d’eau dans une canalisation horizontale de diamètre $D_1 = 10$ cm, on insère un tronçon dont le diamètre se réduit à $D_2 = 5,0$ cm. Deux tubes verticaux ouverts, branchés avant et dans le rétrécissement, présentent une différence de niveau $\Delta h = 30$ cm. On considère l’eau comme un fluide parfait et incompressible ; $\rho = 1\,000$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹.

  **Partie A. Mise en équation**

  1. Exprimer $v_2$ en fonction de $v_1$.
  2. Écrire la relation de Bernoulli entre les deux sections et en déduire $p_1 - p_2$ en fonction de $\rho$ et $v_1$.
  3. Relier $p_1 - p_2$ à $\Delta h$, et montrer que $v_1 = \sqrt{\dfrac{2\,g\,\Delta h}{15}}$.

  **Partie B. La mesure**

  4. Calculer $v_1$, $v_2$ et le débit volumique, en L·s⁻¹.
  5. Le débit double. Que devient $\Delta h$ ?
  6. Quelle précision faut-il sur la mesure de $\Delta h$ pour connaître le débit à $5$ % près ?
  7. Citer une hypothèse du modèle qui n’est pas parfaitement vérifiée en pratique, et son effet sur la mesure.

indices:
  - |
    $\dfrac{S_1}{S_2} = \left(\dfrac{D_1}{D_2}\right)^2 = 4$, donc $v_2^2 - v_1^2 = 15\,v_1^2$.
  - |
    $Q \propto \sqrt{\Delta h}$ : une erreur relative sur $\Delta h$ donne une erreur relative deux fois plus petite sur $Q$.

correction: |
  > **1. Démarche.** Conservation du débit.

  $v_2 = \dfrac{S_1}{S_2}\,v_1 = 4\,v_1$.

  > **2. Démarche.** Conduite horizontale.

  $p_1 - p_2 = \tfrac12\,\rho\,(v_2^2 - v_1^2) = \tfrac12\,\rho\,(16 - 1)\,v_1^2 = \dfrac{15}{2}\,\rho\,v_1^2$.

  > **3. Démarche.** Tubes verticaux : $p_1 - p_2 = \rho\,g\,\Delta h$.

  $\rho\,g\,\Delta h = \dfrac{15}{2}\,\rho\,v_1^2$, donc $v_1 = \sqrt{\dfrac{2\,g\,\Delta h}{15}}$.

  > **4. Démarche.** On calcule.

  $v_1 = \sqrt{\dfrac{2 \times 9,81 \times 0,30}{15}} \approx 0,63$ m·s⁻¹ ; $v_2 \approx 2,5$ m·s⁻¹ ; $Q = \pi \times 0,050^2 \times 0,626 \approx 4,9 \times 10^{-3}$ m³·s⁻¹ $= 4,9$ L·s⁻¹.

  > **5. Démarche.** $\Delta h \propto v_1^2 \propto Q^2$.

  $\Delta h$ est multiplié par $4$ : $1,2$ m.

  > **6. Démarche.** $\dfrac{\Delta Q}{Q} = \dfrac12\,\dfrac{\Delta(\Delta h)}{\Delta h}$.

  Il faut connaître $\Delta h$ à $10$ % près, soit à $3$ cm près.

  > **7. Démarche.** Fluide parfait ?

  Les frottements dissipent de l’énergie : la différence de pression mesurée est un peu plus grande que celle du modèle, et le débit calculé est légèrement surestimé. On corrige avec un coefficient d’étalonnage.

  **À retenir.** Conservation du débit et relation de Bernoulli permettent de déduire un débit d’une simple différence de niveau.
---
