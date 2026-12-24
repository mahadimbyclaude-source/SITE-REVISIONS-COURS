---
titre: La grande diagonale coupée en trois
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - vecteurs-droites-plans-espace
ordre: 1
enonce: |
  **Partie A. Dans un cube**

  $ABCDEFGH$ est un cube (face du bas $ABCD$, $E$ au-dessus de $A$, $F$ au-dessus de $B$, etc.). On se place dans le repère $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$.

  1. Donner les coordonnées des huit sommets, puis une représentation paramétrique de la droite $(AG)$.
  2. Soit $M$ un point de $(AG)$, de coordonnées $(k\,;\,k\,;\,k)$. Montrer que $M$ appartient au plan $(BDE)$ si et seulement si $k = \dfrac{1}{3}$. On note $I$ le point correspondant.
  3. Montrer que les plans $(BDE)$ et $(CFH)$ sont parallèles. Déterminer le point d’intersection $J$ de $(AG)$ et de $(CFH)$.
  4. En déduire que les plans $(BDE)$ et $(CFH)$ coupent la diagonale $[AG]$ en trois segments de même longueur.

  **Partie B. Dans un parallélépipède quelconque**

  On considère maintenant un parallélépipède $ABCDEFGH$ quelconque : $\overrightarrow{AB} = \overrightarrow{DC} = \overrightarrow{EF} = \overrightarrow{HG}$ et $\overrightarrow{AE} = \overrightarrow{BF} = \overrightarrow{CG} = \overrightarrow{DH}$, les points $A$, $B$, $D$, $E$ n’étant pas coplanaires. On note $\vec{u} = \overrightarrow{AB}$, $\vec{v} = \overrightarrow{AD}$ et $\vec{w} = \overrightarrow{AE}$.

  5. Exprimer $\overrightarrow{AG}$, $\overrightarrow{BD}$ et $\overrightarrow{BE}$ en fonction de $\vec{u}$, $\vec{v}$ et $\vec{w}$.
  6. On définit le point $I$ par $\overrightarrow{AI} = \dfrac{1}{3}\overrightarrow{AG}$. Montrer que $\overrightarrow{BI} = \dfrac{1}{3}\overrightarrow{BD} + \dfrac{1}{3}\overrightarrow{BE}$. En déduire que $I$ est le point d’intersection de $(AG)$ et du plan $(BDE)$, et que c’est le centre de gravité du triangle $BDE$, c’est-à-dire que $\overrightarrow{IB} + \overrightarrow{ID} + \overrightarrow{IE} = \vec{0}$.
  7. Montrer que le résultat de la question 4 reste vrai dans tout parallélépipède.

  **Partie C. Les quatre grandes diagonales**

  8. On note $O$ le milieu de $[AG]$. Montrer que $O$ est aussi le milieu de $[BH]$, de $[CE]$ et de $[DF]$, et que c’est le milieu de $[IJ]$.
indices:
  - |
    Piste générale : un point $M$ est dans le plan $(BDE)$ si et seulement s’il existe deux réels $s$ et $t$ tels que $\overrightarrow{BM} = s\,\overrightarrow{BD} + t\,\overrightarrow{BE}$. Deux plans sont parallèles si deux vecteurs non colinéaires de l’un s’écrivent avec deux vecteurs directeurs de l’autre. En B, tout se fait avec la relation de Chasles, sans coordonnées.
  - |
    Plus précis : $\overrightarrow{AG} = \vec{u} + \vec{v} + \vec{w}$, $\overrightarrow{BD} = \vec{v} - \vec{u}$ et $\overrightarrow{BE} = \vec{w} - \vec{u}$. Pour $J$, pose $\overrightarrow{AJ} = \dfrac{2}{3}\overrightarrow{AG}$ et montre que $\overrightarrow{GJ} = \dfrac{1}{3}\overrightarrow{GB} + \dfrac{1}{3}\overrightarrow{GD}$… ou utilise la symétrie de centre $O$.
