---
titre: Combien de vecteurs peuvent se tourner le dos ?
type: llg
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - orthogonalite-espace
ordre: 1
enonce: |
  On dit que des vecteurs **se tournent le dos** si le produit scalaire de deux quelconques d’entre eux est strictement négatif, c’est-à-dire si leurs angles deux à deux sont tous obtus. On cherche combien de vecteurs de l’espace peuvent se tourner le dos.

  1. Montrer que des vecteurs tous colinéaires à un même vecteur ne peuvent être que deux, au plus, à se tourner le dos.
  2. Soit $\vec{w}$ un vecteur non nul de l’espace. Pour tout vecteur $\vec{u}$, on pose

     $$
     \vec{u}\,' = \vec{u} - \frac{\vec{u} \cdot \vec{w}}{\|\vec{w}\|^2}\,\vec{w}.
     $$

     Montrer que $\vec{u}\,'$ est orthogonal à $\vec{w}$. Montrer ensuite que, si $\vec{u}$, $\vec{v}$ et $\vec{w}$ se tournent le dos, alors $\vec{u}\,' \cdot \vec{v}\,' < 0$.
  3. En déduire que, dans un plan, au plus trois vecteurs peuvent se tourner le dos, puis que, dans l’espace, il y en a au plus quatre.
  4. Dans un repère orthonormé, donner quatre vecteurs de l’espace qui se tournent le dos et font deux à deux le même angle. Déterminer cet angle au dixième de degré près.
  5. On remplace « strictement négatif » par « négatif ou nul », en se limitant aux vecteurs non nuls. Montrer que l’on peut trouver six vecteurs de l’espace qui conviennent.
indices:
  - |
    Piste générale : la question 2 permet de perdre un vecteur et une dimension à la fois. Si cinq vecteurs de l’espace se tournaient le dos, combien en obtiendrais-tu dans un plan ?
  - |
    Plus précis : pour 2, développe $\vec{u}\,' \cdot \vec{v}\,'$ et regarde le signe de chaque terme. Tous les vecteurs $\vec{u}\,'$ sont dans la direction du plan orthogonal à $\vec{w}$. Pour 4, choisis quatre sommets d’un cube centré à l’origine, dont les coordonnées valent $1$ ou $-1$.
