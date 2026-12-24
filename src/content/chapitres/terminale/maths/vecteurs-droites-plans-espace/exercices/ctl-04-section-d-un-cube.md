---
titre: Section d’un cube par un plan
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - vecteurs-droites-plans-espace
ordre: 4

enonce: |
  $ABCDEFGH$ est un cube de côté $1$ (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.). On se place dans le repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$. On note $I$ le milieu de $[AB]$ et $J$ le milieu de $[BC]$.

  On cherche la **section** du cube par le plan $(IJH)$, c’est-à-dire le polygone formé par les points du cube qui appartiennent à ce plan.

  1. Donner les coordonnées de $I$, $J$ et $H$, et justifier que ces trois points définissent un plan.
  2. Soit $M$ le point de la droite $(AE)$ de coordonnées $(0\,;\,0\,;\,m)$, où $m$ est un réel. Montrer que $M$ appartient au plan $(IJH)$ si et seulement si $m = \dfrac{1}{3}$.
  3. De même, déterminer le point $L$ de la droite $(CG)$ qui appartient au plan $(IJH)$.
  4. Vérifier que les droites $(MH)$ et $(JL)$ sont parallèles. Expliquer pourquoi ce résultat était prévisible.
  5. Montrer que le plan $(IJH)$ ne coupe pas l’arête $[BF]$.
  6. En déduire la nature de la section du cube par le plan $(IJH)$, en précisant ses sommets et les faces sur lesquelles se trouvent ses côtés.

indices:
  - |
    $M \in (IJH)$ si et seulement s’il existe $a$ et $b$ tels que $\overrightarrow{IM} = a\overrightarrow{IJ} + b\overrightarrow{IH}$. Les deux équations qui ne contiennent pas $m$ donnent $a$ et $b$ ; la troisième donne $m$.
  - |
    Question 4 : les faces $ADHE$ et $BCGF$ sont parallèles, et le plan $(IJH)$ coupe ces deux faces. Question 5 : un point de $(BF)$ s’écrit $(1\,;\,0\,;\,z)$ ; cherche $z$ comme à la question 2 et regarde s’il est entre $0$ et $1$.

