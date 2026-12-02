---
titre: Aire entre deux courbes
type: application
notion: Aire entre deux courbes
difficulte: Moyen
ordre: 8

enonce: |
  Le plan est muni d’un repère orthonormé d’unité $2$ cm.

  1. Soit $f(x) = x^2$ et $g(x) = 2x$.
     1. Résoudre $f(x) = g(x)$, puis étudier la position relative des deux courbes sur $\interff{0}{2}$.
     2. Calculer l’aire du domaine compris entre les deux courbes, en u.a. puis en cm².
  2. On admet que, pour tout réel $x$, $\mathrm{e}^x \geq x + 1$. Calculer l’aire du domaine compris entre la courbe de l’exponentielle, la droite d’équation $y = x + 1$ et les droites d’équations $x = 0$ et $x = 1$. Donner la valeur exacte en u.a., puis une valeur approchée au mm² près.
  3. Soit $h(x) = x^3$ et $k(x) = x$. Calculer l’aire totale du domaine compris entre leurs courbes pour $x \in \interff{-1}{1}$.

indices:
  - |
    Si $f \leq g$ sur $\interff{a}{b}$, l’aire entre les courbes est $\displaystyle\int_a^b (g - f)$. Avec une unité de $2$ cm sur chaque axe, $1$ u.a. $= 2 \times 2 = 4$ cm².
  - |
    Pour la question 3, étudie le signe de $x - x^3 = x(1 - x)(1 + x)$ : la position des courbes change en $0$. Découpe l’intervalle en $0$ et intègre « celle du dessus moins celle du dessous » sur chaque morceau.

correction: |
  > **1.a. Démarche.** Les abscisses des points d’intersection sont les solutions de $f(x) = g(x)$. Le signe de $g - f$ donne la position relative.

  $x^2 = 2x \iff x(x - 2) = 0 \iff x = 0$ ou $x = 2$. Sur $\interff{0}{2}$, $g(x) - f(x) = x(2 - x) \geq 0$ : la droite est au-dessus de la parabole.

  > **1.b. Démarche.** On intègre « celle du dessus moins celle du dessous », puis on convertit avec $1$ u.a. $= 4$ cm².

  $$
  \mathcal{A} = \int_0^2 \left(2x - x^2\right)\mathrm{d}x = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac{8}{3} = \frac{4}{3}\ \text{u.a.}
  $$

  En cm² : $\dfrac{4}{3} \times 4 = \dfrac{16}{3} \approx 5,33$ cm².

  > **2. Démarche.** L’inégalité admise dit que la courbe de l’exponentielle est au-dessus de sa tangente en $0$ : on intègre donc $\mathrm{e}^x - (x + 1)$, qui est positive.

  $$
  \mathcal{A} = \int_0^1 \left(\mathrm{e}^x - x - 1\right)\mathrm{d}x = \left[\mathrm{e}^x - \frac{x^2}{2} - x\right]_0^1 = \left(\mathrm{e} - \frac{3}{2}\right) - 1 = \mathrm{e} - \frac{5}{2}\ \text{u.a.}
  $$

  En cm² : $4\left(\mathrm{e} - \dfrac{5}{2}\right) = 4\mathrm{e} - 10 \approx 0,87$ cm², soit environ $87$ mm². Le domaine est très fin : la tangente est proche de la courbe près de $0$.

  > **3. Démarche.** La position des courbes peut changer : on étudie le signe de $k - h$, on découpe en $0$ et on additionne deux aires positives.

  $k(x) - h(x) = x - x^3 = x(1 - x)(1 + x)$. Sur $\interff{-1}{1}$, les facteurs $1 - x$ et $1 + x$ sont positifs : le signe est celui de $x$. Donc $h \geq k$ sur $\interff{-1}{0}$ et $k \geq h$ sur $\interff{0}{1}$.

  $$
  \int_{-1}^{0} \left(x^3 - x\right)\mathrm{d}x = \left[\frac{x^4}{4} - \frac{x^2}{2}\right]_{-1}^{0} = 0 - \left(\frac{1}{4} - \frac{1}{2}\right) = \frac{1}{4}
  $$

  $$
  \int_0^1 \left(x - x^3\right)\mathrm{d}x = \left[\frac{x^2}{2} - \frac{x^4}{4}\right]_0^1 = \frac{1}{4}
  $$

  L’aire totale vaut $\dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}$ u.a. Attention : $\displaystyle\int_{-1}^{1} (x - x^3)\,\mathrm{d}x = 0$, qui n’est pas l’aire.

  **À retenir.** Pour l’aire entre deux courbes : résoudre $f(x) = g(x)$, étudier le signe de $g - f$, découper l’intervalle aux points d’intersection, puis intégrer sur chaque morceau la fonction du dessus moins celle du dessous. On convertit en cm² à la fin.
---
