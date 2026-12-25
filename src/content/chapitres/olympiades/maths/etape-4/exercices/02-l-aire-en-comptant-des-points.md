---
titre: L’aire en comptant des points
type: olympiade
theme: Géométrie
difficulte: Difficile
duree_estimee: 40
ordre: 2
enonce: |
  Dans un repère orthonormé, un **point entier** est un point dont les deux coordonnées sont des entiers. On considère un polygone dont les sommets sont des points entiers. On note :

  - $\mathcal{A}$ son aire ;
  - $I$ le nombre de points entiers strictement à l’intérieur ;
  - $B$ le nombre de points entiers sur le bord, sommets compris.

  La **formule de Pick** affirme que $\mathcal{A} = I + \dfrac{B}{2} - 1$. On veut la comprendre.

  1. Vérifier la formule pour le rectangle de sommets $(0\,;\,0)$, $(4\,;\,0)$, $(4\,;\,3)$ et $(0\,;\,3)$.
  2. La démontrer pour tout rectangle de côtés parallèles aux axes, de longueurs entières $a$ et $b$.
  3. On colle deux polygones le long d’un côté commun entier, pour former un seul polygone. Montrer que, si la formule est vraie pour les deux morceaux, elle est vraie pour le polygone obtenu.
  4. Soit $T$ le triangle de sommets $O(0\,;\,0)$, $P(7\,;\,2)$ et $Q(3\,;\,5)$. Calculer son aire. On admet la formule de Pick : combien de points entiers contient-il strictement à l’intérieur ?
indices:
  - |
    Piste générale : pour les questions 1 et 2, compte séparément les points intérieurs et les points du bord. Pour la question 3, appelle $k$ le nombre de points entiers du côté commun et regarde ce que ces points deviennent après le collage.
  - |
    Plus précis : après collage, les points du côté commun deviennent intérieurs, sauf les deux extrémités. Avant collage, ils étaient comptés deux fois sur les bords. Pour la question 4, place $T$ dans un rectangle de $7$ sur $5$ et retire trois triangles rectangles.
correction: |
  > **1. Démarche.** On calcule l’aire, puis on compte les points.

  **Étape 1 : l’aire.** $\mathcal{A} = 4 \times 3 = 12$.

  **Étape 2 : l’intérieur.** L’abscisse vaut $1$, $2$ ou $3$ et l’ordonnée vaut $1$ ou $2$ : $I = 3 \times 2 = 6$.

  **Étape 3 : le bord.** Le périmètre mesure $14$ et il y a un point entier à chaque unité : $B = 14$.

  **Conclusion.** $I + \dfrac{B}{2} - 1 = 6 + 7 - 1 = 12$ : la formule est vérifiée.

  > **2. Démarche.** On refait le même comptage avec $a$ et $b$, puis on développe.

  **Étape 1 : compter.** À l’intérieur, il y a $a - 1$ abscisses et $b - 1$ ordonnées possibles : $I = (a - 1)(b - 1)$. Sur le bord, $B = 2(a + b)$.

  **Étape 2 : calculer.**

  $$
  \begin{aligned}
  & I + \frac{B}{2} - 1 \\
  =\ & (a - 1)(b - 1) + a + b - 1 \\
  =\ & ab - a - b + 1 + a + b - 1 \\
  =\ & ab
  \end{aligned}
  $$

  **Conclusion.** On retrouve l’aire $ab$ : la formule est vraie pour ces rectangles.

  > **3. Démarche.** On note $I_1$, $B_1$ et $I_2$, $B_2$ les nombres de points des deux morceaux, et $k$ le nombre de points entiers du côté commun, extrémités comprises. On exprime $I$ et $B$ du grand polygone.

  **Étape 1 : l’intérieur.** Les points du côté commun deviennent intérieurs, sauf les deux extrémités, qui restent sur le bord :

  $$
  I = I_1 + I_2 + (k - 2).
  $$

  **Étape 2 : le bord.** Dans $B_1 + B_2$, les $k$ points du côté commun sont comptés deux fois. On les retire tous, puis on rajoute les deux extrémités :

  $$
  B = B_1 + B_2 - 2k + 2.
  $$

  **Étape 3 : la formule.**

  $$
  \begin{aligned}
  & I + \frac{B}{2} - 1 \\
  =\ & I_1 + I_2 + k - 2 \\
  & + \frac{B_1 + B_2}{2} - k + 1 - 1 \\
  =\ & \left(I_1 + \frac{B_1}{2} - 1\right) \\
  & + \left(I_2 + \frac{B_2}{2} - 1\right)
  \end{aligned}
  $$

  **Conclusion.** On obtient la somme des aires des deux morceaux, c’est-à-dire l’aire du polygone entier. La formule reste donc vraie après collage.

  > **4. Démarche.** On calcule l’aire en découpant un rectangle, on compte les points du bord, puis on isole $I$ dans la formule.

  **Étape 1 : l’aire.** Le triangle est dans le rectangle de sommets $(0\,;\,0)$, $(7\,;\,0)$, $(7\,;\,5)$ et $(0\,;\,5)$, d’aire $35$. On retire trois triangles rectangles :

  - sous $[OP]$ : $\dfrac{7 \times 2}{2} = 7$ ;
  - à gauche de $[OQ]$ : $\dfrac{3 \times 5}{2} = 7{,}5$ ;
  - au-dessus de $[PQ]$ : $\dfrac{4 \times 3}{2} = 6$.

  Donc $\mathcal{A} = 35 - 7 - 7{,}5 - 6 = 14{,}5$.

  **Étape 2 : le bord.** De $O$ à $P$, on avance de $7$ en abscisse et de $2$ en ordonnée. Comme $7$ et $2$ n’ont pas de diviseur commun autre que $1$, il n’y a pas de point entier entre $O$ et $P$. De même pour $3$ et $5$ sur $[OQ]$, et pour $4$ et $3$ sur $[PQ]$. Donc $B = 3$.

  **Étape 3 : l’intérieur.**

  $$
  \begin{aligned}
  I &= \mathcal{A} - \frac{B}{2} + 1 \\
  &= 14{,}5 - 1{,}5 + 1 \\
  &= 14
  \end{aligned}
  $$

  **Conclusion.** Le triangle $T$ contient $14$ points entiers strictement à l’intérieur.

  **À retenir.** Pour démontrer une formule sur des figures compliquées, on la prouve sur des figures simples, puis on montre qu’elle **résiste au collage**. Compter les points partagés avec soin est la clé.
---
