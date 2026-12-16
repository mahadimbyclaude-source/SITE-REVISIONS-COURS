---
titre: La potence d’atelier
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - resistance-des-materiaux
  - Actions mécaniques et statique (Première)
ordre: 1

enonce: |
  Une potence murale porte un palan qui lève des charges de $500$ kg au maximum. Le bras horizontal est un profilé en I, encastré dans une platine fixée au mur ; le palan est suspendu à son extrémité, à $1,5$ m du mur. On néglige le poids du bras et du palan. Le bras est en acier S235 ($R_e = 235$ MPa, $E = 210\,000$ MPa). On prend $g = 9,81$ m·s⁻².

  | Profilé | Module de flexion $W$ | Moment quadratique $I$ |
  | --- | --- | --- |
  | IPE 120 | $53\,000$ mm³ | $3,18 \times 10^{6}$ mm⁴ |
  | IPE 140 | $77\,300$ mm³ | $5,41 \times 10^{6}$ mm⁴ |

  **Partie A. Le bras**

  1. Calculer la charge $F$, puis le moment fléchissant maximal dans le bras. Où se trouve la section la plus sollicitée ?
  2. Calculer la contrainte maximale et le coefficient de sécurité pour l’IPE 120.
  3. Calculer la flèche à l’extrémité avec l’IPE 120. Le cahier des charges impose $f \leq \dfrac{L}{250}$. Conclure.
  4. Reprendre les questions 2 et 3 avec l’IPE 140. Quel profilé choisir ?

  **Partie B. La fixation**

  La platine est fixée au mur par quatre vis : deux en haut, deux en bas, à $200$ mm les unes des autres. On admet que le moment à l’encastrement est repris par les deux vis du haut (qui travaillent en traction), le bas de la platine pivotant sur le mur, et que l’effort vertical $F$ est réparti également entre les quatre vis (qui travaillent au cisaillement).

  5. En écrivant l’équilibre des moments autour du bas de la platine, calculer l’effort de traction dans chacune des deux vis du haut.
  6. Les vis M12 ont une section résistante de $84,3$ mm² et une limite élastique de $640$ MPa. Calculer la contrainte de traction et le coefficient de sécurité des vis du haut.
  7. Calculer la contrainte de cisaillement dans chaque vis. Est-elle préoccupante ?

indices:
  - |
    Console : $M_{f,\text{max}} = F\,L$ à l’encastrement ; $\sigma = \dfrac{M_f}{W}$ ; $f = \dfrac{F\,L^3}{3\,E\,I}$ (en N et en mm).
  - |
    Moments autour du bas de la platine : $2\,F_v \times 0,20 = F \times 1,5$.

correction: |
  > **1. Démarche.** Poids de la charge, puis moment d’une console.

  $F = 500 \times 9,81 = 4\,905$ N et $M_{f,\text{max}} = 4\,905 \times 1\,500 \approx 7,36 \times 10^{6}$ N·mm ($7\,360$ N·m), à l’encastrement.

  > **2. Démarche.** $\sigma = \dfrac{M_f}{W}$, puis $s = \dfrac{R_e}{\sigma}$.

  $\sigma = \dfrac{7,36 \times 10^{6}}{53\,000} \approx 139$ MPa et $s = \dfrac{235}{139} \approx 1,7$.

  > **3. Démarche.** Flèche d’une console, comparée à $\dfrac{1\,500}{250} = 6$ mm.

  $f = \dfrac{4\,905 \times 1\,500^3}{3 \times 210\,000 \times 3,18 \times 10^{6}} \approx 8,3$ mm $> 6$ mm : l’IPE 120 résiste, mais fléchit trop.

  > **4. Démarche.** Mêmes calculs avec l’IPE 140.

  $\sigma = \dfrac{7,36 \times 10^{6}}{77\,300} \approx 95$ MPa, $s \approx 2,5$ ; $f \approx 4,9$ mm $< 6$ mm. On choisit l’IPE 140 : c’est la flèche, et non la résistance, qui impose le choix.

  > **5. Démarche.** Le moment de la charge autour du bas de la platine est équilibré par les deux vis du haut, à $0,20$ m.

  $2\,F_v \times 0,20 = 7\,360$, d’où $F_v \approx 18\,400$ N par vis.

  > **6. Démarche.** $\sigma = \dfrac{F_v}{S}$, puis $s = \dfrac{R_e}{\sigma}$.

  $\sigma = \dfrac{18\,400}{84,3} \approx 218$ MPa et $s = \dfrac{640}{218} \approx 2,9$.

  > **7. Démarche.** $T = \dfrac{F}{4}$ par vis, puis $\tau = \dfrac{T}{S}$.

  $T \approx 1\,230$ N et $\tau = \dfrac{1\,230}{84,3} \approx 15$ MPa, faible devant $0,5 \times 640 = 320$ MPa. Le cisaillement n’est pas préoccupant : c’est la traction due au moment qui dimensionne les vis, car le bras de levier de $1,5$ m amplifie l’effort.

  **À retenir.** Une console concentre le moment à l’encastrement : il faut vérifier la résistance **et** la flèche du bras, puis la fixation, où le moment se transforme en efforts de traction importants.
---
