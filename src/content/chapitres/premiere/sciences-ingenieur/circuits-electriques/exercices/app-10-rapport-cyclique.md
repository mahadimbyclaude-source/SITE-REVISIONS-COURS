---
titre: Rapport cyclique et tension moyenne
type: application
notion: Modulation de largeur d’impulsion
difficulte: Facile
ordre: 10

enonce: |
  Un microcontrôleur commande un moteur de $12$ V par modulation de largeur d’impulsion, à la fréquence de $1,0$ kHz.

  1. Calculer la période du signal.
  2. La tension vaut $12$ V pendant $0,25$ ms à chaque période. Calculer le rapport cyclique et la tension moyenne.
  3. On veut une tension moyenne de $7,2$ V. Calculer le rapport cyclique et la durée $t_h$ correspondants.
  4. Quelle est la tension moyenne pour $\alpha = 0$ ? Pour $\alpha = 1$ ? Que fait alors le moteur ?

indices:
  - |
    $T = \dfrac{1}{f}$ et $\alpha = \dfrac{t_h}{T}$.
  - |
    $U_\text{moy} = \alpha\,U$, donc $\alpha = \dfrac{U_\text{moy}}{U}$ et $t_h = \alpha\,T$.

correction: |
  > **1. Démarche.** $T = \dfrac{1}{f}$.

  $T = \dfrac{1}{1\,000} = 1,0 \times 10^{-3}$ s $= 1,0$ ms.

  > **2. Démarche.** $\alpha = \dfrac{t_h}{T}$, puis $U_\text{moy} = \alpha\,U$.

  $\alpha = \dfrac{0,25}{1,0} = 0,25$ et $U_\text{moy} = 0,25 \times 12 = 3,0$ V.

  > **3. Démarche.** $\alpha = \dfrac{U_\text{moy}}{U}$, puis $t_h = \alpha\,T$.

  $\alpha = \dfrac{7,2}{12} = 0,60$ et $t_h = 0,60 \times 1,0 = 0,60$ ms.

  > **4. Démarche.** On applique $U_\text{moy} = \alpha\,U$ aux cas extrêmes.

  Pour $\alpha = 0$, la tension est toujours nulle : $U_\text{moy} = 0$, le moteur est arrêté. Pour $\alpha = 1$, la tension vaut toujours $12$ V : le moteur tourne à pleine vitesse.

  **À retenir.** En MLI, la tension moyenne est proportionnelle au rapport cyclique : $U_\text{moy} = \alpha\,U$, avec $\alpha = \dfrac{t_h}{T}$ entre $0$ et $1$.
---
