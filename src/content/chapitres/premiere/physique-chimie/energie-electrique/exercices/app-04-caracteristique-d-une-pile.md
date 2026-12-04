---
titre: La caractéristique d’une pile
type: application
notion: Source réelle de tension
difficulte: Moyen
ordre: 4

enonce: |
  Pour étudier une pile, on la branche en série avec un ampèremètre et une résistance réglable (rhéostat), et on mesure la tension $U$ à ses bornes pour différentes intensités $I$.

  <div class="tableau-defilant">

  | $I$ (A) | $0$ | $0,10$ | $0,20$ | $0,30$ | $0,40$ | $0,50$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $U$ (V) | $9,0$ | $8,8$ | $8,6$ | $8,4$ | $8,2$ | $8,0$ |

  </div>

  1. Où brancher le voltmètre ? Quelle convention utilise-t-on pour la pile ?
  2. Décrire l’allure de la caractéristique $U = f(I)$.
  3. Déterminer la force électromotrice $E$ de la pile.
  4. Déterminer sa résistance interne $r$.
  5. Écrire la relation entre $U$ et $I$, puis calculer la tension aux bornes de la pile quand elle débite $0,25$ A.
  6. Calculer l’intensité de court-circuit. Pourquoi ne faut-il pas réaliser cette expérience ?

indices:
  - |
    $E$ est la tension pour $I = 0$.
  - |
    La pente de la droite vaut $-r$ : $r = -\dfrac{\Delta U}{\Delta I}$ entre deux points éloignés.
  - |
    En court-circuit, $U = 0$.

correction: |
  > **1. Démarche.** Un voltmètre se branche aux bornes du dipôle étudié.

  Le voltmètre se branche **en dérivation** aux bornes de la pile. La pile étant un générateur, on utilise la convention générateur.

  > **2. Démarche.** On regarde comment $U$ varie quand $I$ augmente de façon régulière.

  À chaque hausse de $0,10$ A, la tension baisse de $0,2$ V : les points sont alignés sur une **droite décroissante** qui ne passe pas par l’origine.

  > **3. Démarche.** $E$ est l’ordonnée à l’origine.

  Pour $I = 0$, $U = 9,0$ V : $E = 9,0$ V.

  > **4. Démarche.** On calcule la pente avec deux points éloignés.

  $$
  r = -\frac{\Delta U}{\Delta I} = -\frac{8,0 - 9,0}{0,50 - 0} = 2,0\ \Omega
  $$

  > **5. Démarche.** On écrit le modèle $U = E - r\,I$, puis on remplace.

  $U = 9,0 - 2,0\,I$, donc pour $I = 0,25$ A :

  $$
  U = 9,0 - 2,0 \times 0,25 = 8,5\ \text{V}
  $$

  > **6. Démarche.** En court-circuit, $U = 0$, donc $0 = E - r\,I_\text{cc}$.

  $$
  I_\text{cc} = \frac{E}{r} = \frac{9,0}{2,0} = 4,5\ \text{A}
  $$

  Toute la puissance convertie, $E\,I_\text{cc} = 40,5$ W, serait alors dissipée par effet Joule dans la pile elle-même : elle chaufferait fortement, s’userait très vite et pourrait fuir ou se détériorer.

  **À retenir.** La caractéristique d’une source réelle est une droite décroissante $U = E - r\,I$ : $E$ se lit à l’origine, $r$ est l’opposé de la pente. L’intensité de court-circuit vaut $\dfrac{E}{r}$.
---
