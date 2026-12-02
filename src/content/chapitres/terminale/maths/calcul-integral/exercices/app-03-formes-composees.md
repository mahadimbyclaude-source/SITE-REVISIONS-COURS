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
  > **Démarche générale.** Aucune de ces fonctions n’est dans le tableau des primitives usuelles : on reconnaît une forme composée. On identifie $u$, on vérifie que $u'$ est présent à une constante près, on ajuste cette constante, et on dérive la primitive trouvée pour la contrôler.

  **1.** Avec $u(x) = 2x$, $u'(x) = 2$ : $\mathrm{e}^{2x} = \dfrac{1}{2}u'\mathrm{e}^u$, de primitive $\dfrac{1}{2}\mathrm{e}^{2x}$.

  $$
  \int_0^1 \mathrm{e}^{2x}\,\mathrm{d}x = \left[\frac{\mathrm{e}^{2x}}{2}\right]_0^1 = \frac{\mathrm{e}^2 - 1}{2} \approx 3,19.
  $$

  **2.** Avec $u(x) = x^2$, $u'(x) = 2x$ : c’est exactement $u'\mathrm{e}^u$.

  $$
  \int_0^1 2x\,\mathrm{e}^{x^2}\,\mathrm{d}x = \Big[\mathrm{e}^{x^2}\Big]_0^1 = \mathrm{e} - 1 \approx 1,72.
  $$

  **3.** Avec $u(x) = x^2 + 1 > 0$, $u'(x) = 2x$ : $\dfrac{x}{x^2 + 1} = \dfrac{1}{2} \times \dfrac{u'}{u}$, de primitive $\dfrac{1}{2}\ln\left(x^2 + 1\right)$.

  $$
  \int_0^1 \frac{x}{x^2 + 1}\,\mathrm{d}x = \left[\frac{1}{2}\ln\left(x^2 + 1\right)\right]_0^1 = \frac{1}{2}\ln 2 \approx 0,35.
  $$

  **4.** Avec $u(x) = 2x + 1$, $u'(x) = 2$ : $(2x + 1)^3 = \dfrac{1}{2}u'u^3$, de primitive $\dfrac{1}{2} \times \dfrac{u^4}{4} = \dfrac{(2x + 1)^4}{8}$.

  $$
  \int_0^1 (2x + 1)^3\,\mathrm{d}x = \left[\frac{(2x + 1)^4}{8}\right]_0^1 = \frac{81 - 1}{8} = 10.
  $$

  **5.** Avec $u(x) = 2x$ : $\sin(2x) = \dfrac{1}{2}u'\sin(u)$, de primitive $-\dfrac{1}{2}\cos(2x)$.

  $$
  \int_0^{\frac{\pi}{2}} \sin(2x)\,\mathrm{d}x = \left[-\frac{\cos(2x)}{2}\right]_0^{\frac{\pi}{2}} = -\frac{\cos \pi}{2} + \frac{\cos 0}{2} = \frac{1}{2} + \frac{1}{2} = 1.
  $$

  **6.** Avec $u(x) = x + 1 > 0$ sur $\interff{0}{3}$, $u'(x) = 1$ : c’est $\dfrac{u'}{u}$.

  $$
  \int_0^3 \frac{1}{x + 1}\,\mathrm{d}x = \Big[\ln(x + 1)\Big]_0^3 = \ln 4 = 2\ln 2 \approx 1,39.
  $$

  **À retenir.** Pour intégrer une forme composée, on cherche $u$ et $u'$ : $u'\mathrm{e}^u \to \mathrm{e}^u$, $\dfrac{u'}{u} \to \ln(u)$ si $u > 0$, $u'u^n \to \dfrac{u^{n+1}}{n + 1}$, $u'\sin(u) \to -\cos(u)$. Le facteur constant manquant s’ajuste en multipliant et divisant par ce nombre.
---
