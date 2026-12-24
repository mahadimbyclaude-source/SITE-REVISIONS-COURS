---
titre: Un hexagone caché dans un cube
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - vecteurs-droites-plans-espace
ordre: 1

enonce: |
  $ABCDEFGH$ est un cube de côté $1$ (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.). On se place dans le repère orthonormé $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$.

  On note $I$, $P$, $J$, $L$, $K$, $N$ les milieux respectifs des arêtes $[AB]$, $[BC]$, $[CG]$, $[GH]$, $[HE]$ et $[EA]$, et $\Omega$ le centre du cube.

  1. Donner les coordonnées des six milieux et de $\Omega$.
  2. Montrer que $\Omega$ est le milieu des segments $[IL]$, $[PK]$ et $[JN]$.
  3. Calculer les coordonnées des vecteurs $\overrightarrow{\Omega I}$, $\overrightarrow{\Omega P}$ et $\overrightarrow{\Omega J}$. Vérifier que $\overrightarrow{\Omega J} = \overrightarrow{\Omega P} - \overrightarrow{\Omega I}$.
  4. En déduire que les six points $I$, $P$, $J$, $L$, $K$, $N$ sont coplanaires.
  5. Calculer les longueurs $IP$, $PJ$, $JL$, $LK$, $KN$ et $NI$. Que peut-on dire de l’hexagone $IPJLKN$ ?
  6. Donner une représentation paramétrique de la droite $(EC)$, et vérifier que $\Omega$ lui appartient.
  7. Les droites $(IJ)$ et $(EC)$ sont-elles sécantes ?

indices:
  - |
    Question 2 : calcule les coordonnées du milieu de chaque segment. Question 4 : $\overrightarrow{\Omega L} = -\overrightarrow{\Omega I}$ (car $\Omega$ est le milieu de $[IL]$), et de même pour $K$ et $N$. Tous les vecteurs $\overrightarrow{\Omega M}$ sont donc des combinaisons de $\overrightarrow{\Omega I}$ et $\overrightarrow{\Omega P}$.
  - |
    Question 7 : écris une représentation paramétrique de $(IJ)$ avec un paramètre $s$ différent de celui de $(EC)$, puis résous le système.

