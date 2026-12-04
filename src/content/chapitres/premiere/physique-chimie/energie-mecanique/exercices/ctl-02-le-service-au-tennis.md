---
titre: Le service au tennis
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - energie-mecanique
ordre: 2

enonce: |
  Donnée : $g = 9,81$ N·kg⁻¹. Masse d’une balle de tennis : $m = 58$ g.

  Pour servir, une joueuse lance la balle verticalement depuis une hauteur de $1,5$ m. La balle monte jusqu’à $2,8$ m ; au sommet, sa vitesse est pratiquement nulle et la joueuse la frappe avec sa raquette. La balle part alors à $180$ km·h⁻¹. On prend l’origine des altitudes au niveau du sol.

  1. En négligeant l’action de l’air pendant le lancer, calculer la vitesse avec laquelle la joueuse doit lancer la balle.
  2. Calculer le travail de la force exercée par la raquette sur la balle, en négligeant le travail du poids pendant la frappe, très brève.
  3. Si l’action de l’air était négligeable après la frappe, quelle serait la vitesse de la balle en touchant le sol ?
  4. En réalité, la balle touche le sol à $30$ m·s⁻¹. Calculer l’énergie dissipée par les frottements de l’air entre la frappe et le rebond. Quelle fraction de l’énergie mécanique cela représente-t-il ?
  5. La balle a parcouru environ $22$ m dans l’air. Estimer la valeur moyenne de la force de frottement de l’air et la comparer au poids de la balle.
  6. Peut-on négliger l’action de l’air pour étudier un service au tennis ? Et pour un lancer du poids, avec une boule de $7,26$ kg lancée à $13$ m·s⁻¹ ? Justifier qualitativement.

indices:
  - |
    Pendant le lancer, l’énergie mécanique se conserve : l’énergie cinétique au départ devient de l’énergie potentielle au sommet.
  - |
    Théorème de l’énergie cinétique pendant la frappe : $W(\text{raquette}) = \Delta E_\mathrm{c}$.
  - |
    $f \approx \dfrac{\text{énergie dissipée}}{\text{distance parcourue}}$.

correction: |
  > **Démarche générale.** On suit l’énergie de la balle : énergie apportée par la joueuse au lancer, puis par la raquette, et énergie dissipée par l’air, que l’on compare à l’énergie mécanique totale.

  > **1. Démarche.** On écrit la conservation de l’énergie mécanique entre le lancer ($z = 1,5$ m) et le sommet ($z = 2,8$ m, vitesse nulle).

  $$
  \frac{1}{2}\,m\,v_0^2 = m\,g\,(2,8 - 1,5) \quad \Longrightarrow \quad v_0 = \sqrt{2 \times 9,81 \times 1,3} \approx 5,1\ \text{m·s}^{-1}
  $$

  > **2. Démarche.** La balle passe d’une vitesse nulle à $50$ m·s⁻¹ ($180 \div 3,6$) : le travail de la raquette est égal à la variation d’énergie cinétique.

  $$
  W = \frac{1}{2} \times 0,058 \times 50^2 - 0 \approx 72,5\ \text{J}
  $$

  > **3. Démarche.** On écrit la conservation de l’énergie mécanique entre la frappe et le sol.

  $$
  E_\mathrm{m}(\text{frappe}) = 72,5 + 0,058 \times 9,81 \times 2,8 \approx 72,5 + 1,6 = 74,1\ \text{J}
  $$

  $$
  v = \sqrt{\frac{2 \times 74,1}{0,058}} \approx 51\ \text{m·s}^{-1}
  $$

  La balle accélérerait à peine : la hauteur de chute est faible devant l’énergie cinétique.

  > **4. Démarche.** On calcule l’énergie mécanique au sol (uniquement cinétique) et on la compare à celle de la frappe.

  $$
  E_\mathrm{m}(\text{sol}) = \frac{1}{2} \times 0,058 \times 30^2 \approx 26,1\ \text{J}
  $$

  Énergie dissipée : $74,1 - 26,1 = 48$ J, soit $\dfrac{48}{74,1} \approx 65$ % de l’énergie mécanique.

  > **5. Démarche.** Le travail des frottements vaut $-f \times L$ ; on le divise par la distance, puis on compare au poids.

  $$
  f \approx \frac{48}{22} \approx 2,2\ \text{N}, \qquad P = 0,058 \times 9,81 \approx 0,57\ \text{N}
  $$

  La force de frottement moyenne vaut près de quatre fois le poids de la balle.

  > **6. Démarche.** On compare l’importance des frottements à celle des autres énergies en jeu.

  Pour le service, on **ne peut pas** négliger l’air : il dissipe les deux tiers de l’énergie. Pour le lancer du poids, la boule est lourde, compacte et lancée bien moins vite : la force de l’air est très petite devant son poids (environ $71$ N) et l’énergie dissipée reste négligeable devant son énergie mécanique. Le modèle de la chute libre convient alors très bien.

  **À retenir.** Le théorème de l’énergie cinétique donne le travail d’une force inconnue (ici, celle de la raquette). La comparaison des énergies mécaniques mesure l’énergie dissipée ; l’air ne se néglige que pour des objets lourds et compacts, ou lents.
---
