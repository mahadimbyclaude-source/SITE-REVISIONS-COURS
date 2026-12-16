---
titre: Un capteur de température numérisé
type: application
notion: Conversion analogique-numérique
difficulte: Moyen
ordre: 5

enonce: |
  Un capteur de température fournit une tension proportionnelle à la température : $10$ mV par degré Celsius (par exemple $250$ mV à $25$ °C). Il est relié au convertisseur $10$ bits d’un microcontrôleur.

  1. Avec une tension de référence de $5,0$ V, calculer le quantum, puis la plus petite variation de température détectable.
  2. Le microcontrôleur peut utiliser une référence interne de $1,1$ V. Reprendre la question 1.
  3. Avec cette référence de $1,1$ V, quelle est la température maximale mesurable ?
  4. Le microcontrôleur lit $N = 232$ avec la référence de $1,1$ V. Quelle est la température, à la résolution près ?

indices:
  - |
    Résolution en température $= \dfrac{q}{10\ \text{mV par °C}}$.
  - |
    La tension maximale mesurable est (presque) $U_\text{réf}$. Pour la question 4 : $U \approx N\,q$, puis $\theta = \dfrac{U}{10\ \text{mV}}$.

correction: |
  > **1. Démarche.** $q = \dfrac{U_\text{réf}}{2^n}$, puis division par $10$ mV/°C.

  $q = \dfrac{5,0}{1\,024} \approx 4,9$ mV, soit $\dfrac{4,9}{10} \approx 0,49$ °C : la température est connue à environ $0,5$ °C près.

  > **2. Démarche.** Même calcul avec $1,1$ V.

  $q = \dfrac{1,1}{1\,024} \approx 1,07$ mV, soit environ $0,11$ °C : la résolution est presque $5$ fois meilleure.

  > **3. Démarche.** La tension ne doit pas dépasser $U_\text{réf}$.

  $\dfrac{1,1\ \text{V}}{10\ \text{mV par °C}} = 110$ °C : suffisant pour une pièce, mais pas pour un four.

  > **4. Démarche.** $U \approx N\,q$, puis conversion en température.

  $U \approx 232 \times 1,074 \approx 249$ mV, soit environ $24,9$ °C (à $0,1$ °C près).

  **À retenir.** Pour améliorer la résolution d’une mesure, on adapte la tension de référence à la plage de tension du capteur, au prix d’une plage de mesure plus petite.
---
