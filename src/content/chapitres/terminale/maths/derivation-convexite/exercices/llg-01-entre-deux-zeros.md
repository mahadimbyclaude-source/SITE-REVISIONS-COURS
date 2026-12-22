---
titre: Entre deux zéros, un sommet
type: llg
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - derivation-convexite
  - continuite
ordre: 1
enonce: |
  On **admet** qu’une fonction continue sur un intervalle $\interff{a}{b}$ y atteint un maximum et un minimum.

  1. Soit $a < b$ et $f$ une fonction dérivable sur $\R$ telle que $f(a) = f(b)$. Montrer qu’il existe $c \in \interoo{a}{b}$ tel que $f'(c) = 0$.
  2. Soit $a < b$ et $f$ une fonction dérivable sur $\R$. Montrer qu’il existe $c \in \interoo{a}{b}$ tel que $f(b) - f(a) = f'(c)(b - a)$. Interpréter graphiquement.
  3. Soit $f$ une fonction dérivable sur $\R$ dont la dérivée admet pour limite un réel $\ell$ en $+\infty$. Déterminer $\lim\limits_{x \to +\infty} \bigl(f(x + 1) - f(x)\bigr)$.
  4. Soit $\alpha$, $\beta$ et $\gamma$ trois réels. Montrer que l’équation $\mathrm{e}^x = \alpha x^2 + \beta x + \gamma$ a au plus trois solutions réelles.
  5. Soit $n \geq 2$ un entier, et $p$ et $q$ deux réels. Montrer que l’équation $x^n + px + q = 0$ a au plus trois solutions réelles, et au plus deux si $n$ est pair.
indices:
  - |
    Piste générale : pour 1, où se trouvent le maximum et le minimum de $f$ sur $\interff{a}{b}$ ? Pour 2, retranche à $f$ une fonction affine bien choisie pour te ramener à la question 1. Pour 4 et 5, compte les zéros de la dérivée avant ceux de la fonction.
  - |
    Plus précis : si une fonction dérivable a $k$ zéros différents, la question 1 donne un zéro de sa dérivée entre deux zéros voisins, donc au moins $k - 1$ zéros de la dérivée. Pour 4, dérive jusqu’à obtenir une fonction qui ne s’annule jamais.
