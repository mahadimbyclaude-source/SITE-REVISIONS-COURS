---
titre: Projeté orthogonal sur une droite
type: application
notion: Projeté orthogonal et distances
difficulte: Moyen
ordre: 10

enonce: |
  L’espace est muni d’un repère orthonormé. On considère le point $M(4\,;\,5\,;\,6)$ et la droite

  $$
  d : \begin{cases} x = 1 + t \\ y = 2t \\ z = -1 + 2t \end{cases} \qquad (t \in \R).
  $$

  1. Soit $H$ le point de $d$ de paramètre $t$. Exprimer $\overrightarrow{MH} \cdot \vec{u}$ en fonction de $t$, où $\vec{u}(1\,;\,2\,;\,2)$ est un vecteur directeur de $d$.
  2. En déduire les coordonnées du projeté orthogonal $H$ de $M$ sur $d$, puis la distance de $M$ à la droite $d$.
  3. Autre méthode. Pour tout réel $t$, on note $N(t)$ le point de $d$ de paramètre $t$. Montrer que $MN(t)^2 = 9t^2 - 54t + 83$, puis retrouver le résultat de la question 2.
  4. On note $A$ et $B$ les points de $d$ de paramètres $0$ et $2$. Calculer l’aire du triangle $MAB$.

indices:
  - |
    $H(1 + t\,;\,2t\,;\,-1 + 2t)$, donc $\overrightarrow{MH}(t - 3\,;\,2t - 5\,;\,2t - 7)$. Le projeté est le point de $d$ pour lequel ce produit scalaire est nul.
  - |
    Question 3 : un trinôme $at^2 + bt + c$ avec $a > 0$ atteint son minimum en $t = -\dfrac{b}{2a}$. Question 4 : la hauteur issue de $M$ du triangle $MAB$ est $MH$.

correction: |
  > **1. Démarche.** On écrit un point quelconque de $d$ avec le paramètre, puis le produit scalaire.

  $H(1 + t\,;\,2t\,;\,-1 + 2t)$ et $\overrightarrow{MH}(t - 3\,;\,2t - 5\,;\,2t - 7)$, donc

  $$
  \overrightarrow{MH} \cdot \vec{u} = (t - 3) + 2(2t - 5) + 2(2t - 7) = 9t - 27.
  $$

  > **2. Démarche.** Le projeté orthogonal est le point $H$ de $d$ tel que $(MH)$ est orthogonale à $d$ : le produit scalaire est nul.

  $9t - 27 = 0 \iff t = 3$, donc $H(4\,;\,6\,;\,5)$. Alors $\overrightarrow{MH}(0\,;\,1\,;\,-1)$, et la distance de $M$ à $d$ est $MH = \sqrt{0 + 1 + 1} = \sqrt{2}$.

  > **3. Démarche.** Le projeté est le point de la droite le plus proche de $M$ : on minimise la distance, ce qui revient à minimiser son carré, un trinôme en $t$.

  $\overrightarrow{MN(t)}(t - 3\,;\,2t - 5\,;\,2t - 7)$, donc

  $$
  MN(t)^2 = (t - 3)^2 + (2t - 5)^2 + (2t - 7)^2 = 9t^2 - 54t + 83.
  $$

  Ce trinôme ($a = 9 > 0$) est minimal pour $t = \dfrac{54}{18} = 3$, et son minimum vaut $81 - 162 + 83 = 2$. La distance minimale est $\sqrt{2}$, atteinte au point de paramètre $3$, c’est-à-dire en $H$.

  > **4. Démarche.** La base $[AB]$ est sur $d$, et la hauteur correspondante est la distance de $M$ à $d$.

  $A(1\,;\,0\,;\,-1)$ et $B(3\,;\,4\,;\,3)$, donc $\overrightarrow{AB}(2\,;\,4\,;\,4)$ et $AB = 6$. L’aire du triangle est

  $$
  \frac{AB \times MH}{2} = \frac{6\sqrt{2}}{2} = 3\sqrt{2}.
  $$

  **À retenir.** Le projeté orthogonal sur une droite est le point $H(t)$ de la droite tel que $\overrightarrow{MH} \cdot \vec{u} = 0$. C’est aussi le point qui minimise la distance : on peut le retrouver en minimisant le trinôme $MN(t)^2$.
---
