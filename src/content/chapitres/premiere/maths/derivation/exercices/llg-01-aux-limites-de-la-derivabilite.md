---
titre: Aux limites de la dérivabilité
type: llg
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - derivation
  - variations-courbes
ordre: 1
enonce: |
  Les questions 1 à 3 sont indépendantes. La question 5 utilise la question 4.

  1. Soit $f$ la fonction définie sur $\R$ par $f(x) = x\,|x|$. Montrer que $f$ est dérivable sur $\R$ et donner une expression de $f'(x)$ valable pour tout réel $x$.
  2. Soit $g$ une fonction définie sur $\R$ telle que, pour tout réel $x$, $|g(x)| \leq x^2$. Montrer que $g$ est dérivable en $0$ et déterminer $g'(0)$.
  3. Soit $h$ la fonction définie sur $\R$ par $h(x) = x^2$ si $x$ est rationnel, et $h(x) = 0$ si $x$ est irrationnel. Montrer que $h$ est dérivable en $0$, mais pas en $1$. On admettra qu’il existe des nombres rationnels non nuls et des nombres irrationnels aussi proches de $0$ que l’on veut.
  4. Soit $u$ et $v$ deux fonctions dérivables sur $\R$, telles que $u(x) \leq v(x)$ pour tout réel $x$. On suppose qu’il existe un réel $a$ tel que $u(a) = v(a)$. Montrer que $u'(a) = v'(a)$. Interpréter graphiquement.
  5. Déterminer toutes les fonctions polynômes $P$ de degré inférieur ou égal à $2$ telles que $P(3) = 7$ et, pour tout réel $x$,

     $$
     2x \leq P(x) \leq x^2 + 1.
     $$
indices:
  - |
    Piste générale : pour les trois premières questions, reviens à la définition, le taux de variation entre $a$ et $a + t$ quand $t$ tend vers $0$. Pour 4, une différence de fonctions qui atteint son minimum. Pour 5, cherche un réel où les deux fonctions qui encadrent $P$ sont égales.
  - |
    Plus précis : pour 3, en $1$, calcule le taux de variation pour $t$ rationnel, puis pour $t$ irrationnel : tendent-ils vers le même nombre ? Pour 5, prends $x = 1$ : tu obtiens $P(1)$, puis $P'(1)$ grâce à la question 4.
