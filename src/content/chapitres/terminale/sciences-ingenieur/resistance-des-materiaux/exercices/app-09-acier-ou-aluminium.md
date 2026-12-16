---
titre: Acier ou aluminium ?
type: application
notion: Flèche
difficulte: Moyen
ordre: 9

enonce: |
  Une poutre de section rectangulaire $30 \times 60$ mm ($h = 60$ mm dans le sens de la charge), de portée $2,0$ m, repose sur deux appuis et porte $3,0$ kN en son milieu. On compare un acier ($E = 210\,000$ MPa, $R_e = 235$ MPa, masse volumique $7\,850$ kg/m³) et un alliage d’aluminium ($E = 70\,000$ MPa, $R_e = 240$ MPa, masse volumique $2\,700$ kg/m³).

  1. Calculer la contrainte maximale. Dépend-elle du matériau ? Calculer les coefficients de sécurité.
  2. Calculer la flèche pour chaque matériau.
  3. Calculer la masse de chaque poutre.
  4. Le cahier des charges impose une flèche inférieure à $\dfrac{L}{300}$. Quel matériau convient ?

indices:
  - |
    $M_f = \dfrac{F\,L}{4}$, $W = \dfrac{b\,h^2}{6}$, $I = \dfrac{b\,h^3}{12}$.
  - |
    $f = \dfrac{F\,L^3}{48\,E\,I}$ ; masse $=$ masse volumique $\times$ volume.

correction: |
  > **1. Démarche.** $M_f = \dfrac{3\,000 \times 2\,000}{4} = 1,5 \times 10^{6}$ N·mm et $W = \dfrac{30 \times 60^2}{6} = 18\,000$ mm³.

  $\sigma = \dfrac{1,5 \times 10^{6}}{18\,000} \approx 83$ MPa, quel que soit le matériau (la contrainte ne dépend que des efforts et de la géométrie). Acier : $s = \dfrac{235}{83} \approx 2,8$ ; aluminium : $s \approx 2,9$.

  > **2. Démarche.** $I = \dfrac{30 \times 60^3}{12} = 540\,000$ mm⁴, puis $f = \dfrac{F\,L^3}{48\,E\,I}$.

  Acier : $f = \dfrac{3\,000 \times 2\,000^3}{48 \times 210\,000 \times 540\,000} \approx 4,4$ mm. Aluminium : trois fois plus, $f \approx 13,2$ mm.

  > **3. Démarche.** Volume $= 0,030 \times 0,060 \times 2,0 = 3,6 \times 10^{-3}$ m³.

  Acier : $28$ kg ; aluminium : $9,7$ kg.

  > **4. Démarche.** $\dfrac{L}{300} = \dfrac{2\,000}{300} \approx 6,7$ mm.

  Seul l’acier convient : l’aluminium est aussi résistant mais trop souple, à section égale. (On pourrait garder l’aluminium avec une section plus haute, qui resterait plus légère.)

  **À retenir.** La contrainte dépend de la géométrie et des efforts ; la flèche dépend aussi du matériau, par son module d’Young.
---
