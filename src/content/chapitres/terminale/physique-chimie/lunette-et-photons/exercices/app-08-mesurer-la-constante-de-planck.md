---
titre: Mesurer la constante de Planck
type: application
notion: Effet photoélectrique
difficulte: Moyen
ordre: 8

enonce: |
  On éclaire une plaque de potassium avec deux lumières monochromatiques et on mesure l’énergie cinétique maximale des électrons éjectés :

  | $\nu$ (Hz) | $7,0 \times 10^{14}$ | $9,0 \times 10^{14}$ |
  | --- | --- | --- |
  | $E_{c,\text{max}}$ (eV) | $0,60$ | $1,43$ |

  $1$ eV $= 1,60 \times 10^{-19}$ J ; $c = 3,00 \times 10^{8}$ m·s⁻¹.

  1. Montrer que $E_{c,\text{max}}$ est une fonction affine de $\nu$ et que sa pente vaut $h$.
  2. Calculer $h$, en eV·s puis en J·s.
  3. En déduire le travail d’extraction du potassium et sa fréquence seuil.
  4. La plaque est-elle sensible à toute la lumière visible ?

indices:
  - |
    $E_{c,\text{max}} = h\,\nu - W$.
  - |
    Pente $= \dfrac{\Delta E}{\Delta \nu}$.

correction: |
  > **1. Démarche.** Bilan énergétique.

  $E_{c,\text{max}} = h\,\nu - W$ : fonction affine de $\nu$, de coefficient directeur $h$.

  > **2. Démarche.** $h = \dfrac{1,43 - 0,60}{2,0 \times 10^{14}}$.

  $h \approx 4,15 \times 10^{-15}$ eV·s, soit $6,6 \times 10^{-34}$ J·s.

  > **3. Démarche.** $W = h\,\nu - E_{c,\text{max}}$.

  $W = 4,15 \times 10^{-15} \times 7,0 \times 10^{14} - 0,60 \approx 2,3$ eV ; $\nu_0 = \dfrac{W}{h} \approx 5,5 \times 10^{14}$ Hz.

  > **4. Démarche.** $\lambda_0 = \dfrac{c}{\nu_0}$.

  $\lambda_0 \approx 540$ nm : seule la lumière de longueur d’onde inférieure (vert, bleu, violet) éjecte des électrons, pas le jaune ni le rouge.

  **À retenir.** La pente du graphe $E_{c,\text{max}} = f(\nu)$ donne la constante de Planck, son intersection avec l’axe des fréquences la fréquence seuil.
---
