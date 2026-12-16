---
titre: Un équilibre coloré
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - sens-d-evolution-et-piles
  - methodes-physiques-d-analyse
ordre: 2

enonce: |
  On mélange $10,0$ mL d’une solution d’ions fer(III) à $2,0 \times 10^{-3}$ mol·L⁻¹ et $10,0$ mL d’une solution d’ions thiocyanate à $2,0 \times 10^{-3}$ mol·L⁻¹. Il se forme l’ion complexe $\mathrm{FeSCN^{2+}}$, rouge, seule espèce colorée : $\mathrm{Fe^{3+} + SCN^- \rightleftarrows FeSCN^{2+}}$.

  À $470$ nm, avec une cuve de $1,0$ cm, le coefficient d’absorption molaire du complexe vaut $\varepsilon = 4,7 \times 10^{3}$ L·mol⁻¹·cm⁻¹. On mesure l’absorbance du mélange à l’équilibre : $A = 0,39$.

  **Partie A. L’état final**

  1. Calculer les concentrations initiales dans le mélange, puis l’avancement volumique maximal.
  2. Calculer la concentration du complexe à l’équilibre. En déduire le taux d’avancement final.
  3. Calculer les concentrations des ions fer(III) et thiocyanate à l’équilibre, puis la constante d’équilibre $K$.

  **Partie B. Vérifications**

  4. Si la transformation était totale, quelle absorbance mesurerait-on ? Conclure.
  5. Montrer que l’avancement final vérifie $K\,(c - x)^2 = x$, avec $c = 1,0 \times 10^{-3}$ mol·L⁻¹ ; vérifier que $x = 8,4 \times 10^{-5}$ mol·L⁻¹ convient pour $K = 1,0 \times 10^{2}$.

  **Partie C. Une perturbation**

  6. On ajoute au mélange à l’équilibre un cristal de thiocyanate de potassium. Prévoir, en justifiant avec $Q_r$, l’évolution de l’absorbance.

indices:
  - |
    Le mélange dilue chaque solution par $2$. $[\mathrm{FeSCN^{2+}}]_\text{éq} = \dfrac{A}{\varepsilon\,\ell}$.
  - |
    $K = \dfrac{[\mathrm{FeSCN^{2+}}]}{[\mathrm{Fe^{3+}}]\,[\mathrm{SCN^-}]}$ à l’équilibre.

correction: |
  > **1. Démarche.** Dilution par $2$.

  $[\mathrm{Fe^{3+}}]_0 = [\mathrm{SCN^-}]_0 = 1,0 \times 10^{-3}$ mol·L⁻¹ ; $x_\text{max} = 1,0 \times 10^{-3}$ mol·L⁻¹.

  > **2. Démarche.** Beer-Lambert.

  $[\mathrm{FeSCN^{2+}}] = \dfrac{0,39}{4,7 \times 10^{3}} \approx 8,3 \times 10^{-5}$ mol·L⁻¹, donc $\tau \approx 0,083$ : seulement $8$ %.

  > **3. Démarche.** $[\mathrm{Fe^{3+}}] = [\mathrm{SCN^-}] = 1,0 \times 10^{-3} - 8,3 \times 10^{-5}$.

  $[\mathrm{Fe^{3+}}] = [\mathrm{SCN^-}] \approx 9,2 \times 10^{-4}$ mol·L⁻¹ et $K \approx \dfrac{8,3 \times 10^{-5}}{(9,2 \times 10^{-4})^2} \approx 98$, soit $K \approx 1 \times 10^{2}$.

  > **4. Démarche.** $A = \varepsilon\,\ell\,x_\text{max}$.

  $A = 4,7$, bien plus que $0,39$ : la transformation n’est pas totale.

  > **5. Démarche.** On remplace les concentrations dans $K$.

  $K = \dfrac{x}{(c - x)^2}$, soit $K\,(c - x)^2 = x$. Avec $x = 8,4 \times 10^{-5}$ : $100 \times (9,16 \times 10^{-4})^2 \approx 8,4 \times 10^{-5}$. L’égalité est vérifiée.

  > **6. Démarche.** $[\mathrm{SCN^-}]$ augmente : $Q_r$ diminue.

  $Q_r < K$ : le système évolue dans le sens direct, il se forme du complexe et l’absorbance augmente (la solution rougit).

  **À retenir.** La spectrophotométrie donne directement l’avancement final d’un équilibre, donc le taux d’avancement et la constante $K$.
---
