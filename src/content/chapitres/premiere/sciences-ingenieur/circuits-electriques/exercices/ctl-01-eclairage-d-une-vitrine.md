---
titre: L’éclairage d’une vitrine
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - circuits-electriques
  - puissances-et-energies
ordre: 1

enonce: |
  Une vitrine est éclairée par $60$ LED blanches, alimentées par un convertisseur $230$ V / $24$ V de rendement $0,90$. Chaque LED a une tension de $3,2$ V quand elle est parcourue par son courant nominal de $20$ mA.

  On forme $10$ branches identiques, en dérivation sur la sortie $24$ V du convertisseur ; chaque branche contient $6$ LED en série et une résistance de protection $R$.

  **Partie A. Le montage**

  1. Calculer la tension aux bornes des $6$ LED d’une branche, puis la résistance $R$.
  2. Calculer l’intensité du courant fourni par le convertisseur.
  3. Calculer la puissance fournie par le convertisseur, puis la répartir entre les LED et les résistances. Quelle fraction de la puissance arrive réellement aux LED ?

  **Partie B. Un autre montage**

  4. Un électricien propose de brancher les $60$ LED en dérivation sur le $24$ V, chacune avec sa propre résistance. Calculer cette résistance et la puissance perdue dans l’ensemble des résistances. Quel montage choisir ?

  **Partie C. Consommation**

  5. Calculer la puissance prélevée sur le réseau avec le montage de la partie A.
  6. La vitrine est éclairée $12$ h par jour, toute l’année. Calculer l’énergie consommée en un an, et son coût à $0,25$ € le kWh.
  7. Auparavant, la vitrine était éclairée par $10$ spots halogènes de $20$ W. Calculer l’économie annuelle.

indices:
  - |
    Dans une branche : $24 = 6 \times 3,2 + R \times 0,020$. Les branches sont en dérivation : leurs courants s’ajoutent.
  - |
    Puissance d’une résistance : $R\,I^2$ ; puissance des LED : $U_\text{LED} \times I$. Réseau : $P = \dfrac{P_\text{sortie}}{\eta}$ ; énergie $E = P \times \Delta t$.

correction: |
  > **1. Démarche.** Les tensions des LED en série s’ajoutent ; la résistance prend le reste (loi des mailles).

  $6 \times 3,2 = 19,2$ V, donc $R = \dfrac{24 - 19,2}{0,020} = 240$ Ω.

  > **2. Démarche.** Loi des nœuds : les $10$ branches en dérivation débitent chacune $20$ mA.

  $I = 10 \times 0,020 = 0,20$ A.

  > **3. Démarche.** $P = U\,I$ pour le total ; $R\,I^2$ pour chaque résistance.

  Puissance fournie : $24 \times 0,20 = 4,8$ W. Résistances : $10 \times 240 \times 0,020^2 = 0,96$ W. LED : $4,8 - 0,96 = 3,84$ W (on vérifie : $60 \times 3,2 \times 0,020 = 3,84$ W). Fraction utile : $\dfrac{3,84}{4,8} = 0,80$, soit $80$ %.

  > **4. Démarche.** Chaque LED avec sa résistance sous $24$ V : $R' = \dfrac{24 - 3,2}{0,020}$ ; puis puissance dans les $60$ résistances.

  $R' = \dfrac{20,8}{0,020} = 1\,040$ Ω, et les résistances dissipent $60 \times 20,8 \times 0,020 \approx 25$ W, contre $3,84$ W utiles : les pertes deviennent bien plus grandes que la puissance utile. On choisit le montage en série par branches, où la résistance n’absorbe qu’une petite partie de la tension.

  > **5. Démarche.** On divise par le rendement du convertisseur.

  $P_\text{réseau} = \dfrac{4,8}{0,90} \approx 5,3$ W.

  > **6. Démarche.** $E = P \times \Delta t$, avec $\Delta t = 12 \times 365$ h.

  $E = 5,3 \times 12 \times 365 \approx 23\,000$ Wh $= 23$ kWh, soit environ $23 \times 0,25 \approx 5,8$ € par an.

  > **7. Démarche.** Même calcul avec $200$ W.

  $200 \times 12 \times 365 = 876$ kWh, soit $219$ € par an. L’économie est d’environ $213$ € par an.

  **À retenir.** Pour alimenter des LED, on en met plusieurs en série avec une seule résistance : la résistance n’absorbe qu’une petite part de la tension, donc de la puissance. Les branches en dérivation partagent la même tension.
---
