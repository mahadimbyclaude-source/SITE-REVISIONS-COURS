---
titre: Le radon dans les maisons
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - transformations-nucleaires
ordre: 3

enonce: |
  Le radon 222 est un gaz radioactif $\alpha$ (demi-vie $3,8$ jours), qui provient de la désintégration de l’uranium contenu dans les roches granitiques. Il peut s’accumuler dans les maisons mal ventilées. Le niveau de référence est de $300$ Bq par mètre cube d’air. Données : $\mathrm{Po}$ ($Z = 84$), $\mathrm{Rn}$ ($86$), $\mathrm{Ra}$ ($88$) ; $N_A = 6,02 \times 10^{23}$ mol⁻¹.

  **Partie A. D’où vient le radon ?**

  1. Le radon 222 provient de la désintégration $\alpha$ d’un noyau père. Écrire l’équation et identifier ce noyau.
  2. Écrire l’équation de désintégration du radon 222.

  **Partie B. Une maison**

  Une maison de $250$ m³ a une activité volumique de $300$ Bq·m⁻³.

  3. Calculer la constante radioactive du radon 222, en s⁻¹.
  4. Calculer le nombre d’atomes de radon par mètre cube, puis la masse de radon dans toute la maison ($M = 222$ g·mol⁻¹). Commenter.
  5. Combien de désintégrations se produisent par jour dans la maison ?

  **Partie C. La ventilation**

  6. Si l’on arrêtait toute arrivée de radon (en colmatant les fissures), combien de temps faudrait-il, sans ventiler, pour que l’activité descende à $30$ Bq·m⁻³ ?
  7. En ventilant, on renouvelle l’air : la concentration diminue beaucoup plus vite. Expliquer pourquoi l’aération est la principale protection.
  8. Les particules $\alpha$ ne traversent pas la peau. Pourquoi le radon est-il pourtant dangereux ?

indices:
  - |
    $N = \dfrac{A}{\lambda}$ ; $m = \dfrac{N}{N_A}\,M$.
  - |
    Une division de l’activité par $10$ correspond à $\dfrac{\ln 10}{\ln 2} \approx 3,3$ demi-vies.

correction: |
  > **1. Démarche.** Le père a $A = 226$ et $Z = 88$.

  ${}^{226}_{\ 88}\mathrm{Ra} \longrightarrow {}^{222}_{\ 86}\mathrm{Rn} + {}^{4}_{2}\mathrm{He}$ : c’est le radium 226.

  > **2. Démarche.** $\alpha$ : $A - 4$, $Z - 2$.

  ${}^{222}_{\ 86}\mathrm{Rn} \longrightarrow {}^{218}_{\ 84}\mathrm{Po} + {}^{4}_{2}\mathrm{He}$.

  > **3. Démarche.** $\lambda = \dfrac{\ln 2}{3,8 \times 86\,400}$.

  $\lambda \approx 2,1 \times 10^{-6}$ s⁻¹.

  > **4. Démarche.** $N = \dfrac{A}{\lambda}$ par mètre cube, puis pour $250$ m³.

  $N \approx \dfrac{300}{2,1 \times 10^{-6}} \approx 1,4 \times 10^{8}$ atomes par mètre cube, soit $3,6 \times 10^{10}$ atomes dans la maison, de masse $\dfrac{3,6 \times 10^{10}}{6,02 \times 10^{23}} \times 222 \approx 1,3 \times 10^{-11}$ g. Une masse indétectable par pesée, mais une activité bien mesurable.

  > **5. Démarche.** $A_\text{totale} \times 86\,400$ s.

  $300 \times 250 \times 86\,400 \approx 6,5 \times 10^{9}$ désintégrations par jour.

  > **6. Démarche.** Division par $10$ : $t = \dfrac{\ln 10}{\lambda}$.

  $t \approx 3,3 \times 3,8 \approx 13$ jours.

  > **7. Démarche.** Deux causes de diminution.

  La désintégration est lente (demi-vie de plusieurs jours) ; le renouvellement de l’air évacue le radon en quelques heures. L’aération (et l’étanchéité des sols) agit donc bien plus vite que la décroissance radioactive.

  > **8. Démarche.** Exposition interne.

  Le radon est inhalé : ses désintégrations, et celles de ses descendants solides (polonium…) qui se déposent dans les poumons, irradient directement les cellules pulmonaires. C’est la deuxième cause de cancer du poumon, après le tabac.

  **À retenir.** Une activité mesurable correspond à des quantités de matière infimes ; pour un nucléide inhalé ou ingéré, même un émetteur $\alpha$ est dangereux.
---
