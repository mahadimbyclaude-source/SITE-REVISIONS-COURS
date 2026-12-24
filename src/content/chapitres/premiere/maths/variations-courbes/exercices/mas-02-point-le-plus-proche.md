---
titre: Le point de la parabole le plus proche
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - variations-courbes
  - derivation
  - produit-scalaire
ordre: 2
enonce: |
  Dans un repère orthonormé, on note $\mathcal{P}$ la parabole d’équation $y = x^2$. Pour tout réel $x$, on note $M$ le point de $\mathcal{P}$ d’abscisse $x$, c’est-à-dire $M(x \,;\, x^2)$.

  **Partie A. Depuis le point $B(3 \,;\, 0)$**

  1. Montrer que $BM^2 = x^4 + x^2 - 6x + 9$. Expliquer pourquoi la distance $BM$ est minimale exactement quand $BM^2$ est minimal.
  2. On pose $g(x) = x^4 + x^2 - 6x + 9$. Vérifier que $g'(x) = 2(x - 1)(2x^2 + 2x + 3)$, puis étudier les variations de $g$. En déduire le point $M_0$ de $\mathcal{P}$ le plus proche de $B$, et la distance $BM_0$.
  3. Montrer que la droite $(BM_0)$ est perpendiculaire à la tangente à $\mathcal{P}$ en $M_0$.

  **Partie B. Depuis un point de l’axe de symétrie**

  Soit $a$ un réel et $A(0 \,;\, a)$.

  4. Montrer que $AM^2 = h(x)$, avec $h(x) = x^4 + (1 - 2a)x^2 + a^2$, puis que $h'(x) = 2x\left(2x^2 + 1 - 2a\right)$.
  5. On suppose $a \leq \dfrac{1}{2}$. Montrer que le point de $\mathcal{P}$ le plus proche de $A$ est le sommet $O$.
  6. On suppose $a > \dfrac{1}{2}$ et on pose $t = \dfrac{2a - 1}{2}$.
     1. Dresser le tableau de variations de $h$. Montrer que les points de $\mathcal{P}$ les plus proches de $A$ sont les deux points d’abscisses $-\sqrt{t}$ et $\sqrt{t}$.
     2. Montrer que la distance minimale vaut $\sqrt{a - \dfrac{1}{4}}$, et qu’elle est strictement inférieure à $AO$.
  7. Une bille dans une parabole. Un disque de rayon $r$ est posé à l’intérieur de la parabole, son centre sur l’axe des ordonnées.
     1. On suppose qu’il touche le sommet $O$, donc que son centre est $A(0 \,;\, r)$. Expliquer pourquoi c’est possible si et seulement si la distance minimale de $A$ à $\mathcal{P}$ vaut $r$. En déduire que la bille peut toucher le fond si et seulement si $r \leq \dfrac{1}{2}$.
     2. Une bille de rayon $1$ ne touche donc pas le fond. Déterminer la hauteur $a$ de son centre et ses points de contact avec $\mathcal{P}$.
indices:
  - |
    Piste générale : la fonction racine carrée est croissante, donc $BM$ et $BM^2$ sont minimaux en même temps ; étudier $BM^2$ évite les racines carrées. Pour le signe de $2x^2 + 2x + 3$ ou de $2x^2 + 1 - 2a$, pense au discriminant ou à la forme $2(x^2 - t)$.
  - |
    Plus précis : pour 6.b, calcule $h\left(\sqrt{t}\right) = t^2 + (1 - 2a)t + a^2$ en remarquant que $1 - 2a = -2t$. Pour 7.a, la bille est dans la parabole si et seulement si aucun point de $\mathcal{P}$ n’est à une distance strictement inférieure à $r$ de son centre. Pour 7.b, résous $\sqrt{a - \dfrac{1}{4}} = 1$.
