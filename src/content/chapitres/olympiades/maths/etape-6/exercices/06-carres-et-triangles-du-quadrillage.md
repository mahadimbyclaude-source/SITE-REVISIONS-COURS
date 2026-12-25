---
titre: Carrés et triangles du quadrillage
type: olympiade
theme: Géométrie
difficulte: Très difficile
duree_estimee: 60
ordre: 6
enonce: |
  Soit $n \geq 1$. Dans un repère orthonormé, on considère les points à coordonnées entières $(x\,;\,y)$ avec $0 \leq x \leq n$ et $0 \leq y \leq n$. On cherche combien de carrés ont leurs quatre sommets parmi ces points. Un carré est **droit** si ses côtés sont parallèles aux axes, et **penché** sinon.

  1. Pour $n = 2$, montrer qu’il y a $6$ carrés en tout.
  2. Soit $k$ un entier entre $1$ et $n$. Montrer qu’il y a $(n + 1 - k)^2$ carrés droits de côté $k$.
  3. On fixe un carré droit de côté $k$. Montrer qu’il y a exactement $k$ carrés (droits ou penchés) qui ont un sommet sur chacun de ses côtés, en le comptant lui-même. Expliquer pourquoi chaque carré penché est obtenu ainsi une seule fois.
  4. On admet que $1^2 + 2^2 + \cdots + n^2 = \dfrac{n(n + 1)(2n + 1)}{6}$ et que $1^3 + 2^3 + \cdots + n^3 = \dfrac{n^2(n + 1)^2}{4}$. Montrer que le nombre total de carrés est $\dfrac{n(n + 1)^2(n + 2)}{12}$. Le calculer pour $n = 10$.
  5. On rappelle la formule de Pick (étape 4) : l’aire d’un polygone à sommets entiers vaut $I + \dfrac{B}{2} - 1$, où $I$ et $B$ sont des entiers. On admet que $\sqrt{3}$ ne peut pas s’écrire comme le quotient de deux entiers. Montrer qu’il n’existe **aucun** triangle équilatéral dont les trois sommets sont à coordonnées entières.
indices:
  - |
    Piste générale : pour la question 3, dessine un carré droit de côté $4$, et place sur chaque côté un point à la même distance $j$ du sommet, en tournant toujours dans le même sens. Pour la question 5, calcule l’aire d’un triangle équilatéral de deux façons.
  - |
    Plus précis : pour la question 4, le total est la somme des $k(n + 1 - k)^2$. Pose $j = n + 1 - k$ : tu obtiens la somme des $(n + 1 - j)j^2$. Pour la question 5, si le côté est $c$, que peut-on dire de $c^2$ quand les sommets sont entiers ?
