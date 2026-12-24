---
titre: Premières intégrations par parties
type: application
notion: Intégration par parties
difficulte: Facile
ordre: 9

enonce: |
  À l’aide d’une intégration par parties, calculer les intégrales suivantes.

  1. $I = \displaystyle\int_0^1 x\,\mathrm{e}^x\,\mathrm{d}x$, en posant $u(x) = x$ et $v'(x) = \mathrm{e}^x$.
  2. $J = \displaystyle\int_0^{\pi} x\sin x\,\mathrm{d}x$, en posant $u(x) = x$ et $v'(x) = \sin x$.
  3. $K = \displaystyle\int_1^{\mathrm{e}} \ln x\,\mathrm{d}x$, en écrivant $\ln x = \ln x \times 1$, avec $u(x) = \ln x$ et $v'(x) = 1$.

indices:
  - |
    Formule : $\displaystyle\int_a^b u(x)v'(x)\,\mathrm{d}x = \Big[u(x)v(x)\Big]_a^b - \int_a^b u'(x)v(x)\,\mathrm{d}x$. Commence par écrire les quatre fonctions $u$, $u'$, $v'$ et $v$.
  - |
    Pour $J$ : une primitive de $\sin$ est $-\cos$, donc $v(x) = -\cos x$ ; attention aux signes. Pour $K$ : $u'(x)v(x) = \dfrac{1}{x} \times x = 1$.

correction: |
  > **Démarche générale.** On intègre un produit dont on ne connaît pas de primitive directe. La formule est
  > $$
  > \int_a^b u(x)v'(x)\,\mathrm{d}x = \Big[u(x)v(x)\Big]_a^b - \int_a^b u'(x)v(x)\,\mathrm{d}x.
  > $$
  > On écrit $u$, $u'$, $v'$ et $v$ (toutes à dérivée continue), on applique la formule, et on vérifie que la nouvelle intégrale est plus simple que celle de départ.

  **1.** **Étape 1 : choix des fonctions.**

  | $u(x) = x$ | $u'(x) = 1$ |
  | --- | --- |
  | $v'(x) = \mathrm{e}^x$ | $v(x) = \mathrm{e}^x$ |

  **Étape 2 : formule.** Dériver $u$ fait disparaître le $x$ :

  $$
  \begin{aligned}
  I &= \Big[x\,\mathrm{e}^x\Big]_0^1 - \int_0^1 1 \times \mathrm{e}^x\,\mathrm{d}x \\
  &= (1 \times \mathrm{e} - 0) - \Big[\mathrm{e}^x\Big]_0^1 \\
  &= \mathrm{e} - (\mathrm{e} - 1) \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** $I = 1$.

  **2.** **Étape 1 : choix des fonctions.**

  | $u(x) = x$ | $u'(x) = 1$ |
  | --- | --- |
  | $v'(x) = \sin x$ | $v(x) = -\cos x$ |

  **Étape 2 : formule.** On fait attention aux deux signes « moins » :

  $$
  \begin{aligned}
  J &= \Big[-x\cos x\Big]_0^{\pi} - \int_0^{\pi} (-\cos x)\,\mathrm{d}x \\
  &= (-\pi\cos \pi - 0) + \int_0^{\pi} \cos x\,\mathrm{d}x \\
  &= \pi + \Big[\sin x\Big]_0^{\pi} \\
  &= \pi + (0 - 0) \\
  &= \pi.
  \end{aligned}
  $$

  **Conclusion.** $J = \pi$.

  *Vérification :* sur $\interff{0}{\pi}$, $x\sin x \geq 0$, donc $J$ doit être positive. C’est bien le cas.

  **3.** **Étape 1 : choix des fonctions.** On écrit $\ln x = \ln x \times 1$ :

  | $u(x) = \ln x$ | $u'(x) = \dfrac{1}{x}$ |
  | --- | --- |
  | $v'(x) = 1$ | $v(x) = x$ |

  **Étape 2 : formule.** Le produit $\dfrac{1}{x} \times x$ se simplifie en $1$ :

  $$
  \begin{aligned}
  K &= \Big[x\ln x\Big]_1^{\mathrm{e}} - \int_1^{\mathrm{e}} \frac{1}{x} \times x\,\mathrm{d}x \\
  &= (\mathrm{e}\ln \mathrm{e} - 1 \times \ln 1) - \int_1^{\mathrm{e}} 1\,\mathrm{d}x \\
  &= \mathrm{e} - (\mathrm{e} - 1) \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** $K = 1$.

  **À retenir.** Dans une intégration par parties, on choisit pour $u$ le facteur qui se simplifie en le dérivant ($x$, $\ln x$), et pour $v'$ un facteur dont on connaît une primitive. L’astuce $\ln x = \ln x \times 1$ permet d’intégrer le logarithme seul.
---
