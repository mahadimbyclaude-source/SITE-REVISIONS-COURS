---
titre: Les tétraèdres aux arêtes opposées orthogonales
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - orthogonalite-espace
  - Produit scalaire (Première)
ordre: 3
enonce: |
  Dans un tétraèdre $ABCD$, deux arêtes sont **opposées** si elles n’ont pas de sommet commun : $[AB]$ et $[CD]$, $[AC]$ et $[BD]$, $[AD]$ et $[BC]$. Le tétraèdre est dit **orthocentrique** si ses arêtes opposées sont deux à deux orthogonales.

  **Partie A. Deux conditions suffisent**

  1. Montrer que, pour quatre points quelconques $A$, $B$, $C$, $D$ de l’espace :
     $$
     \overrightarrow{AB} \cdot \overrightarrow{CD} + \overrightarrow{AC} \cdot \overrightarrow{DB} + \overrightarrow{AD} \cdot \overrightarrow{BC} = 0.
     $$
     On pourra tout exprimer à l’aide de $\vec{b} = \overrightarrow{AB}$, $\vec{c} = \overrightarrow{AC}$ et $\vec{d} = \overrightarrow{AD}$.
  2. En déduire que si $(AB) \perp (CD)$ et $(AC) \perp (BD)$, alors $(AD) \perp (BC)$.

  **Partie B. Une caractérisation par les longueurs**

  3. Montrer que $AC^2 + BD^2 - AD^2 - BC^2 = 2\,\overrightarrow{AB} \cdot \overrightarrow{DC}$.
  4. En déduire que $(AB) \perp (CD)$ si et seulement si $AC^2 + BD^2 = AD^2 + BC^2$, puis qu’un tétraèdre est orthocentrique si et seulement si
     $$
     AB^2 + CD^2 = AC^2 + BD^2 = AD^2 + BC^2.
     $$
  5. Un tétraèdre régulier (six arêtes de même longueur) est-il orthocentrique ? Et un tétraèdre trirectangle $OABC$, où $[OA]$, $[OB]$, $[OC]$ sont deux à deux orthogonales ?

  **Partie C. Un exemple**

  Dans un repère orthonormé, on considère $A(0\,;\,0\,;\,0)$, $B(4\,;\,0\,;\,0)$, $C(1\,;\,3\,;\,0)$ et $D(1\,;\,1\,;\,4)$.

  6. Montrer que le tétraèdre $ABCD$ est orthocentrique, de deux façons : avec des produits scalaires, puis avec la question 4.
  7. Le plan $(ABC)$ a pour équation $z = 0$. Déterminer le projeté orthogonal $H$ de $D$ sur ce plan.
  8. Déterminer l’orthocentre du triangle $ABC$, c’est-à-dire le point d’intersection de ses hauteurs. Que remarque-t-on ?
  9. Démontrer ce résultat en général : si $ABCD$ est orthocentrique et si $H$ est le projeté orthogonal de $D$ sur le plan $(ABC)$, montrer que $\overrightarrow{AH} \cdot \overrightarrow{BC} = 0$ et $\overrightarrow{BH} \cdot \overrightarrow{CA} = 0$, et conclure.
indices:
  - |
    Piste générale : $\overrightarrow{CD} = \vec{d} - \vec{c}$, $\overrightarrow{DB} = \vec{b} - \vec{d}$, $\overrightarrow{BC} = \vec{c} - \vec{b}$ ; développe les trois produits scalaires et additionne. Pour la partie B, écris chaque longueur au carré comme le carré scalaire d’un vecteur exprimé avec $\vec{b}$, $\vec{c}$, $\vec{d}$.
  - |
    Plus précis : $BD^2 = \|\vec{d} - \vec{b}\|^2 = \|\vec{d}\|^2 - 2\,\vec{b} \cdot \vec{d} + \|\vec{b}\|^2$. En 9, écris $\overrightarrow{AH} = \overrightarrow{AD} + \overrightarrow{DH}$ : $\overrightarrow{DH}$ est orthogonal au plan $(ABC)$, donc à $\overrightarrow{BC}$, et $\overrightarrow{AD} \perp \overrightarrow{BC}$ car le tétraèdre est orthocentrique.
