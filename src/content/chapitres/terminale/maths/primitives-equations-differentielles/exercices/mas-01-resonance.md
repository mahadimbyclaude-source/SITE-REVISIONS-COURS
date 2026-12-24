---
titre: Quand la solution particulière se cache
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - primitives-equations-differentielles
  - derivation-convexite
  - limites-fonctions
ordre: 1
enonce: |
  Pour résoudre $y' = ay + \mathrm{e}^{bx}$, on cherche d’habitude une solution particulière de la forme $x \mapsto k\,\mathrm{e}^{bx}$. Cette méthode échoue quand $b = a$ : on parle de **résonance**. Le but de l’exercice est de comprendre pourquoi, et de trouver les solutions quand même.

  **Partie A. Le cas $b \neq a$**

  Soit $a$ et $b$ deux réels distincts. On considère l’équation $(E_b)$ : $y' = ay + \mathrm{e}^{bx}$.

  1. Déterminer le réel $k$ tel que la fonction $x \mapsto k\,\mathrm{e}^{bx}$ soit solution de $(E_b)$ sur $\R$.
  2. En déduire que l’unique solution $y_b$ de $(E_b)$ telle que $y_b(0) = 0$ est définie par
     $$
     y_b(x) = \frac{\mathrm{e}^{bx} - \mathrm{e}^{ax}}{b - a}.
     $$
  3. On fixe un réel $x$. En reconnaissant un taux d’accroissement de la fonction $t \mapsto \mathrm{e}^{tx}$, montrer que $y_b(x)$ tend vers $x\,\mathrm{e}^{ax}$ quand $b$ tend vers $a$.

  **Partie B. Le cas $b = a$**

  On considère maintenant l’équation $(E_a)$ : $y' = ay + \mathrm{e}^{ax}$.

  4. Montrer qu’aucune fonction de la forme $x \mapsto k\,\mathrm{e}^{ax}$ n’est solution de $(E_a)$.
  5. Soit $y$ une fonction dérivable sur $\R$. On pose $z(x) = y(x)\,\mathrm{e}^{-ax}$. Montrer que $y$ est solution de $(E_a)$ si et seulement si $z'(x) = 1$ pour tout réel $x$.
  6. En déduire toutes les solutions de $(E_a)$, puis celle qui s’annule en $0$. Comparer avec la question 3.

  **Partie C. Une solution à étudier**

  7. Adapter la méthode de la question 5 pour résoudre l’équation $y' = -y + 2x\,\mathrm{e}^{-x}$ avec la condition $y(0) = 1$. On note $f$ la solution obtenue : vérifier que $f(x) = (x^2 + 1)\,\mathrm{e}^{-x}$.
  8. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
  9. Sans dériver le produit, déduire de l’équation que $f'(x) = -(x - 1)^2\,\mathrm{e}^{-x}$. Dresser le tableau de variations de $f$. Que se passe-t-il au point d’abscisse $1$ ?
  10. Calculer $f''(x)$, étudier la convexité de $f$ et donner les abscisses de ses points d’inflexion. Déterminer une équation de la tangente à la courbe au point d’abscisse $3$.
indices:
  - |
    Piste générale : en A, $y_b$ est la somme d’une solution particulière et d’une solution de $y' = ay$, et la limite de la question 3 est un nombre dérivé. En B et en C, le produit $z = y\,\mathrm{e}^{-ax}$ transforme l’équation en « $z'$ = une fonction connue », qu’il suffit de primitiver.
  - |
    Plus précis : $z' = (y' - ay)\,\mathrm{e}^{-ax}$. En C, avec $a = -1$, on obtient $z'(x) = 2x$. Pour la question 9, remplace $f(x)$ par son expression dans $f'(x) = -f(x) + 2x\,\mathrm{e}^{-x}$, puis factorise par $\mathrm{e}^{-x}$.
