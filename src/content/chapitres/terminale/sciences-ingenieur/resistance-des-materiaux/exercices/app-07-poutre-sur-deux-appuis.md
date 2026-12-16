---
titre: Une poutre sur deux appuis
type: application
notion: Flexion
difficulte: Moyen
ordre: 7

enonce: |
  Une poutre en bois de section rectangulaire $50 \times 150$ mm et de portée $3,0$ m repose sur deux appuis. Elle porte une charge de $1,5$ kN en son milieu ; on néglige son poids. La résistance du bois en flexion vaut $24$ MPa.

  1. Calculer le moment fléchissant maximal. Où se trouve la section la plus sollicitée ?
  2. La poutre est posée sur chant ($h = 150$ mm). Calculer le module de flexion $W$, puis la contrainte maximale et le coefficient de sécurité.
  3. Reprendre la question 2 pour la poutre posée à plat ($h = 50$ mm).
  4. Quelles fibres sont comprimées, quelles fibres sont tendues ?

indices:
  - |
    $M_{f,\text{max}} = \dfrac{F\,L}{4}$ ; travailler en N et en mm.
  - |
    $W = \dfrac{b\,h^2}{6}$, où $h$ est la dimension dans le sens de la charge ; $\sigma = \dfrac{M_f}{W}$.

correction: |
  > **1. Démarche.** Formule du cas « deux appuis, force au milieu ».

  $M_{f,\text{max}} = \dfrac{1\,500 \times 3\,000}{4} = 1\,125\,000$ N·mm, au milieu de la poutre.

  > **2. Démarche.** $W = \dfrac{50 \times 150^2}{6}$, puis $\sigma = \dfrac{M_f}{W}$.

  $W = 187\,500$ mm³, $\sigma = \dfrac{1\,125\,000}{187\,500} = 6,0$ MPa et $s = \dfrac{24}{6,0} = 4,0$.

  > **3. Démarche.** On échange $b$ et $h$.

  $W = \dfrac{150 \times 50^2}{6} = 62\,500$ mm³, $\sigma = 18$ MPa et $s \approx 1,3$ : trois fois moins de marge.

  > **4. Démarche.** La poutre se courbe vers le bas.

  Les fibres du haut sont comprimées (elles se raccourcissent), celles du bas sont tendues (elles s’allongent).

  **À retenir.** En flexion, $\sigma_\text{max} = \dfrac{M_f}{W}$ avec $W = \dfrac{b\,h^2}{6}$ : la hauteur compte au carré, une poutre se pose sur chant.
---
