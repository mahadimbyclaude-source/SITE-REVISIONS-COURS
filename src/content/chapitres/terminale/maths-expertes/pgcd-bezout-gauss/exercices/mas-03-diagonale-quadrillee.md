---
titre: La diagonale d’un rectangle quadrillé
type: masochiste
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - pgcd-bezout-gauss
ordre: 3
enonce: |
  Soit $a$ et $b$ deux entiers naturels non nuls. On considère un rectangle de $a$ cases sur $b$ cases, découpé en $ab$ carrés de côté $1$. Dans un repère orthonormé, ses sommets sont $O(0\,;\,0)$, $(a\,;\,0)$, $(a\,;\,b)$ et $(0\,;\,b)$. On trace la diagonale $[OP]$, avec $P(a\,;\,b)$.

  **Question.** Combien de cases la diagonale traverse-t-elle, c’est-à-dire combien de cases ont leur intérieur coupé par $[OP]$ ?

  On note $d = \operatorname{PGCD}(a, b)$, et $a = da'$, $b = db'$.

  **Partie A. Les points entiers de la diagonale**

  1. Montrer qu’un point $M(x\,;\,y)$ avec $0 \leq x \leq a$ appartient à $[OP]$ si et seulement si $b'x = a'y$.
  2. En déduire, à l’aide du théorème de Gauss, que les points de $[OP]$ à coordonnées entières sont exactement les points $\left(ka'\,;\,kb'\right)$ pour $k = 0, 1, \ldots, d$. Combien y en a-t-il ?

  **Partie B. Le comptage**

  3. En parcourant la diagonale de $O$ vers $P$, on part de la case contenant le début du segment, puis on change de case à chaque fois que l’on traverse une droite verticale $x = i$ ($1 \leq i \leq a - 1$) ou horizontale $y = j$ ($1 \leq j \leq b - 1$). Combien de fois la diagonale traverse-t-elle une droite verticale du quadrillage ? une droite horizontale ? À quel moment traverse-t-elle une verticale et une horizontale en même temps, et combien de fois cela arrive-t-il ?
  4. En déduire que la diagonale traverse exactement $a + b - d$ cases.

  **Partie C. Applications**

  5. Combien de cases la diagonale d’un rectangle de $12$ cases sur $18$ traverse-t-elle ? Vérifier sur une figure que, dans un rectangle de $4$ sur $6$, elle en traverse $8$.
  6. Un écran a une définition de $1\,920 \times 1\,080$ pixels. Combien de pixels la diagonale de l’écran traverse-t-elle ?
  7. Pour quels rectangles la diagonale traverse-t-elle exactement $a + b - 1$ cases ? Et pour quels rectangles en traverse-t-elle exactement $\max(a, b)$ ?
indices:
  - |
    Piste générale : la droite $(OP)$ a pour équation $bx - ay = 0$, et on peut diviser par $d$. Pour la question 2, $b'$ divise $a'y$ et $\operatorname{PGCD}(a', b') = 1$.
  - |
    Plus précis : la diagonale traverse les $a - 1$ droites verticales intérieures et les $b - 1$ horizontales ; elle en traverse deux en même temps exactement aux points entiers strictement intérieurs au segment, qui sont au nombre de $d - 1$. Le nombre de changements de case est donc $(a - 1) + (b - 1) - (d - 1)$.