correction: |
  > **1. Démarche.** On remplace $y$ par $k\,\mathrm{e}^{bx}$ dans l’équation et on identifie.

  Si $y(x) = k\,\mathrm{e}^{bx}$, alors $y'(x) = kb\,\mathrm{e}^{bx}$, et $y$ est solution de $(E_b)$ si et seulement si, pour tout réel $x$ :

  $$
  \begin{aligned}
  & kb\,\mathrm{e}^{bx} = ak\,\mathrm{e}^{bx} + \mathrm{e}^{bx} \\
  \iff\ & k(b - a) = 1,
  \end{aligned}
  $$

  en divisant par $\mathrm{e}^{bx} > 0$. Comme $b \neq a$ : $k = \dfrac{1}{b - a}$.

  > **2. Démarche.** Les solutions sont la somme de cette solution particulière et des solutions de $y' = ay$ ; la condition initiale fixe la constante.

  D’après le cours, les solutions de $(E_b)$ sont les fonctions $x \mapsto C\,\mathrm{e}^{ax} + \dfrac{\mathrm{e}^{bx}}{b - a}$, avec $C \in \R$. La condition $y(0) = 0$ donne $C + \dfrac{1}{b - a} = 0$, donc $C = -\dfrac{1}{b - a}$, et :

  $$
  y_b(x) = \frac{\mathrm{e}^{bx} - \mathrm{e}^{ax}}{b - a}.
  $$

  > **3. Démarche.** Ici, $x$ est fixé et c’est $b$ qui varie : $y_b(x)$ est le taux d’accroissement entre $a$ et $b$ de la fonction $\varphi : t \mapsto \mathrm{e}^{tx}$.

  Soit $\varphi(t) = \mathrm{e}^{tx}$ ($x$ fixé). $\varphi$ est dérivable sur $\R$ et $\varphi'(t) = x\,\mathrm{e}^{tx}$. Or :

  $$
  y_b(x) = \frac{\varphi(b) - \varphi(a)}{b - a},
  $$

  qui tend vers $\varphi'(a) = x\,\mathrm{e}^{ax}$ quand $b$ tend vers $a$, par définition du nombre dérivé.

  > **4. Démarche.** Même calcul qu’à la question 1, avec $b = a$ : l’identification mène à une égalité impossible.

  **Étape 1 : calcul de $y' - ay$.** Si $y(x) = k\,\mathrm{e}^{ax}$, alors $y'(x) = ak\,\mathrm{e}^{ax}$, donc

  $$
  \begin{aligned}
  y'(x) - ay(x) &= ak\,\mathrm{e}^{ax} - ak\,\mathrm{e}^{ax} \\
  &= 0.
  \end{aligned}
  $$

  **Étape 2 : comparaison avec le second membre.** Pour que $y$ soit solution, il faudrait $0 = \mathrm{e}^{ax}$ pour tout $x$. C’est impossible, car une exponentielle est strictement positive.

  **Conclusion.** Aucune fonction $x \mapsto k\,\mathrm{e}^{ax}$ n’est solution. Ces fonctions sont toutes solutions de l’équation sans second membre $y' = ay$ : elles ne peuvent pas « produire » le second membre $\mathrm{e}^{ax}$.

  > **5. Démarche.** On dérive le produit $z = y \times \mathrm{e}^{-ax}$ et on fait apparaître $y' - ay$.

  **Étape 1 : dérivée de $z$.** $z(x) = y(x)\,\mathrm{e}^{-ax}$ est un produit de fonctions dérivables :

  $$
  \begin{aligned}
  z'(x) &= y'(x)\,\mathrm{e}^{-ax} - a\,y(x)\,\mathrm{e}^{-ax} \\
  &= \big(y'(x) - a\,y(x)\big)\,\mathrm{e}^{-ax}.
  \end{aligned}
  $$

  **Étape 2 : équivalence.** On multiplie par $\mathrm{e}^{ax}$, qui n’est jamais nul :

  $$
  \begin{aligned}
  & z'(x) = 1 \\
  \iff\ & \big(y'(x) - a\,y(x)\big)\,\mathrm{e}^{-ax} = 1 \\
  \iff\ & y'(x) - a\,y(x) = \mathrm{e}^{ax}.
  \end{aligned}
  $$

  **Conclusion.** $y$ est solution de $(E_a)$ si et seulement si $z'(x) = 1$ pour tout réel $x$.

  > **6. Démarche.** Les fonctions de dérivée $1$ sont les primitives de la fonction constante $1$ ; on revient ensuite à $y = z\,\mathrm{e}^{ax}$.

  **Étape 1 : trouver $z$, puis $y$.** $z' = 1$ sur $\R$ si et seulement si $z(x) = x + C$, avec $C \in \R$ (deux primitives diffèrent d’une constante). Comme $y(x) = z(x)\,\mathrm{e}^{ax}$, les solutions de $(E_a)$ sont les fonctions :

  $$
  x \mapsto (x + C)\,\mathrm{e}^{ax}, \qquad C \in \R.
  $$

  **Étape 2 : la solution qui s’annule en $0$.** Celle qui s’annule en $0$ correspond à $C = 0$ : c’est $x \mapsto x\,\mathrm{e}^{ax}$. C’est exactement la limite obtenue à la question 3 : la solution du cas « résonant » est la limite des solutions des cas voisins. Le facteur $x$ qui apparaît vient de la dérivée de $t \mapsto \mathrm{e}^{tx}$.

  > **7. Démarche.** Avec $a = -1$, on pose $z(x) = y(x)\,\mathrm{e}^{x}$ : le calcul de la question 5 donne $z' = 2x$.

  Pour $y$ dérivable, on pose $z(x) = y(x)\,\mathrm{e}^{x}$. Alors $z'(x) = \big(y'(x) + y(x)\big)\,\mathrm{e}^{x}$, donc :

  $$
  \begin{aligned}
  & y' = -y + 2x\,\mathrm{e}^{-x} \\
  \iff\ & y' + y = 2x\,\mathrm{e}^{-x} \\
  \iff\ & z'(x) = 2x \text{ pour tout } x.
  \end{aligned}
  $$

  Donc $z(x) = x^2 + C$ et $y(x) = (x^2 + C)\,\mathrm{e}^{-x}$. La condition $y(0) = 1$ donne $C = 1$ : $f(x) = (x^2 + 1)\,\mathrm{e}^{-x}$.

  > **8. Démarche.** En $-\infty$, les deux facteurs tendent vers $+\infty$. En $+\infty$, c’est une forme indéterminée, levée par les croissances comparées.

  En $-\infty$ : $x^2 + 1 \to +\infty$ et $\mathrm{e}^{-x} \to +\infty$, donc $f(x) \to +\infty$.

  En $+\infty$ : $f(x) = x^2\,\mathrm{e}^{-x} + \mathrm{e}^{-x} = \dfrac{x^2}{\mathrm{e}^{x}} + \mathrm{e}^{-x}$. Par croissances comparées, $\dfrac{x^2}{\mathrm{e}^{x}} \to 0$, et $\mathrm{e}^{-x} \to 0$ : donc $f(x) \to 0$.

  > **9. Démarche.** $f$ vérifie l’équation, donc $f' = -f + 2x\,\mathrm{e}^{-x}$ : on remplace et on reconnaît une identité remarquable.

  **Étape 1 : dérivée.**

  $$
  \begin{aligned}
  f'(x) &= -(x^2 + 1)\,\mathrm{e}^{-x} + 2x\,\mathrm{e}^{-x} \\
  &= -(x^2 - 2x + 1)\,\mathrm{e}^{-x} \\
  &= -(x - 1)^2\,\mathrm{e}^{-x}.
  \end{aligned}
  $$

  **Étape 2 : variations.** Pour tout réel $x$, $f'(x) \leq 0$, avec égalité seulement en $x = 1$. Donc $f$ est strictement décroissante sur $\R$, de $+\infty$ à $0$.

  | $x$ | $-\infty$ | | $1$ | | $+\infty$ |
  | --- | --- | --- | --- | --- | --- |
  | $f'(x)$ | | $-$ | $0$ | $-$ | |
  | $f$ | $+\infty$ | $\searrow$ | $\dfrac{2}{\mathrm{e}}$ | $\searrow$ | $0$ |

  **Conclusion.** Au point d’abscisse $1$, la tangente est horizontale ($f'(1) = 0$), mais $f$ n’y a **pas** d’extremum : la dérivée s’annule sans changer de signe.

  > **10. Démarche.** On dérive $f'(x) = -(x - 1)^2\,\mathrm{e}^{-x}$ comme un produit, on factorise par $(x - 1)\,\mathrm{e}^{-x}$, puis on étudie le signe.

  **Étape 1 : dérivée seconde.** On dérive le produit $f'(x) = -(x - 1)^2\,\mathrm{e}^{-x}$, puis on factorise :

  $$
  \begin{aligned}
  f''(x) &= -2(x - 1)\,\mathrm{e}^{-x} + (x - 1)^2\,\mathrm{e}^{-x} \\
  &= (x - 1)(x - 1 - 2)\,\mathrm{e}^{-x} \\
  &= (x - 1)(x - 3)\,\mathrm{e}^{-x}.
  \end{aligned}
  $$

  **Étape 2 : signe et convexité.** Comme $\mathrm{e}^{-x} > 0$, $f''(x)$ a le signe du trinôme $(x - 1)(x - 3)$, positif à l’extérieur de ses racines $1$ et $3$ :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 1 & & 3 & & +\infty \\
  \hline
  f''(x) & & + & 0 & - & 0 & + & \\
  \hline
  f & & \text{convexe} & & \text{concave} & & \text{convexe} & \\
  \hline
  \end{array}
  $$

  **Étape 3 : points d’inflexion.** $f''$ s’annule en changeant de signe en $1$ et en $3$ : la courbe a deux points d’inflexion, d’abscisses $1$ et $3$. En $1$, la tangente horizontale traverse la courbe, ce qui explique la question 9.

  **Étape 4 : tangente au point d’abscisse $3$.** On a $f(3) = 10\,\mathrm{e}^{-3}$ et $f'(3) = -(3 - 1)^2\,\mathrm{e}^{-3} = -4\,\mathrm{e}^{-3}$. L’équation est

  $$
  \begin{aligned}
  y &= -4\,\mathrm{e}^{-3}(x - 3) + 10\,\mathrm{e}^{-3} \\
  &= \mathrm{e}^{-3}(-4x + 12 + 10) \\
  &= \mathrm{e}^{-3}(22 - 4x).
  \end{aligned}
  $$

  **Conclusion.** $f$ est convexe sur $\interof{-\infty}{1}$, concave sur $\interff{1}{3}$ et convexe sur $\interfo{3}{+\infty}$. La tangente au point d’inflexion d’abscisse $3$ a pour équation $y = \mathrm{e}^{-3}(22 - 4x)$.

  **À retenir.** Pour résoudre $y' = ay + g(x)$ quand la forme habituelle échoue, on pose $z = y\,\mathrm{e}^{-ax}$ : l’équation devient $z' = g(x)\,\mathrm{e}^{-ax}$, et il suffit de trouver une primitive. Quand une fonction vérifie une équation différentielle, on lit sa dérivée directement dans l’équation, sans dériver son expression.
---
