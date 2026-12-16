---
titre: L’équation différentielle de la décroissance
type: application
notion: Décroissance radioactive
difficulte: Moyen
ordre: 10

enonce: |
  On considère un grand nombre $N(t)$ de noyaux radioactifs, de constante radioactive $\lambda$.

  1. Pendant une durée très courte $\mathrm{d}t$, le nombre de noyaux qui se désintègrent vaut $\lambda\,N\,\mathrm{d}t$. En déduire l’équation différentielle vérifiée par $N(t)$.
  2. Vérifier que $N(t) = N_0\,\mathrm{e}^{-\lambda t}$ est solution, avec $N(0) = N_0$.
  3. Démontrer que $t_{\frac{1}{2}} = \dfrac{\ln 2}{\lambda}$.
  4. Montrer que, entre $t$ et $t + t_{\frac{1}{2}}$, le nombre de noyaux est divisé par $2$, quel que soit $t$.
  5. Que représente $\tau = \dfrac{1}{\lambda}$ ? Quelle fraction des noyaux reste-t-il à $t = \tau$ ?

indices:
  - |
    $\mathrm{d}N = -\lambda\,N\,\mathrm{d}t$ (le nombre de noyaux diminue).
  - |
    $N(t + t_{\frac{1}{2}}) = N_0\,\mathrm{e}^{-\lambda t}\,\mathrm{e}^{-\lambda t_{\frac{1}{2}}}$.

correction: |
  > **1. Démarche.** Variation de $N$ pendant $\mathrm{d}t$.

  $\mathrm{d}N = -\lambda\,N\,\mathrm{d}t$, soit $\dfrac{\mathrm{d}N}{\mathrm{d}t} = -\lambda\,N$.

  > **2. Démarche.** On dérive.

  $\dfrac{\mathrm{d}N}{\mathrm{d}t} = -\lambda\,N_0\,\mathrm{e}^{-\lambda t} = -\lambda\,N(t)$, et $N(0) = N_0\,\mathrm{e}^{0} = N_0$.

  > **3. Démarche.** $N(t_{\frac{1}{2}}) = \dfrac{N_0}{2}$.

  $\mathrm{e}^{-\lambda t_{\frac{1}{2}}} = \dfrac{1}{2}$, donc $-\lambda\,t_{\frac{1}{2}} = -\ln 2$ et $t_{\frac{1}{2}} = \dfrac{\ln 2}{\lambda}$.

  > **4. Démarche.** Propriété de l’exponentielle.

  $N(t + t_{\frac{1}{2}}) = N(t)\,\mathrm{e}^{-\lambda t_{\frac{1}{2}}} = \dfrac{N(t)}{2}$.

  > **5. Démarche.** $N(\tau) = N_0\,\mathrm{e}^{-1}$.

  $\tau$ est la **constante de temps** (ou durée de vie moyenne) : à $t = \tau$, il reste $\mathrm{e}^{-1} \approx 37$ % des noyaux. On a $t_{\frac{1}{2}} = \tau \ln 2 \approx 0,69\,\tau$.

  **À retenir.** La loi de décroissance est la solution de l’équation différentielle $N' = -\lambda N$ ; la demi-vie ne dépend pas de l’instant choisi.
---
