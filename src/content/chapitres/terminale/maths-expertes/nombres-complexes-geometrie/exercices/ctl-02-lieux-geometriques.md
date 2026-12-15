---
titre: Ensembles de points et inégalité triangulaire
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-complexes-geometrie
  - nombres-complexes-algebrique
ordre: 2

enonce: |
  On note $A$ et $B$ les points d’affixes $z_A = \mathrm{i}$ et $z_B = -1$.

  **Partie A. Trois ensembles.**

  1. Déterminer l’ensemble $\mathcal{E}_1$ des points $M(z)$ tels que $|z - 2| = |z - 2\mathrm{i}|$.
  2. Pour $z \neq -1$, on pose $Z = \dfrac{z - \mathrm{i}}{z + 1}$.
     - **a.** Interpréter géométriquement le module et un argument de $Z$ lorsque $z \neq \mathrm{i}$.
     - **b.** En déduire, sans calcul, l’ensemble $\mathcal{E}_2$ des points $M(z)$ tels que $Z$ soit un imaginaire pur **non nul**.
     - **c.** Retrouver ce résultat par le calcul, en posant $z = x + \mathrm{i}y$.

  **Partie B. Une distance minimale.**

  3. Soit $z$ un nombre complexe tel que $|z| = 1$. Montrer, à l’aide de l’inégalité triangulaire, que $|z - 3 - 4\mathrm{i}| \geq 4$.
  4. Déterminer un nombre complexe $z$ de module $1$ pour lequel l’égalité $|z - 3 - 4\mathrm{i}| = 4$ est réalisée. Interpréter géométriquement.

indices:
  - |
    Pour la question 1, reconnais une égalité de distances. Pour la question 2, $Z = \dfrac{z_M - z_A}{z_M - z_B}$ : son argument mesure l’angle $\left(\overrightarrow{BM}, \overrightarrow{AM}\right)$.
  - |
    Un angle $\widehat{AMB}$ droit signifie que $M$ est sur le cercle de diamètre $[AB]$. Pour le calcul, multiplie le numérateur de $Z$ par le conjugué du dénominateur et annule la partie réelle.
  - |
    Pour la question 3, écris $3 + 4\mathrm{i} = (3 + 4\mathrm{i} - z) + z$ et applique l’inégalité triangulaire. Pour la question 4, cherche $z$ sur la demi-droite $[OP)$, où $P$ a pour affixe $3 + 4\mathrm{i}$.

