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

  $I\left(\dfrac{1}{2}\,;\,0\,;\,0\right)$, $P\left(1\,;\,\dfrac{1}{2}\,;\,0\right)$, $J\left(1\,;\,1\,;\,\dfrac{1}{2}\right)$, $L\left(\dfrac{1}{2}\,;\,1\,;\,1\right)$, $K\left(0\,;\,\dfrac{1}{2}\,;\,1\right)$, $N\left(0\,;\,0\,;\,\dfrac{1}{2}\right)$ et $\Omega\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  > **2. Démarche.** On calcule le milieu de chaque segment et on compare avec $\Omega$.

  - Milieu de $[IL]$ : $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.
  - Milieu de $[PK]$ : $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.
  - Milieu de $[JN]$ : $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$.

  Dans les trois cas, on obtient $\Omega$.

  > **3. Démarche.** Coordonnées « extrémité moins origine », puis calcul de la différence.

  $\overrightarrow{\Omega I}\left(0\,;\,-\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$, $\overrightarrow{\Omega P}\left(\dfrac{1}{2}\,;\,0\,;\,-\dfrac{1}{2}\right)$ et $\overrightarrow{\Omega J}\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,0\right)$. On a bien $\overrightarrow{\Omega P} - \overrightarrow{\Omega I} = \left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,0\right) = \overrightarrow{\Omega J}$.

  > **4. Démarche.** Tous les points sont dans le plan $\left(\Omega\,;\,\overrightarrow{\Omega I},\overrightarrow{\Omega P}\right)$ si chaque vecteur $\overrightarrow{\Omega M}$ est une combinaison de $\overrightarrow{\Omega I}$ et $\overrightarrow{\Omega P}$ (qui ne sont pas colinéaires : la première coordonnée de $\overrightarrow{\Omega I}$ est nulle, pas celle de $\overrightarrow{\Omega P}$).

  - $\overrightarrow{\Omega I}$ et $\overrightarrow{\Omega P}$ : évident.
  - $\overrightarrow{\Omega J} = \overrightarrow{\Omega P} - \overrightarrow{\Omega I}$ (question 3).
  - $\Omega$ est le milieu de $[IL]$, $[PK]$ et $[JN]$ : $\overrightarrow{\Omega L} = -\overrightarrow{\Omega I}$, $\overrightarrow{\Omega K} = -\overrightarrow{\Omega P}$ et $\overrightarrow{\Omega N} = -\overrightarrow{\Omega J} = \overrightarrow{\Omega I} - \overrightarrow{\Omega P}$.

  Les six points appartiennent donc au plan passant par $\Omega$ et dirigé par $\overrightarrow{\Omega I}$ et $\overrightarrow{\Omega P}$ : ils sont coplanaires.

  > **5. Démarche.** On calcule les coordonnées de chaque vecteur côté, puis sa norme (le repère est orthonormé).

  $\overrightarrow{IP}\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,0\right)$, $\overrightarrow{PJ}\left(0\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$, $\overrightarrow{JL}\left(-\dfrac{1}{2}\,;\,0\,;\,\dfrac{1}{2}\right)$, $\overrightarrow{LK}\left(-\dfrac{1}{2}\,;\,-\dfrac{1}{2}\,;\,0\right)$, $\overrightarrow{KN}\left(0\,;\,-\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$, $\overrightarrow{NI}\left(\dfrac{1}{2}\,;\,0\,;\,-\dfrac{1}{2}\right)$.

  Chacun a deux coordonnées égales à $\pm\dfrac{1}{2}$ et une nulle, donc une norme égale à $\sqrt{\dfrac{1}{4} + \dfrac{1}{4}} = \dfrac{\sqrt{2}}{2}$. L’hexagone $IPJLKN$ est plan et ses six côtés ont la même longueur. (On peut montrer qu’il est régulier.)

  > **6. Démarche.** Un point et un vecteur directeur : $E$ et $\overrightarrow{EC}$.

  $E(0\,;\,0\,;\,1)$ et $\overrightarrow{EC}(1\,;\,1\,;\,-1)$, donc $(EC) : x = t$, $y = t$, $z = 1 - t$ ($t \in \R$). Pour $t = \dfrac{1}{2}$, on obtient $\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ : $\Omega \in (EC)$.

  > **7. Démarche.** Les vecteurs directeurs ne sont pas colinéaires ; on cherche un point commun avec deux paramètres distincts.

  $\overrightarrow{IJ}\left(\dfrac{1}{2}\,;\,1\,;\,\dfrac{1}{2}\right)$, non colinéaire à $\overrightarrow{EC}$ (deuxième et troisième coordonnées de signes contraires pour l’un, pas pour l’autre). $(IJ) : x = \dfrac{1}{2} + \dfrac{s}{2}$, $y = s$, $z = \dfrac{s}{2}$. Le système

  $$
  \begin{cases} \dfrac{1}{2} + \dfrac{s}{2} = t \\[4pt] s = t \\[4pt] \dfrac{s}{2} = 1 - t \end{cases}
  \iff
  \begin{cases} \dfrac{1}{2} + \dfrac{t}{2} = t \\[4pt] s = t \\[4pt] \dfrac{s}{2} = 1 - t \end{cases}
  \iff
  \begin{cases} t = 1 \\[4pt] s = 1 \\[4pt] \dfrac{1}{2} = 0 \end{cases}
  $$

  donne, avec les deux premières équations, $\dfrac{1}{2} + \dfrac{t}{2} = t$, soit $t = s = 1$. La troisième devient alors $\dfrac{1}{2} = 0$ : faux, le système n’a pas de solution. Les droites $(IJ)$ et $(EC)$ ne sont pas sécantes ; elles sont non coplanaires.

  **À retenir.** Pour montrer que plusieurs points sont coplanaires, on exprime tous les vecteurs issus d’un même point comme combinaisons de deux vecteurs non colinéaires. Les coordonnées permettent ensuite de calculer des longueurs (repère orthonormé) et d’étudier des positions relatives.
---