correction: |
  > **1. Démarche.** On calcule la distance au carré avec les coordonnées, puis on utilise la croissance de la fonction racine carrée.

  $$
  \begin{aligned}
  BM^2 &= (x - 3)^2 + \left(x^2 - 0\right)^2 \\
  &= x^2 - 6x + 9 + x^4 \\
  &= x^4 + x^2 - 6x + 9.
  \end{aligned}
  $$

  Comme $BM = \sqrt{BM^2}$ et que la fonction racine carrée est strictement croissante sur $\interfo{0}{+\infty}$, $BM$ est minimale exactement quand $BM^2$ l’est.

  > **2. Démarche.** On dérive, on vérifie la factorisation en développant, puis on étudie le signe du trinôme $2x^2 + 2x + 3$.

  **Étape 1 : dérivée et factorisation.** On a $g'(x) = 4x^3 + 2x - 6$. On développe l’expression proposée :

  $$
  \begin{aligned}
  & 2(x - 1)(2x^2 + 2x + 3) \\
  =\ & 2(2x^3 + 2x^2 + 3x - 2x^2 - 2x - 3) \\
  =\ & 2(2x^3 + x - 3) \\
  =\ & 4x^3 + 2x - 6 \\
  =\ & g'(x).
  \end{aligned}
  $$

  **Étape 2 : signe.** Le trinôme $2x^2 + 2x + 3$ a pour discriminant $4 - 24 = -20 < 0$, et son coefficient dominant est positif : il est toujours strictement positif. Donc $g'(x)$ a le signe de $x - 1$.

  **Étape 3 : minimum.** $g$ est décroissante sur $\interof{-\infty}{1}$ et croissante sur $\interfo{1}{+\infty}$. Son minimum est

  $$
  g(1) = 1 + 1 - 6 + 9 = 5.
  $$

  **Conclusion.** Le point de la parabole le plus proche de $B$ est $M_0(1 \,;\, 1)$, et $BM_0 = \sqrt{5}$.

  > **3. Démarche.** La tangente en $M_0$ a pour coefficient directeur $2 \times 1 = 2$, donc pour vecteur directeur $\vec{u}(1 \,;\, 2)$. On calcule le produit scalaire avec $\overrightarrow{BM_0}$.

  $\overrightarrow{BM_0}(-2 \,;\, 1)$ et $\vec{u}(1 \,;\, 2)$ : $\overrightarrow{BM_0} \cdot \vec{u} = -2 + 2 = 0$. La droite $(BM_0)$ est perpendiculaire à la tangente en $M_0$ : le chemin le plus court arrive « droit » sur la courbe.

  > **4. Démarche.** Même calcul de distance au carré, puis on dérive et on factorise par $2x$.

  **Étape 1 : distance au carré.**

  $$
  \begin{aligned}
  AM^2 &= x^2 + \left(x^2 - a\right)^2 \\
  &= x^2 + x^4 - 2ax^2 + a^2 \\
  &= x^4 + (1 - 2a)x^2 + a^2 \\
  &= h(x).
  \end{aligned}
  $$

  **Étape 2 : dérivée.**

  $$
  \begin{aligned}
  h'(x) &= 4x^3 + 2(1 - 2a)x \\
  &= 2x\left(2x^2 + 1 - 2a\right).
  \end{aligned}
  $$

  > **5. Démarche.** Si $a \leq \dfrac{1}{2}$, le facteur $2x^2 + 1 - 2a$ est positif : le signe de $h'(x)$ est celui de $x$.

  **Étape 1 : signe du second facteur.** Si $a \leq \dfrac{1}{2}$, alors $1 - 2a \geq 0$, donc $2x^2 + 1 - 2a \geq 0$. Ce facteur ne peut s’annuler qu’en $x = 0$.

  **Étape 2 : variations de $h$.** Le signe de $h'(x) = 2x\left(2x^2 + 1 - 2a\right)$ est donc celui de $x$ : $h$ est décroissante sur $\interof{-\infty}{0}$ et croissante sur $\interfo{0}{+\infty}$.

  **Étape 3 : minimum.** Il est atteint en $0$ et vaut $h(0) = a^2$.

  **Conclusion.** Le point de la parabole le plus proche de $A$ est le sommet $O$, à la distance $\sqrt{a^2} = |a|$.

  > **6.a. Démarche.** On écrit $2x^2 + 1 - 2a = 2\left(x^2 - t\right) = 2\left(x - \sqrt{t}\right)\left(x + \sqrt{t}\right)$ et on fait un tableau de signes à trois facteurs.

  **Étape 1 : signe de la dérivée et tableau de variations.** $h'(x) = 4x\left(x - \sqrt{t}\right)\left(x + \sqrt{t}\right)$, avec $t > 0$.

  $$
  \begin{array}{|c|ccccccccc|}
  \hline
  x & -\infty & & -\sqrt{t} & & 0 & & \sqrt{t} & & +\infty \\
  \hline
  h'(x) & & - & 0 & + & 0 & - & 0 & + & \\
  \hline
   & & & & & a^2 & & & & \\
  h & & \searrow & & \nearrow & & \searrow & & \nearrow & \\
   & & & h\left(\sqrt{t}\right) & & & & h\left(\sqrt{t}\right) & & \\
  \hline
  \end{array}
  $$

  **Étape 2 : lire le minimum.** $h$ est paire, donc $h\left(-\sqrt{t}\right) = h\left(\sqrt{t}\right)$ : le minimum est atteint aux deux points d’abscisses $-\sqrt{t}$ et $\sqrt{t}$, symétriques par rapport à l’axe des ordonnées. Le sommet $O$ correspond maintenant à un **maximum local** de la distance.

  **Conclusion.** La distance est minimale aux deux points d’abscisses $-\sqrt{t}$ et $\sqrt{t}$.

  > **6.b. Démarche.** On calcule $h\left(\sqrt{t}\right)$ en remplaçant $1 - 2a$ par $-2t$, puis on compare avec $AO^2 = a^2$.

  $$
  \begin{aligned}
  h\left(\sqrt{t}\right) &= t^2 + (1 - 2a)t + a^2 \\
  &= t^2 - 2t^2 + a^2 \\
  &= a^2 - t^2 \\
  &= a^2 - \frac{(2a - 1)^2}{4} \\
  &= \frac{4a - 1}{4} \\
  &= a - \frac{1}{4}.
  \end{aligned}
  $$

  La distance minimale est $\sqrt{a - \dfrac{1}{4}}$. Et $a^2 - \left(a - \dfrac{1}{4}\right) = \left(a - \dfrac{1}{2}\right)^2 > 0$ car $a \neq \dfrac{1}{2}$ : la distance minimale est strictement inférieure à $AO = a$.

  > **7.a. Démarche.** La bille est dans la parabole sans la traverser si et seulement si tous les points de $\mathcal{P}$ sont à une distance au moins $r$ de son centre ; comme elle touche $O$, avec $AO = r$, il faut que $r$ soit la distance minimale.

  Si la distance minimale de $A(0 \,;\, r)$ à $\mathcal{P}$ était strictement inférieure à $r$, un point de la parabole serait à l’intérieur du disque : impossible. Il faut donc que la distance minimale soit égale à $AO = r$, c’est-à-dire, d’après 5 et 6.b, que $r \leq \dfrac{1}{2}$.

  Si $r > \dfrac{1}{2}$, la bille est trop large : elle reste coincée sur les bords de la parabole, sans toucher le fond.

  > **7.b. Démarche.** Le centre $A(0 \,;\, a)$ doit être à la distance $1$ de la parabole, avec $a > \dfrac{1}{2}$ : on résout $a - \dfrac{1}{4} = 1$, puis on calcule $t$.

  **Étape 1 : valeur de $a$.** La distance de $A$ à la parabole doit être égale au rayon $1$ :

  $$
  \begin{aligned}
  \sqrt{a - \frac{1}{4}} = 1 &\iff a - \frac{1}{4} = 1 \\
  &\iff a = \frac{5}{4}.
  \end{aligned}
  $$

  On a bien $\dfrac{5}{4} > \dfrac{1}{2}$.

  **Étape 2 : points de contact.**

  $$
  \begin{aligned}
  t &= \frac{2a - 1}{2} \\
  &= \frac{1}{2}\left(\frac{5}{2} - 1\right) \\
  &= \frac{3}{4}.
  \end{aligned}
  $$

  Leurs abscisses vérifient $x^2 = \dfrac{3}{4}$, donc $x = \pm\dfrac{\sqrt{3}}{2}$, et leur ordonnée est $x^2 = \dfrac{3}{4}$.

  **Conclusion.** Le centre du cercle est $\left(0 \,;\, \dfrac{5}{4}\right)$, et les points de contact sont $\left(\dfrac{\sqrt{3}}{2} \,;\, \dfrac{3}{4}\right)$ et $\left(-\dfrac{\sqrt{3}}{2} \,;\, \dfrac{3}{4}\right)$.

  *Vérification :* la distance du centre à un point de contact vaut $\sqrt{\dfrac{3}{4} + \left(\dfrac{1}{2}\right)^2} = \sqrt{\dfrac{3}{4} + \dfrac{1}{4}} = 1$.

  **À retenir.** Pour minimiser une distance, on minimise son **carré**, qui s’exprime sans racine carrée. Et quand un paramètre change la forme de la dérivée (ici selon que $a \leq \dfrac{1}{2}$ ou non), le tableau de variations peut changer de nature : un minimum peut devenir un maximum local.
---
