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

  $u(x) = \ln x$, $u'(x) = \dfrac{1}{x}$, $v'(x) = x$, $v(x) = \dfrac{x^2}{2}$ :

  $$
  A = \left[\frac{x^2}{2}\ln x\right]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} \frac{1}{x} \times \frac{x^2}{2}\,\mathrm{d}x = \frac{\mathrm{e}^2}{2} - \int_1^{\mathrm{e}} \frac{x}{2}\,\mathrm{d}x
  $$

  $$
  = \frac{\mathrm{e}^2}{2} - \left[\frac{x^2}{4}\right]_1^{\mathrm{e}} = \frac{\mathrm{e}^2}{2} - \frac{\mathrm{e}^2 - 1}{4} = \frac{\mathrm{e}^2 + 1}{4} \approx 2,10.
  $$

  > **1.b. Démarche.** On dérive le polynôme $2x + 1$ (il devient la constante $2$) et on intègre l’exponentielle, en faisant attention au signe : une primitive de $\mathrm{e}^{-x}$ est $-\mathrm{e}^{-x}$.

  $u(x) = 2x + 1$, $u'(x) = 2$, $v'(x) = \mathrm{e}^{-x}$, $v(x) = -\mathrm{e}^{-x}$ :

  $$
  B = \Big[-(2x + 1)\mathrm{e}^{-x}\Big]_0^1 + \int_0^1 2\mathrm{e}^{-x}\,\mathrm{d}x = \left(-3\mathrm{e}^{-1} + 1\right) + \Big[-2\mathrm{e}^{-x}\Big]_0^1
  $$

  $$
  = 1 - \frac{3}{\mathrm{e}} - \frac{2}{\mathrm{e}} + 2 = 3 - \frac{5}{\mathrm{e}} \approx 1,16.
  $$

  > **1.c. Démarche.** On dérive $x$ et on intègre $\cos x$ en $\sin x$.

  $u(x) = x$, $u'(x) = 1$, $v'(x) = \cos x$, $v(x) = \sin x$ :

  $$
  C = \Big[x\sin x\Big]_0^{\frac{\pi}{2}} - \int_0^{\frac{\pi}{2}} \sin x\,\mathrm{d}x = \frac{\pi}{2} - \Big[-\cos x\Big]_0^{\frac{\pi}{2}} = \frac{\pi}{2} - 1 \approx 0,57.
  $$

  > **2. Démarche.** On regarde ce que la formule demande : il faut une primitive $v$ de $v'$.

  Avec $v'(x) = \ln x$, il faudrait connaître une primitive de $\ln$, ce qui demande déjà une intégration par parties. Et la nouvelle intégrale $\displaystyle\int u'v$ serait l’intégrale de cette primitive : on complique le problème au lieu de le simplifier.

  > **3. Démarche.** Même calcul que pour $\displaystyle\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$, avec une borne variable $x$ (on nomme $t$ la variable d’intégration pour ne pas confondre).

  Avec $u(t) = \ln t$, $u'(t) = \dfrac{1}{t}$, $v'(t) = 1$, $v(t) = t$ :

  $$
  \int_1^x \ln t\,\mathrm{d}t = \Big[t\ln t\Big]_1^x - \int_1^x 1\,\mathrm{d}t = x\ln x - (x - 1) = x\ln x - x + 1.
  $$

  La fonction $x \mapsto \displaystyle\int_1^x \ln t\,\mathrm{d}t$ est une primitive de $\ln$ (c’est celle qui s’annule en $1$). En lui retirant la constante $1$, on obtient une autre primitive : $x \mapsto x\ln x - x$. Vérification : $(x\ln x - x)' = \ln x + x \times \dfrac{1}{x} - 1 = \ln x$.

  **À retenir.** Règle de choix : $u$ = ce qui se simplifie en dérivant (polynôme, mais $\ln$ en priorité), $v'$ = ce qu’on sait intégrer. Si la nouvelle intégrale est plus compliquée, on échange les rôles. Une primitive de $\ln x$ est $x\ln x - x$.
---
