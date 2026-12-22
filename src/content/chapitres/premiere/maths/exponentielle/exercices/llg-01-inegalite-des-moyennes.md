---
titre: L’inégalité des moyennes grâce à l’exponentielle
type: llg
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - exponentielle
  - variations-courbes
ordre: 1
enonce: |
  1. Montrer que, pour tout réel $x$, $\mathrm{e}^x \geq \mathrm{e}\,x$, et que l’égalité n’a lieu que pour $x = 1$.
  2. Soit $a$, $b$ et $c$ trois réels strictement positifs, et $m = \dfrac{a + b + c}{3}$ leur moyenne. Montrer que

     $$
     abc \leq m^3,
     $$

     et que l’égalité n’a lieu que si $a = b = c$.
  3. Énoncer et démontrer le résultat analogue pour $n$ réels strictement positifs, où $n$ est un entier supérieur ou égal à $2$.
  4. Sans dériver, déterminer le minimum sur $\interoo{0}{+\infty}$ de la fonction $f$ définie par $f(x) = x^2 + \dfrac{16}{x}$.
  5. Montrer que, pour tout entier $n \geq 2$,

     $$
     1 \times 2 \times 3 \times \cdots \times n < \left(\frac{n + 1}{2}\right)^n.
     $$
indices:
  - |
    Piste générale : pour 2, applique la question 1 trois fois, à trois réels bien choisis, puis multiplie les inégalités. Les exponentielles se regroupent : que doit valoir la somme des exposants pour que tout se simplifie ?
  - |
    Plus précis : applique la question 1 à $\dfrac{a}{m}$, $\dfrac{b}{m}$ et $\dfrac{c}{m}$, dont la somme vaut $3$. Pour 4, écris $x^2 + \dfrac{16}{x}$ comme une somme de trois termes dont le **produit** est constant.
correction: |
  > **1. Démarche.** On étudie le signe de la différence $\mathrm{e}^x - \mathrm{e}\,x$ avec ses variations.

  Soit $g(x) = \mathrm{e}^x - \mathrm{e}\,x$, dérivable sur $\R$. Alors $g'(x) = \mathrm{e}^x - \mathrm{e}^1$, qui est strictement négatif pour $x < 1$, nul pour $x = 1$ et strictement positif pour $x > 1$. Donc $g$ est strictement décroissante sur $\interof{-\infty}{1}$ et strictement croissante sur $\interfo{1}{+\infty}$ : elle admet un minimum $g(1) = \mathrm{e} - \mathrm{e} = 0$, atteint seulement en $1$.

  Donc $\mathrm{e}^x \geq \mathrm{e}\,x$ pour tout réel $x$, avec égalité seulement si $x = 1$.

  > **2. Démarche.** On veut un produit $abc$ à droite et des exponentielles qui se simplifient à gauche. En divisant chaque nombre par la moyenne, la somme des exposants devient $3$, quels que soient $a$, $b$ et $c$.

  Comme $m > 0$, la question 1 donne

  $$
  \mathrm{e}^{\frac{a}{m}} \geq \mathrm{e} \times \frac{a}{m}, \qquad
  \mathrm{e}^{\frac{b}{m}} \geq \mathrm{e} \times \frac{b}{m}, \qquad
  \mathrm{e}^{\frac{c}{m}} \geq \mathrm{e} \times \frac{c}{m}.
  $$

  Tous ces nombres sont strictement positifs : on peut multiplier les inégalités membre à membre.

  $$
  \mathrm{e}^{\frac{a + b + c}{m}} \geq \mathrm{e}^3 \times \frac{abc}{m^3}.
  $$

  Or $a + b + c = 3m$, donc le membre de gauche vaut $\mathrm{e}^3$. En divisant par $\mathrm{e}^3 > 0$, on obtient $1 \geq \dfrac{abc}{m^3}$, c’est-à-dire $abc \leq m^3$.

  **Cas d’égalité.** Si l’un des trois nombres $\dfrac{a}{m}$, $\dfrac{b}{m}$, $\dfrac{c}{m}$ est différent de $1$, l’inégalité correspondante est stricte, et le produit aussi. L’égalité impose donc $\dfrac{a}{m} = \dfrac{b}{m} = \dfrac{c}{m} = 1$, c’est-à-dire $a = b = c$. Réciproquement, si $a = b = c$, alors $m = a$ et $abc = a^3 = m^3$.

  > **3. Démarche.** La démonstration ne dépend pas du nombre de termes : on remplace $3$ par $n$.

  Soit $a_1$, $a_2$, …, $a_n$ des réels strictement positifs et $m = \dfrac{a_1 + a_2 + \cdots + a_n}{n}$. Alors

  $$
  a_1 \times a_2 \times \cdots \times a_n \leq m^n,
  $$

  avec égalité seulement si tous les nombres sont égaux.

  En effet, on multiplie les $n$ inégalités $\mathrm{e}^{\frac{a_k}{m}} \geq \mathrm{e} \times \dfrac{a_k}{m}$, entre nombres strictement positifs. La somme des exposants vaut $\dfrac{a_1 + \cdots + a_n}{m} = n$, donc

  $$
  \mathrm{e}^n \geq \mathrm{e}^n \times \frac{a_1 \times a_2 \times \cdots \times a_n}{m^n},
  $$

  et on divise par $\mathrm{e}^n > 0$. Le cas d’égalité se traite comme à la question 2.

  > **4. Démarche.** L’inégalité des moyennes majore un produit quand la somme est connue, ou minore une somme quand le produit est connu. On coupe $\dfrac{16}{x}$ en deux pour que les $x$ disparaissent du produit.

  Pour $x > 0$, $f(x) = x^2 + \dfrac{8}{x} + \dfrac{8}{x}$. Le produit de ces trois nombres strictement positifs vaut $x^2 \times \dfrac{8}{x} \times \dfrac{8}{x} = 64$, et leur moyenne est $m = \dfrac{f(x)}{3}$. D’après la question 2 :

  $$
  64 \leq m^3, \qquad \text{c’est-à-dire} \qquad 4^3 \leq m^3.
  $$

  La fonction cube est strictement croissante, donc $m \geq 4$ et $f(x) \geq 12$.

  L’égalité a lieu si et seulement si $x^2 = \dfrac{8}{x}$, c’est-à-dire $x^3 = 8$, soit $x = 2$. On vérifie : $f(2) = 4 + 8 = 12$.

  Le minimum de $f$ sur $\interoo{0}{+\infty}$ est $12$, atteint en $x = 2$ seulement.

  > **5. Démarche.** Le membre de gauche est un produit : on calcule la moyenne de ses facteurs.

  On applique la question 3 aux nombres $1$, $2$, …, $n$. Leur moyenne est

  $$
  m = \frac{1}{n} \times \frac{n(n + 1)}{2} = \frac{n + 1}{2}.
  $$

  Comme $n \geq 2$, ces nombres ne sont pas tous égaux : l’inégalité est stricte, et $1 \times 2 \times \cdots \times n < \left(\dfrac{n + 1}{2}\right)^n$.

  Par exemple, pour $n = 4$ : $24 < 2{,}5^4 \approx 39{,}06$.

  **À retenir.** Une seule inégalité, $\mathrm{e}^x \geq \mathrm{e}\,x$, appliquée plusieurs fois puis multipliée, démontre un résultat général. L’inégalité des moyennes permet ensuite de trouver des extremums sans dériver : on cherche une somme de termes dont le produit est constant.
---
