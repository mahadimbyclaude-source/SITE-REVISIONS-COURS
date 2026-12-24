---
titre: Démonstration et trinômes à paramètre
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - second-degre
  - Calcul littéral (Seconde)
ordre: 3
enonce: |
  **Partie A — Une démonstration du cours.**

  Soit $a$, $b$, $c$ trois réels avec $a \neq 0$, $f(x) = ax^2 + bx + c$ et $\Delta = b^2 - 4ac$.

  1. Montrer que, pour tout réel $x$ : $f(x) = a\left[\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{\Delta}{4a^2}\right]$.
  2. En déduire que, si $\Delta < 0$, alors $f(x)$ est du signe de $a$ pour tout réel $x$.

  **Partie B — Un trinôme toujours positif.**

  Pour tout réel $m$, on pose $f_m(x) = mx^2 + (m + 1)x + m$.

  1. Étudier le cas $m = 0$.
  2. On suppose $m \neq 0$. Montrer que le discriminant de $f_m$ vaut $\Delta_m = (1 - m)(3m + 1)$.
  3. Déterminer l’ensemble des réels $m$ pour lesquels $f_m(x) > 0$ pour tout réel $x$.

  **Partie C — Somme des carrés des racines.**

  Pour tout réel $m$, on considère l’équation $x^2 - (m + 2)x + m = 0$.

  1. Montrer que cette équation admet toujours deux solutions distinctes $x_1$ et $x_2$.
  2. Exprimer $x_1^2 + x_2^2$ en fonction de $m$.
  3. Déterminer les valeurs de $m$ pour lesquelles $x_1^2 + x_2^2 = 10$.
indices:
  - |
    Partie A : factorise par $a$ et fais apparaître le début d’une identité remarquable. Partie B : un trinôme est strictement positif sur $\R$ quand il n’a pas de racine et que son coefficient dominant est positif. Partie C : pense à la somme et au produit des racines.
  - |
    Partie B : $\Delta_m = (m + 1)^2 - 4m^2$ est une différence de deux carrés ; il faut ensuite $m > 0$ **et** $\Delta_m < 0$, en étudiant le signe de $(1 - m)(3m + 1)$. Partie C : $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.