correction: |
  > **1. Démarche.** On écrit l’équation de la droite $(OP)$, et on simplifie par $d$.

  La droite $(OP)$ passe par l’origine et a pour vecteur directeur $(a\,;\,b)$ : $M(x\,;\,y)$ lui appartient si et seulement si $bx - ay = 0$, soit $d\left(b'x - a'y\right) = 0$, soit $b'x = a'y$. Avec $0 \leq x \leq a$, le point est sur le segment $[OP]$.

  > **2. Démarche.** Si $x$ et $y$ sont entiers, $a'$ divise $b'x$ et est premier avec $b'$ : le théorème de Gauss donne $a' \mid x$.

  **Étape 1 : forme des coordonnées.** Soit $M(x\,;\,y)$ un point de $[OP]$ à coordonnées entières. Il vérifie $b'x = a'y$, donc $a'$ divise $b'x$. Or $\operatorname{PGCD}(a', b') = 1$ : d’après le théorème de Gauss, $a'$ divise $x$. On écrit $x = ka'$, avec $k$ entier. Alors

  $$
  a'y = b'ka',
  \qquad\text{donc}\qquad
  y = kb'.
  $$

  **Étape 2 : valeurs de $k$.** Comme $M$ est sur le segment, $0 \leq x \leq a$, c’est-à-dire $0 \leq ka' \leq da'$, donc $0 \leq k \leq d$.

  **Étape 3 : réciproque.** Pour $0 \leq k \leq d$, le point $(ka'\,;\,kb')$ a des coordonnées entières, vérifie $b'x = a'y$ et $0 \leq x \leq a$ : il est sur $[OP]$.

  **Conclusion.** Les points à coordonnées entières de $[OP]$ sont les points $(ka'\,;\,kb')$, pour $k$ de $0$ à $d$. Il y en a $d + 1$, dont $d - 1$ strictement entre $O$ et $P$.

  > **3. Démarche.** On compte les traversées de verticales et d’horizontales, en repérant les traversées doubles, qui ont lieu aux points entiers intérieurs.

  **Étape 1 : compter les traversées.**

  - La diagonale va de $x = 0$ à $x = a$ de façon continue et croissante : elle traverse une fois chacune des $a - 1$ droites verticales $x = 1, \ldots, a - 1$.
  - De même, elle traverse une fois chacune des $b - 1$ droites horizontales.
  - Elle traverse une verticale et une horizontale en même temps exactement quand $x$ et $y$ sont entiers, c’est-à-dire en un point entier strictement intérieur au segment : d’après la question 2, cela arrive $d - 1$ fois.

  > **4. Démarche.** À chaque traversée (simple ou double), on entre dans une nouvelle case ; on ajoute la case de départ.

  Une traversée simple fait passer dans une case voisine ; une traversée double (en un coin) fait passer dans la case diagonalement opposée : dans les deux cas, on change de case une seule fois. Le nombre de traversées est

  $$
  (a - 1) + (b - 1) - (d - 1) = a + b - d - 1,
  $$

  car les $d - 1$ traversées doubles ont été comptées deux fois. En ajoutant la case de départ, la diagonale traverse $a + b - d$ cases.

  > **5. Démarche.** Application de la formule avec le PGCD.

  $\operatorname{PGCD}(12, 18) = 6$ : $12 + 18 - 6 = 24$ cases. Pour $4 \times 6$ : $\operatorname{PGCD}(4, 6) = 2$ et $4 + 6 - 2 = 8$. Sur la figure, la diagonale passe par le point $(2\,;\,3)$ et traverse $4$ cases dans chacun des deux rectangles $2 \times 3$.

  > **6. Démarche.** Même formule ; on calcule le PGCD par l’algorithme d’Euclide.

  $1\,920 = 1 \times 1\,080 + 840$, $1\,080 = 1 \times 840 + 240$, $840 = 3 \times 240 + 120$ et $240 = 2 \times 120$ : $\operatorname{PGCD}(1\,920, 1\,080) = 120$. La diagonale traverse $1\,920 + 1\,080 - 120 = 2\,880$ pixels.

  > **7. Démarche.** On traduit chaque condition sur $d$.

  D’après la question 4, la diagonale traverse $a + b - d$ cases, avec $d = \operatorname{PGCD}(a, b)$.

  **Étape 1 : $a + b - 1$ cases.**

  $$
  a + b - d = a + b - 1 \iff d = 1.
  $$

  La diagonale traverse $a + b - 1$ cases si et seulement si $a$ et $b$ sont premiers entre eux.

  **Étape 2 : $\max(a, b)$ cases.** On suppose $a \geq b$, donc $\max(a, b) = a$ :

  $$
  a + b - d = a \iff d = b.
  $$

  Or $\operatorname{PGCD}(a, b) = b$ signifie que $b$ divise $a$.

  **Conclusion.** La diagonale traverse $\max(a, b)$ cases si et seulement si l’un des deux nombres divise l’autre. Par exemple, la diagonale d’un carré $n \times n$ traverse $n$ cases.

  **À retenir.** Les points à coordonnées entières de la droite $bx = ay$ se décrivent avec le théorème de Gauss, après avoir divisé $a$ et $b$ par leur PGCD : ce sont les multiples de $(a'\,;\,b')$.
---
