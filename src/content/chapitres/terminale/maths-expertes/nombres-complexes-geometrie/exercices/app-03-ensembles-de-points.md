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

  **Étape 1 : forme « $z$ moins une affixe ».** $z - 2 + \mathrm{i} = z - (2 - \mathrm{i})$. On note $A$ le point d’affixe $2 - \mathrm{i}$.

  **Étape 2 : traduction.** $|z - z_A| = AM$, donc la condition s’écrit $AM = 3$.

  **Conclusion.** L’ensemble est le cercle de centre $A(2 - \mathrm{i})$ et de rayon $3$.

  > **2. Démarche.** On écrit $z + \mathrm{i} = z - (-\mathrm{i})$ : on reconnaît l’égalité de deux distances.

  **Étape 1 : traduction.** $z + \mathrm{i} = z - (-\mathrm{i})$. Avec $B(1)$ et $C(-\mathrm{i})$, la condition s’écrit $BM = CM$ : $M$ est équidistant de $B$ et de $C$. L’ensemble est la médiatrice de $[BC]$.

  **Étape 2 : équation, pour la tracer.** On pose $z = x + \mathrm{i}y$ et on élève les distances au carré :

  $$
  \begin{aligned}
  & (x - 1)^2 + y^2 = x^2 + (y + 1)^2 \\
  \iff\ & x^2 - 2x + 1 + y^2 = x^2 + y^2 + 2y + 1 \\
  \iff\ & -2x = 2y \\
  \iff\ & y = -x.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble est la médiatrice de $[BC]$, c’est-à-dire la droite d’équation $y = -x$.

  > **3. Démarche.** On transforme $\overline{z} - \mathrm{i}$ en conjugué d’un nombre où $z$ apparaît sans barre, puis on utilise $\left|\overline{w}\right| = |w|$.

  **Étape 1 : faire apparaître $z$ sans barre.** Comme $\overline{\mathrm{i}} = -\mathrm{i}$ :

  $$
  \overline{z} - \mathrm{i} = \overline{z} + \overline{\mathrm{i}} = \overline{z + \mathrm{i}}.
  $$

  **Étape 2 : module.** Un nombre et son conjugué ont le même module : $\left|\overline{z} - \mathrm{i}\right| = |z + \mathrm{i}| = |z - (-\mathrm{i})|$. La condition s’écrit $|z - (-\mathrm{i})| = 2$.

  **Conclusion.** L’ensemble est le cercle de centre le point d’affixe $-\mathrm{i}$ et de rayon $2$.

  > **4. Démarche.** On factorise par $2$ et on utilise $|2w| = 2|w|$.

  **Étape 1 : factorisation.**

  $$
  \begin{aligned}
  |2z - 4\mathrm{i}| = 6 &\iff 2\,|z - 2\mathrm{i}| = 6 \\
  &\iff |z - 2\mathrm{i}| = 3.
  \end{aligned}
  $$

  **Conclusion.** L’ensemble est le cercle de centre le point d’affixe $2\mathrm{i}$ et de rayon $3$.

  **À retenir.** Le module d’une différence est une distance : $|z - z_A| = AM$. Avant de conclure, il faut toujours mettre l’expression sous la forme « $z$ moins quelque chose », en se débarrassant d’un conjugué ou d’un coefficient devant $z$.
---
