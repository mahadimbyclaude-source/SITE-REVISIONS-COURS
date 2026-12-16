---
titre: Tube ou barre pleine ?
type: application
notion: Choix d’une section
difficulte: Moyen
ordre: 10

enonce: |
  On compare, en flexion, un tube d’acier de diamètre extérieur $D = 40$ mm et de diamètre intérieur $d = 34$ mm, et une barre pleine de même masse (donc de même aire de section).

  Données : pour un tube, $W = \dfrac{\pi\,(D^4 - d^4)}{32\,D}$ ; pour une barre pleine de diamètre $d_p$, $W = \dfrac{\pi\,d_p^3}{32}$.

  1. Calculer l’aire de la section du tube.
  2. En déduire le diamètre de la barre pleine de même masse.
  3. Calculer le module de flexion $W$ de chaque pièce. Laquelle résiste le mieux en flexion, et dans quel rapport ?
  4. Pourquoi les cadres de vélo, les mâts et les échafaudages sont-ils faits de tubes ?

indices:
  - |
    Aire du tube : $\dfrac{\pi\,(D^2 - d^2)}{4}$ ; même aire pour la barre pleine : $\dfrac{\pi\,d_p^2}{4}$.
  - |
    La contrainte maximale vaut $\dfrac{M_f}{W}$ : à moment égal, plus $W$ est grand, plus la contrainte est faible.

correction: |
  > **1. Démarche.** Aire d’une couronne.

  $S = \dfrac{\pi\,(40^2 - 34^2)}{4} = \dfrac{\pi \times 444}{4} \approx 349$ mm².

  > **2. Démarche.** $\dfrac{\pi\,d_p^2}{4} = 349$.

  $d_p = \sqrt{\dfrac{4 \times 349}{\pi}} \approx 21$ mm.

  > **3. Démarche.** On applique les deux formules.

  Tube : $W = \dfrac{\pi\,(40^4 - 34^4)}{32 \times 40} \approx 3\,000$ mm³. Barre : $W = \dfrac{\pi \times 21,1^3}{32} \approx 920$ mm³. Le tube résiste environ $3,3$ fois mieux, pour la même masse.

  > **4. Démarche.** On relie le résultat à la répartition de la matière.

  En flexion, la matière proche de la fibre neutre travaille peu. Le tube place toute sa matière loin du centre : il est bien plus résistant (et rigide) qu’une barre pleine de même masse. C’est le meilleur compromis entre légèreté et résistance.

  **À retenir.** À masse égale, une section creuse (tube, profilé en I) a un module de flexion bien plus grand qu’une section pleine.
---
