---
titre: La plus courte distance entre deux droites
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - orthogonalite-espace
  - vecteurs-droites-plans-espace
ordre: 5

enonce: |
  L’espace est muni d’un repère orthonormé. On considère les droites

  $$
  d_1 : \begin{cases} x = 1 + t \\ y = t \\ z = 0 \end{cases} \ (t \in \R) \qquad \text{et} \qquad d_2 : \begin{cases} x = 0 \\ y = s \\ z = 2 + s \end{cases} \ (s \in \R),
  $$

  de vecteurs directeurs $\vec{u}(1\,;\,1\,;\,0)$ et $\vec{v}(0\,;\,1\,;\,1)$.

  1. Montrer que $d_1$ et $d_2$ sont non coplanaires.
  2. Déterminer un vecteur $\vec{w}$ non nul orthogonal à la fois à $\vec{u}$ et à $\vec{v}$.
  3. Pour $M$ point de $d_1$ de paramètre $t$ et $N$ point de $d_2$ de paramètre $s$, exprimer les coordonnées de $\overrightarrow{MN}$. Déterminer $t$ et $s$ pour que la droite $(MN)$ soit orthogonale à $d_1$ et à $d_2$. On note $M_0$ et $N_0$ les points obtenus.
  4. Vérifier que $\overrightarrow{M_0N_0}$ est colinéaire à $\vec{w}$, et calculer la distance $M_0N_0$.
  5. Soit $P$ un point quelconque de $d_1$ et $Q$ un point quelconque de $d_2$.
     1. Justifier qu’il existe des réels $\alpha$ et $\beta$ tels que $\overrightarrow{PQ} = \alpha\vec{u} + \overrightarrow{M_0N_0} + \beta\vec{v}$.
     2. En déduire que $PQ^2 = M_0N_0^2 + \|\alpha\vec{u} + \beta\vec{v}\|^2$, puis que $PQ \geq M_0N_0$.
     3. Interpréter ce résultat.
  6. On considère le plan $\mathcal{P}$ contenant $d_1$ et parallèle à $d_2$.
     1. Justifier que $\vec{w}$ est normal à $\mathcal{P}$, puis donner une équation de $\mathcal{P}$.
     2. Calculer la distance du point $B(0\,;\,0\,;\,2)$ de $d_2$ au plan $\mathcal{P}$, en déterminant son projeté orthogonal. Comparer avec la question 4.

indices:
  - |
    Question 2 : écris $\vec{w}(a\,;\,b\,;\,c)$ avec $\vec{w} \cdot \vec{u} = 0$ et $\vec{w} \cdot \vec{v} = 0$, et fixe une coordonnée. Question 3 : $\overrightarrow{MN} \cdot \vec{u} = 0$ et $\overrightarrow{MN} \cdot \vec{v} = 0$ donnent un système de deux équations d’inconnues $t$ et $s$.
  - |
    Question 5 : passe par $M_0$ et $N_0$ avec la relation de Chasles ; $\overrightarrow{PM_0}$ est colinéaire à $\vec{u}$ et $\overrightarrow{N_0Q}$ à $\vec{v}$. Développe le carré de la norme : les doubles produits avec $\overrightarrow{M_0N_0}$ sont nuls. Question 6 : $\mathcal{P}$ est dirigé par $\vec{u}$ et $\vec{v}$, et passe par $A(1\,;\,0\,;\,0)$.

