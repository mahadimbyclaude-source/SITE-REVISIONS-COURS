---
titre: Les milieux d’un quadrilatère
type: olympiade
theme: Géométrie
difficulte: Difficile
duree_estimee: 35
ordre: 4
enonce: |
  Soit $ABCD$ un quadrilatère dont les diagonales $[AC]$ et $[BD]$ se coupent. On note $I$, $J$, $K$ et $L$ les milieux respectifs des côtés $[AB]$, $[BC]$, $[CD]$ et $[DA]$.

  1. Faire une figure avec un quadrilatère quelconque. Que semble être $IJKL$ ?
  2. Montrer que $\overrightarrow{IJ} = \dfrac{1}{2}\overrightarrow{AC}$, puis que $IJKL$ est un parallélogramme.
  3. À quelle condition sur les diagonales de $ABCD$ le quadrilatère $IJKL$ est-il un rectangle ? un losange ? un carré ?
  4. Montrer que l’aire du triangle $BIJ$ est le quart de celle du triangle $BAC$. En déduire que l’aire de $IJKL$ est la moitié de celle de $ABCD$.
  5. Un terrain a la forme d’un quadrilatère dont les diagonales sont perpendiculaires et mesurent $40$ m et $60$ m. Quelle est son aire ?
indices:
  - |
    Piste générale : pour la question 2, écris $\overrightarrow{IJ} = \overrightarrow{IB} + \overrightarrow{BJ}$. Fais ensuite la même chose pour $\overrightarrow{LK}$ avec le point $D$.
  - |
    Plus précis : les côtés de $IJKL$ sont parallèles aux diagonales de $ABCD$ et mesurent la moitié de leur longueur. Pour la question 4, additionne les aires des quatre triangles des coins : deux d’entre eux donnent le quart de $ABCD$, les deux autres aussi.
correction: |
  > **1. Démarche.** On fait une figure avec quatre côtés de longueurs différentes, pour ne pas se laisser tromper par un cas particulier.

  **Conclusion.** Il semble que $IJKL$ soit toujours un parallélogramme.

  > **2. Démarche.** On utilise la relation de Chasles et les milieux. On montre ensuite que $\overrightarrow{IJ} = \overrightarrow{LK}$.

  **Étape 1 : le vecteur $\overrightarrow{IJ}$.** Comme $I$ et $J$ sont les milieux de $[AB]$ et $[BC]$ :

  $$
  \begin{aligned}
  \overrightarrow{IJ} &= \overrightarrow{IB} + \overrightarrow{BJ} \\
  &= \frac{1}{2}\overrightarrow{AB} + \frac{1}{2}\overrightarrow{BC} \\
  &= \frac{1}{2}\overrightarrow{AC}
  \end{aligned}
  $$

  **Étape 2 : le vecteur $\overrightarrow{LK}$.** De la même façon, avec le point $D$ :

  $$
  \begin{aligned}
  \overrightarrow{LK} &= \overrightarrow{LD} + \overrightarrow{DK} \\
  &= \frac{1}{2}\overrightarrow{AD} + \frac{1}{2}\overrightarrow{DC} \\
  &= \frac{1}{2}\overrightarrow{AC}
  \end{aligned}
  $$

  **Conclusion.** $\overrightarrow{IJ} = \overrightarrow{LK}$ : le quadrilatère $IJKL$ est un parallélogramme.

  > **3. Démarche.** On relie les côtés de $IJKL$ aux diagonales de $ABCD$. Deux côtés sont donnés par $[AC]$, les deux autres par $[BD]$.

  **Étape 1 : le lien.** On sait que $(IJ)$ est parallèle à $(AC)$ et que $IJ = \dfrac{1}{2}AC$. De même, avec le triangle $ABD$, $(IL)$ est parallèle à $(BD)$ et $IL = \dfrac{1}{2}BD$.

  **Étape 2 : le rectangle.** Un parallélogramme est un rectangle quand deux côtés consécutifs sont perpendiculaires. Ici, cela revient à dire que $(AC)$ et $(BD)$ sont perpendiculaires.

  **Étape 3 : le losange.** Un parallélogramme est un losange quand deux côtés consécutifs ont la même longueur. Ici, cela revient à dire que $AC = BD$.

  **Conclusion.** $IJKL$ est un rectangle quand les diagonales de $ABCD$ sont perpendiculaires, un losange quand elles ont la même longueur, et un carré quand elles vérifient les deux conditions.

  > **4. Démarche.** On calcule l’aire des quatre triangles des coins, puis on la retire de l’aire totale.

  **Étape 1 : le triangle $BIJ$.** Les côtés $[BI]$ et $[BJ]$ sont les moitiés de $[BA]$ et $[BC]$. Le triangle $BIJ$ est donc une réduction du triangle $BAC$, de rapport $\dfrac{1}{2}$. Son aire est multipliée par $\left(\dfrac{1}{2}\right)^2 = \dfrac{1}{4}$.

  **Étape 2 : les coins en $B$ et en $D$.** De même, l’aire de $DKL$ est le quart de celle de $DCA$. Or les triangles $BAC$ et $DCA$ recouvrent tout le quadrilatère. À eux deux, les coins en $B$ et en $D$ représentent donc $\dfrac{1}{4}$ de l’aire de $ABCD$.

  **Étape 3 : les coins en $A$ et en $C$.** Le même raisonnement avec la diagonale $[BD]$ donne encore $\dfrac{1}{4}$ de l’aire de $ABCD$.

  **Étape 4 : ce qui reste.** Les quatre coins représentent $\dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}$ de l’aire totale.

  **Conclusion.** L’aire de $IJKL$ est la moitié de celle de $ABCD$.

  > **5. Démarche.** On calcule l’aire de $IJKL$, qui est ici un rectangle, puis on la double.

  **Étape 1 : le rectangle des milieux.** Les diagonales sont perpendiculaires, donc $IJKL$ est un rectangle. Ses côtés mesurent $\dfrac{40}{2} = 20$ m et $\dfrac{60}{2} = 30$ m. Son aire est $20 \times 30 = 600$ m².

  **Étape 2 : le terrain.** $2 \times 600 = 1\,200$.

  **Conclusion.** Le terrain a une aire de $1\,200$ m², quelle que soit la position du point où les diagonales se coupent.

  **À retenir.** Dès qu’une figure contient plusieurs milieux, on cherche des parallèles et des longueurs moitié. Et une réduction de rapport $k$ multiplie les aires par $k^2$, pas par $k$.
---
