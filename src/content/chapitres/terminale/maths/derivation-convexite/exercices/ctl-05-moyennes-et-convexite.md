---
titre: Convexité et inégalité entre moyennes
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - derivation-convexite
  - continuite
ordre: 5

enonce: |
  **Partie A. Convexité et cordes.** Soit $f$ une fonction convexe sur un intervalle $I$, et $a < b$ deux réels de $I$. On note $A\big(a\,;\,f(a)\big)$ et $B\big(b\,;\,f(b)\big)$.

  1. Montrer que la droite $(AB)$ a pour équation $y = f(a) + \dfrac{f(b) - f(a)}{b - a}(x - a)$.
  2. Soit $t \in \interff{0}{1}$ et $x_t = (1 - t)a + tb$. Montrer que $x_t \in \interff{a}{b}$, puis que le point de $(AB)$ d’abscisse $x_t$ a pour ordonnée $(1 - t)f(a) + t\,f(b)$.
  3. En déduire que, pour tout $t \in \interff{0}{1}$, $f\big((1 - t)a + tb\big) \leq (1 - t)f(a) + t\,f(b)$. Que retrouve-t-on pour $t = \dfrac{1}{2}$ ?

  **Partie B. Moyenne arithmétique et moyenne géométrique.**

  1. Montrer que, pour tous réels $a$ et $b$, $\mathrm{e}^{\frac{a + b}{2}} \leq \dfrac{\mathrm{e}^a + \mathrm{e}^b}{2}$.
  2. Soit $x$ et $y$ deux réels strictement positifs. Justifier qu’il existe des réels $a$ et $b$ tels que $\mathrm{e}^a = x$ et $\mathrm{e}^b = y$.
  3. Montrer que $\mathrm{e}^{\frac{a + b}{2}} = \sqrt{xy}$, et en déduire que $\sqrt{xy} \leq \dfrac{x + y}{2}$.
  4. Retrouver ce résultat directement, en calculant $\dfrac{x + y}{2} - \sqrt{xy}$. Dans quel cas a-t-on égalité ?

  **Partie C. Applications.**

  1. Parmi tous les rectangles de périmètre $20$ cm, montrer que l’aire est au plus $25$ cm². Pour quel rectangle est-elle atteinte ?
  2. Montrer que, pour tout réel $x > 0$, $x + \dfrac{1}{x} \geq 2$.
  3. En appliquant la partie A avec $t = \dfrac{1}{3}$, montrer que, pour tous réels $x > 0$ et $y > 0$, $x^2 y \leq \left(\dfrac{2x + y}{3}\right)^3$. En déduire qu’une boîte à base carrée de côté $x$ et de hauteur $y$ (en mètres), avec $2x + y = 3$, a un volume d’au plus $1$ m³, et que ce volume est atteint.

indices:
  - |
    Partie A : la droite $(AB)$ passe par $A$ et a pour coefficient directeur $\dfrac{f(b) - f(a)}{b - a}$. Remarque que $x_t - a = t(b - a)$. Pour la question 3, utilise la définition d’une fonction convexe.
  - |
    Partie B, question 2 : la fonction exponentielle est continue et strictement croissante sur $\R$, de limites $0$ en $-\infty$ et $+\infty$ en $+\infty$ ; pense au corollaire du théorème des valeurs intermédiaires. Question 3 : calcule le carré de $\mathrm{e}^{\frac{a + b}{2}}$.
  - |
    Partie C, question 3 : avec $t = \dfrac{1}{3}$, on a $(1 - t)a + tb = \dfrac{2a + b}{3}$. Pose $X = \mathrm{e}^{\frac{2a + b}{3}}$ et calcule $X^3$, puis utilise la croissance de la fonction cube sur $\interfo{0}{+\infty}$.

