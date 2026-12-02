---
titre: Calculer une intégrale avec une primitive
type: application
notion: Calcul avec une primitive
difficulte: Facile
ordre: 2

enonce: |
  Calculer les intégrales suivantes.

  1. $A = \displaystyle\int_0^2 \left(3x^2 - 2x + 1\right)\mathrm{d}x$
  2. $B = \displaystyle\int_1^4 \frac{1}{\sqrt{x}}\,\mathrm{d}x$
  3. $C = \displaystyle\int_0^{\ln 2} \mathrm{e}^x\,\mathrm{d}x$
  4. $D = \displaystyle\int_0^{\frac{\pi}{2}} \cos x\,\mathrm{d}x$
  5. $E = \displaystyle\int_1^2 \frac{1}{x^2}\,\mathrm{d}x$
  6. $F = \displaystyle\int_1^{\mathrm{e}} \frac{2}{x}\,\mathrm{d}x$

indices:
  - |
    Cherche une primitive dans le tableau des primitives usuelles, puis calcule « valeur en la borne du haut moins valeur en la borne du bas ».
  - |
    Une primitive de $\dfrac{1}{\sqrt{x}}$ est $2\sqrt{x}$ ; une primitive de $\dfrac{1}{x^2} = x^{-2}$ est $-\dfrac{1}{x}$ ; et $\mathrm{e}^{\ln 2} = 2$.

correction: |
  > **Démarche générale.** Chaque fonction est continue sur l’intervalle d’intégration. On écrit une primitive $F$ entre crochets, puis on calcule $F(b) - F(a)$. On vérifie le résultat en dérivant la primitive.

  **1.** Une primitive de $3x^2 - 2x + 1$ est $x^3 - x^2 + x$ :

  $$
  A = \Big[x^3 - x^2 + x\Big]_0^2 = (8 - 4 + 2) - 0 = 6.
  $$

  **2.** Une primitive de $\dfrac{1}{\sqrt{x}}$ sur $\interoo{0}{+\infty}$ est $2\sqrt{x}$ :

  $$
  B = \Big[2\sqrt{x}\Big]_1^4 = 2 \times 2 - 2 \times 1 = 2.
  $$

  **3.**

  $$
  C = \Big[\mathrm{e}^x\Big]_0^{\ln 2} = \mathrm{e}^{\ln 2} - \mathrm{e}^0 = 2 - 1 = 1.
  $$

  **4.** Une primitive de $\cos$ est $\sin$ :

  $$
  D = \Big[\sin x\Big]_0^{\frac{\pi}{2}} = 1 - 0 = 1.
  $$

  **5.** Sur $\interoo{0}{+\infty}$, une primitive de $x^{-2}$ est $\dfrac{x^{-1}}{-1} = -\dfrac{1}{x}$ :

  $$
  E = \left[-\frac{1}{x}\right]_1^2 = -\frac{1}{2} - (-1) = \frac{1}{2}.
  $$

  **6.** Une primitive de $\dfrac{2}{x}$ sur $\interoo{0}{+\infty}$ est $2\ln x$ :

  $$
  F = \Big[2\ln x\Big]_1^{\mathrm{e}} = 2\ln \mathrm{e} - 2\ln 1 = 2.
  $$

  *Contrôle de cohérence* : toutes ces fonctions sont positives et les bornes sont dans l’ordre croissant, donc les six intégrales doivent être positives. C’est bien le cas.

  **À retenir.** $\displaystyle\int_a^b f(x)\,\mathrm{d}x = \Big[F(x)\Big]_a^b = F(b) - F(a)$. La qualité du calcul repose sur la primitive : on la vérifie en la dérivant, et on contrôle le signe du résultat.
---