correction: |
  > **1. Démarche.** Vecteurs directeurs non colinéaires, puis recherche d’un point commun avec deux paramètres.

  **Étape 1 : elles ne sont pas parallèles.** $\vec{u}(1\,;\,1\,;\,0)$ et $\vec{v}(0\,;\,1\,;\,1)$ ne sont pas colinéaires : la troisième coordonnée de $\vec{u}$ est nulle, pas celle de $\vec{v}$, et $\vec{u}$ n’est pas le vecteur nul.

  **Étape 2 : elles ne sont pas sécantes.** Un point commun donnerait des réels $t$ et $s$ vérifiant :

  $$
  \begin{cases} 1 + t = 0 \\ t = s \\ 0 = 2 + s \end{cases}
  \iff
  \begin{cases} t = -1 \\ t = s \\ s = -2 \end{cases}
  $$

  La première et la troisième équation donnent $t = -1$ et $s = -2$, ce qui contredit $t = s$. Le système n’a pas de solution.

  **Conclusion.** Les droites $d_1$ et $d_2$ ne sont ni parallèles ni sécantes : elles sont non coplanaires.

  > **2. Démarche.** Deux produits scalaires nuls donnent deux équations à trois inconnues ; on fixe une coordonnée.

  **Étape 1 : système.** On cherche $\vec{w}(a\,;\,b\,;\,c)$ avec $\vec{w} \cdot \vec{u} = 0$ et $\vec{w} \cdot \vec{v} = 0$ :

  $$
  \begin{cases} a + b = 0 \\ b + c = 0 \end{cases}
  $$

  **Étape 2 : choix d’une coordonnée.** Il y a trois inconnues pour deux équations. On choisit $a = 1$ :

  $$
  \begin{cases} 1 + b = 0 \\ b + c = 0 \end{cases}
  \iff
  \begin{cases} b = -1 \\ c = 1 \end{cases}
  $$

  **Conclusion.** Le vecteur $\vec{w}(1\,;\,-1\,;\,1)$ est orthogonal à $\vec{u}$ et à $\vec{v}$.

  > **3. Démarche.** On écrit les deux conditions d’orthogonalité : un système linéaire en $t$ et $s$.

  **Étape 1 : coordonnées de $\overrightarrow{MN}$.** $M(1 + t\,;\,t\,;\,0)$ et $N(0\,;\,s\,;\,2 + s)$, donc $\overrightarrow{MN}(-1 - t\,;\,s - t\,;\,2 + s)$.

  **Étape 2 : produits scalaires.**

  $$
  \begin{aligned}
  \overrightarrow{MN} \cdot \vec{u} &= (-1 - t) + (s - t) \\
  &= s - 2t - 1 \\
  \overrightarrow{MN} \cdot \vec{v} &= (s - t) + (2 + s) \\
  &= 2s - t + 2
  \end{aligned}
  $$

  **Étape 3 : système.** Les deux doivent être nuls :

  $$
  \begin{aligned}
  & \begin{cases} s - 2t = 1 \\ 2s - t = -2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} s = 2t + 1 \\ 2(2t + 1) - t = -2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} s = 2t + 1 \\ 3t = -4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} t = -\dfrac{4}{3} \\ s = -\dfrac{5}{3} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Pour $t = -\dfrac{4}{3}$ et $s = -\dfrac{5}{3}$, on obtient $M_0\left(-\dfrac{1}{3}\,;\,-\dfrac{4}{3}\,;\,0\right)$ et $N_0\left(0\,;\,-\dfrac{5}{3}\,;\,\dfrac{1}{3}\right)$.

  > **4. Démarche.** On calcule les coordonnées de $\overrightarrow{M_0N_0}$ et on les compare à celles de $\vec{w}$.

  **Étape 1 : coordonnées.**

  $$
  \begin{aligned}
  \overrightarrow{M_0N_0}&\left(0 + \frac{1}{3}\,;\,-\frac{5}{3} + \frac{4}{3}\,;\,\frac{1}{3} - 0\right) \\
  &= \left(\frac{1}{3}\,;\,-\frac{1}{3}\,;\,\frac{1}{3}\right).
  \end{aligned}
  $$

  **Étape 2 : colinéarité.** $\overrightarrow{M_0N_0} = \dfrac{1}{3}\vec{w}$ : ces vecteurs sont colinéaires.

  **Étape 3 : distance.** $M_0N_0 = \dfrac{1}{3}\|\vec{w}\| = \dfrac{1}{3}\sqrt{1 + 1 + 1} = \dfrac{\sqrt{3}}{3}$.

  **Conclusion.** $\overrightarrow{M_0N_0}$ est colinéaire à $\vec{w}$, et $M_0N_0 = \dfrac{\sqrt{3}}{3}$.

  > **5.a. Démarche.** On décompose $\overrightarrow{PQ}$ en passant par $M_0$ et $N_0$ ; deux points d’une même droite définissent un vecteur colinéaire à son vecteur directeur.

  **Étape 1 : relation de Chasles.**

  $$
  \overrightarrow{PQ} = \overrightarrow{PM_0} + \overrightarrow{M_0N_0} + \overrightarrow{N_0Q}.
  $$

  **Étape 2 : vecteurs colinéaires.** $P$ et $M_0$ sont sur $d_1$, donc $\overrightarrow{PM_0} = \alpha\vec{u}$ pour un certain réel $\alpha$. $N_0$ et $Q$ sont sur $d_2$, donc $\overrightarrow{N_0Q} = \beta\vec{v}$ pour un certain réel $\beta$.

  **Conclusion.** $\overrightarrow{PQ} = \alpha\vec{u} + \overrightarrow{M_0N_0} + \beta\vec{v}$.

  > **5.b. Démarche.** On pose $\vec{a} = \alpha\vec{u} + \beta\vec{v}$ et on développe $\|\vec{a} + \overrightarrow{M_0N_0}\|^2$ : le double produit est nul car $\overrightarrow{M_0N_0}$ est orthogonal à $\vec{u}$ et à $\vec{v}$.

  **Étape 1 : développement.** On pose $\vec{a} = \alpha\vec{u} + \beta\vec{v}$ :

  $$
  \begin{aligned}
  PQ^2 &= \|\vec{a} + \overrightarrow{M_0N_0}\|^2 \\
  &= \|\vec{a}\|^2 + 2\,\vec{a} \cdot \overrightarrow{M_0N_0} + M_0N_0^2.
  \end{aligned}
  $$

  **Étape 2 : double produit.** $\overrightarrow{M_0N_0}$ est orthogonal à $\vec{u}$ et à $\vec{v}$ :

  $$
  \begin{aligned}
  \vec{a} \cdot \overrightarrow{M_0N_0} &= \alpha\,\vec{u} \cdot \overrightarrow{M_0N_0} + \beta\,\vec{v} \cdot \overrightarrow{M_0N_0} \\
  &= 0.
  \end{aligned}
  $$

  **Étape 3 : inégalité.** Donc $PQ^2 = M_0N_0^2 + \|\alpha\vec{u} + \beta\vec{v}\|^2$. Le carré d’une norme est positif, donc $PQ^2 \geq M_0N_0^2$.

  **Conclusion.** Les longueurs sont positives, donc $PQ \geq M_0N_0$.

  > **5.c. Démarche.** On traduit l’inégalité en mots.

  De tous les segments qui joignent un point de $d_1$ à un point de $d_2$, $[M_0N_0]$ est le plus court.

  **Conclusion.** $M_0N_0 = \dfrac{\sqrt{3}}{3}$ est la **distance** entre les deux droites. La droite $(M_0N_0)$, perpendiculaire à $d_1$ en $M_0$ et à $d_2$ en $N_0$, s’appelle la perpendiculaire commune.

  > **6.a. Démarche.** $\mathcal{P}$ contient $d_1$ et est parallèle à $d_2$ : il est dirigé par $\vec{u}$ et $\vec{v}$. Un vecteur orthogonal à ces deux vecteurs est normal.

  **Étape 1 : vecteur normal.** $\mathcal{P}$ contient $d_1$, dirigée par $\vec{u}$, et il est parallèle à $d_2$, dirigée par $\vec{v}$. Ces deux vecteurs ne sont pas colinéaires, et $\vec{w}$ est orthogonal à chacun d’eux (question 2) : $\vec{w}$ est normal à $\mathcal{P}$.

  **Étape 2 : équation.** Elle est de la forme $x - y + z + d = 0$. Le point $A(1\,;\,0\,;\,0)$ de $d_1$ (pour $t = 0$) est dans $\mathcal{P}$ : $1 - 0 + 0 + d = 0$, donc $d = -1$.

  **Conclusion.** Une équation de $\mathcal{P}$ est $x - y + z - 1 = 0$.

  > **6.b. Démarche.** Projeté de $B$ sur $\mathcal{P}$ : droite passant par $B$ dirigée par $\vec{w}$, puis intersection.

  **Étape 1 : droite orthogonale à $\mathcal{P}$ passant par $B$.** Elle est dirigée par $\vec{w}(1\,;\,-1\,;\,1)$ : $x = k$, $y = -k$, $z = 2 + k$.

  **Étape 2 : intersection avec $\mathcal{P}$.** On remplace : $k - (-k) + (2 + k) - 1 = 3k + 1$.

  $$
  \begin{aligned}
  & \begin{cases} x = k \\ y = -k \\ z = 2 + k \\ x - y + z - 1 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = k \\ y = -k \\ z = 2 + k \\ 3k + 1 = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} k = -\dfrac{1}{3} \\ x = -\dfrac{1}{3} \\ y = \dfrac{1}{3} \\ z = \dfrac{5}{3} \end{cases}
  \end{aligned}
  $$

  Le projeté orthogonal de $B$ est $H\left(-\dfrac{1}{3}\,;\,\dfrac{1}{3}\,;\,\dfrac{5}{3}\right)$.

  **Étape 3 : distance.** $\overrightarrow{BH} = -\dfrac{1}{3}\vec{w}$, donc $BH = \dfrac{1}{3}\|\vec{w}\| = \dfrac{\sqrt{3}}{3}$.

  **Conclusion.** On retrouve la distance $M_0N_0$ entre les deux droites. C’est logique : $d_2$ est parallèle à $\mathcal{P}$, donc tous ses points sont à la même distance de $\mathcal{P}$.

  **À retenir.** La distance entre deux droites non coplanaires est réalisée par leur perpendiculaire commune : on la trouve en écrivant que $\overrightarrow{MN}$ est orthogonal aux deux vecteurs directeurs. Le théorème de Pythagore, sous la forme « double produit nul », prouve que c’est la plus courte distance.
---