correction: |
  > **1. Démarche.** Chaque sommet s’obtient à partir de $A$ en ajoutant certains des trois vecteurs de base.

  **Étape 1 : coordonnées des sommets.** On part de $A$ et on ajoute certains des trois vecteurs de base. Par exemple, $\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{AD}$ donne $C(1\,;\,1\,;\,0)$.

  - Face du bas : $A(0\,;\,0\,;\,0)$, $B(1\,;\,0\,;\,0)$, $C(1\,;\,1\,;\,0)$, $D(0\,;\,1\,;\,0)$.
  - Face du haut : $E(0\,;\,0\,;\,1)$, $F(1\,;\,0\,;\,1)$, $G(1\,;\,1\,;\,1)$, $H(0\,;\,1\,;\,1)$.

  **Étape 2 : droite $(AG)$.** Elle passe par $A(0\,;\,0\,;\,0)$ et elle est dirigée par $\overrightarrow{AG}(1\,;\,1\,;\,1)$. Une représentation paramétrique est

  $$
  \begin{cases} x = k \\ y = k \\ z = k \end{cases} \qquad (k \in \R).
  $$

  > **2. Démarche.** $M \in (BDE)$ si et seulement si $\overrightarrow{BM}$ est combinaison linéaire de $\overrightarrow{BD}$ et $\overrightarrow{BE}$, qui ne sont pas colinéaires. On résout le système.

  **Étape 1 : traduire par un système.** $\overrightarrow{BD}(-1\,;\,1\,;\,0)$ et $\overrightarrow{BE}(-1\,;\,0\,;\,1)$ ne sont pas colinéaires, et $\overrightarrow{BM}(k - 1\,;\,k\,;\,k)$. $M \in (BDE)$ si et seulement s’il existe $s$ et $t$ réels tels que :

  $$
  \begin{aligned}
  & \begin{cases} k - 1 = -s - t \\ k = s \\ k = t \end{cases} \\[6pt]
  \iff\ & \begin{cases} s = k \\ t = k \\ k - 1 = -2k \end{cases} \\[6pt]
  \iff\ & \begin{cases} s = t = k \\ k = \dfrac{1}{3}. \end{cases}
  \end{aligned}
  $$

  **Conclusion.** $M \in (BDE) \iff k = \dfrac{1}{3}$, et $I\left(\dfrac{1}{3}\,;\,\dfrac{1}{3}\,;\,\dfrac{1}{3}\right)$.

  > **3. Démarche.** On exprime deux vecteurs directeurs de $(CFH)$ avec $\overrightarrow{BD}$ et $\overrightarrow{BE}$ ; puis on refait le calcul de la question 2 avec le plan $(CFH)$.

  **Étape 1 : les deux plans ont la même direction.** On a $\overrightarrow{CF}(0\,;\,-1\,;\,1)$ et $\overrightarrow{CH}(-1\,;\,0\,;\,1)$, qui ne sont pas colinéaires. De plus :

  $$
  \overrightarrow{CH} = \overrightarrow{BE}
  \qquad\text{et}\qquad
  \overrightarrow{CF} = \overrightarrow{BE} - \overrightarrow{BD}.
  $$

  Les deux vecteurs directeurs de $(CFH)$ sont des combinaisons linéaires de vecteurs directeurs de $(BDE)$ : les plans sont parallèles.

  **Étape 2 : ils sont distincts.** Montrons que $C \notin (BDE)$. Si $\overrightarrow{BC}(0\,;\,1\,;\,0) = s\,\overrightarrow{BD} + t\,\overrightarrow{BE}$, on aurait

  $$
  \begin{cases} -s - t = 0 \\ s = 1 \\ t = 0 \end{cases}
  $$

  Ce système n’a pas de solution, car $-1 - 0 \neq 0$. Les plans sont donc strictement parallèles.

  **Étape 3 : intersection de $(AG)$ et de $(CFH)$.** Le point $M(k\,;\,k\,;\,k)$ est dans $(CFH)$ si et seulement s’il existe $s$ et $t$ tels que $\overrightarrow{CM}(k - 1\,;\,k - 1\,;\,k) = s\,\overrightarrow{CF} + t\,\overrightarrow{CH}$ :

  $$
  \begin{aligned}
  & \begin{cases} k - 1 = -t \\ k - 1 = -s \\ k = s + t \end{cases} \\
  \iff\ & \begin{cases} t = 1 - k \\ s = 1 - k \\ k = 2(1 - k) \end{cases} \\
  \iff\ & \begin{cases} t = \dfrac{1}{3} \\ s = \dfrac{1}{3} \\ k = \dfrac{2}{3} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Les plans $(BDE)$ et $(CFH)$ sont strictement parallèles, et $(AG)$ coupe $(CFH)$ en $J\left(\dfrac{2}{3}\,;\,\dfrac{2}{3}\,;\,\dfrac{2}{3}\right)$.

  > **4. Démarche.** Sur la droite $(AG)$, les points $A$, $I$, $J$, $G$ correspondent aux paramètres $0$, $\dfrac{1}{3}$, $\dfrac{2}{3}$, $1$.

  $\overrightarrow{AI} = \dfrac{1}{3}\overrightarrow{AG}$, $\overrightarrow{IJ} = \dfrac{1}{3}\overrightarrow{AG}$ et $\overrightarrow{JG} = \dfrac{1}{3}\overrightarrow{AG}$ : les trois segments $[AI]$, $[IJ]$ et $[JG]$ ont la même longueur, $\dfrac{1}{3}AG$.

  > **5. Démarche.** Relation de Chasles, en passant par les arêtes du parallélépipède.

  $\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} = \vec{u} + \vec{v} + \vec{w}$, car $\overrightarrow{BC} = \overrightarrow{AD}$ et $\overrightarrow{CG} = \overrightarrow{AE}$.

  $\overrightarrow{BD} = \overrightarrow{BA} + \overrightarrow{AD} = \vec{v} - \vec{u}$ et $\overrightarrow{BE} = \overrightarrow{BA} + \overrightarrow{AE} = \vec{w} - \vec{u}$.

  > **6. Démarche.** On calcule $\overrightarrow{BI} = \overrightarrow{BA} + \overrightarrow{AI}$ en fonction de $\vec{u}$, $\vec{v}$, $\vec{w}$, et on compare avec $\dfrac{1}{3}\left(\overrightarrow{BD} + \overrightarrow{BE}\right)$.

  **Étape 1 : $I$ est dans le plan $(BDE)$.** On décompose $\overrightarrow{BI} = \overrightarrow{BA} + \overrightarrow{AI}$ :

  $$
  \begin{aligned}
  \overrightarrow{BI} &= -\vec{u} + \frac{1}{3}\left(\vec{u} + \vec{v} + \vec{w}\right) \\
  &= \frac{1}{3}\left(\vec{v} - \vec{u}\right) + \frac{1}{3}\left(\vec{w} - \vec{u}\right) \\
  &= \frac{1}{3}\overrightarrow{BD} + \frac{1}{3}\overrightarrow{BE}.
  \end{aligned}
  $$

  **Étape 2 : $I$ est le seul point commun.** $I$ appartient aussi à $(AG)$. Or $(AG)$ n’est pas incluse dans $(BDE)$ : sinon $A$ serait dans ce plan, et $A$, $B$, $D$, $E$ seraient coplanaires. La droite et le plan ont donc un unique point commun, $I$.

  **Étape 3 : centre de gravité.** On décompose chaque vecteur en passant par $B$ :

  $$
  \begin{aligned}
  \overrightarrow{IB} + \overrightarrow{ID} + \overrightarrow{IE} &= 3\,\overrightarrow{IB} + \overrightarrow{BD} + \overrightarrow{BE} \\
  &= -\overrightarrow{BD} - \overrightarrow{BE} + \overrightarrow{BD} + \overrightarrow{BE} \\
  &= \vec{0}.
  \end{aligned}
  $$

  **Conclusion.** $(AG)$ coupe le plan $(BDE)$ en $I$, qui est le centre de gravité du triangle $BDE$.

  > **7. Démarche.** On fait le même calcul pour $J$ défini par $\overrightarrow{AJ} = \dfrac{2}{3}\overrightarrow{AG}$, avec le plan $(CFH)$.

  **Étape 1 : les plans sont parallèles.** On a $\overrightarrow{CH} = \overrightarrow{BE} = \vec{w} - \vec{u}$ et

  $$
  \begin{aligned}
  \overrightarrow{CF} &= \overrightarrow{CB} + \overrightarrow{BF} \\
  &= \vec{w} - \vec{v} \\
  &= \overrightarrow{BE} - \overrightarrow{BD}.
  \end{aligned}
  $$

  Comme dans la partie A, $(CFH)$ est parallèle à $(BDE)$.

  **Étape 2 : $J$ est dans $(CFH)$.** Soit $J$ tel que $\overrightarrow{AJ} = \dfrac{2}{3}\overrightarrow{AG}$. Comme $\overrightarrow{AC} = \vec{u} + \vec{v}$ :

  $$
  \begin{aligned}
  \overrightarrow{CJ} &= -\vec{u} - \vec{v} + \frac{2}{3}\left(\vec{u} + \vec{v} + \vec{w}\right) \\
  &= \frac{1}{3}\left(\vec{w} - \vec{u}\right) + \frac{1}{3}\left(\vec{w} - \vec{v}\right) \\
  &= \frac{1}{3}\overrightarrow{CH} + \frac{1}{3}\overrightarrow{CF}.
  \end{aligned}
  $$

  **Étape 3 : $J$ est le seul point commun.** Il suffit que $(AG)$ ne soit pas incluse dans $(CFH)$, donc que $G \notin (CFH)$. C’est le cas, car $\overrightarrow{CG} = \vec{w}$, $\overrightarrow{CF} = \vec{w} - \vec{v}$ et $\overrightarrow{CH} = \vec{w} - \vec{u}$ ne sont pas coplanaires.

  **Étape 4 : les trois segments.** On a $\overrightarrow{AI} = \dfrac{1}{3}\overrightarrow{AG}$ et $\overrightarrow{AJ} = \dfrac{2}{3}\overrightarrow{AG}$, donc

  $$
  \begin{aligned}
  \overrightarrow{AI} &= \overrightarrow{IJ} \\
  &= \overrightarrow{JG} \\
  &= \frac{1}{3}\overrightarrow{AG}.
  \end{aligned}
  $$

  **Conclusion.** Les deux plans coupent la diagonale $[AG]$ en trois segments de même longueur. Le raisonnement n’utilise que des vecteurs : le résultat ne dépend ni des longueurs ni des angles du parallélépipède.

  > **8. Démarche.** On exprime les vecteurs $\overrightarrow{AO}$ obtenus en prenant les milieux des quatre diagonales : ils sont égaux.

  **Étape 1 : milieu de $[AG]$.**

  $$
  \overrightarrow{AO} = \frac{1}{2}\overrightarrow{AG} = \frac{1}{2}\left(\vec{u} + \vec{v} + \vec{w}\right).
  $$

  **Étape 2 : milieu $O'$ de $[BH]$.** Comme $\overrightarrow{AH} = \vec{v} + \vec{w}$ :

  $$
  \begin{aligned}
  \overrightarrow{AO'} &= \frac{1}{2}\left(\overrightarrow{AB} + \overrightarrow{AH}\right) \\
  &= \frac{1}{2}\left(\vec{u} + \vec{v} + \vec{w}\right) \\
  &= \overrightarrow{AO}.
  \end{aligned}
  $$

  Donc $O' = O$.

  **Étape 3 : milieux de $[CE]$ et de $[DF]$.** De même :

  - $\overrightarrow{AC} + \overrightarrow{AE} = (\vec{u} + \vec{v}) + \vec{w}$ ;
  - $\overrightarrow{AD} + \overrightarrow{AF} = \vec{v} + (\vec{u} + \vec{w})$.

  Ces deux sommes valent $\vec{u} + \vec{v} + \vec{w}$ : $O$ est aussi le milieu de $[CE]$ et de $[DF]$.

  **Étape 4 : milieu de $[IJ]$.**

  $$
  \begin{aligned}
  \frac{1}{2}\left(\overrightarrow{AI} + \overrightarrow{AJ}\right) &= \frac{1}{2}\left(\frac{1}{3} + \frac{2}{3}\right)\overrightarrow{AG} \\
  &= \frac{1}{2}\overrightarrow{AG} \\
  &= \overrightarrow{AO}.
  \end{aligned}
  $$

  **Conclusion.** Les quatre grandes diagonales se coupent en leur milieu $O$, et $O$ est aussi le milieu de $[IJ]$.

  **À retenir.** Pour montrer qu’un point est dans un plan, on écrit un vecteur qui part d’un point du plan comme combinaison linéaire de deux vecteurs directeurs. En travaillant avec les vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ plutôt qu’avec des coordonnées dans un repère orthonormé, on démontre le résultat pour toute une famille de figures à la fois.
---
