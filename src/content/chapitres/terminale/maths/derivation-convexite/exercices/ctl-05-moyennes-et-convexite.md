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
  **Partie A**

  > **1. Démarche.** On calcule le coefficient directeur, puis on écrit que la droite passe par $A$.

  **Étape 1 : coefficient directeur.** Comme $a \neq b$, $m = \dfrac{f(b) - f(a)}{b - a}$.

  **Étape 2 : équation.** Une droite de coefficient directeur $m$ qui passe par $A\big(a\,;\,f(a)\big)$ a pour équation $y = m(x - a) + f(a)$.

  **Conclusion.** $(AB)$ a pour équation $y = f(a) + \dfrac{f(b) - f(a)}{b - a}(x - a)$.

  > **2. Démarche.** On calcule $x_t - a$ : cela sert à encadrer $x_t$, puis à remplacer $x$ dans l’équation de $(AB)$.

  **Étape 1 : calcul de $x_t - a$.**

  $$
  \begin{aligned}
  x_t - a &= (1 - t)a + tb - a \\
  &= -ta + tb \\
  &= t(b - a).
  \end{aligned}
  $$

  **Étape 2 : encadrement.** $0 \leq t \leq 1$ et $b - a > 0$, donc $0 \leq t(b - a) \leq b - a$. On ajoute $a$ : $a \leq x_t \leq b$.

  **Étape 3 : ordonnée.** On remplace $x - a$ par $t(b - a)$ dans l’équation de $(AB)$ :

  $$
  \begin{aligned}
  y &= f(a) + \frac{f(b) - f(a)}{b - a} \times t(b - a) \\
  &= f(a) + t\big(f(b) - f(a)\big) \\
  &= (1 - t)f(a) + t\,f(b).
  \end{aligned}
  $$

  **Conclusion.** $x_t \in \interff{a}{b}$, et le point de $(AB)$ d’abscisse $x_t$ a pour ordonnée $(1 - t)f(a) + t\,f(b)$.

  > **3. Démarche.** Une courbe convexe est en dessous de ses cordes. On traduit cette phrase pour les deux points d’abscisse $x_t$.

  **Étape 1 : inégalité.** Le point de la courbe a pour ordonnée $f(x_t)$, celui de la corde $(1 - t)f(a) + t\,f(b)$. Donc :

  $$
  f\big((1 - t)a + tb\big) \leq (1 - t)f(a) + t\,f(b).
  $$

  **Étape 2 : cas $t = \dfrac{1}{2}$.** $x_t = \dfrac{1}{2}a + \dfrac{1}{2}b = \dfrac{a + b}{2}$.

  **Conclusion.** Pour $t = \dfrac{1}{2}$, on retrouve l’inégalité du milieu : $f\left(\dfrac{a + b}{2}\right) \leq \dfrac{f(a) + f(b)}{2}$.

  **Partie B**

  > **1. Démarche.** On applique l’inégalité du milieu à la fonction exponentielle. Elle a été démontrée pour $a < b$ : on traite aussi les autres cas.

  **Étape 1 : convexité.** La dérivée seconde de l’exponentielle est $\mathrm{e}^x > 0$ : elle est convexe sur $\R$.

  **Étape 2 : trois cas.**

  - Si $a < b$, c’est l’inégalité du milieu.
  - Si $a > b$, on échange $a$ et $b$ : les deux membres ne changent pas.
  - Si $a = b$, les deux membres sont égaux à $\mathrm{e}^a$.

  **Conclusion.** Pour tous réels $a$ et $b$, $\mathrm{e}^{\frac{a + b}{2}} \leq \dfrac{\mathrm{e}^a + \mathrm{e}^b}{2}$.

  > **2. Démarche.** On montre que l’équation $\mathrm{e}^a = x$, d’inconnue $a$, a toujours une solution, avec le corollaire du théorème des valeurs intermédiaires.

  **Étape 1 : hypothèses.** L’exponentielle est continue et strictement croissante sur $\R$. Elle tend vers $0$ en $-\infty$ et vers $+\infty$ en $+\infty$.

  **Étape 2 : application.** Comme $x > 0$, $x$ est compris entre ces deux limites : l’équation $\mathrm{e}^a = x$ a une unique solution. C’est pareil pour $y > 0$.

  **Conclusion.** Il existe des réels $a$ et $b$ tels que $\mathrm{e}^a = x$ et $\mathrm{e}^b = y$.

  > **3. Démarche.** Pour montrer qu’un nombre est $\sqrt{xy}$, on vérifie qu’il est positif et que son carré vaut $xy$.

  **Étape 1 : carré.**

  $$
  \left(\mathrm{e}^{\frac{a + b}{2}}\right)^2 = \mathrm{e}^{a + b} = \mathrm{e}^a \times \mathrm{e}^b = xy.
  $$

  De plus, $\mathrm{e}^{\frac{a + b}{2}} > 0$. Donc $\mathrm{e}^{\frac{a + b}{2}} = \sqrt{xy}$.

  **Étape 2 : inégalité.** On remplace dans la question 1 :

  $$
  \sqrt{xy} = \mathrm{e}^{\frac{a + b}{2}} \leq \frac{\mathrm{e}^a + \mathrm{e}^b}{2} = \frac{x + y}{2}.
  $$

  **Conclusion.** Pour tous $x > 0$ et $y > 0$, $\sqrt{xy} \leq \dfrac{x + y}{2}$ : la moyenne géométrique est inférieure ou égale à la moyenne arithmétique.

  > **4. Démarche.** On écrit $x$ et $y$ comme des carrés pour reconnaître $(\alpha - \beta)^2$.

  **Étape 1 : différence.** $x = \left(\sqrt{x}\right)^2$, $y = \left(\sqrt{y}\right)^2$ et $\sqrt{xy} = \sqrt{x}\sqrt{y}$ :

  $$
  \begin{aligned}
  \frac{x + y}{2} - \sqrt{xy} &= \frac{\left(\sqrt{x}\right)^2 - 2\sqrt{x}\sqrt{y} + \left(\sqrt{y}\right)^2}{2} \\
  &= \frac{\left(\sqrt{x} - \sqrt{y}\right)^2}{2} \geq 0.
  \end{aligned}
  $$

  **Étape 2 : égalité.** La différence est nulle si et seulement si $\sqrt{x} = \sqrt{y}$, c’est-à-dire $x = y$.

  **Conclusion.** On retrouve l’inégalité, avec égalité uniquement quand $x = y$.

  **Partie C**

  > **1. Démarche.** On note $x$ et $y$ les côtés. Le périmètre donne $x + y$, l’aire est $xy$ : l’inégalité de la partie B relie justement les deux.

  **Étape 1 : périmètre.** $2(x + y) = 20$, donc $x + y = 10$.

  **Étape 2 : inégalité.** $\sqrt{xy} \leq \dfrac{x + y}{2} = 5$. On élève au carré deux nombres positifs : $xy \leq 25$.

  **Étape 3 : égalité.** Elle a lieu si et seulement si $x = y$, donc $x = y = 5$.

  **Conclusion.** L’aire est au plus $25$ cm², et elle est atteinte pour le **carré** de côté $5$ cm.

  > **2. Démarche.** On applique l’inégalité à $x$ et à son inverse : leur produit vaut $1$.

  Pour $x > 0$, on prend $y = \dfrac{1}{x} > 0$. Alors $\sqrt{xy} = \sqrt{1} = 1$, donc :

  $$
  1 \leq \frac{1}{2}\left(x + \frac{1}{x}\right).
  $$

  **Conclusion.** En multipliant par $2$ : $x + \dfrac{1}{x} \geq 2$ pour tout $x > 0$.

  > **3. Démarche.** On applique la partie A à l’exponentielle avec $t = \dfrac{1}{3}$, puis on élève au cube pour faire apparaître $x^2 y$.

  **Étape 1 : inégalité avec l’exponentielle.** On écrit $x = \mathrm{e}^a$ et $y = \mathrm{e}^b$. Si $a < b$, avec $t = \dfrac{1}{3}$, on a $(1 - t)a + tb = \dfrac{2a + b}{3}$, et :

  $$
  \mathrm{e}^{\frac{2a + b}{3}} \leq \frac{2}{3}\mathrm{e}^a + \frac{1}{3}\mathrm{e}^b = \frac{2x + y}{3}.
  $$

  Si $a > b$, on échange les rôles et on prend $t = \dfrac{2}{3}$ : on obtient la même inégalité. Si $a = b$, c’est une égalité.

  **Étape 2 : passage au cube.** On pose $X = \mathrm{e}^{\frac{2a + b}{3}} > 0$. Alors :

  $$
  X^3 = \mathrm{e}^{2a + b} = \left(\mathrm{e}^a\right)^2 \times \mathrm{e}^b = x^2 y.
  $$

  La fonction cube est croissante, donc $X \leq \dfrac{2x + y}{3}$ donne $X^3 \leq \left(\dfrac{2x + y}{3}\right)^3$.

  **Étape 3 : la boîte.** Son volume est $x \times x \times y = x^2 y$. Avec $2x + y = 3$ :

  $$
  x^2 y \leq \left(\frac{3}{3}\right)^3 = 1.
  $$

  **Étape 4 : cas d’égalité.** Pour $x = y = 1$, on a bien $2 \times 1 + 1 = 3$ et $x^2 y = 1$.

  **Conclusion.** Pour tous $x > 0$ et $y > 0$, $x^2 y \leq \left(\dfrac{2x + y}{3}\right)^3$. Le volume de la boîte est au plus $1$ m³, et cette valeur est atteinte par le cube d’arête $1$ m.

  **À retenir.** À somme fixée, un produit est maximal quand les facteurs sont égaux. La convexité de l’exponentielle permet de le démontrer sans aucune étude de fonction.
---
