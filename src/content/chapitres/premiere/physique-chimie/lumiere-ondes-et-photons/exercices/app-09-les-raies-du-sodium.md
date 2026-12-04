---
titre: Les raies du sodium
type: application
notion: Niveaux d’énergie
difficulte: Moyen
ordre: 9

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J.

  Quelques niveaux d’énergie de l’atome de sodium : $E_0 = -5,14$ eV (état fondamental), $E_1 = -3,03$ eV, $E_2 = -1,94$ eV et $E_3 = -1,51$ eV.

  1. Vérifier que la transition du niveau $E_1$ vers le niveau $E_0$ s’accompagne de l’émission d’une radiation de longueur d’onde voisine de $589$ nm.
  2. Calculer la longueur d’onde des radiations émises lors des transitions $E_2 \to E_1$ et $E_3 \to E_1$. À quel domaine appartiennent-elles ?
  3. Calculer la longueur d’onde associée à la transition $E_2 \to E_0$. Est-elle visible ?
  4. Expliquer pourquoi une lampe à vapeur de sodium paraît jaune orangé.
  5. Un atome de sodium dans son état fondamental reçoit successivement des photons de $2,11$ eV, de $2,50$ eV et de $3,20$ eV. Lesquels peuvent être absorbés ?

indices:
  - |
    $\Delta E = E_\text{haut} - E_\text{bas}$ en eV, puis en J, puis $\lambda = \dfrac{h\,c}{\Delta E}$.
  - |
    Un photon est absorbé si son énergie est égale à l’écart entre le niveau $E_0$ et un niveau supérieur.

correction: |
  > **1. Démarche.** On calcule l’écart d’énergie, on le convertit en joules, puis $\lambda = \dfrac{h\,c}{\Delta E}$.

  $$
  \Delta E = -3,03 - (-5,14) = 2,11\ \text{eV} = 3,376 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{3,376 \times 10^{-19}} \approx 589\ \text{nm}
  $$

  > **2. Démarche.** Même méthode pour chaque transition.

  $$
  E_2 - E_1 = 1,09\ \text{eV} = 1,744 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{1,989 \times 10^{-25}}{1,744 \times 10^{-19}} \approx 1,14 \times 10^{-6}\ \text{m}
  $$

  $$
  E_3 - E_1 = 1,52\ \text{eV} = 2,432 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{1,989 \times 10^{-25}}{2,432 \times 10^{-19}} \approx 8,18 \times 10^{-7}\ \text{m}
  $$

  Ces radiations, de $1\,140$ nm et $818$ nm, sont dans l’infrarouge.

  > **3. Démarche.** Même méthode.

  $$
  E_2 - E_0 = 3,20\ \text{eV} = 5,12 \times 10^{-19}\ \text{J}, \qquad \lambda = \frac{1,989 \times 10^{-25}}{5,12 \times 10^{-19}} \approx 3,88 \times 10^{-7}\ \text{m}
  $$

  $388$ nm est légèrement inférieur à $400$ nm : c’est de l’ultraviolet proche, invisible.

  > **4. Démarche.** On regarde quelles transitions donnent des radiations visibles.

  Parmi ces transitions, seule $E_1 \to E_0$ donne une radiation visible, à $589$ nm (jaune orangé). C’est d’ailleurs la transition la plus intense, car elle aboutit à l’état fondamental depuis le premier état excité : la lampe paraît jaune orangé.

  > **5. Démarche.** On compare l’énergie de chaque photon aux écarts $E_1 - E_0 = 2,11$ eV, $E_2 - E_0 = 3,20$ eV et $E_3 - E_0 = 3,63$ eV.

  Les photons de $2,11$ eV (vers $E_1$) et de $3,20$ eV (vers $E_2$) peuvent être absorbés. Le photon de $2,50$ eV ne correspond à aucun écart : il n’est pas absorbé.

  **À retenir.** Chaque transition entre deux niveaux donne une raie de longueur d’onde $\lambda = \dfrac{h\,c}{E_\text{haut} - E_\text{bas}}$, qui peut tomber dans le visible, l’UV ou l’IR. Un atome n’absorbe que des photons dont l’énergie correspond exactement à un écart entre niveaux.
---
