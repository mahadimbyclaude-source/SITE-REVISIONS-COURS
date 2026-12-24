---
titre: Calcul vectoriel dans un cube
type: application
notion: Vecteurs de l’espace
difficulte: Facile
ordre: 1

enonce: |
  $ABCDEFGH$ est un cube : $ABCD$ est la face du bas, $EFGH$ celle du haut, et $E$, $F$, $G$, $H$ sont respectivement au-dessus de $A$, $B$, $C$, $D$.

  1. Écrire chaque somme sous la forme d’un seul vecteur dont les extrémités sont des sommets du cube.
     1. $\overrightarrow{AB} + \overrightarrow{FG}$
     2. $\overrightarrow{AE} + \overrightarrow{HG}$
     3. $\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$
     4. $\overrightarrow{EH} - \overrightarrow{CG}$
     5. $\overrightarrow{GH} + \overrightarrow{CB} + \overrightarrow{EA}$
  2. Soit $I$ le milieu de l’arête $[FG]$. Exprimer $\overrightarrow{AI}$ en fonction de $\overrightarrow{AB}$, $\overrightarrow{AD}$ et $\overrightarrow{AE}$.
  3. Montrer que $\overrightarrow{AC} + \overrightarrow{AF} + \overrightarrow{AH} = 2\,\overrightarrow{AG}$.

indices:
  - |
    Repère les vecteurs égaux grâce aux faces, qui sont des carrés : par exemple $\overrightarrow{FG} = \overrightarrow{BC} = \overrightarrow{AD}$ et $\overrightarrow{HG} = \overrightarrow{EF} = \overrightarrow{AB}$. Remplace un vecteur par un vecteur égal pour pouvoir appliquer la relation de Chasles.
  - |
    $\overrightarrow{EH} - \overrightarrow{CG} = \overrightarrow{EH} + \overrightarrow{GC}$, et $\overrightarrow{GC} = \overrightarrow{HD}$. Pour la question 2, va de $A$ à $I$ en suivant des arêtes : $A \to B \to F \to I$.

correction: |
  > **1. Démarche.** Pour additionner deux vecteurs avec la relation de Chasles, il faut que l’extrémité du premier soit l’origine du second. On remplace donc un vecteur par un vecteur égal (lu sur une face carrée) qui « s’enchaîne » avec l’autre.

  **1.a.** Dans la face $BCGF$, $\overrightarrow{FG} = \overrightarrow{BC}$. Donc :

  $$
  \overrightarrow{AB} + \overrightarrow{FG} = \overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}.
  $$

  **1.b.** Dans la face $EFGH$, $\overrightarrow{HG} = \overrightarrow{EF}$. Donc :

  $$
  \overrightarrow{AE} + \overrightarrow{HG} = \overrightarrow{AE} + \overrightarrow{EF} = \overrightarrow{AF}.
  $$

  **1.c.** On remplace $\overrightarrow{AD}$ par $\overrightarrow{BC}$, et $\overrightarrow{AE}$ par $\overrightarrow{CG}$ :

  $$
  \begin{aligned}
  \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE} &= \overrightarrow{AB} + \overrightarrow{BC} + \overrightarrow{CG} \\
  &= \overrightarrow{AC} + \overrightarrow{CG} \\
  &= \overrightarrow{AG}.
  \end{aligned}
  $$

  **1.d.** Soustraire un vecteur revient à ajouter son opposé, et $-\overrightarrow{CG} = \overrightarrow{GC} = \overrightarrow{HD}$. Donc :

  $$
  \overrightarrow{EH} - \overrightarrow{CG} = \overrightarrow{EH} + \overrightarrow{HD} = \overrightarrow{ED}.
  $$

  **1.e.** $\overrightarrow{GH} = -\overrightarrow{AB}$, $\overrightarrow{CB} = -\overrightarrow{AD}$ et $\overrightarrow{EA} = -\overrightarrow{AE}$. D’après la question 1.c :

  $$
  \begin{aligned}
  \overrightarrow{GH} + \overrightarrow{CB} + \overrightarrow{EA} &= -\left(\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}\right) \\
  &= -\overrightarrow{AG} \\
  &= \overrightarrow{GA}.
  \end{aligned}
  $$

  > **2. Démarche.** On décompose $\overrightarrow{AI}$ avec la relation de Chasles en suivant un chemin d’arêtes, puis on remplace chaque morceau par un multiple de $\overrightarrow{AB}$, $\overrightarrow{AD}$ ou $\overrightarrow{AE}$.

  **Étape 1 : chemin d’arêtes.** On va de $A$ à $B$, de $B$ à $F$, puis de $F$ à $I$ :

  $$
  \overrightarrow{AI} = \overrightarrow{AB} + \overrightarrow{BF} + \overrightarrow{FI}.
  $$

  **Étape 2 : remplacement.** $\overrightarrow{BF} = \overrightarrow{AE}$. De plus, $I$ est le milieu de $[FG]$, donc $\overrightarrow{FI} = \dfrac{1}{2}\overrightarrow{FG} = \dfrac{1}{2}\overrightarrow{AD}$.

  **Conclusion.** $\overrightarrow{AI} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AD} + \overrightarrow{AE}$.

  > **3. Démarche.** On exprime chaque vecteur du membre de gauche en fonction des trois arêtes issues de $A$ (ce sont des diagonales de faces), puis on additionne.

  **Étape 1 : diagonales des faces.** Avec la règle du parallélogramme dans les faces $ABCD$, $ABFE$ et $ADHE$ :

  $$
  \begin{aligned}
  \overrightarrow{AC} &= \overrightarrow{AB} + \overrightarrow{AD} \\
  \overrightarrow{AF} &= \overrightarrow{AB} + \overrightarrow{AE} \\
  \overrightarrow{AH} &= \overrightarrow{AD} + \overrightarrow{AE}
  \end{aligned}
  $$

  **Étape 2 : somme.** Chaque arête apparaît deux fois :

  $$
  \begin{aligned}
  \overrightarrow{AC} + \overrightarrow{AF} + \overrightarrow{AH} &= 2\overrightarrow{AB} + 2\overrightarrow{AD} + 2\overrightarrow{AE} \\
  &= 2\left(\overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}\right) \\
  &= 2\,\overrightarrow{AG}.
  \end{aligned}
  $$

  La dernière ligne vient de la question 1.c.

  **À retenir.** Dans l’espace, la relation de Chasles et la règle du parallélogramme s’utilisent comme dans le plan. Dans un cube, tout vecteur s’exprime avec les trois arêtes issues d’un même sommet : $\overrightarrow{AG} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AE}$.
---
