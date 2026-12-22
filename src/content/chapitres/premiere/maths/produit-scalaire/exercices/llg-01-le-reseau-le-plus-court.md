---
titre: Le réseau de routes le plus court
type: llg
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - produit-scalaire
ordre: 1
enonce: |
  On veut relier trois villages $A$, $B$ et $C$ non alignés par trois routes droites qui partent d’un même carrefour $M$, avec une longueur totale $MA + MB + MC$ la plus petite possible.

  On suppose qu’il existe un point $T$, à l’intérieur du triangle $ABC$, d’où l’on voit les trois côtés sous le même angle : $\widehat{ATB} = \widehat{BTC} = \widehat{CTA} = 120°$. On note $\vec{u}$, $\vec{v}$ et $\vec{w}$ les vecteurs de norme $1$, de même sens que $\overrightarrow{TA}$, $\overrightarrow{TB}$ et $\overrightarrow{TC}$.

  1. Montrer que $\vec{u} + \vec{v} + \vec{w} = \vec{0}$.
  2. Soit $M$ un point quelconque du plan. Montrer que $MA \geq \overrightarrow{MA} \cdot \vec{u}$. Dans quel cas y a-t-il égalité ?
  3. En déduire que, pour tout point $M$ du plan, $MA + MB + MC \geq TA + TB + TC$.
  4. Montrer que $T$ est le seul point du plan où cette longueur est minimale.
  5. **Application.** Dans un repère orthonormé d’unité $1$ km, $A(-3\,;\,0)$, $B(3\,;\,0)$ et $C(0\,;\,4)$. Déterminer les coordonnées de $T$ et la longueur exacte du réseau. Quelle longueur de route économise-t-on, au mètre près, par rapport à un carrefour placé au centre de gravité du triangle ?
indices:
  - |
    Piste générale : pour montrer qu’un vecteur est nul, on peut montrer que sa norme est nulle, donc calculer $\|\vec{u} + \vec{v} + \vec{w}\|^2$. Pour 2, exprime le produit scalaire avec un cosinus.
  - |
    Plus précis : pour 3, écris $\overrightarrow{MA} = \overrightarrow{MT} + \overrightarrow{TA}$ et remarque que $\overrightarrow{TA} \cdot \vec{u} = TA$. Fais de même pour $B$ et $C$, puis additionne. Pour 5, cherche $T$ sur l’axe de symétrie du triangle.