correction: |
  > **1. Démarche.** Sur une droite, il n’y a que deux sens. Avec trois vecteurs, deux au moins ont le même sens.

  Soit $\vec{e}$ un vecteur non nul et $\vec{u}_1 = a_1\vec{e}$, $\vec{u}_2 = a_2\vec{e}$, $\vec{u}_3 = a_3\vec{e}$ trois vecteurs qui lui sont colinéaires. Supposons qu’ils se tournent le dos. Alors $\vec{u}_i \cdot \vec{u}_j = a_i a_j\|\vec{e}\|^2 < 0$, donc $a_1a_2 < 0$, $a_2a_3 < 0$ et $a_1a_3 < 0$. En multipliant ces trois nombres strictement négatifs :

  $$
  (a_1a_2)(a_2a_3)(a_1a_3) = (a_1a_2a_3)^2 < 0,
  $$

  ce qui est impossible pour un carré. Il y a donc au plus deux vecteurs. Deux est possible : $\vec{e}$ et $-\vec{e}$.

  > **2. Démarche.** $\vec{u}\,'$ est ce qui reste de $\vec{u}$ quand on enlève sa composante selon $\vec{w}$. On calcule les produits scalaires avec la bilinéarité, puis on regarde les signes.

  **Orthogonalité.**

  $$
  \vec{u}\,' \cdot \vec{w} = \vec{u} \cdot \vec{w} - \frac{\vec{u} \cdot \vec{w}}{\|\vec{w}\|^2} \times \|\vec{w}\|^2 = 0.
  $$

  **Signe.** Comme $\vec{u}\,'$ est orthogonal à $\vec{w}$ et que $\vec{v}\,'$ s’obtient en retranchant à $\vec{v}$ un multiple de $\vec{w}$, on a $\vec{u}\,' \cdot \vec{v}\,' = \vec{u}\,' \cdot \vec{v}$. Donc

  $$
  \vec{u}\,' \cdot \vec{v}\,' = \vec{u} \cdot \vec{v} - \frac{(\vec{u} \cdot \vec{w})(\vec{v} \cdot \vec{w})}{\|\vec{w}\|^2}.
  $$

  Si les trois vecteurs se tournent le dos, alors $\vec{u} \cdot \vec{v} < 0$. De plus, $\vec{u} \cdot \vec{w} < 0$ et $\vec{v} \cdot \vec{w} < 0$, donc leur produit est strictement positif, et on le retranche. Finalement $\vec{u}\,' \cdot \vec{v}\,' < 0$.

  > **3. Démarche.** On élimine un vecteur en projetant les autres : ils continuent à se tourner le dos, mais dans une dimension de moins. On descend ainsi jusqu’à la question 1.

  On remarque d’abord que des vecteurs qui se tournent le dos (au moins deux) ne sont pas nuls, puisque le produit scalaire avec le vecteur nul vaut $0$.

  **Dans un plan.** Supposons que quatre vecteurs $\vec{u}_1$, $\vec{u}_2$, $\vec{u}_3$ et $\vec{w}$ d’un même plan se tournent le dos. Les vecteurs $\vec{u}_1'$, $\vec{u}_2'$ et $\vec{u}_3'$ sont dans ce plan (ce sont des combinaisons linéaires de vecteurs du plan) et orthogonaux à $\vec{w}$ : ils sont tous colinéaires à un même vecteur. D’après la question 2, ils se tournent le dos. C’est impossible d’après la question 1. Il y a donc au plus trois vecteurs.

  **Dans l’espace.** Supposons que cinq vecteurs $\vec{u}_1$, …, $\vec{u}_4$ et $\vec{w}$ se tournent le dos. Les vecteurs $\vec{u}_1'$, …, $\vec{u}_4'$ sont orthogonaux à $\vec{w}$ : ils appartiennent tous à la direction d’un même plan, celui qui a $\vec{w}$ pour vecteur normal. D’après la question 2, ces quatre vecteurs se tournent le dos. C’est impossible, d’après ce que l’on vient de démontrer dans un plan. Il y a donc au plus quatre vecteurs.

  > **4. Démarche.** On cherche la configuration la plus symétrique possible : les quatre directions qui vont du centre d’un tétraèdre régulier vers ses sommets.

  Soit

  $$
  \vec{a}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}, \quad
  \vec{b}\begin{pmatrix} 1 \\ -1 \\ -1 \end{pmatrix}, \quad
  \vec{c}\begin{pmatrix} -1 \\ 1 \\ -1 \end{pmatrix}, \quad
  \vec{d}\begin{pmatrix} -1 \\ -1 \\ 1 \end{pmatrix}.
  $$

  On calcule $\vec{a} \cdot \vec{b} = 1 - 1 - 1 = -1$, $\vec{b} \cdot \vec{c} = -1 - 1 + 1 = -1$, et les quatre autres produits scalaires valent aussi $-1$. Les quatre vecteurs se tournent le dos : le maximum de la question 3 est atteint.

  Chaque vecteur a pour norme $\sqrt{3}$. L’angle $\theta$ entre deux quelconques d’entre eux vérifie

  $$
  \cos\theta = \frac{-1}{\sqrt{3} \times \sqrt{3}} = -\frac{1}{3}, \qquad \text{donc} \qquad \theta \approx 109{,}5°.
  $$

  C’est l’angle entre les liaisons de la molécule de méthane : les quatre atomes d’hydrogène s’écartent le plus possible les uns des autres.

  > **5. Démarche.** Avec l’inégalité large, les angles droits sont permis : on pense aux axes du repère, dans les deux sens.

  Dans une base orthonormée $(\vec{i}\,,\,\vec{j}\,,\,\vec{k})$, on prend $\vec{i}$, $-\vec{i}$, $\vec{j}$, $-\vec{j}$, $\vec{k}$ et $-\vec{k}$. Deux vecteurs portés par des axes différents ont un produit scalaire nul, et deux vecteurs opposés ont un produit scalaire égal à $-1$. Les six vecteurs conviennent.

  Remplacer $<$ par $\leq$ fait donc passer le maximum de $4$ à au moins $6$.

  **À retenir.** Projeter orthogonalement permet de passer de l’espace à un plan, puis d’un plan à une droite, en gardant la propriété étudiée : on ramène un problème difficile à un cas évident. Ici, chaque projection enlève un vecteur et une dimension.
---