correction: |
  **Partie A.**

  **1.** La droite $(AB)$ passe par $A\big(a\,;\,f(a)\big)$ et a pour coefficient directeur $m = \dfrac{f(b) - f(a)}{b - a}$, car $a \neq b$. Elle a donc pour équation $y = f(a) + m(x - a)$.

  **2.** $x_t - a = (1 - t)a + tb - a = t(b - a)$. Comme $0 \leq t \leq 1$ et $b - a > 0$, on a $0 \leq x_t - a \leq b - a$, donc $a \leq x_t \leq b$.

  Le point de $(AB)$ d’abscisse $x_t$ a pour ordonnée :

  $$
  f(a) + \frac{f(b) - f(a)}{b - a} \times t(b - a) = f(a) + t\big(f(b) - f(a)\big) = (1 - t)f(a) + t\,f(b).
  $$

  **3.** Comme $f$ est convexe et $x_t \in \interff{a}{b}$, le point de la courbe d’abscisse $x_t$ est en dessous de la corde $[AB]$, c’est-à-dire du point de $(AB)$ de même abscisse. Donc $f(x_t) \leq (1 - t)f(a) + t\,f(b)$, ce qui est l’inégalité demandée.

  Pour $t = \dfrac{1}{2}$, $x_t = \dfrac{a + b}{2}$ et on retrouve l’inégalité du milieu : $f\left(\dfrac{a + b}{2}\right) \leq \dfrac{f(a) + f(b)}{2}$.

  **Partie B.**

  **1.** La fonction exponentielle est convexe sur $\R$, car sa dérivée seconde $\mathrm{e}^x$ est positive. Si $a < b$, l’inégalité du milieu donne le résultat. Si $a > b$, on échange les rôles de $a$ et $b$, ce qui ne change pas les deux membres. Si $a = b$, les deux membres valent $\mathrm{e}^a$.

  **2.** La fonction exponentielle est continue et strictement croissante sur $\R$, avec $\lim\limits_{x \to -\infty} \mathrm{e}^x = 0$ et $\lim\limits_{x \to +\infty} \mathrm{e}^x = +\infty$. Comme $x \in \interoo{0}{+\infty}$, d’après le corollaire du théorème des valeurs intermédiaires, l’équation $\mathrm{e}^a = x$ admet une unique solution $a$ dans $\R$. De même pour $y$.

  **3.** $\mathrm{e}^{\frac{a + b}{2}} > 0$ et $\left(\mathrm{e}^{\frac{a + b}{2}}\right)^2 = \mathrm{e}^{a + b} = \mathrm{e}^a\,\mathrm{e}^b = xy$. Donc $\mathrm{e}^{\frac{a + b}{2}}$ est le réel positif dont le carré vaut $xy$ : $\mathrm{e}^{\frac{a + b}{2}} = \sqrt{xy}$.

  Avec la question 1 : $\sqrt{xy} = \mathrm{e}^{\frac{a + b}{2}} \leq \dfrac{\mathrm{e}^a + \mathrm{e}^b}{2} = \dfrac{x + y}{2}$.

  **4.** Comme $x = \left(\sqrt{x}\right)^2$ et $y = \left(\sqrt{y}\right)^2$ :

  $$
  \frac{x + y}{2} - \sqrt{xy} = \frac{\left(\sqrt{x}\right)^2 - 2\sqrt{x}\,\sqrt{y} + \left(\sqrt{y}\right)^2}{2} = \frac{\left(\sqrt{x} - \sqrt{y}\right)^2}{2} \geq 0.
  $$

  Il y a égalité si et seulement si $\sqrt{x} = \sqrt{y}$, c’est-à-dire $x = y$.

  **Partie C.**

  **1.** Si les côtés mesurent $x$ et $y$, le périmètre vaut $2(x + y) = 20$, donc $x + y = 10$. D’après la partie B, $\sqrt{xy} \leq \dfrac{x + y}{2} = 5$, donc l’aire vérifie $xy \leq 25$. L’égalité a lieu si et seulement si $x = y = 5$ : c’est le **carré** de côté $5$ cm.

  **2.** Avec $y = \dfrac{1}{x} > 0$ : $\sqrt{x \times \dfrac{1}{x}} = 1 \leq \dfrac{1}{2}\left(x + \dfrac{1}{x}\right)$, donc $x + \dfrac{1}{x} \geq 2$.

  **3.** On écrit $x = \mathrm{e}^a$ et $y = \mathrm{e}^b$ comme dans la partie B. Si $a < b$, la partie A appliquée à l’exponentielle avec $t = \dfrac{1}{3}$ donne :

  $$
  \mathrm{e}^{\frac{2a + b}{3}} \leq \frac{2\,\mathrm{e}^a + \mathrm{e}^b}{3} = \frac{2x + y}{3}.
  $$

  Si $a > b$, on applique la partie A à $b < a$ avec $t = \dfrac{2}{3}$ : $\dfrac{1}{3}b + \dfrac{2}{3}a = \dfrac{2a + b}{3}$, et on obtient la même inégalité. Si $a = b$, c’est une égalité.

  Posons $X = \mathrm{e}^{\frac{2a + b}{3}} > 0$. Alors $X^3 = \mathrm{e}^{2a + b} = \left(\mathrm{e}^a\right)^2\mathrm{e}^b = x^2 y$. Comme $0 < X \leq \dfrac{2x + y}{3}$ et que la fonction cube est croissante sur $\interfo{0}{+\infty}$, on obtient $x^2 y = X^3 \leq \left(\dfrac{2x + y}{3}\right)^3$.

  Pour la boîte, le volume vaut $x^2 y$, et si $2x + y = 3$ : $x^2 y \leq 1^3 = 1$. Le volume est donc au plus $1$ m³, et il vaut exactement $1$ m³ pour $x = y = 1$, qui vérifie bien $2x + y = 3$ : c’est un cube.
---
