---
titre: Vérifier une loi de vitesse d’ordre 1
type: application
notion: Loi d’ordre 1
difficulte: Moyen
ordre: 4

enonce: |
  À $45$ °C, le pentaoxyde de diazote se décompose : $\mathrm{2\,N_2O_5 \longrightarrow 4\,NO_2 + O_2}$. On mesure :

  | $t$ (s) | $0$ | $600$ | $1\,200$ | $1\,800$ | $2\,400$ |
  | --- | --- | --- | --- | --- | --- |
  | $[\mathrm{N_2O_5}]$ (mol·L⁻¹) | $0,020\,0$ | $0,014\,8$ | $0,011\,0$ | $0,008\,13$ | $0,006\,02$ |

  1. Calculer $\ln [\mathrm{N_2O_5}]$ pour chaque date.
  2. Montrer que $\ln [\mathrm{N_2O_5}]$ est une fonction affine du temps. Qu’en déduire ?
  3. Déterminer la constante de vitesse $k$.
  4. Calculer le temps de demi-réaction.

indices:
  - |
    Si $[\mathrm{R}] = [\mathrm{R}]_0\,\mathrm{e}^{-kt}$, alors $\ln [\mathrm{R}] = \ln [\mathrm{R}]_0 - k\,t$.
  - |
    $t_{\frac{1}{2}} = \dfrac{\ln 2}{k}$.

correction: |
  > **1. Démarche.** On calcule.

  $-3,912$ ; $-4,212$ ; $-4,512$ ; $-4,812$ ; $-5,112$.

  > **2. Démarche.** Écarts successifs.

  $\ln [\mathrm{N_2O_5}]$ diminue de $0,300$ tous les $600$ s : c’est une fonction affine de $t$. La concentration décroît exponentiellement : la loi de vitesse est d’ordre $1$.

  > **3. Démarche.** $k$ est l’opposé de la pente.

  $k = \dfrac{0,300}{600} = 5,0 \times 10^{-4}$ s⁻¹.

  > **4. Démarche.** $t_{\frac{1}{2}} = \dfrac{\ln 2}{k}$.

  $t_{\frac{1}{2}} = \dfrac{0,693}{5,0 \times 10^{-4}} \approx 1,4 \times 10^{3}$ s, soit environ $23$ min.

  **À retenir.** Pour une loi d’ordre $1$, $\ln [\mathrm{R}]$ est une fonction affine du temps, de pente $-k$.
---
