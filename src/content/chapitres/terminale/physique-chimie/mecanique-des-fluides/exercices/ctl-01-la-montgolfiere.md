---
titre: La montgolfière
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - mecanique-des-fluides
  - mouvement-dans-un-champ-uniforme
ordre: 1

enonce: |
  Une montgolfière a une enveloppe de volume $V = 2\,500$ m³. L’air extérieur a une masse volumique $\rho_\text{ext} = 1,20$ kg·m⁻³ ; l’air chauffé dans l’enveloppe, $\rho_\text{int} = 0,95$ kg·m⁻³. $g = 9,81$ N·kg⁻¹.

  **Partie A. Les forces**

  1. Calculer la poussée d’Archimède exercée par l’air extérieur sur la montgolfière (on néglige le volume de la nacelle et de l’enveloppe).
  2. Calculer le poids de l’air chaud contenu dans l’enveloppe.
  3. En déduire la masse maximale (enveloppe, nacelle, brûleur, passagers) que la montgolfière peut soulever.

  **Partie B. Le décollage**

  La masse totale (hors air chaud) est de $500$ kg.

  4. Appliquer la deuxième loi de Newton au système {montgolfière + air chaud} et calculer l’accélération au décollage, en négligeant les frottements.
  5. Pourquoi la vitesse de montée finit-elle par se stabiliser ?
  6. Comment le pilote fait-il pour descendre ?

indices:
  - |
    $\Pi = \rho_\text{ext}\,V\,g$ ; masse d’air chaud $= \rho_\text{int}\,V$.
  - |
    $\Pi - (M + m_\text{air chaud})\,g = (M + m_\text{air chaud})\,a$.

correction: |
  > **1. Démarche.** $\Pi = 1,20 \times 2\,500 \times 9,81$.

  $\Pi \approx 2,94 \times 10^{4}$ N.

  > **2. Démarche.** $m = 0,95 \times 2\,500 = 2\,375$ kg.

  $P_\text{air} \approx 2,33 \times 10^{4}$ N.

  > **3. Démarche.** Équilibre : $\Pi = P_\text{air} + M\,g$.

  $M = (1,20 - 0,95) \times 2\,500 = 625$ kg.

  > **4. Démarche.** Masse totale en mouvement : $2\,375 + 500 = 2\,875$ kg.

  $a = \dfrac{2,94 \times 10^{4} - 2\,875 \times 9,81}{2\,875} = \dfrac{29\,430 - 28\,204}{2\,875} \approx 0,43$ m·s⁻².

  > **5. Démarche.** Forces qui dépendent de la vitesse.

  Les frottements de l’air augmentent avec la vitesse, jusqu’à compenser la force résultante ; de plus, l’air extérieur devient moins dense en altitude.

  > **6. Démarche.** Diminuer la poussée nette.

  Il laisse refroidir l’air (ou ouvre une soupape en haut de l’enveloppe) : $\rho_\text{int}$ augmente, la force ascensionnelle diminue.

  **À retenir.** Une montgolfière s’élève parce que l’air chaud, moins dense, déplace un air extérieur plus lourd : la poussée d’Archimède dépasse le poids total.
---