correction: |
  **Partie A.**

  > **1. Démarche.** On reconnaît l’égalité de deux distances : $M$ est équidistant de deux points.

  Avec $P(2)$ et $Q(2\mathrm{i})$, la condition s’écrit $PM = QM$ : $\mathcal{E}_1$ est la médiatrice de $[PQ]$. Le milieu de $[PQ]$ a pour affixe $1 + \mathrm{i}$, et $O$ est équidistant de $P$ et $Q$ ; la médiatrice est donc la droite d’équation $y = x$.

  > **2.a. Démarche.** On écrit $Z$ comme un quotient de différences d’affixes, et on applique les résultats du cours sur le module et l’argument.

  Pour $z \neq \mathrm{i}$ et $z \neq -1$ : $Z = \dfrac{z - z_A}{z - z_B}$, donc $|Z| = \dfrac{AM}{BM}$ et $\arg Z = \left(\overrightarrow{BM}, \overrightarrow{AM}\right)\;[2\pi]$.

  > **2.b. Démarche.** $Z$ est imaginaire pur non nul si et seulement si son argument vaut $\pm\dfrac{\pi}{2}$, c’est-à-dire si l’angle en $M$ du triangle $AMB$ est droit.

  $Z$ est imaginaire pur non nul $\iff$ $M \neq A$, $M \neq B$ et $\left(\overrightarrow{BM}, \overrightarrow{AM}\right) = \dfrac{\pi}{2}\;[\pi]$ $\iff$ $M \neq A$, $M \neq B$ et $(MA) \perp (MB)$.

  Un point $M$ distinct de $A$ et $B$ voit $[AB]$ sous un angle droit si et seulement s’il est sur le cercle de diamètre $[AB]$. Donc $\mathcal{E}_2$ est le cercle de diamètre $[AB]$, privé des points $A$ et $B$. Son centre a pour affixe $\dfrac{-1 + \mathrm{i}}{2}$ et son rayon vaut $\dfrac{AB}{2} = \dfrac{\sqrt{2}}{2}$.

  > **2.c. Démarche.** On pose $z = x + \mathrm{i}y$, on multiplie par le conjugué du dénominateur, et on écrit que la partie réelle est nulle (et la partie imaginaire non nulle).

  $$
  Z = \frac{(z - \mathrm{i})\,\overline{(z + 1)}}{|z + 1|^2} = \frac{\big(x + \mathrm{i}(y - 1)\big)\big((x + 1) - \mathrm{i}y\big)}{(x + 1)^2 + y^2}.
  $$

  Le numérateur vaut $\left(x^2 + x + y^2 - y\right) + \mathrm{i}(y - x - 1)$ : en effet, la partie réelle est $x(x + 1) + y(y - 1)$ et la partie imaginaire $(y - 1)(x + 1) - xy = y - x - 1$.

  $Z$ est imaginaire pur non nul si et seulement si $x^2 + x + y^2 - y = 0$ et $y - x - 1 \neq 0$. Or

  $$
  x^2 + x + y^2 - y = 0 \iff \left(x + \frac{1}{2}\right)^2 + \left(y - \frac{1}{2}\right)^2 = \frac{1}{2}.
  $$

  C’est le cercle de centre $\left(-\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ et de rayon $\dfrac{\sqrt{2}}{2}$. La droite $y = x + 1$ coupe ce cercle en $A(0\,;\,1)$ et $B(-1\,;\,0)$, qui sont donc exclus. On retrouve bien $\mathcal{E}_2$.

  **Partie B.**

  > **3. Démarche.** On veut minorer $|z - (3 + 4\mathrm{i})|$. On écrit $3 + 4\mathrm{i}$ comme une somme où apparaît $z - 3 - 4\mathrm{i}$, puis on applique l’inégalité triangulaire.

  $3 + 4\mathrm{i} = (3 + 4\mathrm{i} - z) + z$, donc d’après l’inégalité triangulaire :

  $$
  |3 + 4\mathrm{i}| \leq |3 + 4\mathrm{i} - z| + |z|, \qquad\text{soit}\qquad 5 \leq |z - 3 - 4\mathrm{i}| + 1.
  $$

  On a utilisé $|3 + 4\mathrm{i} - z| = |z - 3 - 4\mathrm{i}|$ (un nombre et son opposé ont le même module). Donc $|z - 3 - 4\mathrm{i}| \geq 4$.

  > **4. Démarche.** Le point $M(z)$ est sur le cercle de centre $O$ et de rayon $1$, et $|z - 3 - 4\mathrm{i}|$ est la distance de $M$ à $P(3 + 4\mathrm{i})$. Le point du cercle le plus proche de $P$ est sur le segment $[OP]$.

  On prend $z = \dfrac{3 + 4\mathrm{i}}{5} = \dfrac{3}{5} + \dfrac{4}{5}\mathrm{i}$, de module $\dfrac{5}{5} = 1$. Alors

  $$
  z - 3 - 4\mathrm{i} = \frac{3 + 4\mathrm{i}}{5} - (3 + 4\mathrm{i}) = -\frac{4}{5}(3 + 4\mathrm{i}), \qquad |z - 3 - 4\mathrm{i}| = \frac{4}{5} \times 5 = 4.
  $$

  Géométriquement, $OP = 5$ : le point du cercle unité le plus proche de $P$ est à la distance $5 - 1 = 4$ de $P$, sur le segment $[OP]$.

  Conclusion : $\mathcal{E}_1$ est la droite $y = x$, $\mathcal{E}_2$ est le cercle de diamètre $[AB]$ privé de $A$ et $B$, et la distance minimale entre un point du cercle unité et $P(3 + 4\mathrm{i})$ vaut $4$, atteinte pour $z = \dfrac{3}{5} + \dfrac{4}{5}\mathrm{i}$.

  **À retenir.** Lire $\dfrac{z - z_A}{z - z_B}$ comme un rapport de distances et un angle orienté évite souvent les calculs. L’inégalité triangulaire sert à **minorer** ou **majorer** un module ; l’égalité a lieu quand les vecteurs sont colinéaires et de même sens.
---
