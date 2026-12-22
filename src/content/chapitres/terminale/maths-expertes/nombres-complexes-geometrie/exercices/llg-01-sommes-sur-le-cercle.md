---
titre: Sommes de nombres complexes de module 1
type: llg
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-complexes-geometrie
  - nombres-complexes-algebrique
ordre: 1
enonce: |
  On note $\mathbb{U}$ l’ensemble des nombres complexes de module $1$. Leurs images sont les points du cercle trigonométrique.

  1. Soit $a$, $b$ et $c$ trois éléments de $\mathbb{U}$. Montrer que $|a + b + c| = |ab + bc + ca|$.
  2. Soit $a$, $b$ et $c$ trois éléments de $\mathbb{U}$ tels que $a + b + c = 0$. Montrer que leurs images sont les sommets d’un triangle équilatéral.
  3. Soit $a$, $b$, $c$ et $d$ quatre éléments de $\mathbb{U}$ tels que $a + b + c + d = 0$. Montrer que l’on peut les regrouper en deux paires de nombres opposés. Que peut-on dire du quadrilatère formé par leurs images, si elles sont toutes différentes ?
  4. Déterminer tous les triplets $(a\,;\,b\,;\,c)$ d’éléments de $\mathbb{U}$ tels que $a + b + c = 1$, puis ceux qui vérifient en plus $abc = 1$.
indices:
  - |
    Piste générale : l’outil central est $\overline{a} = \dfrac{1}{a}$ pour $a \in \mathbb{U}$. Conjuguer une égalité entre éléments de $\mathbb{U}$ en donne donc une autre, avec leurs inverses.
  - |
    Plus précis : pour 2, calcule $|a + b|^2$, puis $|a - b|^2$. Pour 3, pose $s = a + b = -(c + d)$ et conjugue : si $s \neq 0$, tu obtiens $ab = cd$. Les nombres $a$ et $b$ ont alors la même somme et le même produit que deux autres nombres : lesquels ?
correction: |
  > **1. Démarche.** On met $abc$, de module $1$, en facteur dans $ab + bc + ca$ : des inverses apparaissent, c’est-à-dire des conjugués.

  Pour $z \in \mathbb{U}$, $z\overline{z} = |z|^2 = 1$, donc $\dfrac{1}{z} = \overline{z}$. Alors

  $$
  ab + bc + ca = abc\left(\frac{1}{c} + \frac{1}{a} + \frac{1}{b}\right) = abc\,\bigl(\overline{a} + \overline{b} + \overline{c}\bigr) = abc\;\overline{a + b + c}.
  $$

  En prenant les modules, avec $|abc| = 1$ et $|\overline{z}| = |z|$ : $|ab + bc + ca| = |a + b + c|$.

  > **2. Démarche.** On calcule les longueurs des côtés. L’hypothèse donne $|a + b|$, d’où l’on déduit $|a - b|$.

  Pour $a$ et $b$ dans $\mathbb{U}$ :

  $$
  |a + b|^2 = (a + b)(\overline{a} + \overline{b}) = 1 + a\overline{b} + \overline{a}b + 1 = 2 + 2\operatorname{Re}(a\overline{b}),
  $$

  car $\overline{a}b$ est le conjugué de $a\overline{b}$. De même, $|a - b|^2 = 2 - 2\operatorname{Re}(a\overline{b})$. En additionnant, $|a + b|^2 + |a - b|^2 = 4$.

  Or $a + b = -c$, donc $|a + b| = 1$ et $|a - b|^2 = 4 - 1 = 3$. Les trois nombres jouent le même rôle, donc on a aussi $|b - c|^2 = |c - a|^2 = 3$. Les trois côtés du triangle ont la même longueur, $\sqrt{3}$ : il est équilatéral.

  > **3. Démarche.** On conjugue l’égalité pour en obtenir une seconde. Les couples $(a\,;\,b)$ et $(-c\,;\,-d)$ ont alors la même somme et le même produit, donc ce sont les racines du même polynôme.

  Soit $s = a + b = -(c + d)$.

  **Si $s = 0$**, alors $b = -a$ et $d = -c$ : les deux paires sont trouvées.

  **Si $s \neq 0$**, on conjugue $a + b = -(c + d)$ :

  $$
  \frac{1}{a} + \frac{1}{b} = -\left(\frac{1}{c} + \frac{1}{d}\right), \qquad \text{c’est-à-dire} \qquad \frac{a + b}{ab} = \frac{-(c + d)}{cd}.
  $$

  Les deux numérateurs sont égaux à $s \neq 0$, donc $ab = cd$. Ainsi

  $$
  \begin{cases} a + b = (-c) + (-d) \\ ab = (-c)(-d) \end{cases}
  $$

  et, pour tout $z \in \C$ :

  $$
  (z - a)(z - b) = z^2 - (a + b)z + ab = (z + c)(z + d).
  $$

  En prenant $z = a$, on obtient $0 = (a + c)(a + d)$, donc $a = -c$ ou $a = -d$. Dans le premier cas, l’égalité des sommes donne $b = -d$ ; dans le second, $b = -c$.

  Dans tous les cas, les quatre nombres se regroupent en deux paires de nombres opposés.

  **Géométriquement**, deux nombres opposés de $\mathbb{U}$ sont les extrémités d’un diamètre du cercle. Si les quatre points sont différents, ce sont les extrémités de deux diamètres : le quadrilatère a des diagonales de même longueur qui se coupent en leur milieu. C’est un **rectangle**.

  > **4. Démarche.** On écrit $1$ comme un quatrième nombre de module $1$ : la question 3 fait alors tout le travail.

  L’égalité $a + b + c = 1$ s’écrit $a + b + c + (-1) = 0$, et $-1 \in \mathbb{U}$. D’après la question 3, ces quatre nombres forment deux paires d’opposés. L’opposé de $-1$ est $1$ : l’un des nombres $a$, $b$, $c$ vaut donc $1$, et les deux autres sont opposés. Réciproquement, $1 + u + (-u) = 1$ pour tout $u \in \mathbb{U}$.

  Les triplets cherchés sont $(1\,;\,u\,;\,-u)$, où $u \in \mathbb{U}$, et ceux que l’on obtient en changeant l’ordre des trois nombres.

  Si de plus $abc = 1$, alors $1 \times u \times (-u) = -u^2 = 1$, donc $u^2 = -1$ et $u = \mathrm{i}$ ou $u = -\mathrm{i}$. Les triplets sont $(1\,;\,\mathrm{i}\,;\,-\mathrm{i})$ et les cinq autres obtenus en changeant l’ordre.

  **À retenir.** Sur le cercle trigonométrique, conjuguer revient à prendre l’inverse : toute relation sur des sommes en donne une seconde, gratuite. Et deux couples qui ont la même somme et le même produit sont les mêmes, à l’ordre près.
---
