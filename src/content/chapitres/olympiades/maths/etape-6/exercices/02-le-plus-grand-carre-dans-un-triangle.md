---
titre: Le plus grand carré dans un triangle
type: olympiade
theme: Géométrie
difficulte: Très difficile
duree_estimee: 60
ordre: 2
enonce: |
  Soit $ABC$ un triangle dont les angles en $B$ et en $C$ ne sont pas obtus. On pose $b = BC$, et on note $h$ la hauteur issue de $A$. On place dans le triangle un rectangle dont un côté est sur $[BC]$ et dont les deux autres sommets, $R$ et $S$, sont sur $[AC]$ et $[AB]$. On note $x$ la hauteur de ce rectangle, avec $0 < x < h$.

  1. Montrer que la largeur du rectangle est $RS = \dfrac{b(h - x)}{h}$.
  2. Montrer que l’aire du rectangle est au plus la moitié de celle du triangle. Pour quelle valeur de $x$ y a-t-il égalité ?
  3. Montrer que le rectangle est un carré si et seulement si $x = \dfrac{bh}{b + h}$. On dira que ce carré est **posé sur** $[BC]$.
  4. Le triangle a pour côtés $3$, $4$ et $5$. Calculer le côté du carré posé sur le côté de longueur $3$, puis celui du carré posé sur l’hypoténuse. Lequel est le plus grand ?
  5. Dans cette question, les trois angles du triangle sont aigus. Deux de ses côtés ont pour longueurs $b$ et $b'$, avec $b < b'$. On note $h$ et $h'$ les hauteurs correspondantes, et $\mathcal{S}$ l’aire. Montrer que

     $$
     \begin{aligned}
     & (b' + h') - (b + h) \\
     =\ & (b' - b)\left(1 - \frac{2\mathcal{S}}{bb'}\right).
     \end{aligned}
     $$
  6. En déduire sur quel côté il faut poser le carré pour qu’il soit le plus grand possible.
indices:
  - |
    Piste générale : pour la question 1, le triangle $ASR$ est une réduction du triangle $ABC$. Quelle est sa hauteur issue de $A$ ? Pour la question 2, écris $x(h - x)$ sous la forme « nombre moins carré ».
  - |
    Plus précis : pour la question 5, remplace $h$ par $\dfrac{2\mathcal{S}}{b}$ et $h'$ par $\dfrac{2\mathcal{S}}{b'}$. Pour la question 6, compare $h$ et $b'$ : une hauteur est plus courte qu’un côté issu du même sommet.
