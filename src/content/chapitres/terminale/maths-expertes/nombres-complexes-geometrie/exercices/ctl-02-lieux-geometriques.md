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

  **Étape 1 : traduction.** Avec $P(2)$ et $Q(2\mathrm{i})$, la condition s’écrit $PM = QM$ : $\mathcal{E}_1$ est la médiatrice de $[PQ]$.

  **Étape 2 : équation.** Le milieu de $[PQ]$ a pour affixe $1 + \mathrm{i}$. L’origine $O$ est à la distance $2$ de $P$ et de $Q$. La médiatrice passe donc par $O(0\,;\,0)$ et par $(1\,;\,1)$.

  **Conclusion.** $\mathcal{E}_1$ est la droite d’équation $y = x$.

  > **2.a. Démarche.** On écrit $Z$ comme un quotient de différences d’affixes, et on applique les résultats du cours sur le module et l’argument.

  **Étape 1 : écriture avec les affixes.** $z + 1 = z - (-1) = z - z_B$, donc $Z = \dfrac{z - z_A}{z - z_B}$.

  **Étape 2 : module.** $|z - z_A| = AM$ et $|z - z_B| = BM$, donc $|Z| = \dfrac{AM}{BM}$.

  **Étape 3 : argument.** $z - z_A$ est l’affixe de $\overrightarrow{AM}$ et $z - z_B$ celle de $\overrightarrow{BM}$, donc $\arg Z = \left(\overrightarrow{BM}, \overrightarrow{AM}\right)\;[2\pi]$.

  > **2.b. Démarche.** $Z$ est imaginaire pur non nul si et seulement si son argument vaut $\pm\dfrac{\pi}{2}$, c’est-à-dire si l’angle en $M$ du triangle $AMB$ est droit.

  **Étape 1 : condition sur l’argument.** $Z$ est imaginaire pur non nul si et seulement si $M \neq A$, $M \neq B$ et $\left(\overrightarrow{BM}, \overrightarrow{AM}\right) = \dfrac{\pi}{2}\;[\pi]$, c’est-à-dire $(MA) \perp (MB)$.

  **Étape 2 : ensemble de points.** Un point $M$ distinct de $A$ et de $B$ voit le segment $[AB]$ sous un angle droit si et seulement s’il est sur le cercle de diamètre $[AB]$.

  **Étape 3 : centre et rayon.** Le milieu de $[AB]$ a pour affixe $\dfrac{-1 + \mathrm{i}}{2}$, et $AB = |-1 - \mathrm{i}| = \sqrt{2}$.

  **Conclusion.** $\mathcal{E}_2$ est le cercle de diamètre $[AB]$, de rayon $\dfrac{\sqrt{2}}{2}$, privé des points $A$ et $B$.

  > **2.c. Démarche.** On pose $z = x + \mathrm{i}y$, on multiplie par le conjugué du dénominateur, et on écrit que la partie réelle est nulle (et la partie imaginaire non nulle).

  **Étape 1 : forme algébrique.** On multiplie par le conjugué de $z + 1 = (x + 1) + \mathrm{i}y$ :

  $$
  Z = \frac{\big(x + \mathrm{i}(y - 1)\big)\big((x + 1) - \mathrm{i}y\big)}{(x + 1)^2 + y^2}.
  $$

  **Étape 2 : numérateur.**

  - Partie réelle : $x(x + 1) + y(y - 1) = x^2 + x + y^2 - y$.
  - Partie imaginaire : $(y - 1)(x + 1) - xy = y - x - 1$.

  **Étape 3 : condition.** $Z$ est imaginaire pur non nul si et seulement si $x^2 + x + y^2 - y = 0$ et $y - x - 1 \neq 0$. La première équation s’écrit :

  $$
  \begin{aligned}
  &\ x^2 + x + y^2 - y = 0 \\
  \iff&\ \left(x + \frac{1}{2}\right)^2 - \frac{1}{4} + \left(y - \frac{1}{2}\right)^2 - \frac{1}{4} = 0 \\
  \iff&\ \left(x + \frac{1}{2}\right)^2 + \left(y - \frac{1}{2}\right)^2 = \frac{1}{2}.
  \end{aligned}
  $$

  C’est le cercle de centre $\left(-\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ et de rayon $\dfrac{\sqrt{2}}{2}$.

  **Étape 4 : points exclus.** La droite d’équation $y = x + 1$ passe par $A(0\,;\,1)$ et $B(-1\,;\,0)$, qui sont sur le cercle. Une droite coupe un cercle en deux points au plus : ce sont les seuls points à exclure.

  **Conclusion.** On retrouve bien $\mathcal{E}_2$.

  **Partie B.**

  > **3. Démarche.** On veut minorer $|z - (3 + 4\mathrm{i})|$. On écrit $3 + 4\mathrm{i}$ comme une somme où apparaît $z - 3 - 4\mathrm{i}$, puis on applique l’inégalité triangulaire.

  **Étape 1 : décomposition.** On écrit $3 + 4\mathrm{i} = (3 + 4\mathrm{i} - z) + z$.

  **Étape 2 : inégalité triangulaire.** $|3 + 4\mathrm{i}| = \sqrt{9 + 16} = 5$ et $|z| = 1$ :

  $$
  \begin{aligned}
  |3 + 4\mathrm{i}| &\leq |3 + 4\mathrm{i} - z| + |z| \\
  5 &\leq |3 + 4\mathrm{i} - z| + 1
  \end{aligned}
  $$

  **Étape 3 : conclusion.** Un nombre et son opposé ont le même module, donc $|3 + 4\mathrm{i} - z| = |z - 3 - 4\mathrm{i}|$.

  **Conclusion.** $|z - 3 - 4\mathrm{i}| \geq 4$.

  > **4. Démarche.** Le point $M(z)$ est sur le cercle de centre $O$ et de rayon $1$, et $|z - 3 - 4\mathrm{i}|$ est la distance de $M$ à $P(3 + 4\mathrm{i})$. Le point du cercle le plus proche de $P$ est sur le segment $[OP]$.

  **Étape 1 : choix de $z$.** On prend $z = \dfrac{3 + 4\mathrm{i}}{5} = \dfrac{3}{5} + \dfrac{4}{5}\mathrm{i}$. Son module est $\dfrac{|3 + 4\mathrm{i}|}{5} = \dfrac{5}{5} = 1$.

  **Étape 2 : vérification de l’égalité.**

  $$
  \begin{aligned}
  z - 3 - 4\mathrm{i} &= \frac{1}{5}(3 + 4\mathrm{i}) - (3 + 4\mathrm{i}) \\
  &= -\frac{4}{5}(3 + 4\mathrm{i})
  \end{aligned}
  $$

  Donc $|z - 3 - 4\mathrm{i}| = \dfrac{4}{5} \times 5 = 4$.

  **Conclusion.** L’égalité est réalisée pour $z = \dfrac{3}{5} + \dfrac{4}{5}\mathrm{i}$.

  *Interprétation :* $|z - 3 - 4\mathrm{i}|$ est la distance de $M(z)$ au point $P(3 + 4\mathrm{i})$, et $OP = 5$. Le point du cercle unité le plus proche de $P$ est sur le segment $[OP]$, à la distance $5 - 1 = 4$ de $P$.

  **À retenir.** Lire $\dfrac{z - z_A}{z - z_B}$ comme un rapport de distances et un angle orienté évite souvent les calculs. L’inégalité triangulaire sert à **minorer** ou **majorer** un module ; l’égalité a lieu quand les vecteurs sont colinéaires et de même sens.
---
