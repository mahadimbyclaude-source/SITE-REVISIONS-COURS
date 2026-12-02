---
titre: Colinéarité et alignement
type: application
notion: Bases et repères
difficulte: Facile
ordre: 6

enonce: |
  L’espace est muni d’un repère.

  1. Parmi les vecteurs $\vec{u}(2\,;\,-1\,;\,3)$, $\vec{v}(-4\,;\,2\,;\,-6)$ et $\vec{w}(1\,;\,-0,5\,;\,2)$, lesquels sont colinéaires à $\vec{u}$ ?
  2. On donne $A(1\,;\,0\,;\,2)$, $B(3\,;\,1\,;\,-1)$, $C(7\,;\,3\,;\,-7)$ et $D(5\,;\,2\,;\,-3)$.
     1. Les points $A$, $B$, $C$ sont-ils alignés ?
     2. Les points $A$, $B$, $D$ sont-ils alignés ?
  3. Déterminer le réel $m$ tel que le point $E(m\,;\,2\,;\,-4)$ soit sur la droite $(AB)$.
  4. On donne $F(0\,;\,0\,;\,0)$ et $K(4\,;\,2\,;\,-6)$. Les droites $(AB)$ et $(FK)$ sont-elles parallèles ? Sont-elles confondues ?

indices:
  - |
    Deux vecteurs sont colinéaires si leurs coordonnées sont proportionnelles : on cherche un réel $k$ tel que $\vec{v} = k\vec{u}$, et il doit convenir pour les **trois** coordonnées.
  - |
    $A$, $B$, $C$ alignés $\iff \overrightarrow{AB}$ et $\overrightarrow{AC}$ colinéaires. Pour la question 3, écris $\overrightarrow{AE} = k\overrightarrow{AB}$ : la deuxième ou la troisième coordonnée donne $k$.

correction: |
  > **1. Démarche.** On cherche un coefficient $k$ commun aux trois coordonnées.

  - $\vec{v} = -2\vec{u}$ (car $-4 = -2 \times 2$, $2 = -2 \times (-1)$ et $-6 = -2 \times 3$) : $\vec{v}$ est colinéaire à $\vec{u}$.
  - Pour $\vec{w}$, les deux premières coordonnées donneraient $k = 0,5$, mais $0,5 \times 3 = 1,5 \neq 2$ : $\vec{w}$ n’est pas colinéaire à $\vec{u}$.

  > **2. Démarche.** On traduit l’alignement par la colinéarité de deux vecteurs ayant la même origine $A$.

  $\overrightarrow{AB}(2\,;\,1\,;\,-3)$, $\overrightarrow{AC}(6\,;\,3\,;\,-9)$ et $\overrightarrow{AD}(4\,;\,2\,;\,-5)$.

  1. $\overrightarrow{AC} = 3\overrightarrow{AB}$ : les points $A$, $B$, $C$ sont alignés.
  2. Les deux premières coordonnées donneraient $\overrightarrow{AD} = 2\overrightarrow{AB}$, mais $2 \times (-3) = -6 \neq -5$ : les points $A$, $B$, $D$ ne sont pas alignés.

  > **3. Démarche.** $E \in (AB)$ si et seulement s’il existe $k$ tel que $\overrightarrow{AE} = k\overrightarrow{AB}$. Les coordonnées connues de $E$ donnent $k$, puis on en déduit $m$.

  $\overrightarrow{AE}(m - 1\,;\,2\,;\,-6)$. L’égalité $\overrightarrow{AE} = k\overrightarrow{AB}$ donne $2 = k$ (deuxième coordonnée), puis $-6 = -3k$, soit $k = 2$ : c’est cohérent. Enfin $m - 1 = 2k = 4$, donc $m = 5$.

  > **4. Démarche.** Deux droites sont parallèles si leurs vecteurs directeurs sont colinéaires. Elles sont confondues si, de plus, elles ont un point commun.

  $\overrightarrow{FK}(4\,;\,2\,;\,-6) = 2\overrightarrow{AB}$ : les droites $(AB)$ et $(FK)$ sont parallèles.

  Le point $F$ est-il sur $(AB)$ ? $\overrightarrow{AF}(-1\,;\,0\,;\,-2)$ ; la deuxième coordonnée imposerait $k = 0$, mais alors on aurait $\overrightarrow{AF} = \vec{0}$, ce qui est faux. Donc $F \notin (AB)$ : les droites sont strictement parallèles.

  **À retenir.** Colinéarité en coordonnées : un même coefficient $k$ pour les trois coordonnées. Alignement de $A$, $B$, $C$ : $\overrightarrow{AC} = k\overrightarrow{AB}$. Droites parallèles : vecteurs directeurs colinéaires ; elles sont confondues si un point de l’une est sur l’autre.
---