correction: |
  **Partie A**

  > **1. Démarche.** On part de $ax^2 + bx + c$ et on fait apparaître un carré. L’idée est que $x^2 + \dfrac{b}{a}x$ est le début du développement de $\left(x + \dfrac{b}{2a}\right)^2$.

  **Étape 1 : on factorise par $a$.** C’est possible, car $a \neq 0$ :

  $$
  f(x) = a\left[x^2 + \frac{b}{a}x + \frac{c}{a}\right].
  $$

  **Étape 2 : on fait apparaître un carré.** En développant,

  $$
  \begin{aligned}
  \left(x + \frac{b}{2a}\right)^2 &= x^2 + 2 \times x \times \frac{b}{2a} + \frac{b^2}{4a^2} \\
  &= x^2 + \frac{b}{a}x + \frac{b^2}{4a^2}.
  \end{aligned}
  $$

  Donc $x^2 + \dfrac{b}{a}x = \left(x + \dfrac{b}{2a}\right)^2 - \dfrac{b^2}{4a^2}$.

  **Étape 3 : on remplace et on réduit au même dénominateur $4a^2$.**

  $$
  \begin{aligned}
  f(x) &= a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a}\right] \\
  &= a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{4ac}{4a^2}\right] \\
  &= a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a^2}\right] \\
  &= a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].
  \end{aligned}
  $$

  C’est bien l’égalité demandée.

  > **2. Démarche.** On montre que le crochet est strictement positif. Le signe de $f(x)$ sera alors celui de $a$.

  Supposons $\Delta < 0$. Comme $4a^2 > 0$, on a $\dfrac{\Delta}{4a^2} < 0$, donc $-\dfrac{\Delta}{4a^2} > 0$.

  De plus, pour tout réel $x$, $\left(x + \dfrac{b}{2a}\right)^2 \geq 0$, car c’est un carré. Le crochet est la somme d’un nombre positif ou nul et d’un nombre strictement positif : il est **strictement positif**.

  **Conclusion.** $f(x)$ est le produit de $a$ par un nombre strictement positif : $f(x)$ est du signe de $a$ pour tout réel $x$.

  **Partie B**

  > **1. Démarche.** On remplace $m$ par $0$ et on regarde quelle fonction on obtient.

  $f_0(x) = 0 \times x^2 + (0 + 1)x + 0 = x$. C’est une fonction linéaire, et non un trinôme. Elle est négative dès que $x < 0$ : par exemple, $f_0(-1) = -1$.

  **Conclusion.** Pour $m = 0$, on n’a pas $f_m(x) > 0$ pour tout réel $x$ : cette valeur ne convient pas.

  > **2. Démarche.** On calcule $\Delta_m = b^2 - 4ac$ avec $a = m$, $b = m + 1$ et $c = m$. Pour obtenir une forme factorisée, on reconnaît une différence de deux carrés.

  $$
  \begin{aligned}
  \Delta_m &= (m + 1)^2 - 4 \times m \times m \\
  &= (m + 1)^2 - (2m)^2 \\
  &= \left[(m + 1) - 2m\right]\left[(m + 1) + 2m\right] \\
  &= (1 - m)(3m + 1).
  \end{aligned}
  $$

  > **3. Démarche.** On cherche à quelles conditions un trinôme est toujours strictement positif : il ne doit jamais s’annuler, et son signe constant doit être le signe « $+$ ».

  **Étape 1 : traduction.** Soit $m \neq 0$.

  - Si $\Delta_m \geq 0$, le trinôme a au moins une racine : il s’annule, donc il n’est pas strictement positif partout.
  - Si $\Delta_m < 0$, d’après la partie A, $f_m(x)$ est du signe de $m$ pour tout $x$. Il est donc toujours strictement positif si et seulement si $m > 0$.

  Il faut et il suffit donc que l’on ait à la fois

  $$
  \begin{cases} m > 0 \\ \Delta_m < 0 \end{cases}
  $$

  **Étape 2 : signe de $\Delta_m$.** $\Delta_m = (1 - m)(3m + 1)$ est un trinôme en $m$, de racines $1$ et $-\dfrac{1}{3}$. Son coefficient dominant est $-1 \times 3 = -3 < 0$ : il est négatif à l’extérieur de ses racines.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  m & -\infty & & -\frac{1}{3} & & 1 & & +\infty \\
  \hline
  \Delta_m & & - & 0 & + & 0 & - & \\
  \hline
  \end{array}
  $$

  Donc $\Delta_m < 0 \iff m < -\dfrac{1}{3}$ ou $m > 1$.

  **Étape 3 : on combine avec $m > 0$.** Les valeurs $m < -\dfrac{1}{3}$ sont négatives : elles sont exclues. Il reste $m > 1$.

  **Conclusion.** $f_m(x) > 0$ pour tout réel $x$ si et seulement si $m \in \interoo{1}{+\infty}$.

  **Partie C**

  > **1. Démarche.** On montre que le discriminant est strictement positif, quelle que soit la valeur de $m$.

  Ici $a = 1$, $b = -(m + 2)$ et $c = m$ :

  $$
  \begin{aligned}
  \Delta &= \left[-(m + 2)\right]^2 - 4 \times 1 \times m \\
  &= m^2 + 4m + 4 - 4m \\
  &= m^2 + 4.
  \end{aligned}
  $$

  Comme $m^2 \geq 0$, on a $\Delta \geq 4 > 0$ pour tout réel $m$.

  **Conclusion.** L’équation admet toujours deux solutions distinctes $x_1$ et $x_2$.

  > **2. Démarche.** Inutile de calculer $x_1$ et $x_2$. On exprime $x_1^2 + x_2^2$ avec la somme et le produit des racines, que l’on connaît.

  On a $x_1 + x_2 = -\dfrac{b}{a} = m + 2$ et $x_1 x_2 = \dfrac{c}{a} = m$. De plus, $(x_1 + x_2)^2 = x_1^2 + 2x_1x_2 + x_2^2$, donc

  $$
  \begin{aligned}
  x_1^2 + x_2^2 &= (x_1 + x_2)^2 - 2x_1x_2 \\
  &= (m + 2)^2 - 2m \\
  &= m^2 + 4m + 4 - 2m \\
  &= m^2 + 2m + 4.
  \end{aligned}
  $$

  > **3. Démarche.** On remplace $x_1^2 + x_2^2$ par l’expression trouvée : on obtient une équation du second degré d’inconnue $m$.

  $$
  \begin{aligned}
  & x_1^2 + x_2^2 = 10 \\
  \iff\ & m^2 + 2m + 4 = 10 \\
  \iff\ & m^2 + 2m - 6 = 0.
  \end{aligned}
  $$

  Son discriminant est $2^2 - 4 \times 1 \times (-6) = 4 + 24 = 28 > 0$, et $\sqrt{28} = \sqrt{4 \times 7} = 2\sqrt{7}$. Donc

  $$
  \begin{aligned}
  m_1 &= \frac{-2 - 2\sqrt{7}}{2} = -1 - \sqrt{7} \\
  m_2 &= \frac{-2 + 2\sqrt{7}}{2} = -1 + \sqrt{7}
  \end{aligned}
  $$

  **Conclusion.** Il y a deux valeurs possibles : $m = -1 - \sqrt{7}$ et $m = -1 + \sqrt{7}$. Elles conviennent toutes les deux, car l’équation a deux solutions pour tout réel $m$.

  **À retenir.** Un trinôme est toujours strictement positif si et seulement si $a > 0$ **et** $\Delta < 0$. Les expressions symétriques comme $x_1^2 + x_2^2$ se calculent avec la somme $-\dfrac{b}{a}$ et le produit $\dfrac{c}{a}$, sans connaître les racines.
---
