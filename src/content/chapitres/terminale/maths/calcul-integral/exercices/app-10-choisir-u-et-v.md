---
titre: Choisir soi-même u et v’
type: application
notion: Intégration par parties
difficulte: Moyen
ordre: 10

enonce: |
  1. Calculer les intégrales suivantes à l’aide d’une intégration par parties. On donnera la valeur exacte puis une valeur approchée à $0,01$ près.
     1. $A = \displaystyle\int_1^{\mathrm{e}} x\ln x\,\mathrm{d}x$
     2. $B = \displaystyle\int_0^1 (2x + 1)\,\mathrm{e}^{-x}\,\mathrm{d}x$
     3. $C = \displaystyle\int_0^{\frac{\pi}{2}} x\cos x\,\mathrm{d}x$
  2. Pour l’intégrale $A$, un élève pose $u(x) = x$ et $v'(x) = \ln x$. Pourquoi ce choix est-il maladroit ?
  3. Pour $x > 0$, calculer $\displaystyle\int_1^x \ln t\,\mathrm{d}t$ par une intégration par parties. En déduire une primitive de $\ln$ sur $\interoo{0}{+\infty}$.

indices:
  - |
    Prends pour $u$ le facteur qui se simplifie en dérivant : le polynôme, sauf s’il y a un $\ln$, auquel cas c’est le $\ln$ qu’on dérive. Prends pour $v'$ un facteur dont tu connais une primitive.
  - |
    Pour $A$ : $u(x) = \ln x$ et $v'(x) = x$. Pour $B$ : $u(x) = 2x + 1$ et $v'(x) = \mathrm{e}^{-x}$, d’où $v(x) = -\mathrm{e}^{-x}$. Pour $C$ : $u(x) = x$ et $v'(x) = \cos x$.

