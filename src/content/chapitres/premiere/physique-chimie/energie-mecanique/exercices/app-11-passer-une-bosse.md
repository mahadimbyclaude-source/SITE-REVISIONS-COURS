---
titre: Passer une bosse
type: application
notion: Conservation de l’énergie mécanique
difficulte: Moyen
ordre: 11

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹. On néglige tous les frottements.

  Un wagonnet de manège de $500$ kg passe au point A, situé à $40$ m du sol, à la vitesse de $2,0$ m·s⁻¹. Il descend ensuite jusqu’au point B, à $5,0$ m du sol, puis aborde une bosse dont le sommet C est à $45$ m du sol.

  1. Calculer l’énergie mécanique du wagonnet en A (origine des altitudes au sol).
  2. Calculer sa vitesse en B.
  3. Le wagonnet peut-il franchir la bosse C ? Justifier.
  4. Quelle vitesse minimale faudrait-il en A pour franchir la bosse ?
  5. Les résultats dépendent-ils de la masse du wagonnet ?

indices:
  - |
    Pour franchir C, il faut que l’énergie mécanique soit au moins égale à l’énergie potentielle en C (vitesse nulle au sommet, dans le cas limite).
  - |
    On peut diviser toutes les énergies par la masse $m$.

correction: |
  > **1. Démarche.** $E_\mathrm{m} = \dfrac{1}{2}\,m\,v^2 + m\,g\,z$.

  $$
  E_\mathrm{m}(A) = \frac{1}{2} \times 500 \times 2,0^2 + 500 \times 9,81 \times 40 = 1\,000 + 196\,200 \approx 1,97 \times 10^{5}\ \text{J}
  $$

  > **2. Démarche.** L’énergie mécanique se conserve ; on isole $v_B$.

  $$
  \frac{1}{2} \times 500 \times v_B^2 + 500 \times 9,81 \times 5,0 = 1,972 \times 10^{5}
  $$

  $$
  v_B^2 = \frac{2 \times (1,972 \times 10^{5} - 2,45 \times 10^{4})}{500} \approx 691 \quad \Longrightarrow \quad v_B \approx 26\ \text{m·s}^{-1}
  $$

  > **3. Démarche.** On compare l’énergie mécanique disponible à l’énergie potentielle au sommet C.

  $E_\mathrm{pp}(C) = 500 \times 9,81 \times 45 \approx 2,21 \times 10^{5}$ J, supérieure à $E_\mathrm{m} \approx 1,97 \times 10^{5}$ J. Le wagonnet **ne peut pas** franchir la bosse : il s’arrête avant le sommet et redescend.

  > **4. Démarche.** Dans le cas limite, le wagonnet arrive en C avec une vitesse nulle : $E_\mathrm{m}(A) = E_\mathrm{pp}(C)$.

  $$
  \frac{1}{2}\,m\,v_A^2 + m\,g\,z_A = m\,g\,z_C \quad \Longrightarrow \quad v_A = \sqrt{2\,g\,(z_C - z_A)} = \sqrt{2 \times 9,81 \times 5,0} \approx 9,9\ \text{m·s}^{-1}
  $$

  Il faudrait passer en A à au moins $9,9$ m·s⁻¹ (environ $36$ km·h⁻¹).

  > **5. Démarche.** On regarde si $m$ se simplifie dans les équations.

  Chaque terme contient $m$ : la masse se simplifie, les vitesses et la conclusion ne dépendent pas de la masse du wagonnet.

  **À retenir.** Sans frottement, l’énergie mécanique est un « budget » fixe : un système ne peut atteindre une altitude que si son énergie mécanique dépasse l’énergie potentielle correspondante. Le bilan ne dépend pas de la masse.
---
