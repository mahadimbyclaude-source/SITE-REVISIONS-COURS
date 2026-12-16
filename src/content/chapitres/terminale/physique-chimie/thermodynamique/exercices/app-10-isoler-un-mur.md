---
titre: Isoler un mur
type: application
notion: Résistance thermique
difficulte: Moyen
ordre: 10

enonce: |
  Un mur de briques de $12$ m², épais de $20$ cm, sépare une pièce à $20$ °C de l’extérieur à $0$ °C. Conductivités thermiques : brique $0,84$ W·m⁻¹·K⁻¹ ; laine de verre $0,040$ W·m⁻¹·K⁻¹.

  1. Calculer la résistance thermique du mur, puis le flux thermique qui le traverse.
  2. On ajoute $12$ cm de laine de verre. Calculer la nouvelle résistance thermique et le nouveau flux.
  3. Calculer l’énergie économisée en $24$ h, en kWh.
  4. Quelle épaisseur de brique aurait la même résistance thermique que la laine de verre ?

indices:
  - |
    $R_\text{th} = \dfrac{e}{\lambda\,S}$ ; en série, les résistances s’ajoutent.
  - |
    Même résistance : $\dfrac{e_b}{\lambda_b} = \dfrac{e_l}{\lambda_l}$.

correction: |
  > **1. Démarche.** $R_b = \dfrac{0,20}{0,84 \times 12}$.

  $R_b \approx 2,0 \times 10^{-2}$ K·W⁻¹ ; $\Phi = \dfrac{20}{0,0198} \approx 1,0 \times 10^{3}$ W.

  > **2. Démarche.** $R_l = \dfrac{0,12}{0,040 \times 12} = 0,25$ K·W⁻¹.

  $R = 0,27$ K·W⁻¹ ; $\Phi = \dfrac{20}{0,27} \approx 74$ W.

  > **3. Démarche.** $(\Phi_1 - \Phi_2) \times 24$ h.

  $(1\,008 - 74) \times 24 \approx 2,2 \times 10^{4}$ Wh, soit environ $22$ kWh par jour.

  > **4. Démarche.** $e_b = e_l\,\dfrac{\lambda_b}{\lambda_l}$.

  $e_b = 0,12 \times \dfrac{0,84}{0,040} \approx 2,5$ m de briques !

  **À retenir.** Un isolant de faible conductivité apporte, sous une petite épaisseur, l’essentiel de la résistance thermique d’une paroi.
---
