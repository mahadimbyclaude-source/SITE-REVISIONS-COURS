---
titre: Reproduire l’expérience de Millikan
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - lunette-et-photons
ordre: 2

enonce: |
  En 1916, Millikan vérifie la relation d’Einstein. On reproduit son expérience avec un métal inconnu, en mesurant l’énergie cinétique maximale des électrons éjectés pour différentes fréquences :

  | $\nu$ ($10^{14}$ Hz) | $6,0$ | $7,0$ | $8,0$ | $9,0$ | $10,0$ |
  | --- | --- | --- | --- | --- | --- |
  | $E_{c,\text{max}}$ (eV) | $0,21$ | $0,62$ | $1,04$ | $1,45$ | $1,86$ |

  Travaux d’extraction : césium $2,1$ eV ; sodium $2,3$ eV ; zinc $4,3$ eV. $1$ eV $= 1,60 \times 10^{-19}$ J.

  **Partie A. Exploitation**

  1. Rappeler la relation d’Einstein pour l’effet photoélectrique.
  2. Calculer les écarts successifs de $E_{c,\text{max}}$. Que montrent-ils ?
  3. En déduire la constante de Planck, en eV·s puis en J·s.
  4. Calculer le travail d’extraction du métal et l’identifier.

  **Partie B. Interprétation**

  5. Calculer la fréquence seuil et la longueur d’onde seuil.
  6. Pour $\nu = 5,0 \times 10^{14}$ Hz, quelle énergie cinétique prévoit la relation affine ? Que se passe-t-il en réalité ?
  7. Millikan pensait que la lumière était une onde et cherchait à réfuter Einstein. Pourquoi ses résultats l’ont-ils convaincu du contraire ?

indices:
  - |
    Pour $\Delta\nu = 1,0 \times 10^{14}$ Hz, $\Delta E \approx 0,41$ eV.
  - |
    $W = h\,\nu - E_{c,\text{max}}$ pour n’importe quel point.

correction: |
  > **1. Démarche.** Bilan énergétique.

  $h\,\nu = W + E_{c,\text{max}}$.

  > **2. Démarche.** $0,41$ ; $0,42$ ; $0,41$ ; $0,41$ eV.

  Les écarts sont constants : $E_{c,\text{max}}$ est une fonction affine de $\nu$.

  > **3. Démarche.** $h = \dfrac{\Delta E}{\Delta \nu}$.

  $h = \dfrac{1,86 - 0,21}{4,0 \times 10^{14}} \approx 4,1 \times 10^{-15}$ eV·s, soit $6,6 \times 10^{-34}$ J·s.

  > **4. Démarche.** $W = 4,13 \times 10^{-15} \times 6,0 \times 10^{14} - 0,21$.

  $W \approx 2,3$ eV : c’est du sodium.

  > **5. Démarche.** $\nu_0 = \dfrac{W}{h}$ ; $\lambda_0 = \dfrac{c}{\nu_0}$.

  $\nu_0 \approx 5,5 \times 10^{14}$ Hz ; $\lambda_0 \approx 5,5 \times 10^{-7}$ m, soit environ $550$ nm.

  > **6. Démarche.** $4,13 \times 10^{-15} \times 5,0 \times 10^{14} - 2,3$.

  La relation donne $-0,2$ eV, ce qui est impossible : en réalité, $\nu < \nu_0$ et aucun électron n’est éjecté.

  > **7. Démarche.** Accord avec la prévision.

  Ses mesures suivent exactement la droite prévue par Einstein, avec une pente égale à la constante de Planck mesurée par ailleurs : le modèle du photon décrit correctement l’expérience.

  **À retenir.** La droite $E_{c,\text{max}} = h\,\nu - W$ a la même pente $h$ pour tous les métaux ; son abscisse à l’origine donne la fréquence seuil.
---