correction: |
  > **1. Démarche.** On calcule le carré de la norme de la somme : il ne fait intervenir que les normes, égales à $1$, et les produits scalaires, connus grâce aux angles.

  Les angles entre $\vec{u}$, $\vec{v}$ et $\vec{w}$, pris deux à deux, mesurent $120°$, donc

  $$
  \vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{w} = \vec{w} \cdot \vec{u} = 1 \times 1 \times \cos 120° = -\frac{1}{2}.
  $$

  En développant :

  $$
  \begin{aligned}
  \|\vec{u} + \vec{v} + \vec{w}\|^2 &= \|\vec{u}\|^2 + \|\vec{v}\|^2 + \|\vec{w}\|^2 + 2(\vec{u} \cdot \vec{v} + \vec{v} \cdot \vec{w} + \vec{w} \cdot \vec{u}) \\
  &= 3 + 2 \times \left(-\frac{3}{2}\right) = 0.
  \end{aligned}
  $$

  La norme est nulle, donc $\vec{u} + \vec{v} + \vec{w} = \vec{0}$.

  > **2. Démarche.** Un produit scalaire est toujours inférieur ou égal au produit des normes, car un cosinus ne dépasse pas $1$.

  - Si $M = A$, les deux membres sont nuls : il y a égalité.
  - Sinon, on note $\theta$ l’angle entre $\overrightarrow{MA}$ et $\vec{u}$. Alors $\overrightarrow{MA} \cdot \vec{u} = MA \times 1 \times \cos\theta \leq MA$. L’égalité a lieu si et seulement si $\cos\theta = 1$, c’est-à-dire si $\overrightarrow{MA}$ et $\vec{u}$ ont la même direction et le même sens.

  Dans tous les cas, l’égalité a lieu si et seulement si $\overrightarrow{MA} = k\vec{u}$ avec $k \geq 0$.

  > **3. Démarche.** On fait apparaître $T$ avec la relation de Chasles, puis on additionne les trois inégalités : les termes qui dépendent de $M$ disparaissent grâce à la question 1.

  Comme $\overrightarrow{TA} = TA\,\vec{u}$, on a $\overrightarrow{TA} \cdot \vec{u} = TA$. Donc

  $$
  MA \geq \overrightarrow{MA} \cdot \vec{u} = (\overrightarrow{MT} + \overrightarrow{TA}) \cdot \vec{u} = \overrightarrow{MT} \cdot \vec{u} + TA.
  $$

  De même, $MB \geq \overrightarrow{MT} \cdot \vec{v} + TB$ et $MC \geq \overrightarrow{MT} \cdot \vec{w} + TC$. En additionnant :

  $$
  \begin{aligned}
  MA + MB + MC &\geq \overrightarrow{MT} \cdot (\vec{u} + \vec{v} + \vec{w}) + TA + TB + TC \\
  &= TA + TB + TC.
  \end{aligned}
  $$

  > **4. Démarche.** Si la somme est minimale, les trois inégalités additionnées sont des égalités. Deux d’entre elles suffisent à placer $M$.

  Soit $M$ un point tel que $MA + MB + MC = TA + TB + TC$. Chacune des trois inégalités de la question 3 est alors une égalité (si l’une était stricte, la somme le serait aussi). D’après la question 2, $\overrightarrow{MA}$ est colinéaire à $\vec{u}$, donc $M$ appartient à la droite passant par $A$ et dirigée par $\vec{u}$, c’est-à-dire à la droite $(TA)$. De même, $M$ appartient à la droite $(TB)$.

  Ces deux droites forment un angle de $120°$ : elles sont sécantes, et leur seul point commun est $T$. Donc $M = T$.

  > **5. Démarche.** Le triangle est isocèle, d’axe de symétrie l’axe des ordonnées : on cherche $T$ sur cet axe, puis on vérifie que les angles conviennent. Comme $T$ est unique, un point qui convient est le bon.

  On cherche $T(0\,;\,t)$ avec $0 < t < 4$. Alors $\overrightarrow{TA}\begin{pmatrix} -3 \\ -t \end{pmatrix}$ et $\overrightarrow{TB}\begin{pmatrix} 3 \\ -t \end{pmatrix}$, donc

  $$
  \cos\widehat{ATB} = \frac{\overrightarrow{TA} \cdot \overrightarrow{TB}}{TA \times TB} = \frac{t^2 - 9}{t^2 + 9}.
  $$

  Il faut $\dfrac{t^2 - 9}{t^2 + 9} = -\dfrac{1}{2}$, c’est-à-dire $2t^2 - 18 = -t^2 - 9$, soit $t^2 = 3$ et $t = \sqrt{3}$.

  Le point $T(0\,;\,\sqrt{3})$ est bien à l’intérieur du triangle. Par symétrie, $\widehat{BTC} = \widehat{CTA}$, et les trois angles ont pour somme $360°$ : ces deux angles mesurent $\dfrac{360° - 120°}{2} = 120°$. Le point $T$ convient.

  La longueur du réseau est

  $$
  TA + TB + TC = 2\sqrt{9 + 3} + (4 - \sqrt{3}) = 4\sqrt{3} + 4 - \sqrt{3} = 4 + 3\sqrt{3} \text{ km},
  $$

  soit environ $9{,}196$ km.

  Le centre de gravité est $G\left(0\,;\,\dfrac{4}{3}\right)$, et

  $$
  GA + GB + GC = 2\sqrt{9 + \frac{16}{9}} + \frac{8}{3} = \frac{2\sqrt{97} + 8}{3} \approx 9{,}233 \text{ km}.
  $$

  L’économie est d’environ $0{,}036$ km, soit $36$ m. Le centre de gravité n’est pas le meilleur carrefour, mais il s’en approche ici de très près.

  **À retenir.** L’inégalité $\vec{a} \cdot \vec{b} \leq \|\vec{a}\| \times \|\vec{b}\|$ transforme un problème de distances en un calcul de produits scalaires. En choisissant des vecteurs unitaires de somme nulle, le point variable disparaît : on obtient une minoration valable pour tous les points à la fois.
---
