---
titre: Comparer et encadrer des intégrales
type: application
notion: Propriétés de l’intégrale
difficulte: Moyen
ordre: 6

enonce: |
  1. Sans calculer d’intégrale, déterminer le signe de $A = \displaystyle\int_1^2 \ln x\,\mathrm{d}x$ et celui de $B = \displaystyle\int_2^1 \ln x\,\mathrm{d}x$.
  2. Sans calculer d’intégrale, comparer $\displaystyle\int_0^1 x^2\,\mathrm{d}x$ et $\displaystyle\int_0^1 x^3\,\mathrm{d}x$.
  3. On pose $I = \displaystyle\int_0^1 \frac{1}{1 + x^2}\,\mathrm{d}x$ (on ne sait pas calculer cette intégrale avec les fonctions du programme).
     1. Montrer que $\dfrac{1}{2} \leq I \leq 1$.
     2. Montrer que, pour tout $x \in \interff{0}{1}$, $\dfrac{1}{1 + x} \leq \dfrac{1}{1 + x^2}$. En déduire que $I \geq \ln 2$.
     3. Vérifier que, pour tout $x \in \interff{0}{1}$, $\left(1 - \dfrac{x^2}{2}\right)\left(1 + x^2\right) \geq 1$. En déduire que $I \leq \dfrac{5}{6}$.

indices:
  - |
    Positivité : si $f \geq 0$ et $a \leq b$, alors $\displaystyle\int_a^b f \geq 0$. Croissance : si $f \leq g$ et $a \leq b$, alors $\displaystyle\int_a^b f \leq \int_a^b g$. Regarde bien l’ordre des bornes.
  - |
    Sur $\interff{0}{1}$ : $x^3 \leq x^2$, car $x^2 - x^3 = x^2(1 - x)$, et $1 \leq 1 + x^2 \leq 2$. Pour 3.b, compare $1 + x^2$ et $1 + x$, puis passe à l’inverse (la fonction inverse est décroissante sur $\interoo{0}{+\infty}$).

correction: |
  > **1. Démarche.** On détermine le signe de la fonction sur l’intervalle, puis on regarde l’ordre des bornes.

  Sur $\interff{1}{2}$, $\ln x \geq 0$, et $1 \leq 2$ : par positivité, $A \geq 0$ (et même $A > 0$, car $\ln x > 0$ sur $\interof{1}{2}$). Comme $B = -A$ (bornes échangées), $B < 0$.

  > **2. Démarche.** Pour comparer deux intégrales sur le même intervalle, on compare les fonctions, puis on utilise la croissance de l’intégrale.

  Pour $x \in \interff{0}{1}$, $x^2 - x^3 = x^2(1 - x) \geq 0$, donc $x^3 \leq x^2$. Comme $0 \leq 1$, on en déduit $\displaystyle\int_0^1 x^3\,\mathrm{d}x \leq \int_0^1 x^2\,\mathrm{d}x$.

  (En effet $\dfrac{1}{4} \leq \dfrac{1}{3}$.)

  > **3.a. Démarche.** On encadre la fonction par des constantes sur $\interff{0}{1}$, puis on intègre l’encadrement.

  Pour $x \in \interff{0}{1}$, $0 \leq x^2 \leq 1$, donc $1 \leq 1 + x^2 \leq 2$. La fonction inverse étant décroissante sur $\interoo{0}{+\infty}$ :

  $$
  \frac{1}{2} \leq \frac{1}{1 + x^2} \leq 1.
  $$

  Par croissance de l’intégrale (bornes $0 \leq 1$) : $\displaystyle\int_0^1 \frac{1}{2}\,\mathrm{d}x \leq I \leq \int_0^1 1\,\mathrm{d}x$, soit $\dfrac{1}{2} \leq I \leq 1$.

  > **3.b. Démarche.** On cherche un minorant plus précis dont on connaît une primitive : $\dfrac{1}{1 + x}$, qui s’intègre en $\ln(1 + x)$.

  Pour $x \in \interff{0}{1}$, $x^2 \leq x$, donc $0 < 1 + x^2 \leq 1 + x$, et par décroissance de la fonction inverse, $\dfrac{1}{1 + x} \leq \dfrac{1}{1 + x^2}$. En intégrant :

  $$
  I \geq \int_0^1 \frac{1}{1 + x}\,\mathrm{d}x = \Big[\ln(1 + x)\Big]_0^1 = \ln 2 \approx 0,693.
  $$

  > **3.c. Démarche.** On développe pour vérifier l’inégalité, puis on la transforme en majoration de $\dfrac{1}{1 + x^2}$ par un polynôme, facile à intégrer.

  $$
  \left(1 - \frac{x^2}{2}\right)\left(1 + x^2\right) = 1 + x^2 - \frac{x^2}{2} - \frac{x^4}{2} = 1 + \frac{x^2\left(1 - x^2\right)}{2} \geq 1,
  $$

  car $x^2 \geq 0$ et $1 - x^2 \geq 0$ sur $\interff{0}{1}$. En divisant par $1 + x^2 > 0$ : $1 - \dfrac{x^2}{2} \geq \dfrac{1}{1 + x^2}$. En intégrant :

  $$
  I \leq \int_0^1 \left(1 - \frac{x^2}{2}\right)\mathrm{d}x = \left[x - \frac{x^3}{6}\right]_0^1 = \frac{5}{6} \approx 0,833.
  $$

  Finalement, $0,693 \leq I \leq 0,834$. (On peut montrer que $I = \dfrac{\pi}{4} \approx 0,785$.)

  **À retenir.** Pour encadrer une intégrale qu’on ne sait pas calculer, on encadre la fonction par des fonctions qu’on sait intégrer, sur l’intervalle d’intégration, puis on intègre en vérifiant que les bornes sont dans l’ordre croissant. Plus l’encadrement de la fonction est fin, plus celui de l’intégrale l’est.
---
