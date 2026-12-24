---
titre: Équation du plan passant par trois points
type: application
notion: Équation cartésienne d’un plan
difficulte: Moyen
ordre: 6

enonce: |
  L’espace est muni d’un repère orthonormé. On considère les points $A(1\,;\,0\,;\,2)$, $B(2\,;\,1\,;\,0)$ et $C(0\,;\,3\,;\,1)$.

  1. Montrer que $A$, $B$, $C$ définissent un plan.
  2. Déterminer un vecteur $\vec{n}(a\,;\,b\,;\,c)$ non nul orthogonal à $\overrightarrow{AB}$ et à $\overrightarrow{AC}$, avec $c = 4$.
  3. En déduire une équation cartésienne du plan $(ABC)$, et la vérifier avec les trois points.
  4. Les points $D\left(3\,;\,0\,;\,-\dfrac{1}{2}\right)$ et $E(0\,;\,0\,;\,3)$ appartiennent-ils au plan $(ABC)$ ?
  5. Déterminer les coordonnées des points d’intersection du plan $(ABC)$ avec les trois axes du repère.

indices:
  - |
    $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$ donnent deux équations à trois inconnues. Avec $c = 4$, il reste un système de deux équations à deux inconnues.
  - |
    L’axe des abscisses est formé des points $(x\,;\,0\,;\,0)$ : remplace $y$ et $z$ par $0$ dans l’équation du plan.

correction: |
  > **1. Démarche.** Trois points définissent un plan s’ils ne sont pas alignés : $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne doivent pas être colinéaires.

  **Étape 1 : coordonnées.** $\overrightarrow{AB}(1\,;\,1\,;\,-2)$ et $\overrightarrow{AC}(-1\,;\,3\,;\,-1)$.

  **Étape 2 : colinéarité.** S’il existait un réel $k$ tel que $\overrightarrow{AC} = k\overrightarrow{AB}$, la première coordonnée donnerait $k = -1$. Mais la deuxième donnerait $3 = -1 \times 1$, ce qui est faux.

  **Conclusion.** $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires : $A$, $B$, $C$ ne sont pas alignés, et ils définissent un plan.

  > **2. Démarche.** Un vecteur normal est orthogonal à deux vecteurs directeurs du plan. On écrit les deux produits scalaires nuls et on fixe une coordonnée pour obtenir un système résoluble.

  **Étape 1 : deux produits scalaires nuls.** $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$ donnent :

  $$
  \begin{cases} a + b - 2c = 0 \\ -a + 3b - c = 0 \end{cases}
  \iff
  \begin{cases} a + b - 2c = 0 \\ 4b - 3c = 0 \end{cases}
  $$

  On a remplacé la seconde équation par la somme des deux ($L_2 \leftarrow L_1 + L_2$), ce qui élimine $a$.

  **Étape 2 : choix de $c$.** Il y a deux équations pour trois inconnues, donc une infinité de solutions. L’énoncé fixe $c = 4$ :

  $$
  \begin{cases} a + b = 8 \\ 4b = 12 \end{cases}
  \iff
  \begin{cases} a = 5 \\ b = 3 \end{cases}
  $$

  **Conclusion.** Le vecteur $\vec{n}(5\,;\,3\,;\,4)$ est orthogonal à $\overrightarrow{AB}$ et à $\overrightarrow{AC}$.

  > **3. Démarche.** Équation de la forme $5x + 3y + 4z + d = 0$ ; on trouve $d$ avec $A$, puis on vérifie avec $B$ et $C$.

  **Étape 1 : forme de l’équation.** $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : il est normal à ce plan. L’équation est donc de la forme $5x + 3y + 4z + d = 0$.

  **Étape 2 : calcul de $d$.** Avec $A(1\,;\,0\,;\,2)$ : $5 + 0 + 8 + d = 0$, donc $d = -13$.

  **Étape 3 : vérification.**

  - $A$ : $5 + 0 + 8 - 13 = 0$.
  - $B$ : $10 + 3 + 0 - 13 = 0$.
  - $C$ : $0 + 9 + 4 - 13 = 0$.

  **Conclusion.** Une équation du plan $(ABC)$ est $5x + 3y + 4z - 13 = 0$.

  > **4. Démarche.** On remplace les coordonnées dans l’équation.

  **Point $D$.** $5 \times 3 + 3 \times 0 + 4 \times \left(-\dfrac{1}{2}\right) - 13 = 15 - 2 - 13 = 0$, donc $D \in (ABC)$.

  **Point $E$.** $0 + 0 + 4 \times 3 - 13 = -1 \neq 0$, donc $E \notin (ABC)$.

  > **5. Démarche.** Sur chaque axe, deux coordonnées sont nulles. Un point d’intersection vérifie le système formé par l’équation du plan et ces deux conditions : on remplace, et l’équation du plan donne la troisième coordonnée.

  **Axe des abscisses.** Ses points vérifient $y = 0$ et $z = 0$ :

  $$
  \begin{cases} 5x + 3y + 4z - 13 = 0 \\ y = 0 \\ z = 0 \end{cases}
  \iff
  \begin{cases} x = \dfrac{13}{5} \\ y = 0 \\ z = 0 \end{cases}
  $$

  **Axe des ordonnées.** Ses points vérifient $x = 0$ et $z = 0$ :

  $$
  \begin{cases} 5x + 3y + 4z - 13 = 0 \\ x = 0 \\ z = 0 \end{cases}
  \iff
  \begin{cases} x = 0 \\ y = \dfrac{13}{3} \\ z = 0 \end{cases}
  $$

  **Axe des cotes.** Ses points vérifient $x = 0$ et $y = 0$ :

  $$
  \begin{cases} 5x + 3y + 4z - 13 = 0 \\ x = 0 \\ y = 0 \end{cases}
  \iff
  \begin{cases} x = 0 \\ y = 0 \\ z = \dfrac{13}{4} \end{cases}
  $$

  **Conclusion.** Le plan $(ABC)$ coupe les axes en $\left(\dfrac{13}{5}\,;\,0\,;\,0\right)$, $\left(0\,;\,\dfrac{13}{3}\,;\,0\right)$ et $\left(0\,;\,0\,;\,\dfrac{13}{4}\right)$. Ces trois points permettent de dessiner le plan dans le repère.

  **À retenir.** Pour l’équation du plan $(ABC)$ : on cherche un vecteur normal en résolvant $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$ avec une coordonnée fixée, puis on trouve $d$ avec un point, et on vérifie avec les deux autres.
---
