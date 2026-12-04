---
titre: Champ créé par une charge ponctuelle
type: application
notion: Champ électrostatique
difficulte: Moyen
ordre: 7

enonce: |
  Une petite sphère, assimilée à une charge ponctuelle $Q = +2,0 \times 10^{-9}$ C, est placée en un point O.

  Données : $k = 9,0 \times 10^{9}$ N·m²·C⁻² ; $e = 1,6 \times 10^{-19}$ C.

  1. Décrire les lignes de champ créées par cette charge.
  2. Calculer la valeur du champ électrostatique en un point M situé à $10$ cm de O, puis en un point N situé à $20$ cm de O. Représenter les deux vecteurs champ (échelle : $1$ cm pour $500$ V·m⁻¹).
  3. On place un électron en M. Donner les caractéristiques de la force qu’il subit.
  4. Même question pour un proton placé en M.
  5. À quelle distance de O le champ vaut-il $200$ V·m⁻¹ ?

indices:
  - |
    $E = k\,\dfrac{|Q|}{d^2}$ ; le champ d’une charge positive est radial et dirigé vers l’extérieur.
  - |
    $\vec{F} = q\,\vec{E}$ : pour une charge négative, la force est de sens opposé au champ.

correction: |
  > **1. Démarche.** On utilise la forme du champ d’une charge ponctuelle.

  Les lignes de champ sont des demi-droites issues de O (lignes **radiales**), orientées vers l’extérieur car $Q > 0$.

  > **2. Démarche.** On applique $E = k\,\dfrac{|Q|}{d^2}$ avec $d$ en mètres.

  $$
  E_\mathrm{M} = 9,0 \times 10^{9} \times \frac{2,0 \times 10^{-9}}{(0,10)^2} = \frac{18}{0,010} = 1,8 \times 10^{3}\ \text{V·m}^{-1}
  $$

  $$
  E_\mathrm{N} = 9,0 \times 10^{9} \times \frac{2,0 \times 10^{-9}}{(0,20)^2} = \frac{18}{0,040} = 450\ \text{V·m}^{-1}
  $$

  La distance double, le champ est divisé par $4$. Les vecteurs partent de M et de N, sur la droite issue de O, orientés vers l’extérieur ; ils mesurent $3,6$ cm et $0,9$ cm à l’échelle choisie.

  > **3. Démarche.** On applique $F = |q|\,E$ et on oriente la force selon le signe de la charge.

  Force sur l’électron : direction (OM), sens **de M vers O** (opposé au champ, car $q = -e < 0$), valeur

  $$
  F = e\,E_\mathrm{M} = 1,6 \times 10^{-19} \times 1,8 \times 10^{3} \approx 2,9 \times 10^{-16}\ \text{N}
  $$

  L’électron est attiré par la sphère positive, ce qui est cohérent avec la loi de Coulomb.

  > **4. Démarche.** Même calcul, avec une charge positive.

  Force sur le proton : même direction et même valeur, $2,9 \times 10^{-16}$ N, mais sens **de O vers M** (celui du champ) : le proton est repoussé.

  > **5. Démarche.** On isole $d$ dans l’expression du champ.

  $$
  d^2 = \frac{k\,|Q|}{E} = \frac{9,0 \times 10^{9} \times 2,0 \times 10^{-9}}{200} = \frac{18}{200} = 0,090\ \text{m}^2
  \quad\Longrightarrow\quad d = 0,30\ \text{m}
  $$

  **À retenir.** Le champ d’une charge ponctuelle décroît comme l’inverse du carré de la distance. La force sur une charge $q$ vaut $\vec{F} = q\,\vec{E}$ : son sens dépend du signe de $q$.
---
