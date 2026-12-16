---
titre: La contrainte dans un câble
type: application
notion: Traction
difficulte: Facile
ordre: 1

enonce: |
  Une tige d’acier de diamètre $8,0$ mm soutient une charge de $5,0$ kN.

  1. Calculer la section de la tige, en mm².
  2. Calculer la contrainte normale, en MPa.
  3. L’acier a une limite élastique $R_e = 235$ MPa. Calculer le coefficient de sécurité.
  4. Quelle charge maximale la tige peut-elle supporter avec un coefficient de sécurité de $2$ ?

indices:
  - |
    $S = \dfrac{\pi\,d^2}{4}$ ; en N et en mm², $\sigma = \dfrac{N}{S}$ est en MPa.
  - |
    $s = \dfrac{R_e}{\sigma}$ ; charge maximale : $N = \dfrac{R_e}{s} \times S$.

correction: |
  > **1. Démarche.** Section circulaire.

  $S = \dfrac{\pi \times 8,0^2}{4} \approx 50,3$ mm².

  > **2. Démarche.** $\sigma = \dfrac{N}{S}$, avec $N = 5\,000$ N.

  $\sigma = \dfrac{5\,000}{50,3} \approx 99$ MPa.

  > **3. Démarche.** $s = \dfrac{R_e}{\sigma}$.

  $s = \dfrac{235}{99} \approx 2,4$.

  > **4. Démarche.** Contrainte admissible $\dfrac{235}{2} = 117,5$ MPa, multipliée par la section.

  $N_\text{max} = 117,5 \times 50,3 \approx 5\,900$ N $\approx 5,9$ kN.

  **À retenir.** En traction, $\sigma = \dfrac{N}{S}$ ; avec des newtons et des mm², on obtient directement des MPa.
---
