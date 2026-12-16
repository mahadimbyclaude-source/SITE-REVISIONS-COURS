---
titre: La loi de Kohlrausch
type: application
notion: Conductimétrie
difficulte: Facile
ordre: 3

enonce: |
  Données (mS·m²·mol⁻¹) : $\lambda(\mathrm{K^+}) = 7,35$ ; $\lambda(\mathrm{Na^+}) = 5,01$ ; $\lambda(\mathrm{Cl^-}) = 7,63$.

  1. Calculer la conductivité d’une solution de chlorure de potassium à $c = 5,0 \times 10^{-3}$ mol·L⁻¹.
  2. Même question pour une solution de chlorure de sodium de même concentration. Laquelle conduit le mieux ?
  3. Une solution de chlorure de sodium a une conductivité de $0,253$ S·m⁻¹. Calculer sa concentration en mol·L⁻¹.

indices:
  - |
    Convertir d’abord $c$ en mol·m⁻³ : $1$ mol·L⁻¹ $= 1\,000$ mol·m⁻³.
  - |
    $\sigma = \big(\lambda(\text{cation}) + \lambda(\text{anion})\big) \times c$.

correction: |
  > **1. Démarche.** $c = 5,0$ mol·m⁻³ et $[\mathrm{K^+}] = [\mathrm{Cl^-}] = c$.

  $\sigma = (7,35 + 7,63) \times 5,0 \approx 74,9$ mS·m⁻¹, soit $7,49 \times 10^{-2}$ S·m⁻¹.

  > **2. Démarche.** Même calcul avec $\mathrm{Na^+}$.

  $\sigma = (5,01 + 7,63) \times 5,0 \approx 63,2$ mS·m⁻¹ : la solution de chlorure de potassium conduit mieux, car l’ion potassium a une conductivité molaire ionique plus grande.

  > **3. Démarche.** $c = \dfrac{\sigma}{\lambda(\mathrm{Na^+}) + \lambda(\mathrm{Cl^-})}$, en unités cohérentes.

  $c = \dfrac{253 \text{ mS·m}^{-1}}{12,64 \text{ mS·m}^2\text{·mol}^{-1}} \approx 20,0$ mol·m⁻³ $= 2,00 \times 10^{-2}$ mol·L⁻¹.

  **À retenir.** Dans la loi de Kohlrausch, les concentrations sont en mol·m⁻³ ; chaque ion contribue à la conductivité selon sa conductivité molaire ionique.
---