correction: |
  > **1. Démarche.** La fonction part d’une valeur et y revient. Si elle n’est pas constante, elle a un extremum à l’intérieur de l’intervalle, et la dérivée s’y annule.

  $f$ est dérivable, donc continue sur $\interff{a}{b}$ : elle y atteint un maximum $M$ et un minimum $m$.

  - **Si $M = m$**, $f$ est constante sur $\interff{a}{b}$, donc $f'(c) = 0$ pour tout $c \in \interoo{a}{b}$.
  - **Si $M \neq m$**, l’un des deux est différent de la valeur commune $f(a) = f(b)$. Cet extremum est donc atteint en un réel $c$ différent de $a$ et de $b$, c’est-à-dire $c \in \interoo{a}{b}$. Comme $f$ est dérivable et admet en $c$ un extremum sur l’intervalle ouvert $\interoo{a}{b}$, $f'(c) = 0$.

  Dans tous les cas, il existe $c \in \interoo{a}{b}$ tel que $f'(c) = 0$.

  > **2. Démarche.** On « redresse » la courbe : on retranche à $f$ la fonction affine qui a la même pente que la corde. La nouvelle fonction prend la même valeur en $a$ et en $b$.

  Soit $\tau = \dfrac{f(b) - f(a)}{b - a}$ et $g(x) = f(x) - \tau x$. La fonction $g$ est dérivable sur $\R$ et

  $$
  g(b) - g(a) = f(b) - f(a) - \tau(b - a) = 0.
  $$

  D’après la question 1, il existe $c \in \interoo{a}{b}$ tel que $g'(c) = 0$. Or $g'(c) = f'(c) - \tau$, donc $f'(c) = \tau$, c’est-à-dire $f(b) - f(a) = f'(c)(b - a)$.

  Graphiquement, il existe entre $a$ et $b$ un point de la courbe où la tangente est parallèle à la corde qui joint les points d’abscisses $a$ et $b$.

  > **3. Démarche.** La question 2, appliquée entre $x$ et $x + 1$, transforme la différence en une valeur de $f'$, prise en un point qui tend lui aussi vers $+\infty$.

  Soit $x$ un réel. D’après la question 2, il existe $c_x \in \interoo{x}{x + 1}$ tel que $f(x + 1) - f(x) = f'(c_x) \times 1 = f'(c_x)$.

  Soit $I$ un intervalle ouvert contenant $\ell$. Comme $f'$ tend vers $\ell$ en $+\infty$, il existe un réel $A$ tel que $f'(t) \in I$ pour tout $t \geq A$. Si $x \geq A$, alors $c_x > x \geq A$, donc $f(x + 1) - f(x) = f'(c_x) \in I$.

  Donc $\lim\limits_{x \to +\infty} \bigl(f(x + 1) - f(x)\bigr) = \ell$.

  Par exemple, avec une fonction égale à $\sqrt{x}$ pour $x \geq 1$, dont la dérivée tend vers $0$, on retrouve que $\sqrt{x + 1} - \sqrt{x}$ tend vers $0$.

  > **4. Démarche.** On compte les zéros à partir de la dérivée la plus simple. Entre deux zéros voisins d’une fonction, il y a un zéro de sa dérivée : dériver fait perdre au plus un zéro.

  **Remarque préliminaire (R).** Si une fonction $g$ dérivable sur $\R$ a $k$ zéros différents ($k \geq 2$), rangés dans l’ordre croissant, la question 1 donne un zéro de $g'$ strictement entre deux zéros voisins : $g'$ a donc au moins $k - 1$ zéros différents. Autrement dit, si $g'$ a au plus $j$ zéros, alors $g$ en a au plus $j + 1$.

  Soit $g(x) = \mathrm{e}^x - \alpha x^2 - \beta x - \gamma$. On dérive trois fois :

  $$
  g'(x) = \mathrm{e}^x - 2\alpha x - \beta, \qquad g''(x) = \mathrm{e}^x - 2\alpha, \qquad g'''(x) = \mathrm{e}^x > 0.
  $$

  La fonction $g'''$ ne s’annule jamais. En appliquant (R) trois fois :

  - $g''$ a au plus $1$ zéro ;
  - $g'$ a au plus $2$ zéros ;
  - $g$ a au plus $3$ zéros.

  L’équation a donc au plus trois solutions réelles.

  > **5. Démarche.** Même méthode. La dérivée $nx^{n-1} + p$ est assez simple pour que l’on compte ses zéros directement, et la parité de $n$ intervient à ce moment-là.

  Soit $g(x) = x^n + px + q$, donc $g'(x) = nx^{n-1} + p$. Un zéro de $g'$ est une solution de $x^{n-1} = -\dfrac{p}{n}$.

  - **Si $n$ est pair**, $n - 1$ est impair et la fonction $x \mapsto x^{n-1}$ est strictement croissante sur $\R$ : l’équation a au plus une solution. D’après (R), $g$ a au plus deux zéros.
  - **Si $n$ est impair**, $n - 1$ est pair et non nul. La fonction $x \mapsto x^{n-1}$ est strictement décroissante sur $\interof{-\infty}{0}$ et strictement croissante sur $\interfo{0}{+\infty}$ : l’équation a au plus deux solutions. D’après (R), $g$ a au plus trois zéros.

  Dans tous les cas, l’équation $x^n + px + q = 0$ a au plus trois solutions réelles, et au plus deux si $n$ est pair. Ce nombre ne dépend pas du degré, même pour $n = 1\,000$.

  **À retenir.** Entre deux zéros d’une fonction dérivable, il y a toujours un zéro de sa dérivée. Pour majorer un nombre de solutions sans les calculer, on dérive jusqu’à une fonction dont on connaît les zéros, puis on remonte en ajoutant au plus un zéro à chaque étape.
---