correction: |
  > **1. Démarche.** On exprime tout avec $\vec{b}$, $\vec{c}$, $\vec{d}$ et on développe : les termes s’annulent deux à deux.

  **Étape 1 : développer les trois produits scalaires.**

  $$
  \begin{aligned}
  \overrightarrow{AB} \cdot \overrightarrow{CD} &= \vec{b} \cdot \left(\vec{d} - \vec{c}\right) \\
  &= \vec{b} \cdot \vec{d} - \vec{b} \cdot \vec{c}, \\
  \overrightarrow{AC} \cdot \overrightarrow{DB} &= \vec{c} \cdot \left(\vec{b} - \vec{d}\right) \\
  &= \vec{b} \cdot \vec{c} - \vec{c} \cdot \vec{d}, \\
  \overrightarrow{AD} \cdot \overrightarrow{BC} &= \vec{d} \cdot \left(\vec{c} - \vec{b}\right) \\
  &= \vec{c} \cdot \vec{d} - \vec{b} \cdot \vec{d}.
  \end{aligned}
  $$

  **Conclusion.** La somme est nulle. Cette relation est vraie pour quatre points quelconques, coplanaires ou non.

  > **2. Démarche.** Deux des trois produits scalaires sont nuls, donc le troisième aussi.

  Si $(AB) \perp (CD)$ et $(AC) \perp (BD)$, alors $\overrightarrow{AB} \cdot \overrightarrow{CD} = 0$ et $\overrightarrow{AC} \cdot \overrightarrow{DB} = 0$. D’après la question 1, $\overrightarrow{AD} \cdot \overrightarrow{BC} = 0$ : $(AD) \perp (BC)$. Il suffit donc de vérifier deux paires d’arêtes opposées.

  > **3. Démarche.** Chaque longueur au carré est le carré scalaire d’un vecteur exprimé avec $\vec{b}$, $\vec{c}$, $\vec{d}$ ; on développe.

  **Étape 1 : les carrés des longueurs.**

  - $AC^2 = \|\vec{c}\|^2$ et $AD^2 = \|\vec{d}\|^2$ ;
  - $BD^2 = \|\vec{d} - \vec{b}\|^2 = \|\vec{d}\|^2 - 2\,\vec{b} \cdot \vec{d} + \|\vec{b}\|^2$ ;
  - $BC^2 = \|\vec{c} - \vec{b}\|^2 = \|\vec{c}\|^2 - 2\,\vec{b} \cdot \vec{c} + \|\vec{b}\|^2$.

  **Étape 2 : calculer l’expression.** Les carrés des normes s’éliminent :

  $$
  \begin{aligned}
  & AC^2 + BD^2 - AD^2 - BC^2 \\
  =\ & -2\,\vec{b} \cdot \vec{d} + 2\,\vec{b} \cdot \vec{c} \\
  =\ & 2\,\vec{b} \cdot \left(\vec{c} - \vec{d}\right) \\
  =\ & 2\,\overrightarrow{AB} \cdot \overrightarrow{DC}.
  \end{aligned}
  $$

  > **4. Démarche.** La question 3 donne la première équivalence ; on l’applique ensuite aux trois paires d’arêtes opposées, en échangeant le rôle des sommets.

  **Étape 1 : première équivalence.** D’après la question 3 :

  $$
  \begin{aligned}
  & (AB) \perp (CD) \\
  \iff\ & \overrightarrow{AB} \cdot \overrightarrow{DC} = 0 \\
  \iff\ & AC^2 + BD^2 = AD^2 + BC^2.
  \end{aligned}
  $$

  **Étape 2 : deuxième équivalence.** On échange les rôles de $B$ et $C$ :

  $$
  \begin{aligned}
  & (AC) \perp (BD) \\
  \iff\ & AB^2 + CD^2 = AD^2 + BC^2.
  \end{aligned}
  $$

  **Étape 3 : sens direct.** Si le tétraèdre est orthocentrique, les deux orthogonalités sont vraies. Donc $AC^2 + BD^2$ et $AB^2 + CD^2$ sont tous les deux égaux à $AD^2 + BC^2$ : les trois sommes sont égales.

  **Étape 4 : réciproque.** Si les trois sommes sont égales, les étapes 1 et 2 donnent $(AB) \perp (CD)$ et $(AC) \perp (BD)$. D’après la question 2, on a alors aussi $(AD) \perp (BC)$ : le tétraèdre est orthocentrique.

  **Conclusion.** Un tétraèdre est orthocentrique si et seulement si

  $$
  \begin{aligned}
  AB^2 + CD^2 &= AC^2 + BD^2 \\
  &= AD^2 + BC^2.
  \end{aligned}
  $$

  > **5. Démarche.** On teste la condition de la question 4.

  Dans un tétraèdre régulier d’arête $\ell$, les trois sommes valent $2\ell^2$ : il est orthocentrique.

  Pour un tétraèdre trirectangle $OABC$ avec $OA = a$, $OB = b$, $OC = c$ : par le théorème de Pythagore dans les faces rectangles, $AB^2 = a^2 + b^2$, $BC^2 = b^2 + c^2$, $CA^2 = c^2 + a^2$. Les trois sommes $OA^2 + BC^2$, $OB^2 + CA^2$ et $OC^2 + AB^2$ valent toutes $a^2 + b^2 + c^2$ : il est orthocentrique.

  > **6. Démarche.** Calcul de deux produits scalaires (la question 2 donne le troisième), puis des trois sommes de carrés.

  **Étape 1 : première paire d’arêtes.** $\overrightarrow{AB}(4\,;\,0\,;\,0)$ et $\overrightarrow{CD}(0\,;\,-2\,;\,4)$ :

  $$
  \begin{aligned}
  \overrightarrow{AB} \cdot \overrightarrow{CD} &= 4 \times 0 + 0 \times (-2) + 0 \times 4 \\
  &= 0.
  \end{aligned}
  $$

  **Étape 2 : deuxième paire.** $\overrightarrow{AC}(1\,;\,3\,;\,0)$ et $\overrightarrow{BD}(-3\,;\,1\,;\,4)$ :

  $$
  \begin{aligned}
  \overrightarrow{AC} \cdot \overrightarrow{BD} &= 1 \times (-3) + 3 \times 1 + 0 \times 4 \\
  &= 0.
  \end{aligned}
  $$

  **Étape 3 : troisième paire.** D’après la question 2, $(AD) \perp (BC)$. On le vérifie avec $\overrightarrow{AD}(1\,;\,1\,;\,4)$ et $\overrightarrow{BC}(-3\,;\,3\,;\,0)$ :

  $$
  \overrightarrow{AD} \cdot \overrightarrow{BC} = -3 + 3 + 0 = 0.
  $$

  **Étape 4 : les longueurs.**

  - $AB^2 + CD^2 = 16 + 20 = 36$ ;
  - $AC^2 + BD^2 = 10 + 26 = 36$ ;
  - $AD^2 + BC^2 = 18 + 18 = 36$.

  **Conclusion.** Le tétraèdre est orthocentrique, et les trois sommes de carrés sont bien égales, comme le prévoit la question 4.

  > **7. Démarche.** Le plan $z = 0$ a pour vecteur normal $\vec{k}$ ; le projeté de $D$ s’obtient en annulant sa cote.

  La droite passant par $D$ et orthogonale au plan $z = 0$ est dirigée par $(0\,;\,0\,;\,1)$ : ses points sont $(1\,;\,1\,;\,4 + t)$. Elle coupe le plan pour $t = -4$ : $H(1\,;\,1\,;\,0)$.

  > **8. Démarche.** Dans le plan $z = 0$, on écrit deux hauteurs du triangle et on cherche leur intersection.

  **Étape 1 : équations de deux hauteurs.**

  - La hauteur issue de $C$ est perpendiculaire à $(AB)$, qui est l’axe des abscisses : c’est la droite $x = 1$ (dans le plan $z = 0$).
  - La hauteur issue de $A$ est perpendiculaire à $\overrightarrow{BC}(-3\,;\,3\,;\,0)$ : un point $M(x\,;\,y\,;\,0)$ y appartient si et seulement si $\overrightarrow{AM} \cdot \overrightarrow{BC} = -3x + 3y = 0$, soit $y = x$.

  **Étape 2 : intersection.** Un point $M(x\,;\,y\,;\,0)$ est sur les deux hauteurs si et seulement si

  $$
  \begin{cases} x = 1 \\ y = x \end{cases}
  \iff
  \begin{cases} x = 1 \\ y = 1 \end{cases}
  $$

  **Conclusion.** Leur intersection est donc le point $(1\,;\,1\,;\,0)$ : l’orthocentre du triangle $ABC$ est $H$. Le pied de la hauteur issue de $D$ est l’orthocentre de la face opposée.

  > **9. Démarche.** On décompose $\overrightarrow{AH} = \overrightarrow{AD} + \overrightarrow{DH}$ : le premier vecteur est orthogonal à $\overrightarrow{BC}$ par hypothèse, le second parce qu’il est normal au plan $(ABC)$.

  **Étape 1 : deux produits scalaires nuls.** $\overrightarrow{DH}$ est orthogonal au plan $(ABC)$, donc à tout vecteur de ce plan, en particulier à $\overrightarrow{BC}$ et à $\overrightarrow{CA}$. Le tétraèdre étant orthocentrique, $\overrightarrow{AD} \cdot \overrightarrow{BC} = 0$ et $\overrightarrow{BD} \cdot \overrightarrow{CA} = 0$. Donc :

  $$
  \overrightarrow{AH} \cdot \overrightarrow{BC} = \overrightarrow{AD} \cdot \overrightarrow{BC} + \overrightarrow{DH} \cdot \overrightarrow{BC} = 0,
  $$

  $$
  \overrightarrow{BH} \cdot \overrightarrow{CA} = \overrightarrow{BD} \cdot \overrightarrow{CA} + \overrightarrow{DH} \cdot \overrightarrow{CA} = 0.
  $$

  **Conclusion.** $H$ est dans le plan $(ABC)$, sur la hauteur issue de $A$ et sur la hauteur issue de $B$ du triangle $ABC$ (si $H = A$, il est évidemment sur la hauteur issue de $A$ ; de même pour $B$). C’est donc l’orthocentre de $ABC$.

  **À retenir.** Pour démontrer une relation entre des produits scalaires de l’espace, on exprime tous les vecteurs à partir d’un même point, par exemple $A$, puis on développe. Une longueur au carré est le carré scalaire d’un vecteur : c’est ce qui relie les orthogonalités aux longueurs.
---
