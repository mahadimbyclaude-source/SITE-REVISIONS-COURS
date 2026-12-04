---
titre: Le décollage d’une fusée
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - mouvement-et-forces
ordre: 4

enonce: |
  Un lanceur lourd décolle verticalement. Au décollage, sa masse vaut $m = 7,8 \times 10^{5}$ kg et ses moteurs éjectent vers le bas, à grande vitesse, d’énormes quantités de gaz. La force de poussée qui en résulte est verticale, vers le haut, de valeur $F = 1,4 \times 10^{7}$ N. On néglige l’action de l’air au début du vol. Donnée : $g = 9,81$ N·kg⁻¹.

  1. Les moteurs exercent sur les gaz une force dirigée vers le bas. À l’aide du principe des actions réciproques, expliquer l’origine de la force de poussée. Quel est l’auteur de cette force ?
  2. Calculer le poids du lanceur au décollage.
  3. À quelle condition le lanceur peut-il décoller ? Est-elle remplie ?
  4. Calculer la valeur de la somme des forces au décollage, puis la valeur de $\dfrac{\Delta v}{\Delta t}$.
  5. En supposant que $\dfrac{\Delta v}{\Delta t}$ garde cette valeur, estimer la vitesse du lanceur $10$ s après le décollage, en m·s⁻¹ puis en km·h⁻¹.
  6. En réalité, les moteurs brûlent plusieurs tonnes de combustible chaque seconde. Au bout d’une minute, la masse du lanceur n’est plus que de $5,0 \times 10^{5}$ kg, avec la même poussée. Calculer la nouvelle valeur de $\dfrac{\Delta v}{\Delta t}$ et expliquer pourquoi elle a augmenté.
  7. Une sonde spatiale, très loin de tout astre, coupe ses moteurs. Décrire son mouvement ultérieur.

indices:
  - |
    $\vec{F}_{\text{lanceur/gaz}} = -\vec{F}_{\text{gaz/lanceur}}$ : si le lanceur pousse les gaz vers le bas, les gaz poussent le lanceur vers le haut.
  - |
    Avec un axe vertical orienté vers le haut, $\sum F = F - P$.
  - |
    Deux grandeurs interviennent dans $\dfrac{\Delta v}{\Delta t} = \dfrac{\sum F}{m}$ : la somme des forces et la masse.

correction: |
  > **Démarche générale.** On identifie les forces (poussée et poids), on calcule leur somme et on en déduit la variation de la vitesse grâce à $\sum F \approx m\,\dfrac{\Delta v}{\Delta t}$.

  > **1. Démarche.** On applique le principe des actions réciproques à l’interaction entre le lanceur et les gaz éjectés.

  Le lanceur exerce sur les gaz une force vers le bas, qui les éjecte. D’après le principe des actions réciproques, les gaz exercent sur le lanceur une force de même valeur, vers le haut : c’est la poussée. Son auteur est donc **les gaz éjectés**, et non l’air ou le sol, ce qui explique qu’une fusée fonctionne aussi dans le vide.

  > **2. Démarche.** $P = m\,g$.

  $$
  P = 7,8 \times 10^{5} \times 9,81 \approx 7,65 \times 10^{6}\ \text{N}
  $$

  > **3. Démarche.** Pour que la vitesse, nulle au départ, augmente vers le haut, la somme des forces doit être dirigée vers le haut.

  Il faut que la poussée soit **supérieure au poids** : $F > P$. C’est le cas, car $1,4 \times 10^{7}$ N $> 7,65 \times 10^{6}$ N. Un lanceur dont la poussée serait inférieure à son poids resterait cloué au sol.

  > **4. Démarche.** On fait la différence des deux forces verticales, puis on divise par la masse.

  $$
  \sum F = F - P = 1,4 \times 10^{7} - 7,65 \times 10^{6} \approx 6,4 \times 10^{6}\ \text{N} \quad \text{(vers le haut)}
  $$

  $$
  \frac{\Delta v}{\Delta t} \approx \frac{\sum F}{m} = \frac{6,35 \times 10^{6}}{7,8 \times 10^{5}} \approx 8,1\ \text{m·s}^{-2}
  $$

  > **5. Démarche.** Partant du repos, la vitesse augmente de $8,1$ m·s⁻¹ chaque seconde.

  $$
  v \approx 8,1 \times 10 = 81\ \text{m·s}^{-1}, \quad \text{soit } 81 \times 3,6 \approx 2,9 \times 10^{2}\ \text{km·h}^{-1}
  $$

  > **6. Démarche.** On refait le calcul avec la nouvelle masse : le poids diminue aussi.

  $$
  P' = 5,0 \times 10^{5} \times 9,81 \approx 4,9 \times 10^{6}\ \text{N}, \qquad \sum F' = 1,4 \times 10^{7} - 4,9 \times 10^{6} \approx 9,1 \times 10^{6}\ \text{N}
  $$

  $$
  \frac{\Delta v}{\Delta t} \approx \frac{9,1 \times 10^{6}}{5,0 \times 10^{5}} \approx 18\ \text{m·s}^{-2}
  $$

  La variation de vitesse par seconde a plus que doublé, pour deux raisons : le poids diminue, donc la somme des forces augmente ; et la masse, donc l’inertie, diminue. Une même force modifie plus facilement la vitesse d’un objet plus léger.

  > **7. Démarche.** Loin de tout astre, plus aucune force ne s’exerce : on applique le principe d’inertie.

  La sonde n’est soumise à aucune force notable : elle poursuit son mouvement **en ligne droite, à vitesse constante**, sans avoir besoin de moteur. C’est ainsi que les sondes interplanétaires parcourent des milliards de kilomètres.

  **À retenir.** La propulsion d’une fusée repose sur le principe des actions réciproques. Le décollage exige une poussée supérieure au poids, et la variation de vitesse $\dfrac{\Delta v}{\Delta t} = \dfrac{\sum F}{m}$ augmente quand la masse diminue.
---
