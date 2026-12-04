---
titre: La piste de ski
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - energie-mecanique
ordre: 1

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹.

  Un skieur de $80$ kg (équipement compris) part sans vitesse du point A, en haut d’une piste rectiligne de longueur $AB = 200$ m. Le point B, en bas de la piste, est situé $40$ m plus bas que A. La piste se prolonge ensuite par une partie horizontale, où le skieur se laisse glisser jusqu’à l’arrêt. On prend l’origine des altitudes au niveau de B.

  1. Calculer l’énergie mécanique du skieur en A.
  2. Quelle serait sa vitesse en B si les frottements étaient négligeables ?
  3. En réalité, on mesure une vitesse de $18$ m·s⁻¹ en B. Calculer l’énergie mécanique du skieur en B, puis l’énergie dissipée entre A et B. Quelle fraction de l’énergie initiale représente-t-elle ?
  4. En modélisant les frottements par une force constante, opposée au mouvement, calculer sa valeur sur la pente.
  5. On suppose que la force de frottement garde la même valeur sur la partie horizontale. À l’aide du théorème de l’énergie cinétique, calculer la distance parcourue par le skieur avant de s’arrêter.
  6. Pour s’arrêter en $30$ m seulement, le skieur freine en écartant l’arrière de ses skis (chasse-neige). Quelle force de frottement doit-il obtenir ?

indices:
  - |
    En A, la vitesse est nulle ; en B, l’altitude est nulle.
  - |
    $\Delta E_\mathrm{m} = W(\vec{f}) = -f \times AB$.
  - |
    Sur le plat, le poids et la réaction ne travaillent pas : $0 - E_\mathrm{c}(B) = -f \times d$.

correction: |
  > **Démarche générale.** On compare l’énergie mécanique à différents points pour mesurer l’énergie dissipée, ce qui permet d’estimer la force de frottement ; le théorème de l’énergie cinétique donne ensuite la distance d’arrêt.

  > **1. Démarche.** En A, $v = 0$ et $z = 40$ m : l’énergie mécanique est uniquement potentielle.

  $$
  E_\mathrm{m}(A) = m\,g\,z_A = 80 \times 9,81 \times 40 \approx 3,14 \times 10^{4}\ \text{J}
  $$

  > **2. Démarche.** Sans frottement, l’énergie mécanique se conserve et devient entièrement cinétique en B.

  $$
  \frac{1}{2}\,m\,v_B^2 = m\,g\,z_A \quad \Longrightarrow \quad v_B = \sqrt{2 \times 9,81 \times 40} \approx 28\ \text{m·s}^{-1}
  $$

  > **3. Démarche.** En B, l’énergie mécanique est uniquement cinétique ; on la compare à celle de A.

  $$
  E_\mathrm{m}(B) = \frac{1}{2} \times 80 \times 18^2 \approx 1,30 \times 10^{4}\ \text{J}
  $$

  Énergie dissipée : $3,14 \times 10^{4} - 1,30 \times 10^{4} \approx 1,84 \times 10^{4}$ J, soit $\dfrac{1,84}{3,14} \approx 59$ % de l’énergie initiale.

  > **4. Démarche.** La perte d’énergie mécanique est égale au travail des frottements.

  $$
  -1,84 \times 10^{4} = -f \times 200 \quad \Longrightarrow \quad f \approx 92\ \text{N}
  $$

  > **5. Démarche.** On applique le théorème de l’énergie cinétique entre B et le point d’arrêt.

  $$
  0 - 1,30 \times 10^{4} = -92 \times d \quad \Longrightarrow \quad d = \frac{1,30 \times 10^{4}}{92} \approx 1,4 \times 10^{2}\ \text{m}
  $$

  > **6. Démarche.** Même théorème, avec la distance imposée.

  $$
  f = \frac{E_\mathrm{c}(B)}{d} = \frac{1,30 \times 10^{4}}{30} \approx 4,3 \times 10^{2}\ \text{N}
  $$

  La force de frottement doit être près de cinq fois plus grande qu’en glisse normale.

  **À retenir.** La différence d’énergie mécanique entre deux points mesure l’énergie dissipée par les frottements, et permet d’estimer leur force moyenne : $f = \dfrac{-\Delta E_\mathrm{m}}{\text{distance}}$. Le théorème de l’énergie cinétique relie ensuite cette force à une distance d’arrêt.
---
