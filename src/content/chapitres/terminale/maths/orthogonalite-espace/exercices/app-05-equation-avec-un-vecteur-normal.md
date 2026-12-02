---
titre: Équation d’un plan avec un vecteur normal
type: application
notion: Équation cartésienne d’un plan
difficulte: Facile
ordre: 5

enonce: |
  L’espace est muni d’un repère orthonormé.

  1. Déterminer une équation cartésienne du plan $\mathcal{P}$ passant par $A(2\,;\,-1\,;\,1)$ et de vecteur normal $\vec{n}(1\,;\,3\,;\,-2)$.
  2. Les points $B(1\,;\,0\,;\,2)$ et $C(1\,;\,1\,;\,1)$ appartiennent-ils à $\mathcal{P}$ ?
  3. Donner un vecteur normal et deux points du plan $\mathcal{Q}$ d’équation $4x - z + 7 = 0$.
  4. Déterminer une équation du plan parallèle à $\mathcal{P}$ passant par l’origine $O$.
  5. Déterminer une équation du plan passant par $M(1\,;\,1\,;\,1)$ et orthogonal à la droite $d$ de vecteur directeur $\vec{u}(2\,;\,0\,;\,-1)$.

indices:
  - |
    Un plan de vecteur normal $\vec{n}(a\,;\,b\,;\,c)$ a une équation $ax + by + cz + d = 0$. Pour trouver $d$, on écrit que les coordonnées de $A$ vérifient l’équation.
  - |
    Un point appartient au plan si ses coordonnées vérifient l’équation. Deux plans parallèles ont le même vecteur normal. Un plan orthogonal à une droite a pour vecteur normal un vecteur directeur de cette droite.

correction: |
  > **1. Démarche.** Les coefficients de $x$, $y$, $z$ sont les coordonnées du vecteur normal ; le point $A$ donne $d$.

  $\mathcal{P}$ a une équation de la forme $x + 3y - 2z + d = 0$. Comme $A \in \mathcal{P}$ : $2 - 3 - 2 + d = 0$, donc $d = 3$. Une équation de $\mathcal{P}$ est $x + 3y - 2z + 3 = 0$.

  > **2. Démarche.** On remplace les coordonnées dans l’équation.

  - $B$ : $1 + 0 - 4 + 3 = 0$, donc $B \in \mathcal{P}$.
  - $C$ : $1 + 3 - 2 + 3 = 5 \neq 0$, donc $C \notin \mathcal{P}$.

  > **3. Démarche.** On lit les coefficients (le coefficient de $y$ est nul), puis on choisit des valeurs pour trouver des points.

  Un vecteur normal est $\vec{n}'(4\,;\,0\,;\,-1)$. Avec $x = 0$, on obtient $z = 7$, et $y$ est quelconque : par exemple $(0\,;\,0\,;\,7)$ et $(0\,;\,5\,;\,7)$ sont dans $\mathcal{Q}$.

  > **4. Démarche.** Un plan parallèle à $\mathcal{P}$ a le même vecteur normal : seule la constante change.

  Le plan cherché a une équation $x + 3y - 2z + d' = 0$ ; il passe par $O$, donc $d' = 0$. Équation : $x + 3y - 2z = 0$.

  > **5. Démarche.** Le vecteur directeur de la droite est orthogonal au plan : c’est un vecteur normal.

  Le plan a pour vecteur normal $\vec{u}(2\,;\,0\,;\,-1)$, donc une équation $2x - z + d = 0$. Avec $M$ : $2 - 1 + d = 0$, soit $d = -1$. Équation : $2x - z - 1 = 0$.

  **À retenir.** Dans un repère orthonormé, l’équation $ax + by + cz + d = 0$ se lit directement : $(a\,;\,b\,;\,c)$ est un vecteur normal. On trouve $d$ avec un point du plan. Plans parallèles : même vecteur normal ; plan orthogonal à une droite : son vecteur directeur est normal.
---
