---
titre: Énergie d’un photon
type: application
notion: Photon et énergie
difficulte: Facile
ordre: 4

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹ ; $1$ eV $= 1,60 \times 10^{-19}$ J.

  1. Calculer, en joules puis en électronvolts, l’énergie d’un photon de longueur d’onde dans le vide :
     - a. $\lambda = 400$ nm (violet) ;
     - b. $\lambda = 800$ nm (rouge).
  2. Combien de fois un photon violet est-il plus énergétique qu’un photon rouge ? Justifier sans refaire de calcul.
  3. Un photon de rayons X a une fréquence $\nu = 1,0 \times 10^{18}$ Hz. Calculer son énergie en joules et en électronvolts. Combien de fois est-il plus énergétique qu’un photon violet ?

indices:
  - |
    $E = \dfrac{h\,c}{\lambda}$ avec $\lambda$ en mètres ; $E = h\,\nu$ avec $\nu$ en hertz.
  - |
    Pour convertir des joules en électronvolts, on divise par $1,60 \times 10^{-19}$.

correction: |
  > **1. Démarche.** $E = \dfrac{h\,c}{\lambda}$ avec $\lambda$ en mètres, puis on divise par $1,60 \times 10^{-19}$.

  $$
  E_\text{a} = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{400 \times 10^{-9}} \approx 4,97 \times 10^{-19}\ \text{J} \approx 3,11\ \text{eV}
  $$

  $$
  E_\text{b} = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{800 \times 10^{-9}} \approx 2,49 \times 10^{-19}\ \text{J} \approx 1,55\ \text{eV}
  $$

  > **2. Démarche.** L’énergie est inversement proportionnelle à la longueur d’onde.

  La longueur d’onde du violet est deux fois plus petite que celle du rouge : le photon violet est **deux fois** plus énergétique.

  > **3. Démarche.** $E = h\,\nu$, puis conversion.

  $$
  E = 6,63 \times 10^{-34} \times 1,0 \times 10^{18} \approx 6,6 \times 10^{-16}\ \text{J}, \qquad E = \frac{6,63 \times 10^{-16}}{1,60 \times 10^{-19}} \approx 4,1 \times 10^{3}\ \text{eV}
  $$

  $\dfrac{4,1 \times 10^{3}}{3,11} \approx 1,3 \times 10^{3}$ : le photon X est environ $1\,300$ fois plus énergétique qu’un photon violet, ce qui explique qu’il puisse endommager les cellules.

  **À retenir.** $E = h\,\nu = \dfrac{h\,c}{\lambda}$ : les photons visibles transportent de $1,6$ à $3,1$ eV environ ; plus la longueur d’onde est courte, plus le photon est énergétique.
---