correction: |
  > **1. Démarche.** Pour $x > 0$ et pour $x < 0$, $f$ est un polynôme. Seul le point $0$ pose problème : on y revient à la définition.

  - Sur $\interoo{0}{+\infty}$, $f(x) = x^2$, donc $f'(x) = 2x$.
  - Sur $\interoo{-\infty}{0}$, $f(x) = -x^2$, donc $f'(x) = -2x$.
  - En $0$, pour $t \neq 0$ :

  $$
  \frac{f(0 + t) - f(0)}{t} = \frac{t\,|t|}{t} = |t|,
  $$

  qui tend vers $0$ quand $t$ tend vers $0$. Donc $f$ est dérivable en $0$ et $f'(0) = 0$.

  Finalement $f$ est dérivable sur $\R$ et, pour tout réel $x$, $f'(x) = 2|x|$. La fonction $x \mapsto |x|$ n’est pas dérivable en $0$, mais la multiplier par $x$ « efface » le point anguleux.

  > **2. Démarche.** On ne connaît pas $g$, mais l’hypothèse suffit à encadrer son taux de variation en $0$.

  Avec $x = 0$, $|g(0)| \leq 0$, donc $g(0) = 0$. Pour $t \neq 0$ :

  $$
  \left|\frac{g(t) - g(0)}{t}\right| = \frac{|g(t)|}{|t|} \leq \frac{t^2}{|t|} = |t|.
  $$

  Le taux de variation est compris entre $-|t|$ et $|t|$, deux nombres qui tendent vers $0$ quand $t$ tend vers $0$. Il tend donc vers $0$ : $g$ est dérivable en $0$ et $g'(0) = 0$.

  > **3. Démarche.** En $0$, la question 2 s’applique. En $1$, on montre que le taux de variation ne se rapproche pas d’un seul nombre : il se comporte différemment selon que $t$ est rationnel ou non.

  **En $0$.** Pour tout réel $x$, $h(x)$ vaut $x^2$ ou $0$, donc $|h(x)| \leq x^2$. D’après la question 2, $h$ est dérivable en $0$ et $h'(0) = 0$.

  **En $1$.** On a $h(1) = 1$, car $1$ est rationnel. Soit $t \neq 0$.

  - Si $t$ est rationnel, $1 + t$ est rationnel et le taux vaut $\dfrac{(1 + t)^2 - 1}{t} = 2 + t$ : il se rapproche de $2$ quand $t$ se rapproche de $0$.
  - Si $t$ est irrationnel, $1 + t$ est irrationnel (sinon $t = (1 + t) - 1$ serait rationnel) et le taux vaut $\dfrac{0 - 1}{t} = -\dfrac{1}{t}$ : il devient aussi grand que l’on veut en valeur absolue.

  Comme il existe des $t$ des deux sortes aussi proches de $0$ que l’on veut, le taux de variation n’a pas de limite finie en $0$ : $h$ n’est pas dérivable en $1$.

  Une fonction peut donc être dérivable en un point tout en étant très irrégulière partout autour.

  > **4. Démarche.** La fonction $w = v - u$ est positive et s’annule en $a$ : elle y atteint son minimum.

  $w$ est dérivable sur $\R$, comme différence de fonctions dérivables. Pour tout réel $x$, $w(x) \geq 0 = w(a)$ : $w$ admet un minimum en $a$. D’après le cours, sa dérivée s’annule en $a$ : $w'(a) = v'(a) - u'(a) = 0$, donc $u'(a) = v'(a)$.

  Graphiquement, la courbe de $u$ est sous celle de $v$ et la touche au point d’abscisse $a$. En ce point, les deux courbes ont la même tangente : elles ne peuvent pas se couper « de travers », sinon l’une passerait au-dessus de l’autre.

  > **5. Démarche.** L’écart $x^2 + 1 - 2x = (x - 1)^2$ s’annule en $1$ : en ce point, $P$ n’a pas le choix. La question 4 donne aussi $P'(1)$. Avec $P(3) = 7$, on a trois équations pour trois coefficients.

  **Analyse.** Pour $x = 1$, l’encadrement devient $2 \leq P(1) \leq 2$, donc $P(1) = 2$. Les fonctions $u : x \mapsto 2x$ et $P$ vérifient les hypothèses de la question 4 avec $a = 1$, donc $P'(1) = u'(1) = 2$.

  On écrit $P(x) = \alpha x^2 + \beta x + \gamma$, donc $P'(x) = 2\alpha x + \beta$. Alors :

  $$
  \begin{cases} \alpha + \beta + \gamma = 2 \\ 2\alpha + \beta = 2 \\ 9\alpha + 3\beta + \gamma = 7 \end{cases}
  \iff
  \begin{cases} \beta = 2 - 2\alpha \\ \gamma = \alpha \\ 4\alpha + 6 = 7 \end{cases}
  \iff
  \begin{cases} \alpha = \dfrac{1}{4} \\[2mm] \beta = \dfrac{3}{2} \\[2mm] \gamma = \dfrac{1}{4} \end{cases}
  $$

  **Synthèse.** Soit $P(x) = \dfrac{x^2 + 6x + 1}{4}$. Alors $P(3) = \dfrac{9 + 18 + 1}{4} = 7$ et, pour tout réel $x$ :

  $$
  P(x) - 2x = \frac{(x - 1)^2}{4} \geq 0 \qquad \text{et} \qquad x^2 + 1 - P(x) = \frac{3(x - 1)^2}{4} \geq 0.
  $$

  L’unique solution est $P(x) = \dfrac{x^2 + 6x + 1}{4}$.

  **À retenir.** Quand une fonction n’est pas donnée par une formule habituelle, on revient au taux de variation. Et quand une fonction est coincée entre deux autres qui se touchent, le point de contact impose à la fois sa valeur et sa dérivée.
---
