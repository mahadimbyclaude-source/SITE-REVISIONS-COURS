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
  > **Démarche générale.** Chaque fonction est continue sur l’intervalle d’intégration. On suit toujours les mêmes étapes : trouver une primitive $F$, l’écrire entre crochets, calculer $F(b) - F(a)$ (borne du haut **moins** borne du bas).

  **1.** **Étape 1 : primitive.** On intègre terme à terme : une primitive de $3x^2$ est $x^3$, une primitive de $-2x$ est $-x^2$, une primitive de $1$ est $x$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  A &= \Big[x^3 - x^2 + x\Big]_0^2 \\
  &= \left(2^3 - 2^2 + 2\right) - \left(0^3 - 0^2 + 0\right) \\
  &= 8 - 4 + 2 \\
  &= 6.
  \end{aligned}
  $$

  **2.** **Étape 1 : primitive.** On sait que $\left(\sqrt{x}\right)' = \dfrac{1}{2\sqrt{x}}$, donc $\left(2\sqrt{x}\right)' = \dfrac{1}{\sqrt{x}}$ : une primitive sur $\interff{1}{4}$ est $2\sqrt{x}$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  B &= \Big[2\sqrt{x}\Big]_1^4 \\
  &= 2\sqrt{4} - 2\sqrt{1} \\
  &= 4 - 2 = 2.
  \end{aligned}
  $$

  **3.** **Étape 1 : primitive.** L’exponentielle est sa propre dérivée, donc sa propre primitive.

  **Étape 2 : calcul.** On utilise $\mathrm{e}^{\ln 2} = 2$ et $\mathrm{e}^0 = 1$ :

  $$
  \begin{aligned}
  C &= \Big[\mathrm{e}^x\Big]_0^{\ln 2} \\
  &= \mathrm{e}^{\ln 2} - \mathrm{e}^0 \\
  &= 2 - 1 = 1.
  \end{aligned}
  $$

  **4.** **Étape 1 : primitive.** $\sin' = \cos$, donc une primitive de $\cos$ est $\sin$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  D &= \Big[\sin x\Big]_0^{\frac{\pi}{2}} \\
  &= \sin\frac{\pi}{2} - \sin 0 \\
  &= 1 - 0 = 1.
  \end{aligned}
  $$

  **5.** **Étape 1 : primitive.** On écrit $\dfrac{1}{x^2} = x^{-2}$. Une primitive de $x^n$ est $\dfrac{x^{n+1}}{n + 1}$, avec ici $n = -2$ : $\dfrac{x^{-1}}{-1} = -\dfrac{1}{x}$.

  **Étape 2 : calcul.** On fait attention aux signes en remplaçant :

  $$
  \begin{aligned}
  E &= \left[-\frac{1}{x}\right]_1^2 \\
  &= -\frac{1}{2} - \left(-\frac{1}{1}\right) \\
  &= -\frac{1}{2} + 1 = \frac{1}{2}.
  \end{aligned}
  $$

  **6.** **Étape 1 : primitive.** $\dfrac{2}{x} = 2 \times \dfrac{1}{x}$, et sur $\interff{1}{\mathrm{e}}$ une primitive de $\dfrac{1}{x}$ est $\ln x$.

  **Étape 2 : calcul.** On utilise $\ln \mathrm{e} = 1$ et $\ln 1 = 0$ :

  $$
  \begin{aligned}
  F &= \Big[2\ln x\Big]_1^{\mathrm{e}} \\
  &= 2\ln \mathrm{e} - 2\ln 1 \\
  &= 2 - 0 = 2.
  \end{aligned}
  $$

  *Vérification :* toutes ces fonctions sont positives et les bornes sont dans l’ordre croissant, donc les six intégrales doivent être positives. C’est bien le cas.

  **À retenir.** $\displaystyle\int_a^b f(x)\,\mathrm{d}x = \Big[F(x)\Big]_a^b = F(b) - F(a)$. La qualité du calcul repose sur la primitive : on la vérifie en la dérivant, et on contrôle le signe du résultat.
---
