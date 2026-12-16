---
titre: La formule de Torricelli
type: application
notion: Relation de Bernoulli
difficulte: Moyen
ordre: 6

enonce: |
  Un grand réservoir d’eau, ouvert, présente un petit orifice de diamètre $1,0$ cm, situé $1,8$ m sous la surface libre. $g = 9,81$ N·kg⁻¹.

  1. Écrire la relation de Bernoulli entre un point A de la surface libre et un point B de l’orifice. Quelles pressions règnent en A et en B ? Pourquoi peut-on négliger la vitesse en A ?
  2. En déduire que $v_B = \sqrt{2\,g\,h}$ et la calculer.
  3. Calculer le débit de la fuite, en L·s⁻¹.
  4. À quel mouvement déjà étudié cette formule fait-elle penser ?

indices:
  - |
    $p_A = p_B = p_\text{atm}$.
  - |
    La surface du réservoir est très grande devant celle de l’orifice : par conservation du débit, $v_A \ll v_B$.

correction: |
  > **1. Démarche.** $p_A + \tfrac12\,\rho\,v_A^2 + \rho\,g\,z_A = p_B + \tfrac12\,\rho\,v_B^2 + \rho\,g\,z_B$.

  En A et B, la pression est la pression atmosphérique (surface libre, jet à l’air libre). $v_A$ est négligeable car la section du réservoir est très grande.

  > **2. Démarche.** On simplifie.

  $\tfrac12\,\rho\,v_B^2 = \rho\,g\,(z_A - z_B)$, d’où $v_B = \sqrt{2\,g\,h} = \sqrt{2 \times 9,81 \times 1,8} \approx 5,9$ m·s⁻¹.

  > **3. Démarche.** $Q = S\,v$.

  $Q = \pi \times 0,005^2 \times 5,94 \approx 4,7 \times 10^{-4}$ m³·s⁻¹ $\approx 0,47$ L·s⁻¹.

  > **4. Démarche.** Même formule.

  À une chute libre sans vitesse initiale d’une hauteur $h$.

  **À retenir.** Un liquide s’échappe d’un orifice situé à la profondeur $h$ avec la vitesse $\sqrt{2\,g\,h}$ (formule de Torricelli).
---