correction: |
  > **1. Démarche.** On compare le petit triangle $ASR$ et le grand triangle $ABC$, avec le théorème de Thalès.

  **Étape 1 : les droites parallèles.** $[RS]$ est un côté du rectangle, parallèle à $(BC)$. Le triangle $ASR$ est donc une réduction de $ABC$.

  **Étape 2 : le rapport.** La hauteur de $ABC$ issue de $A$ est $h$. Celle de $ASR$ est $h - x$, car la droite $(RS)$ est à la distance $x$ de $(BC)$. Le rapport est $\dfrac{h - x}{h}$.

  **Conclusion.** $RS = \dfrac{h - x}{h} \times BC = \dfrac{b(h - x)}{h}$.

  > **2. Démarche.** On écrit l’aire en fonction de $x$, puis on cherche le maximum de $x(h - x)$ en faisant apparaître un carré.

  **Étape 1 : l’aire du rectangle.** Elle vaut $x \times RS = \dfrac{b}{h} \times x(h - x)$.

  **Étape 2 : le maximum de $x(h - x)$.** On vérifie en développant que

  $$
  x(h - x) = \frac{h^2}{4} - \left(x - \frac{h}{2}\right)^2.
  $$

  Un carré est positif, donc $x(h - x) \leq \dfrac{h^2}{4}$, avec égalité quand $x = \dfrac{h}{2}$.

  **Étape 3 : conclure.** L’aire du rectangle est au plus

  $$
  \frac{b}{h} \times \frac{h^2}{4} = \frac{bh}{4}.
  $$

  C’est la moitié de l’aire du triangle, qui vaut $\dfrac{bh}{2}$.

  **Conclusion.** L’aire du rectangle est au plus la moitié de celle du triangle, avec égalité quand $x = \dfrac{h}{2}$.

  > **3. Démarche.** Un rectangle est un carré quand sa largeur est égale à sa hauteur : on résout $RS = x$.

  $$
  \begin{aligned}
  & \frac{b(h - x)}{h} = x \\
  \iff\ & bh - bx = hx \\
  \iff\ & bh = (b + h)x \\
  \iff\ & x = \frac{bh}{b + h}
  \end{aligned}
  $$

  Cette valeur est bien comprise entre $0$ et $h$, car $\dfrac{b}{b + h} < 1$.

  > **4. Démarche.** Ce triangle est rectangle, car $3^2 + 4^2 = 5^2$. On calcule la hauteur correspondant à chaque côté, puis on applique la question 3.

  **Étape 1 : le carré posé sur le côté $3$.** La hauteur correspondante est l’autre côté de l’angle droit : $b = 3$ et $h = 4$. Le côté du carré est $\dfrac{3 \times 4}{3 + 4} = \dfrac{12}{7} \approx 1{,}71$.

  **Étape 2 : la hauteur relative à l’hypoténuse.** L’aire vaut $\dfrac{3 \times 4}{2} = 6$. Donc $\dfrac{5 \times h}{2} = 6$ et $h = \dfrac{12}{5}$.

  **Étape 3 : le carré posé sur l’hypoténuse.** Le produit $bh$ vaut $5 \times \dfrac{12}{5} = 12$, et $b + h = 5 + \dfrac{12}{5} = \dfrac{37}{5}$. Le côté du carré est

  $$
  12 \times \frac{5}{37} = \frac{60}{37} \approx 1{,}62.
  $$

  **Conclusion.** Le plus grand est le carré posé sur le petit côté, c’est-à-dire celui qui est dans l’angle droit.

  > **5. Démarche.** On exprime les deux hauteurs avec l’aire, puis on factorise par $b' - b$.

  **Étape 1 : les hauteurs.** $\mathcal{S} = \dfrac{bh}{2} = \dfrac{b'h'}{2}$, donc $h = \dfrac{2\mathcal{S}}{b}$ et $h' = \dfrac{2\mathcal{S}}{b'}$.

  **Étape 2 : la différence des hauteurs.**

  $$
  \begin{aligned}
  h' - h &= \frac{2\mathcal{S}}{b'} - \frac{2\mathcal{S}}{b} \\
  &= \frac{2\mathcal{S}(b - b')}{bb'} \\
  &= -(b' - b) \times \frac{2\mathcal{S}}{bb'}
  \end{aligned}
  $$

  **Étape 3 : ajouter $b' - b$ et factoriser.**

  $$
  \begin{aligned}
  & (b' + h') - (b + h) \\
  =\ & (b' - b) + (h' - h) \\
  =\ & (b' - b)\left(1 - \frac{2\mathcal{S}}{bb'}\right)
  \end{aligned}
  $$

  > **6. Démarche.** Le côté du carré est $\dfrac{bh}{b + h} = \dfrac{2\mathcal{S}}{b + h}$. L’aire $\mathcal{S}$ est fixée : le carré est le plus grand quand $b + h$ est le plus **petit**.

  **Étape 1 : comparer $h$ et $b'$.** Les côtés de longueurs $b$ et $b'$ ont un sommet commun. L’autre extrémité du côté de longueur $b'$ est le sommet d’où part la hauteur $h$. Une hauteur est la plus courte distance à une droite, donc $h \leq b'$. L’égalité n’a lieu que si l’angle entre les deux côtés est droit : ici, $h < b'$.

  **Étape 2 : le signe.** On a $2\mathcal{S} = bh < bb'$, donc $1 - \dfrac{2\mathcal{S}}{bb'} > 0$. Comme $b' - b > 0$, la question 5 donne $b' + h' > b + h$.

  **Conclusion.** Plus le côté est petit, plus la somme $b + h$ est petite, et plus le carré est grand. Il faut poser le carré sur le **plus petit côté** du triangle.

  **À retenir.** Pour comparer deux expressions, on calcule leur différence et on la **factorise** : le signe devient visible. Et avant de choisir un maximum, on repère ce qui est fixé (ici l’aire) et ce qui varie.
---
