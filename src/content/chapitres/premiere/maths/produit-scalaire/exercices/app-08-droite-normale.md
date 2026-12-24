---
titre: Équation d’une droite avec un vecteur normal
type: application
notion: Droites et vecteur normal
difficulte: Moyen
ordre: 8

enonce: |
  Le plan est muni d’un repère orthonormé.

  1. Déterminer une équation de la droite $d_1$ passant par $A(2\,;\,1)$ et de vecteur normal $\vec{n}(3\,;\,-2)$.
  2. Soit $d$ la droite d’équation $2x + y - 5 = 0$. Donner un vecteur normal puis un vecteur directeur de $d$.
  3. Déterminer une équation de la droite $d_2$ passant par $B(1\,;\,4)$ et perpendiculaire à $d$.

indices:
  - |
    Piste générale : $M(x\,;\,y)$ appartient à la droite si et seulement si $\overrightarrow{AM} \cdot \vec{n} = 0$.
  - |
    Plus précis : la droite $ax + by + c = 0$ a pour vecteur normal $(a\,;\,b)$ et pour vecteur directeur $(-b\,;\,a)$. Une droite perpendiculaire à $d$ a pour vecteur normal un vecteur directeur de $d$.

correction: |
  > **1. Démarche.** Un point $M(x\,;\,y)$ est sur $d_1$ si et seulement si $\overrightarrow{AM}$ est orthogonal au vecteur normal $\vec{n}$, c’est-à-dire si $\overrightarrow{AM} \cdot \vec{n} = 0$.

  **Étape 1 : vecteur $\overrightarrow{AM}$.** Ses coordonnées sont $(x - 2\,;\,y - 1)$.

  **Étape 2 : produit scalaire nul.**

  $$
  \begin{aligned}
  & \overrightarrow{AM} \cdot \vec{n} = 0 \\
  \iff\ & 3(x - 2) + (-2)(y - 1) = 0 \\
  \iff\ & 3x - 6 - 2y + 2 = 0 \\
  \iff\ & 3x - 2y - 4 = 0.
  \end{aligned}
  $$

  **Conclusion.** $d_1$ a pour équation $3x - 2y - 4 = 0$. *Vérification avec $A$ :* $3 \times 2 - 2 \times 1 - 4 = 0$.

  > **2. Démarche.** Pour une droite d’équation $ax + by + c = 0$, un vecteur normal est $(a\,;\,b)$ et un vecteur directeur est $(-b\,;\,a)$. On lit $a$ et $b$.

  Ici $a = 2$ et $b = 1$.

  **Conclusion.** Un vecteur normal de $d$ est $(2\,;\,1)$ et un vecteur directeur est $(-1\,;\,2)$.

  *Vérification :* leur produit scalaire est $2 \times (-1) + 1 \times 2 = 0$, donc ils sont bien orthogonaux.

  > **3. Démarche.** $d_2$ est perpendiculaire à $d$ : un vecteur **directeur** de $d$ est donc un vecteur **normal** à $d_2$.

  **Étape 1 : forme de l’équation.** Le vecteur $(-1\,;\,2)$ est normal à $d_2$, donc $d_2$ a une équation de la forme $-x + 2y + c = 0$.

  **Étape 2 : calcul de $c$.** $B(1\,;\,4)$ est sur $d_2$, donc ses coordonnées vérifient l’équation :

  $$
  \begin{aligned}
  & -1 + 2 \times 4 + c = 0 \\
  \iff\ & 7 + c = 0 \\
  \iff\ & c = -7.
  \end{aligned}
  $$

  **Conclusion.** $d_2$ a pour équation $-x + 2y - 7 = 0$, ou encore $x - 2y + 7 = 0$.

  **À retenir.** Les coefficients de $x$ et de $y$ dans une équation cartésienne donnent un vecteur **normal**. Une droite a une infinité d’équations : en multipliant par un nombre non nul, on obtient toujours la même droite.
---
