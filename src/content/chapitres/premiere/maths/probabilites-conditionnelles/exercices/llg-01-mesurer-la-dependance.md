---
titre: Jusqu’où deux événements peuvent-ils dépendre l’un de l’autre ?
type: llg
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - probabilites-conditionnelles
  - second-degre
ordre: 1
enonce: |
  1. Un événement $A$ peut-il être indépendant de lui-même ? Déterminer les valeurs possibles de $P(A)$ dans ce cas.
  2. On lance un dé équilibré à six faces. Trouver deux événements indépendants, qui ne sont ni impossibles ni certains.
  3. On lance un dé équilibré à **sept** faces, numérotées de $1$ à $7$. Montrer que si deux événements sont indépendants, alors l’un des deux est impossible ou certain.
  4. Soit $A$ et $B$ deux événements quelconques d’une expérience aléatoire. L’écart à l’indépendance est mesuré par le nombre

     $$
     D = P(A \cap B) - P(A)\,P(B).
     $$

     Montrer que $D = P(A \cap B)\,P(\overline{A} \cap \overline{B}) - P(A \cap \overline{B})\,P(\overline{A} \cap B)$.
  5. En déduire que $-\dfrac{1}{4} \leq D \leq \dfrac{1}{4}$, et décrire les situations où $D = \dfrac{1}{4}$, puis celles où $D = -\dfrac{1}{4}$.
indices:
  - |
    Piste générale : pour 1 et 3, écris simplement la définition de l’indépendance avec des nombres. Pour 4, quatre probabilités de somme $1$ suffisent à tout exprimer : donne-leur un nom à chacune.
  - |
    Plus précis : pour 3, si $A$ contient $a$ faces, $B$ en contient $b$ et $A \cap B$ en contient $c$, alors $7c = ab$. Pour 5, quand deux nombres positifs ont une somme inférieure ou égale à $1$, leur produit vaut au plus $\dfrac{1}{4}$ : démontre-le avec $(x - t)^2 \geq 0$.
correction: |
  > **1. Démarche.** On applique la définition de l’indépendance au couple formé de $A$ et de $A$, avec $A \cap A = A$.

  $A$ est indépendant de lui-même si et seulement si $P(A \cap A) = P(A) \times P(A)$, c’est-à-dire $P(A) = P(A)^2$, ou encore $P(A)\bigl(1 - P(A)\bigr) = 0$. C’est possible, mais seulement si $P(A) = 0$ ou $P(A) = 1$.

  > **2. Démarche.** On cherche deux événements dont les probabilités se multiplient bien, par exemple $\dfrac{1}{2}$ et $\dfrac{1}{3}$.

  Soit $A$ : « le résultat est pair » et $B$ : « le résultat est $1$ ou $2$ ». Alors $P(A) = \dfrac{1}{2}$, $P(B) = \dfrac{1}{3}$ et $A \cap B$ : « le résultat est $2$ » a pour probabilité $\dfrac{1}{6} = \dfrac{1}{2} \times \dfrac{1}{3}$. Les deux événements sont indépendants.

  > **3. Démarche.** On traduit l’indépendance par une égalité entre nombres entiers : le fait que $7$ soit premier bloque tout.

  On note $a$, $b$ et $c$ les nombres de faces qui réalisent $A$, $B$ et $A \cap B$. Le dé est équilibré, donc l’indépendance s’écrit $\dfrac{c}{7} = \dfrac{a}{7} \times \dfrac{b}{7}$, c’est-à-dire

  $$
  7c = ab.
  $$

  Si $a = 0$ ou $b = 0$, l’un des événements est impossible. Sinon, $7$ divise le produit $ab$. Comme $7$ est premier, il apparaît dans la décomposition en facteurs premiers de $a$ ou dans celle de $b$ : l’un des deux entiers est un multiple de $7$. Or $1 \leq a \leq 7$ et $1 \leq b \leq 7$ : cet entier vaut $7$, et l’événement correspondant est certain.

  > **4. Démarche.** On note $x$, $y$, $z$ et $t$ les quatre probabilités de l’arbre ou du tableau croisé, et on utilise $x + y + z + t = 1$.

  On pose $x = P(A \cap B)$, $y = P(A \cap \overline{B})$, $z = P(\overline{A} \cap B)$ et $t = P(\overline{A} \cap \overline{B})$. Alors $x + y + z + t = 1$, $P(A) = x + y$ et $P(B) = x + z$. Donc

  $$
  \begin{aligned}
  D &= x - (x + y)(x + z) \\
  &= x - x^2 - xz - xy - yz \\
  &= x(1 - x - y - z) - yz \\
  &= xt - yz,
  \end{aligned}
  $$

  car $1 - x - y - z = t$. C’est l’égalité demandée.

  > **5. Démarche.** On majore $xt$ et $yz$ séparément. Le produit de deux nombres positifs dont la somme ne dépasse pas $1$ vaut au plus $\dfrac{1}{4}$.

  Pour tous réels $x$ et $t$, $(x + t)^2 - 4xt = (x - t)^2 \geq 0$, donc $xt \leq \dfrac{(x + t)^2}{4}$. Ici $0 \leq x + t \leq 1$, donc $0 \leq xt \leq \dfrac{1}{4}$. De même, $0 \leq yz \leq \dfrac{1}{4}$. Par conséquent :

  $$
  -\frac{1}{4} \leq -yz \leq xt - yz \leq xt \leq \frac{1}{4}.
  $$

  **Cas $D = \dfrac{1}{4}$.** Il faut $xt = \dfrac{1}{4}$, donc à la fois $x = t$ et $x + t = 1$ :

  $$
  \begin{cases} x = t \\ x + t = 1 \end{cases}
  \iff
  \begin{cases} x = \dfrac{1}{2} \\[2mm] t = \dfrac{1}{2} \end{cases}
  $$

  et alors $y = z = 0$. Réciproquement, ces valeurs donnent bien $D = \dfrac{1}{4}$. Ce sont les situations où $A$ et $B$ se réalisent toujours en même temps (à un événement de probabilité nulle près), avec $P(A) = P(B) = \dfrac{1}{2}$.

  **Cas $D = -\dfrac{1}{4}$.** De même, $y = z = \dfrac{1}{2}$ et $x = t = 0$ : un seul des deux événements se réalise à chaque fois, avec $P(A) = P(B) = \dfrac{1}{2}$. Par exemple, « pile » et « face » avec une pièce équilibrée.

  **À retenir.** L’indépendance est une égalité entre nombres : avec des issues équiprobables, elle devient une égalité entre entiers. Et pour démontrer une formule sur deux événements, on nomme les quatre probabilités du tableau croisé, dont la somme vaut $1$.
---
