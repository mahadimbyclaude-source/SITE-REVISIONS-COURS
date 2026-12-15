---
titre: Reconnaître des cercles et des médiatrices
type: application
notion: Module et distances
difficulte: Moyen
ordre: 3

enonce: |
  Déterminer et représenter l’ensemble des points $M$ d’affixe $z$ vérifiant chacune des conditions suivantes.

  1. $|z - 2 + \mathrm{i}| = 3$
  2. $|z - 1| = |z + \mathrm{i}|$
  3. $\left|\overline{z} - \mathrm{i}\right| = 2$
  4. $|2z - 4\mathrm{i}| = 6$

indices:
  - |
    Mets chaque condition sous la forme $|z - z_A| = r$ (cercle de centre $A$, de rayon $r$) ou $|z - z_A| = |z - z_B|$ (médiatrice de $[AB]$).
  - |
    Pour la question 3, un nombre et son conjugué ont le même module : $\left|\overline{z} - \mathrm{i}\right| = \left|\overline{z - \overline{\mathrm{i}}}\right|$. Pour la question 4, factorise par $2$.

correction: |
  > **1. Démarche.** On écrit $z - 2 + \mathrm{i} = z - (2 - \mathrm{i})$ pour faire apparaître le centre.

  $|z - (2 - \mathrm{i})| = 3$ : l’ensemble est le cercle de centre le point $A$ d’affixe $2 - \mathrm{i}$ et de rayon $3$.

  > **2. Démarche.** On écrit $z + \mathrm{i} = z - (-\mathrm{i})$ : on reconnaît l’égalité de deux distances.

  Avec $B(1)$ et $C(-\mathrm{i})$, la condition s’écrit $BM = CM$ : l’ensemble est la médiatrice de $[BC]$.

  Pour la tracer : le milieu de $[BC]$ a pour affixe $\dfrac{1 - \mathrm{i}}{2}$, et $\overrightarrow{BC}$ a pour affixe $-1 - \mathrm{i}$. On peut aussi poser $z = x + \mathrm{i}y$ : $(x - 1)^2 + y^2 = x^2 + (y + 1)^2 \iff -2x + 1 = 2y + 1 \iff y = -x$. C’est la droite d’équation $y = -x$.

  > **3. Démarche.** On transforme $\overline{z} - \mathrm{i}$ en conjugué d’un nombre où $z$ apparaît sans barre, puis on utilise $\left|\overline{w}\right| = |w|$.

  $\overline{z} - \mathrm{i} = \overline{z} + \overline{\mathrm{i}} = \overline{z + \mathrm{i}}$, donc $\left|\overline{z} - \mathrm{i}\right| = |z + \mathrm{i}| = |z - (-\mathrm{i})|$.

  La condition s’écrit $|z - (-\mathrm{i})| = 2$ : c’est le cercle de centre le point d’affixe $-\mathrm{i}$ et de rayon $2$.

  > **4. Démarche.** On factorise par $2$ et on utilise $|2w| = 2|w|$.

  $|2z - 4\mathrm{i}| = |2(z - 2\mathrm{i})| = 2|z - 2\mathrm{i}|$. La condition équivaut à $|z - 2\mathrm{i}| = 3$ : c’est le cercle de centre le point d’affixe $2\mathrm{i}$ et de rayon $3$.

  Conclusion : on obtient le cercle de centre $2 - \mathrm{i}$ et de rayon $3$, la droite $y = -x$, le cercle de centre $-\mathrm{i}$ et de rayon $2$, et le cercle de centre $2\mathrm{i}$ et de rayon $3$.

  **À retenir.** Le module d’une différence est une distance : $|z - z_A| = AM$. Avant de conclure, il faut toujours mettre l’expression sous la forme « $z$ moins quelque chose », en se débarrassant d’un conjugué ou d’un coefficient devant $z$.
---
