---
titre: Combien de photons ?
type: application
notion: Photon et énergie
difficulte: Moyen
ordre: 7

enonce: |
  Données : $h = 6,63 \times 10^{-34}$ J·s ; $c = 3,00 \times 10^{8}$ m·s⁻¹.

  Un pointeur laser rouge émet une lumière monochromatique de longueur d’onde dans le vide $650$ nm, avec une puissance lumineuse $\mathcal{P} = 1,0$ mW.

  1. Calculer l’énergie d’un photon émis par ce laser.
  2. Quelle énergie lumineuse le laser émet-il en une seconde ? En déduire le nombre de photons émis chaque seconde.
  3. Un pointeur vert, de même puissance, émet à $532$ nm. Émet-il plus ou moins de photons par seconde que le pointeur rouge ? Le vérifier par le calcul.
  4. Pourquoi ne perçoit-on pas le caractère « granulaire » de la lumière ?

indices:
  - |
    Une puissance de $1,0$ mW correspond à une énergie de $1,0 \times 10^{-3}$ J émise chaque seconde.
  - |
    $\mathcal{P} = N \times E$, où $N$ est le nombre de photons émis par seconde.

correction: |
  > **1. Démarche.** $E = \dfrac{h\,c}{\lambda}$ avec $\lambda$ en mètres.

  $$
  E = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{650 \times 10^{-9}} \approx 3,06 \times 10^{-19}\ \text{J}
  $$

  > **2. Démarche.** L’énergie émise en une seconde est $\mathcal{P} \times 1$ s ; on la divise par l’énergie d’un photon.

  En une seconde, le laser émet $1,0 \times 10^{-3}$ J.

  $$
  N = \frac{\mathcal{P}}{E} = \frac{1,0 \times 10^{-3}}{3,06 \times 10^{-19}} \approx 3,3 \times 10^{15}\ \text{photons par seconde}
  $$

  > **3. Démarche.** Un photon vert, de plus courte longueur d’onde, est plus énergétique ; à puissance égale, il en faut moins.

  $$
  E_\text{vert} = \frac{6,63 \times 10^{-34} \times 3,00 \times 10^{8}}{532 \times 10^{-9}} \approx 3,74 \times 10^{-19}\ \text{J}, \qquad N_\text{vert} = \frac{1,0 \times 10^{-3}}{3,74 \times 10^{-19}} \approx 2,7 \times 10^{15}
  $$

  Le pointeur vert émet moins de photons par seconde.

  > **4. Démarche.** On regarde l’ordre de grandeur du nombre de photons.

  Même une source peu puissante émet des millions de milliards de photons par seconde : leur flux paraît continu, comme un jet d’eau dont on ne distingue pas les molécules.

  **À retenir.** Une source de puissance $\mathcal{P}$ émet $N = \dfrac{\mathcal{P}}{E}$ photons par seconde. À puissance égale, plus les photons sont énergétiques, moins ils sont nombreux.
---