correction: |
  > **1. Démarche.** Coordonnées des sommets (des $0$ et des $1$), puis moyenne des coordonnées pour chaque milieu.

  **Étape 1 : sommets utiles.** $A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(1\,;\,1\,;\,0)$, $E(0\,;\,0\,;\,1)$, $G(1\,;\,1\,;\,1)$ et $H(0\,;\,1\,;\,1)$.

  **Étape 2 : milieux.**

  | Point | Milieu de | Coordonnées |
  | --- | --- | --- |
  | $I$ | $[AB]$ | $\left(\dfrac{1}{2}\,;\,0\,;\,0\right)$ |
  | $P$ | $[BC]$ | $\left(1\,;\,\dfrac{1}{2}\,;\,0\right)$ |
  | $J$ | $[CG]$ | $\left(1\,;\,1\,;\,\dfrac{1}{2}\right)$ |
  | $L$ | $[GH]$ | $\left(\dfrac{1}{2}\,;\,1\,;\,1\right)$ |
  | $K$ | $[HE]$ | $\left(0\,;\,\dfrac{1}{2}\,;\,1\right)$ |
  | $N$ | $[EA]$ | $\left(0\,;\,0\,;\,\dfrac{1}{2}\right)$ |
  | $\Omega$ | $[AG]$ | $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ |

  > **2. Démarche.** On calcule le milieu de chaque segment et on compare avec $\Omega$.

  **Milieu de $[IL]$.**

  $$
  \left(\frac{\frac{1}{2} + \frac{1}{2}}{2}\,;\,\frac{0 + 1}{2}\,;\,\frac{0 + 1}{2}\right) = \left(\frac{1}{2}\,;\,\frac{1}{2}\,;\,\frac{1}{2}\right).
  $$

  **Milieu de $[PK]$.**

  $$
  \left(\frac{1 + 0}{2}\,;\,\frac{\frac{1}{2} + \frac{1}{2}}{2}\,;\,\frac{0 + 1}{2}\right) = \left(\frac{1}{2}\,;\,\frac{1}{2}\,;\,\frac{1}{2}\right).
  $$

  **Milieu de $[JN]$.**

  $$
  \left(\frac{1 + 0}{2}\,;\,\frac{1 + 0}{2}\,;\,\frac{\frac{1}{2} + \frac{1}{2}}{2}\right) = \left(\frac{1}{2}\,;\,\frac{1}{2}\,;\,\frac{1}{2}\right).
  $$

  **Conclusion.** Dans les trois cas, on obtient $\Omega$.

  > **3. Démarche.** Coordonnées « extrémité moins origine », puis calcul de la différence.

  **Étape 1 : coordonnées.**

  $$
  \begin{aligned}
  \overrightarrow{\Omega I}&\left(0\,;\,-\frac{1}{2}\,;\,-\frac{1}{2}\right) \\
  \overrightarrow{\Omega P}&\left(\frac{1}{2}\,;\,0\,;\,-\frac{1}{2}\right) \\
  \overrightarrow{\Omega J}&\left(\frac{1}{2}\,;\,\frac{1}{2}\,;\,0\right)
  \end{aligned}
  $$

  **Étape 2 : différence.** Les coordonnées de $\overrightarrow{\Omega P} - \overrightarrow{\Omega I}$ sont :

  $$
  \left(\frac{1}{2} - 0\,;\,0 + \frac{1}{2}\,;\,-\frac{1}{2} + \frac{1}{2}\right) = \left(\frac{1}{2}\,;\,\frac{1}{2}\,;\,0\right).
  $$

  **Conclusion.** On a bien $\overrightarrow{\Omega J} = \overrightarrow{\Omega P} - \overrightarrow{\Omega I}$.

  > **4. Démarche.** Tous les points sont dans le plan $\left(\Omega\,;\,\overrightarrow{\Omega I},\overrightarrow{\Omega P}\right)$ si chaque vecteur $\overrightarrow{\Omega M}$ est une combinaison de $\overrightarrow{\Omega I}$ et $\overrightarrow{\Omega P}$ (qui ne sont pas colinéaires : la première coordonnée de $\overrightarrow{\Omega I}$ est nulle, pas celle de $\overrightarrow{\Omega P}$).

  **Étape 1 : deux vecteurs directeurs.** $\overrightarrow{\Omega I}$ et $\overrightarrow{\Omega P}$ ne sont pas colinéaires : la première coordonnée de l’un est nulle, pas celle de l’autre. Avec le point $\Omega$, ils définissent un plan $\mathcal{P}$, qui contient $I$ et $P$.

  **Étape 2 : point $J$.** $\overrightarrow{\Omega J} = \overrightarrow{\Omega P} - \overrightarrow{\Omega I}$ (question 3), donc $J \in \mathcal{P}$.

  **Étape 3 : points $L$, $K$ et $N$.** $\Omega$ est le milieu de $[IL]$, $[PK]$ et $[JN]$ :

  $$
  \begin{aligned}
  \overrightarrow{\Omega L} &= -\overrightarrow{\Omega I} \\
  \overrightarrow{\Omega K} &= -\overrightarrow{\Omega P} \\
  \overrightarrow{\Omega N} &= -\overrightarrow{\Omega J} = \overrightarrow{\Omega I} - \overrightarrow{\Omega P}
  \end{aligned}
  $$

  Ces trois vecteurs sont des combinaisons linéaires de $\overrightarrow{\Omega I}$ et $\overrightarrow{\Omega P}$, donc $L$, $K$ et $N$ sont dans $\mathcal{P}$.

  **Conclusion.** Les six points $I$, $P$, $J$, $L$, $K$, $N$ sont coplanaires.

  > **5. Démarche.** On calcule les coordonnées de chaque vecteur côté, puis sa norme (le repère est orthonormé).

  **Étape 1 : coordonnées des côtés.**

  | Vecteur | Coordonnées |
  | --- | --- |
  | $\overrightarrow{IP}$ | $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,0\right)$ |
  | $\overrightarrow{PJ}$ | $\left(0\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ |
  | $\overrightarrow{JL}$ | $\left(-\dfrac{1}{2}\,;\,0\,;\,\dfrac{1}{2}\right)$ |
  | $\overrightarrow{LK}$ | $\left(-\dfrac{1}{2}\,;\,-\dfrac{1}{2}\,;\,0\right)$ |
  | $\overrightarrow{KN}$ | $\left(0\,;\,-\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$ |
  | $\overrightarrow{NI}$ | $\left(\dfrac{1}{2}\,;\,0\,;\,-\dfrac{1}{2}\right)$ |

  **Étape 2 : longueurs.** Chaque vecteur a une coordonnée nulle et deux coordonnées égales à $\dfrac{1}{2}$ ou à $-\dfrac{1}{2}$. Le repère est orthonormé, donc chaque longueur est :

  $$
  \sqrt{\frac{1}{4} + \frac{1}{4}} = \sqrt{\frac{1}{2}} = \frac{\sqrt{2}}{2}.
  $$

  **Conclusion.** L’hexagone $IPJLKN$ est plan et ses six côtés ont la même longueur, $\dfrac{\sqrt{2}}{2}$. (On peut montrer qu’il est régulier.)

  > **6. Démarche.** Un point et un vecteur directeur : $E$ et $\overrightarrow{EC}$.

  **Étape 1 : représentation paramétrique.** La droite passe par $E(0\,;\,0\,;\,1)$ et a pour vecteur directeur $\overrightarrow{EC}(1\,;\,1\,;\,-1)$ :

  $$
  (EC) : \begin{cases} x = t \\ y = t \\ z = 1 - t \end{cases} \qquad (t \in \R).
  $$

  **Étape 2 : point $\Omega$.** Pour $t = \dfrac{1}{2}$, on obtient $x = \dfrac{1}{2}$, $y = \dfrac{1}{2}$ et $z = 1 - \dfrac{1}{2} = \dfrac{1}{2}$.

  **Conclusion.** Ce sont les coordonnées de $\Omega$ : $\Omega \in (EC)$.

  > **7. Démarche.** Les vecteurs directeurs ne sont pas colinéaires ; on cherche un point commun avec deux paramètres distincts.

  **Étape 1 : vecteurs directeurs.** $\overrightarrow{IJ}\left(\dfrac{1}{2}\,;\,1\,;\,\dfrac{1}{2}\right)$ et $\overrightarrow{EC}(1\,;\,1\,;\,-1)$. Les coordonnées du premier sont toutes positives, celles du second n’ont pas toutes le même signe : ils ne sont pas colinéaires. Les droites ne sont pas parallèles.

  **Étape 2 : représentation de $(IJ)$.** Avec le point $I$ et un autre paramètre $s$ :

  $$
  (IJ) : \begin{cases} x = \dfrac{1}{2} + \dfrac{s}{2} \\[4pt] y = s \\[4pt] z = \dfrac{s}{2} \end{cases} \qquad (s \in \R).
  $$

  **Étape 3 : recherche d’un point commun.**

  $$
  \begin{aligned}
  & \begin{cases} \dfrac{1}{2} + \dfrac{s}{2} = t \\[4pt] s = t \\[4pt] \dfrac{s}{2} = 1 - t \end{cases} \\[6pt]
  \iff\ & \begin{cases} \dfrac{1}{2} + \dfrac{t}{2} = t \\[4pt] s = t \\[4pt] \dfrac{s}{2} = 1 - t \end{cases} \\[6pt]
  \iff\ & \begin{cases} t = 1 \\[4pt] s = 1 \\[4pt] \dfrac{1}{2} = 0 \end{cases}
  \end{aligned}
  $$

  Les deux premières équations donnent $t = s = 1$. La troisième devient $\dfrac{1}{2} = 0$ : c’est faux, le système n’a pas de solution.

  **Conclusion.** Non : les droites $(IJ)$ et $(EC)$ ne sont pas sécantes. Comme elles ne sont pas parallèles, elles sont non coplanaires.

  **À retenir.** Pour montrer que plusieurs points sont coplanaires, on exprime tous les vecteurs issus d’un même point comme combinaisons de deux vecteurs non colinéaires. Les coordonnées permettent ensuite de calculer des longueurs (repère orthonormé) et d’étudier des positions relatives.
---
