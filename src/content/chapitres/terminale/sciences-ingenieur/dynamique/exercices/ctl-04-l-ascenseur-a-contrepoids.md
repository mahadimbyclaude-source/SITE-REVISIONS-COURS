---
titre: L’ascenseur à contrepoids
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - dynamique
ordre: 4

enonce: |
  Dans un ascenseur à contrepoids, le câble passe sur une poulie motrice de rayon $R = 0,30$ m : d’un côté pend la cabine ($600$ kg à vide, charge de $0$ à $630$ kg), de l’autre un contrepoids. La poulie est entraînée par un moteur de $1\,450$ tr/min, d’inertie $J_m = 0,050$ kg·m², à travers un réducteur de rapport $k = \dfrac{1}{30}$. On néglige les pertes, l’inertie de la poulie et la masse des câbles. On prend $g = 9,81$ m·s⁻².

  **Partie A. Le contrepoids**

  1. Le contrepoids a la masse de la cabine plus la moitié de la charge maximale. Calculer sa masse.
  2. Calculer la vitesse de la cabine en régime établi.
  3. Montrer que le couple résistant ramené sur l’arbre moteur, à vitesse constante en montée, vaut $C_r = (m_\text{cabine} - m_\text{contrepoids})\,g\,k\,R$. Le calculer pour une cabine vide, à mi-charge et à pleine charge. Interpréter le signe.

  **Partie B. Les inerties**

  4. Exprimer l’inertie équivalente ramenée sur l’arbre moteur, en fonction de la masse totale en mouvement $M$ (cabine et contrepoids). La calculer à pleine charge.
  5. La cabine accélère à $1,0$ m·s⁻². Calculer l’accélération angulaire du moteur, puis le couple moteur au démarrage en montée, à pleine charge.
  6. Calculer la puissance maximale du moteur.

  **Partie C. Sans contrepoids ?**

  7. Reprendre les questions 3 et 5 sans contrepoids, à pleine charge. Calculer aussi la puissance en régime établi avec et sans contrepoids.
  8. Conclure sur l’intérêt du contrepoids. Dans quel cas le moteur doit-il freiner, avec contrepoids ?

indices:
  - |
    $v = k\,R\,\omega_m$. Les deux masses (cabine et contrepoids) se déplacent à la même vitesse, en sens opposés : $J_\text{éq} = J_m + M\,(k\,R)^2$.
  - |
    $\alpha_m = \dfrac{a}{k\,R}$ et $C_m = J_\text{éq}\,\alpha_m + C_r$. Sans contrepoids : $C_r = m_\text{cabine}\,g\,k\,R$.

correction: |
  > **1. Démarche.** On ajoute la moitié de $630$ kg.

  $m_\text{cp} = 600 + 315 = 915$ kg.

  > **2. Démarche.** $v = k\,R\,\omega_m$, avec $\omega_m \approx 152$ rad·s⁻¹.

  $v = \dfrac{1}{30} \times 0,30 \times 152 \approx 1,52$ m·s⁻¹.

  > **3. Démarche.** À vitesse constante, la puissance du moteur compense la variation d’énergie potentielle : la cabine monte, le contrepoids descend.

  $C_r\,\omega_m = m_\text{cabine}\,g\,v - m_\text{cp}\,g\,v$ et $v = k\,R\,\omega_m$, d’où $C_r = (m_\text{cabine} - m_\text{cp})\,g\,k\,R$, avec $k\,R = 0,010$ m.

  - Cabine vide ($600$ kg) : $C_r = -315 \times 9,81 \times 0,010 \approx -30,9$ N·m.
  - Mi-charge ($915$ kg) : $C_r = 0$.
  - Pleine charge ($1\,230$ kg) : $C_r \approx +30,9$ N·m.

  Un couple négatif signifie que le contrepoids, plus lourd, entraîne le système : le moteur doit retenir (freiner).

  > **4. Démarche.** Énergie cinétique : $\dfrac{1}{2}\,J_m\,\omega_m^2 + \dfrac{1}{2}\,M\,v^2$, avec $v = k\,R\,\omega_m$.

  $J_\text{éq} = J_m + M\,(k\,R)^2$. À pleine charge, $M = 1\,230 + 915 = 2\,145$ kg : $J_\text{éq} = 0,050 + 2\,145 \times 0,010^2 \approx 0,265$ kg·m².

  > **5. Démarche.** $\alpha_m = \dfrac{a}{k\,R}$, puis PFD en rotation.

  $\alpha_m = \dfrac{1,0}{0,010} = 100$ rad·s⁻², et $C_m = 0,265 \times 100 + 30,9 \approx 26,5 + 30,9 = 57,4$ N·m.

  > **6. Démarche.** $P = C_m\,\omega_m$ en fin d’accélération.

  $P \approx 57,4 \times 152 \approx 8,7$ kW.

  > **7. Démarche.** Mêmes calculs avec $M = 1\,230$ kg et sans terme de contrepoids.

  $C_r = 1\,230 \times 9,81 \times 0,010 \approx 121$ N·m ; $J_\text{éq} = 0,050 + 1\,230 \times 0,010^2 = 0,173$ kg·m² ; $C_m = 0,173 \times 100 + 121 \approx 138$ N·m. Puissance en régime établi : avec contrepoids, $315 \times 9,81 \times 1,52 \approx 4,7$ kW ; sans contrepoids, $1\,230 \times 9,81 \times 1,52 \approx 18,3$ kW.

  > **8. Démarche.** On compare les couples et les puissances.

  Le contrepoids divise par $4$ le couple résistant maximal et la puissance en régime établi ; il augmente un peu l’inertie, mais le couple au démarrage reste plus de deux fois plus faible ($57$ contre $138$ N·m). On choisit un moteur bien plus petit, qui consomme moins. Avec contrepoids, le moteur freine quand la cabine peu chargée monte (le contrepoids l’emporte) ou quand la cabine très chargée descend.

  **À retenir.** Le contrepoids équilibre le poids de la cabine à mi-charge : le moteur ne fournit que l’écart de poids et les efforts d’accélération, ce qui réduit fortement le couple et la puissance nécessaires.
---