correction: |
  > **1. Démarche.** On compte séparément les carrés droits et les carrés penchés.

  - Carrés droits de côté $1$ : $4$.
  - Carré droit de côté $2$ : $1$.
  - Carré penché : celui dont les sommets sont les milieux des côtés du grand carré, $(1\,;\,0)$, $(2\,;\,1)$, $(1\,;\,2)$ et $(0\,;\,1)$. Il y en a $1$.

  Il n’y a pas d’autre carré penché : on le vérifie sur les $9$ points, et la question 3 le confirmera.

  **Conclusion.** Il y a $4 + 1 + 1 = 6$ carrés.

  > **2. Démarche.** Un carré droit de côté $k$ est connu dès que l’on connaît son sommet en bas à gauche.

  Ce sommet a pour coordonnées $(x\,;\,y)$ avec $0 \leq x \leq n - k$ et $0 \leq y \leq n - k$, pour que le carré ne dépasse pas. Il y a $n - k + 1$ valeurs possibles pour $x$, et autant pour $y$.

  **Conclusion.** Il y a $(n + 1 - k)^2$ carrés droits de côté $k$.

  > **3. Démarche.** On place un point sur chaque côté du carré droit, puis on fait le chemin inverse : on part d’un carré penché et on retrouve le carré droit qui l’entoure.

  **Étape 1 : les carrés inscrits.** On tourne autour du carré droit. Sur chaque côté, on place le point situé à la distance $j$ du sommet que l’on vient de quitter, avec $j = 0$, $1$, …, $k - 1$. Les quatre triangles des coins sont rectangles, avec des côtés $j$ et $k - j$ : ils sont superposables. Les quatre côtés de la figure obtenue ont donc la même longueur, et ses angles sont droits, car les deux angles aigus d’un triangle rectangle ont une somme de $90^\circ$. C’est un carré.

  **Étape 2 : compter.** Il y a $k$ valeurs de $j$. Pour $j = 0$, on retrouve le carré droit lui-même. Les autres valeurs donnent $k - 1$ carrés penchés différents.

  **Étape 3 : il n’y en a pas d’autres.** Soit un carré inscrit, avec un sommet sur chaque côté. À chaque coin, il laisse un triangle rectangle dont l’hypoténuse est un côté du carré. Ces triangles ont les mêmes angles et la même hypoténuse : ils sont superposables. Les sommets sont donc tous à la même distance $j$ du coin précédent.

  **Étape 4 : chaque carré penché est compté une seule fois.** Un carré penché a un sommet le plus à gauche, un le plus bas, un le plus à droite et un le plus haut. Les parallèles aux axes passant par ces sommets forment un carré droit, qui est le **seul** carré droit ayant un sommet du carré penché sur chacun de ses côtés. Il reste dans le quadrillage.

  **Conclusion.** Chaque carré droit de côté $k$ donne exactement $k$ carrés, et chaque carré du quadrillage est obtenu une seule fois.

  > **4. Démarche.** On multiplie le nombre de carrés droits de côté $k$ par $k$, puis on additionne. Un changement de lettre ramène aux sommes admises.

  **Étape 1 : la somme.** Pour chaque $k$, il y a $k(n + 1 - k)^2$ carrés. On pose $j = n + 1 - k$ : quand $k$ va de $1$ à $n$, $j$ va de $n$ à $1$. On additionne donc les nombres $(n + 1 - j)j^2$ :

  $$
  (n + 1 - j)j^2 = (n + 1)j^2 - j^3
  $$

  **Étape 2 : utiliser les formules admises.** Le total $C_n$ vaut

  $$
  \begin{aligned}
  C_n = {}& (n + 1) \times \frac{n(n + 1)(2n + 1)}{6} \\
  & - \frac{n^2(n + 1)^2}{4}.
  \end{aligned}
  $$

  **Étape 3 : factoriser.** On met $\dfrac{n(n + 1)^2}{12}$ en facteur :

  $$
  \begin{aligned}
  C_n &= \frac{n(n + 1)^2}{12}\left(2(2n + 1) - 3n\right) \\
  &= \frac{n(n + 1)^2(n + 2)}{12}
  \end{aligned}
  $$

  **Étape 4 : pour $n = 10$.** $\dfrac{10 \times 121 \times 12}{12} = 1\,210$.

  **Conclusion.** Le nombre total de carrés est $\dfrac{n(n + 1)^2(n + 2)}{12}$. Pour $n = 2$, on retrouve $\dfrac{2 \times 9 \times 4}{12} = 6$, et pour $n = 10$ il y a $1\,210$ carrés.

  > **5. Démarche.** On raisonne par l’absurde. On suppose qu’un tel triangle existe, et on calcule son aire de deux façons.

  **Étape 1 : l’aire avec la formule de Pick.** L’aire vaut $I + \dfrac{B}{2} - 1$. En multipliant par $2$, on obtient un entier : l’aire est le quotient de deux entiers.

  **Étape 2 : le carré du côté est un entier.** Soit $c$ le côté. Entre deux sommets, on se déplace de $u$ en abscisse et de $v$ en ordonnée, avec $u$ et $v$ entiers. D’après le théorème de Pythagore, $c^2 = u^2 + v^2$ : c’est un entier non nul.

  **Étape 3 : l’aire avec la hauteur.** La hauteur d’un triangle équilatéral de côté $c$ vaut $\dfrac{c\sqrt{3}}{2}$. L’aire vaut donc $\dfrac{c^2\sqrt{3}}{4}$.

  **Étape 4 : la contradiction.** En notant $\mathcal{A}$ l’aire :

  $$
  \sqrt{3} = \frac{4\mathcal{A}}{c^2} = \frac{2 \times (2\mathcal{A})}{c^2}
  $$

  Or $2\mathcal{A}$ et $c^2$ sont des entiers : $\sqrt{3}$ serait le quotient de deux entiers. C’est impossible.

  **Conclusion.** Aucun triangle équilatéral n’a ses trois sommets à coordonnées entières.

  **À retenir.** Pour compter des objets compliqués, on associe à chacun un objet **simple** (ici, le carré droit qui l’entoure). Et pour prouver qu’une figure n’existe pas, on calcule la même quantité de deux façons incompatibles.
---
