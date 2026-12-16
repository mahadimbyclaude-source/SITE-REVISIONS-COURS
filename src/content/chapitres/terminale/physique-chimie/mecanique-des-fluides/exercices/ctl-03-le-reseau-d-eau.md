---
titre: Le réseau d’eau d’un village
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - mecanique-des-fluides
  - Fluides au repos (Première)
ordre: 3

enonce: |
  L’eau d’un village est pompée dans une nappe, stockée dans un château d’eau, puis distribuée. La surface de l’eau du château est à $35$ m au-dessus du sol. $\rho = 1\,000$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹ ; $p_\text{atm} = 1,0 \times 10^{5}$ Pa.

  **Partie A. Le remplissage**

  La pompe élève $50$ m³ d’eau par heure, de la nappe (au niveau du sol) jusqu’à la surface du château.

  1. Calculer le débit volumique de la pompe en m³·s⁻¹.
  2. Calculer l’énergie potentielle gagnée par $1$ m³ d’eau, puis la puissance utile de la pompe.
  3. Le rendement de la pompe est de $70$ %. Calculer sa puissance électrique.

  **Partie B. La distribution**

  4. Robinets fermés, calculer la pression de l’eau dans une canalisation au niveau du sol, puis au deuxième étage d’un immeuble ($6,0$ m).
  5. Un robinet du rez-de-chaussée, de diamètre $1,5$ cm, est ouvert. Dans le modèle du fluide parfait, quelles seraient la vitesse et le débit de l’eau ?
  6. On mesure en réalité un débit de $0,20$ L·s⁻¹. Calculer la vitesse réelle de sortie et commenter.
  7. Pour un immeuble de $15$ étages ($45$ m), que faut-il prévoir ?

indices:
  - |
    $E_p = m\,g\,h$ par mètre cube ; $P = \dfrac{E}{\Delta t}$.
  - |
    Statique : $p = p_\text{atm} + \rho\,g\,(z_\text{surface} - z)$.

correction: |
  > **1. Démarche.** $\dfrac{50}{3\,600}$.

  $Q \approx 1,4 \times 10^{-2}$ m³·s⁻¹.

  > **2. Démarche.** $E = \rho\,V\,g\,h$.

  $E = 1\,000 \times 9,81 \times 35 \approx 3,4 \times 10^{5}$ J par m³ ; $P = 3,43 \times 10^{5} \times 1,39 \times 10^{-2} \approx 4,8 \times 10^{3}$ W.

  > **3. Démarche.** $P_\text{élec} = \dfrac{P}{0,70}$.

  $P_\text{élec} \approx 6,8$ kW.

  > **4. Démarche.** Loi de la statique.

  Au sol : $p = 1,0 \times 10^{5} + 9\,810 \times 35 \approx 4,4 \times 10^{5}$ Pa. Au deuxième étage : $1,0 \times 10^{5} + 9\,810 \times 29 \approx 3,8 \times 10^{5}$ Pa.

  > **5. Démarche.** Torricelli avec $h = 35$ m ; $S = \pi \times 0,0075^2$.

  $v = \sqrt{2 \times 9,81 \times 35} \approx 26$ m·s⁻¹ ; $Q \approx 1,77 \times 10^{-4} \times 26 \approx 4,6 \times 10^{-3}$ m³·s⁻¹, soit $4,6$ L·s⁻¹.

  > **6. Démarche.** $v = \dfrac{Q}{S}$.

  $v \approx \dfrac{2,0 \times 10^{-4}}{1,77 \times 10^{-4}} \approx 1,1$ m·s⁻¹ : plus de vingt fois moins. Les frottements dans les canalisations et les robinets (pertes de charge) sont énormes : le modèle du fluide parfait ne convient pas ici.

  > **7. Démarche.** $45$ m $> 35$ m.

  L’eau ne peut pas monter au-dessus du niveau du château d’eau : il faut un surpresseur (une pompe) dans l’immeuble.

  **À retenir.** Un château d’eau stocke de l’énergie potentielle, qui fournit la pression du réseau ; la relation de Bernoulli donne une limite idéale, que les frottements réduisent fortement.
---