correction: |
  > **1. Démarche.** Coordonnées des milieux, puis non-colinéarité de $\overrightarrow{IJ}$ et $\overrightarrow{IH}$.

  **Étape 1 : coordonnées.** $I$ est le milieu de $[AB]$ et $J$ celui de $[BC]$ : $I\left(\dfrac{1}{2}\,;\,0\,;\,0\right)$, $J\left(1\,;\,\dfrac{1}{2}\,;\,0\right)$ et $H(0\,;\,1\,;\,1)$.

  **Étape 2 : vecteurs.** $\overrightarrow{IJ}\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,0\right)$ et $\overrightarrow{IH}\left(-\dfrac{1}{2}\,;\,1\,;\,1\right)$. La troisième coordonnée du premier est nulle, pas celle du second : ils ne sont pas colinéaires.

  **Conclusion.** Les points $I$, $J$ et $H$ ne sont pas alignés : ils définissent un plan.

  > **2. Démarche.** On traduit l’appartenance au plan par une combinaison linéaire : trois équations, deux inconnues $a$ et $b$, et un paramètre $m$ à déterminer.

  **Étape 1 : traduction.** $M \in (IJH)$ si et seulement s’il existe $a$ et $b$ tels que $\overrightarrow{IM} = a\overrightarrow{IJ} + b\overrightarrow{IH}$, avec $\overrightarrow{IM}\left(-\dfrac{1}{2}\,;\,0\,;\,m\right)$.

  **Étape 2 : système.**

  $$
  \begin{aligned}
  & \begin{cases} -\dfrac{1}{2} = \dfrac{a}{2} - \dfrac{b}{2} \\[4pt] 0 = \dfrac{a}{2} + b \\[4pt] m = b \end{cases} \\[6pt]
  \iff\ & \begin{cases} -\dfrac{1}{2} = -\dfrac{3b}{2} \\[4pt] a = -2b \\[4pt] m = b \end{cases} \\[6pt]
  \iff\ & \begin{cases} b = \dfrac{1}{3} \\[4pt] a = -\dfrac{2}{3} \\[4pt] m = \dfrac{1}{3} \end{cases}
  \end{aligned}
  $$

  La deuxième équation donne $a = -2b$. On remplace dans la première : $-\dfrac{1}{2} = -b - \dfrac{b}{2} = -\dfrac{3b}{2}$, donc $b = \dfrac{1}{3}$.

  **Conclusion.** Le système a une solution si et seulement si $m = \dfrac{1}{3}$. Le point $M\left(0\,;\,0\,;\,\dfrac{1}{3}\right)$ est sur l’arête $[AE]$, au tiers en partant de $A$.

  > **3. Démarche.** Même méthode avec un point $(1\,;\,1\,;\,\ell)$ de la droite $(CG)$.

  **Étape 1 : traduction.** Un point de $(CG)$ s’écrit $L(1\,;\,1\,;\,\ell)$. Alors $\overrightarrow{IL}$ a pour coordonnées $\left(\dfrac{1}{2}\,;\,1\,;\,\ell\right)$, et on cherche $a$ et $b$ tels que $\overrightarrow{IL} = a\overrightarrow{IJ} + b\overrightarrow{IH}$.

  **Étape 2 : système.** On multiplie les deux premières équations par $2$, puis on remplace la deuxième par sa différence avec la première ($L_2 \leftarrow L_2 - L_1$) :

  $$
  \begin{aligned}
  & \begin{cases} \dfrac{1}{2} = \dfrac{a}{2} - \dfrac{b}{2} \\[4pt] 1 = \dfrac{a}{2} + b \\[4pt] \ell = b \end{cases} \\[6pt]
  \iff\ & \begin{cases} a - b = 1 \\ a + 2b = 2 \\ \ell = b \end{cases} \\[6pt]
  \iff\ & \begin{cases} a - b = 1 \\ 3b = 1 \\ \ell = b \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = \dfrac{4}{3} \\[4pt] b = \dfrac{1}{3} \\[4pt] \ell = \dfrac{1}{3} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $L\left(1\,;\,1\,;\,\dfrac{1}{3}\right)$ : ce point est sur l’arête $[CG]$, au tiers en partant de $C$.

  > **4. Démarche.** On compare les vecteurs directeurs, puis on utilise la propriété des plans parallèles coupés par un même plan.

  **Étape 1 : vecteurs directeurs.**

  $$
  \begin{aligned}
  \overrightarrow{MH}&\left(0\,;\,1\,;\,1 - \frac{1}{3}\right), \quad \text{soit } \left(0\,;\,1\,;\,\frac{2}{3}\right) \\
  \overrightarrow{JL}&\left(0\,;\,1 - \frac{1}{2}\,;\,\frac{1}{3}\right), \quad \text{soit } \left(0\,;\,\frac{1}{2}\,;\,\frac{1}{3}\right)
  \end{aligned}
  $$

  Donc $\overrightarrow{MH} = 2\,\overrightarrow{JL}$ : les droites $(MH)$ et $(JL)$ sont parallèles.

  **Étape 2 : explication.** $(MH)$ est l’intersection du plan $(IJH)$ avec la face $ADHE$, et $(JL)$ son intersection avec la face $BCGF$. Ces deux faces sont dans des plans parallèles.

  **Conclusion.** C’était prévisible : un plan qui coupe deux plans parallèles les coupe selon deux droites parallèles.

  > **5. Démarche.** On cherche le point de la droite $(BF)$ qui est dans le plan, et on regarde s’il est sur l’arête, c’est-à-dire si sa cote est entre $0$ et $1$.

  **Étape 1 : traduction.** Un point de $(BF)$ s’écrit $N(1\,;\,0\,;\,z)$, et $\overrightarrow{IN}$ a pour coordonnées $\left(\dfrac{1}{2}\,;\,0\,;\,z\right)$.

  **Étape 2 : système.** La deuxième équation donne $a = -2b$, que l’on remplace dans la première :

  $$
  \begin{aligned}
  & \begin{cases} \dfrac{1}{2} = \dfrac{a}{2} - \dfrac{b}{2} \\[4pt] 0 = \dfrac{a}{2} + b \\[4pt] z = b \end{cases} \\[6pt]
  \iff\ & \begin{cases} \dfrac{1}{2} = -\dfrac{3b}{2} \\[4pt] a = -2b \\[4pt] z = b \end{cases} \\[6pt]
  \iff\ & \begin{cases} b = -\dfrac{1}{3} \\[4pt] a = \dfrac{2}{3} \\[4pt] z = -\dfrac{1}{3} \end{cases}
  \end{aligned}
  $$

  **Étape 3 : position.** Un point de l’arête $[BF]$ a une cote comprise entre $0$ et $1$. Ici $z = -\dfrac{1}{3} < 0$ : le point d’intersection est en dessous de $B$.

  **Conclusion.** Le plan $(IJH)$ coupe la droite $(BF)$ en dehors du cube : il ne coupe pas l’arête $[BF]$.

  > **6. Démarche.** On fait la liste des points de la section situés sur les arêtes, puis on les relie face par face.

  **Étape 1 : points de la section sur les arêtes.** Le plan passe par $I \in [AB]$, $J \in [BC]$, $L \in [CG]$, le sommet $H$ et $M \in [AE]$.

  **Étape 2 : côtés.** On relie deux points quand ils sont sur une même face :

  | Côté | Face |
  | --- | --- |
  | $[IJ]$ | $ABCD$ (en bas) |
  | $[JL]$ | $BCGF$ |
  | $[LH]$ | $DCGH$ |
  | $[HM]$ | $ADHE$ |
  | $[MI]$ | $ABFE$ |

  **Conclusion.** La section du cube par le plan $(IJH)$ est le **pentagone** $IJLHM$.

  **À retenir.** Pour trouver où un plan $(PQR)$ coupe une arête, on écrit un point général de l’arête avec une inconnue, et on traduit son appartenance au plan par $\overrightarrow{PM} = a\overrightarrow{PQ} + b\overrightarrow{PR}$. Un plan coupe deux faces parallèles selon des segments parallèles : c’est une vérification précieuse.
---