correction: |
  > **1.a. Démarche.** On dérive le $\ln$ (sa dérivée $\dfrac{1}{x}$ va se simplifier avec la primitive de $x$), et on intègre $x$.

  **Étape 1 : choix des fonctions.**

  | $u(x) = \ln x$ | $u'(x) = \dfrac{1}{x}$ |
  | --- | --- |
  | $v'(x) = x$ | $v(x) = \dfrac{x^2}{2}$ |

  **Étape 2 : formule.** Dans la nouvelle intégrale, $\dfrac{1}{x} \times \dfrac{x^2}{2} = \dfrac{x}{2}$ :

  $$
  \begin{aligned}
  A &= \left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} \frac{x}{2}\,\mathrm{d}x \\
  &= \frac{\mathrm{e}^2}{2} - \left[\frac{x^2}{4}\right]_1^{\mathrm{e}} \\
  &= \frac{\mathrm{e}^2}{2} - \left(\frac{\mathrm{e}^2}{4} - \frac{1}{4}\right) \\
  &= \frac{2\mathrm{e}^2 - \mathrm{e}^2 + 1}{4} \\
  &= \frac{\mathrm{e}^2 + 1}{4}.
  \end{aligned}
  $$

  **Conclusion.** $A = \dfrac{\mathrm{e}^2 + 1}{4} \approx 2{,}10$.

  > **1.b. Démarche.** On dérive le polynôme $2x + 1$ (il devient la constante $2$) et on intègre l’exponentielle, en faisant attention au signe : une primitive de $\mathrm{e}^{-x}$ est $-\mathrm{e}^{-x}$.

  **Étape 1 : choix des fonctions.**

  | $u(x) = 2x + 1$ | $u'(x) = 2$ |
  | --- | --- |
  | $v'(x) = \mathrm{e}^{-x}$ | $v(x) = -\mathrm{e}^{-x}$ |

  **Étape 2 : formule.** Les deux signes « moins » donnent un « plus » devant la nouvelle intégrale :

  $$
  \begin{aligned}
  B &= \Big[-(2x + 1)\mathrm{e}^{-x}\Big]_0^1 + \int_0^1 2\mathrm{e}^{-x}\,\mathrm{d}x \\
  &= \left(-3\mathrm{e}^{-1} + 1\right) + \Big[-2\mathrm{e}^{-x}\Big]_0^1 \\
  &= -3\mathrm{e}^{-1} + 1 - 2\mathrm{e}^{-1} + 2 \\
  &= 3 - 5\mathrm{e}^{-1}.
  \end{aligned}
  $$

  **Conclusion.** $B = 3 - \dfrac{5}{\mathrm{e}} \approx 1{,}16$.

  > **1.c. Démarche.** On dérive $x$ et on intègre $\cos x$ en $\sin x$.

  **Étape 1 : choix des fonctions.**

  | $u(x) = x$ | $u'(x) = 1$ |
  | --- | --- |
  | $v'(x) = \cos x$ | $v(x) = \sin x$ |

  **Étape 2 : formule.**

  $$
  \begin{aligned}
  C &= \Big[x\sin x\Big]_0^{\frac{\pi}{2}} - \int_0^{\frac{\pi}{2}} \sin x\,\mathrm{d}x \\
  &= \frac{\pi}{2} \times 1 - 0 - \Big[-\cos x\Big]_0^{\frac{\pi}{2}} \\
  &= \frac{\pi}{2} - \left(-\cos\frac{\pi}{2} + \cos 0\right) \\
  &= \frac{\pi}{2} - 1.
  \end{aligned}
  $$

  **Conclusion.** $C = \dfrac{\pi}{2} - 1 \approx 0{,}57$.

  > **2. Démarche.** On regarde ce que la formule demande : il faut une primitive $v$ de $v'$.

  **Étape 1 : première difficulté.** Avec $v'(x) = \ln x$, il faut connaître une primitive $v$ de $\ln$. Ce n’est pas une primitive usuelle : la trouver demande déjà une intégration par parties.

  **Étape 2 : seconde difficulté.** La nouvelle intégrale serait $\displaystyle\int_1^{\mathrm{e}} 1 \times v(x)\,\mathrm{d}x$, plus compliquée que celle de départ.

  **Conclusion.** Ce choix complique le problème au lieu de le simplifier : devant un produit contenant $\ln x$, on dérive le logarithme.

  > **3. Démarche.** Même calcul que pour $\displaystyle\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$, avec une borne variable $x$ (on nomme $t$ la variable d’intégration pour ne pas confondre).

  **Étape 1 : choix des fonctions.**

  | $u(t) = \ln t$ | $u'(t) = \dfrac{1}{t}$ |
  | --- | --- |
  | $v'(t) = 1$ | $v(t) = t$ |

  **Étape 2 : formule.**

  $$
  \begin{aligned}
  \int_1^x \ln t\,\mathrm{d}t &= \Big[t\ln t\Big]_1^x - \int_1^x 1\,\mathrm{d}t \\
  &= (x\ln x - 0) - (x - 1) \\
  &= x\ln x - x + 1.
  \end{aligned}
  $$

  **Étape 3 : primitive.** La fonction $x \mapsto \displaystyle\int_1^x \ln t\,\mathrm{d}t$ est la primitive de $\ln$ qui s’annule en $1$. En retirant la constante $1$, on obtient une autre primitive.

  **Conclusion.** Une primitive de $\ln$ sur $\interoo{0}{+\infty}$ est $x \mapsto x\ln x - x$.

  *Vérification :* $(x\ln x - x)' = 1 \times \ln x + x \times \dfrac{1}{x} - 1 = \ln x$.

  **À retenir.** Règle de choix : $u$ = ce qui se simplifie en dérivant (polynôme, mais $\ln$ en priorité), $v'$ = ce qu’on sait intégrer. Si la nouvelle intégrale est plus compliquée, on échange les rôles. Une primitive de $\ln x$ est $x\ln x - x$.
---
