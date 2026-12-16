---
titre: Une console encastrée
type: application
notion: Flexion
difficulte: Moyen
ordre: 8

enonce: |
  Une barre d’acier ($E = 210\,000$ MPa, $R_e = 235$ MPa) de section rectangulaire, de largeur $b = 20$ mm et de hauteur $h = 40$ mm, est encastrée dans un mur. Elle dépasse de $0,50$ m et porte une charge de $500$ N à son extrémité.

  1. Où le moment fléchissant est-il maximal ? Calculer sa valeur.
  2. Calculer la contrainte maximale et le coefficient de sécurité.
  3. Calculer le moment quadratique $I$, puis la flèche à l’extrémité.
  4. La même barre est montée avec $b = 40$ mm et $h = 20$ mm. Par combien la flèche est-elle multipliée ?

indices:
  - |
    Console : $M_{f,\text{max}} = F\,L$, à l’encastrement. $W = \dfrac{b\,h^2}{6}$.
  - |
    $I = \dfrac{b\,h^3}{12}$ et $f = \dfrac{F\,L^3}{3\,E\,I}$.

correction: |
  > **1. Démarche.** Le bras de levier de la charge est maximal à l’encastrement.

  $M_{f,\text{max}} = 500 \times 500 = 250\,000$ N·mm, à l’encastrement.

  > **2. Démarche.** $W = \dfrac{20 \times 40^2}{6} \approx 5\,333$ mm³, puis $\sigma = \dfrac{M_f}{W}$.

  $\sigma = \dfrac{250\,000}{5\,333} \approx 47$ MPa et $s = \dfrac{235}{47} = 5,0$.

  > **3. Démarche.** $I = \dfrac{20 \times 40^3}{12}$, puis formule de la console.

  $I \approx 106\,700$ mm⁴ et $f = \dfrac{500 \times 500^3}{3 \times 210\,000 \times 106\,700} \approx 0,93$ mm.

  > **4. Démarche.** $I$ est proportionnel à $b\,h^3$.

  $I' = \dfrac{40 \times 20^3}{12} \approx 26\,700$ mm⁴, quatre fois plus petit : la flèche est multipliée par $4$ (environ $3,7$ mm).

  **À retenir.** Pour une console, le moment est maximal à l’encastrement : $M_f = F\,L$. La flèche varie comme $\dfrac{1}{I}$, donc comme $\dfrac{1}{h^3}$.
---
