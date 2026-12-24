---
titre: Intégrales et formes composées
type: application
notion: Calcul avec une primitive
difficulte: Moyen
ordre: 3

enonce: |
  Calculer les intégrales suivantes. On donnera la valeur exacte, puis une valeur approchée à $0,01$ près quand le résultat n’est pas entier.

  1. $\displaystyle\int_0^1 \mathrm{e}^{2x}\,\mathrm{d}x$
  2. $\displaystyle\int_0^1 2x\,\mathrm{e}^{x^2}\,\mathrm{d}x$
  3. $\displaystyle\int_0^1 \frac{x}{x^2 + 1}\,\mathrm{d}x$
  4. $\displaystyle\int_0^1 (2x + 1)^3\,\mathrm{d}x$
  5. $\displaystyle\int_0^{\frac{\pi}{2}} \sin(2x)\,\mathrm{d}x$
  6. $\displaystyle\int_0^3 \frac{1}{x + 1}\,\mathrm{d}x$

indices:
  - |
    Repère une fonction $u$ et cherche sa dérivée $u'$ en facteur : on reconnaît alors $u'\mathrm{e}^u$, $\dfrac{u'}{u}$, $u'u^n$ ou $u'\sin(u)$.
  - |
    S’il manque une constante, ajuste-la : $\mathrm{e}^{2x} = \dfrac{1}{2} \times 2\mathrm{e}^{2x}$, $\dfrac{x}{x^2 + 1} = \dfrac{1}{2} \times \dfrac{2x}{x^2 + 1}$, $(2x + 1)^3 = \dfrac{1}{2} \times 2(2x + 1)^3$.

correction: |
  > **Démarche générale.** Aucune de ces fonctions n’est dans le tableau des primitives usuelles : on reconnaît une forme composée. On identifie $u$, on calcule $u'$, on ajuste la constante qui manque, puis on calcule $F(b) - F(a)$.

  **1.** **Étape 1 : forme.** On pose $u(x) = 2x$, donc $u'(x) = 2$. Il manque le facteur $2$ devant l’exponentielle, donc on écrit :

  $$
  \mathrm{e}^{2x} = \frac{1}{2} \times 2\,\mathrm{e}^{2x} = \frac{1}{2}u'(x)\,\mathrm{e}^{u(x)}.
  $$

  Une primitive est $\dfrac{1}{2}\mathrm{e}^{2x}$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \int_0^1 \mathrm{e}^{2x}\,\mathrm{d}x &= \left[\frac{\mathrm{e}^{2x}}{2}\right]_0^1 \\
  &= \frac{\mathrm{e}^2}{2} - \frac{\mathrm{e}^0}{2} \\
  &= \frac{\mathrm{e}^2 - 1}{2} \approx 3{,}19.
  \end{aligned}
  $$

  **2.** **Étape 1 : forme.** On pose $u(x) = x^2$, donc $u'(x) = 2x$. Le facteur $2x$ est déjà là : c’est exactement $u'\mathrm{e}^u$, de primitive $\mathrm{e}^u$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \int_0^1 2x\,\mathrm{e}^{x^2}\,\mathrm{d}x &= \Big[\mathrm{e}^{x^2}\Big]_0^1 \\
  &= \mathrm{e}^1 - \mathrm{e}^0 \\
  &= \mathrm{e} - 1 \approx 1{,}72.
  \end{aligned}
  $$

  **3.** **Étape 1 : forme.** On pose $u(x) = x^2 + 1$, qui est strictement positif, et $u'(x) = 2x$. Au numérateur, il y a $x = \dfrac{1}{2} \times 2x$, donc :

  $$
  \frac{x}{x^2 + 1} = \frac{1}{2} \times \frac{2x}{x^2 + 1} = \frac{1}{2} \times \frac{u'(x)}{u(x)}.
  $$

  Une primitive est $\dfrac{1}{2}\ln\left(x^2 + 1\right)$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \int_0^1 \frac{x}{x^2 + 1}\,\mathrm{d}x &= \left[\frac{1}{2}\ln\left(x^2 + 1\right)\right]_0^1 \\
  &= \frac{1}{2}\ln 2 - \frac{1}{2}\ln 1 \\
  &= \frac{1}{2}\ln 2 \approx 0{,}35.
  \end{aligned}
  $$

  **4.** **Étape 1 : forme.** On pose $u(x) = 2x + 1$, donc $u'(x) = 2$ et $(2x + 1)^3 = \dfrac{1}{2}u'(x)\,u(x)^3$. Comme une primitive de $u'u^3$ est $\dfrac{u^4}{4}$, une primitive est :

  $$
  \frac{1}{2} \times \frac{(2x + 1)^4}{4} = \frac{(2x + 1)^4}{8}.
  $$

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \int_0^1 (2x + 1)^3\,\mathrm{d}x &= \left[\frac{(2x + 1)^4}{8}\right]_0^1 \\
  &= \frac{3^4}{8} - \frac{1^4}{8} \\
  &= \frac{81 - 1}{8} = 10.
  \end{aligned}
  $$

  **5.** **Étape 1 : forme.** On pose $u(x) = 2x$, donc $u'(x) = 2$ et $\sin(2x) = \dfrac{1}{2}u'(x)\sin\big(u(x)\big)$. Une primitive de $u'\sin(u)$ est $-\cos(u)$, donc une primitive est $-\dfrac{1}{2}\cos(2x)$.

  **Étape 2 : calcul.** En $\dfrac{\pi}{2}$, $2x = \pi$ ; en $0$, $2x = 0$ :

  $$
  \begin{aligned}
  \int_0^{\frac{\pi}{2}} \sin(2x)\,\mathrm{d}x &= \left[-\frac{\cos(2x)}{2}\right]_0^{\frac{\pi}{2}} \\
  &= -\frac{\cos \pi}{2} + \frac{\cos 0}{2} \\
  &= \frac{1}{2} + \frac{1}{2} = 1.
  \end{aligned}
  $$

  **6.** **Étape 1 : forme.** On pose $u(x) = x + 1$, strictement positif sur $\interff{0}{3}$, avec $u'(x) = 1$ : c’est exactement $\dfrac{u'}{u}$, de primitive $\ln(u)$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \int_0^3 \frac{1}{x + 1}\,\mathrm{d}x &= \Big[\ln(x + 1)\Big]_0^3 \\
  &= \ln 4 - \ln 1 \\
  &= \ln 4 = 2\ln 2 \approx 1{,}39.
  \end{aligned}
  $$

  **À retenir.** Pour intégrer une forme composée, on cherche $u$ et $u'$ : $u'\mathrm{e}^u \to \mathrm{e}^u$, $\dfrac{u'}{u} \to \ln(u)$ si $u > 0$, $u'u^n \to \dfrac{u^{n+1}}{n + 1}$, $u'\sin(u) \to -\cos(u)$. Le facteur constant manquant s’ajuste en multipliant et divisant par ce nombre.
---
