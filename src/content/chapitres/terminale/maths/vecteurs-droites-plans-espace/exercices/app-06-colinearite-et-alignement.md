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

  **Étape 1 : vecteur $\vec{v}$.** On compare chaque coordonnée :

  $$
  \begin{aligned}
  -4 &= -2 \times 2 \\
  2 &= -2 \times (-1) \\
  -6 &= -2 \times 3
  \end{aligned}
  $$

  Le coefficient est le même partout : $\vec{v} = -2\vec{u}$.

  **Étape 2 : vecteur $\vec{w}$.** $1 = 0{,}5 \times 2$ et $-0{,}5 = 0{,}5 \times (-1)$ : le coefficient ne peut être que $0{,}5$. Mais $0{,}5 \times 3 = 1{,}5 \neq 2$.

  **Conclusion.** $\vec{v}$ est colinéaire à $\vec{u}$, mais $\vec{w}$ ne l’est pas.

  > **2. Démarche.** On traduit l’alignement par la colinéarité de deux vecteurs ayant la même origine $A$.

  On calcule d’abord les vecteurs issus de $A$ : $\overrightarrow{AB}(2\,;\,1\,;\,-3)$, $\overrightarrow{AC}(6\,;\,3\,;\,-9)$ et $\overrightarrow{AD}(4\,;\,2\,;\,-5)$.

  **2.a.** $6 = 3 \times 2$, $3 = 3 \times 1$ et $-9 = 3 \times (-3)$, donc $\overrightarrow{AC} = 3\overrightarrow{AB}$. Les points $A$, $B$, $C$ sont alignés.

  **2.b.** $4 = 2 \times 2$ et $2 = 2 \times 1$ : le coefficient ne peut être que $2$. Mais $2 \times (-3) = -6 \neq -5$. Les vecteurs ne sont pas colinéaires : les points $A$, $B$, $D$ ne sont pas alignés.

  > **3. Démarche.** $E \in (AB)$ si et seulement s’il existe $k$ tel que $\overrightarrow{AE} = k\overrightarrow{AB}$. Les coordonnées connues de $E$ donnent $k$, puis on en déduit $m$.

  **Étape 1 : traduction.** $\overrightarrow{AE}$ a pour coordonnées $(m - 1\,;\,2\,;\,-6)$. On cherche $k$ et $m$ tels que $\overrightarrow{AE} = k\overrightarrow{AB}$ :

  $$
  \begin{aligned}
  & \begin{cases} m - 1 = 2k \\ 2 = k \\ -6 = -3k \end{cases} \\[6pt]
  \iff\ & \begin{cases} m - 1 = 4 \\ k = 2 \\ k = 2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} m = 5 \\ k = 2 \end{cases}
  \end{aligned}
  $$

  Les deux dernières équations donnent la même valeur de $k$ : c’est cohérent.

  **Conclusion.** $E$ appartient à $(AB)$ si et seulement si $m = 5$.

  > **4. Démarche.** Deux droites sont parallèles si leurs vecteurs directeurs sont colinéaires. Elles sont confondues si, de plus, elles ont un point commun.

  **Étape 1 : parallélisme.** $\overrightarrow{FK}$ a pour coordonnées $(4\,;\,2\,;\,-6)$, donc $\overrightarrow{FK} = 2\overrightarrow{AB}$. Les droites $(AB)$ et $(FK)$ sont parallèles.

  **Étape 2 : point commun.** On teste si $F$ est sur $(AB)$. $\overrightarrow{AF}$ a pour coordonnées $(-1\,;\,0\,;\,-2)$. Si $\overrightarrow{AF} = k\overrightarrow{AB}$, la deuxième coordonnée donne $k = 0$, donc $\overrightarrow{AF} = \vec{0}$ : c’est faux. Donc $F \notin (AB)$.

  **Conclusion.** Les droites $(AB)$ et $(FK)$ sont strictement parallèles : elles ne sont pas confondues.

  **À retenir.** Colinéarité en coordonnées : un même coefficient $k$ pour les trois coordonnées. Alignement de $A$, $B$, $C$ : $\overrightarrow{AC} = k\overrightarrow{AB}$. Droites parallèles : vecteurs directeurs colinéaires ; elles sont confondues si un point de l’une est sur l’autre.
---
