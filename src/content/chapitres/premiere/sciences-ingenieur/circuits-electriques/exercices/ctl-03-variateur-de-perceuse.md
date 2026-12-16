---
titre: Le variateur d’une perceuse sans fil
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - circuits-electriques
  - puissances-et-energies
ordre: 3

enonce: |
  Une perceuse sans fil est alimentée par une batterie de $18$ V et $2,0$ Ah. La gâchette commande un transistor qui hache la tension de la batterie en MLI, à la fréquence de $16$ kHz. On admet que la fréquence de rotation du moteur est proportionnelle à la tension moyenne qu’il reçoit : $1\,800$ tr/min sous $18$ V.

  **Partie A. La commande**

  1. Calculer la période du signal MLI.
  2. L’utilisateur veut percer à $900$ tr/min. Calculer la tension moyenne nécessaire, le rapport cyclique et la durée $t_h$.
  3. Pourquoi choisir une fréquence de $16$ kHz plutôt que $50$ Hz ? Penser au moteur et à l’oreille.

  **Partie B. Le bilan de puissance**

  À $900$ tr/min, le moteur est parcouru par un courant de $10$ A, presque constant (son bobinage lisse le courant). Pendant $t_h$, ce courant vient de la batterie ; le reste du temps, il circule dans une diode, sans passer par la batterie.

  4. Calculer le courant moyen fourni par la batterie, puis la puissance qu’elle fournit.
  5. Quand il conduit, le transistor a une tension de $0,10$ V à ses bornes. Calculer la puissance moyenne qu’il dissipe.
  6. Calculer l’autonomie de la batterie à ce régime.

  **Partie C. Et sans MLI ?**

  7. Un ancien modèle réglait la vitesse avec une résistance variable en série avec le moteur. Pour obtenir $9$ V aux bornes du moteur, avec $10$ A, quelle tension et quelle puissance la résistance devait-elle absorber ? Comparer avec la question 5 et conclure.

indices:
  - |
    $N$ proportionnelle à $U_\text{moy}$ : $900$ tr/min correspond à la moitié de $18$ V. $\alpha = \dfrac{U_\text{moy}}{U}$ et $t_h = \alpha\,T$.
  - |
    Le courant de la batterie vaut $10$ A pendant une fraction $\alpha$ du temps : sa moyenne est $\alpha \times 10$ A. Énergie de la batterie : $E = U \times Q$.

correction: |
  > **1. Démarche.** $T = \dfrac{1}{f}$.

  $T = \dfrac{1}{16\,000} = 62,5$ µs.

  > **2. Démarche.** Proportionnalité, puis $\alpha = \dfrac{U_\text{moy}}{U}$ et $t_h = \alpha\,T$.

  $900$ tr/min est la moitié de $1\,800$ tr/min : $U_\text{moy} = 9,0$ V, $\alpha = 0,50$ et $t_h = 31,25$ µs.

  > **3. Démarche.** On compare la période aux temps de réaction du moteur et aux fréquences audibles.

  À $50$ Hz, la période ($20$ ms) serait assez longue pour que le moteur accélère et ralentisse à chaque période : il tournerait par saccades. À $16$ kHz, le moteur ne « voit » que la valeur moyenne. De plus, les bobinages vibrent à la fréquence de hachage : $16$ kHz est à la limite de l’audible, alors que $50$ Hz produirait un bourdonnement.

  > **4. Démarche.** Courant moyen $= \alpha \times 10$ A ; puissance $= U \times I_\text{moy}$.

  $I_\text{moy} = 0,50 \times 10 = 5,0$ A et $P = 18 \times 5,0 = 90$ W.

  > **5. Démarche.** Le transistor dissipe $0,10 \times 10$ W quand il conduit, c’est-à-dire pendant une fraction $\alpha$ du temps.

  $P_\text{transistor} = 0,50 \times 0,10 \times 10 = 0,50$ W.

  > **6. Démarche.** $E = U \times Q$, puis $\Delta t = \dfrac{E}{P}$.

  $E = 18 \times 2,0 = 36$ Wh et $\Delta t = \dfrac{36}{90} = 0,40$ h $= 24$ min.

  > **7. Démarche.** Loi des mailles pour la tension de la résistance, puis $P = U\,I$.

  La résistance devait absorber $18 - 9 = 9$ V, donc $9 \times 10 = 90$ W, autant que ce que reçoit le moteur ! Le rendement de la commande tombait à $50$ %, et la résistance chauffait énormément. Avec la MLI, le transistor ne dissipe que $0,5$ W : la batterie dure presque deux fois plus longtemps.

  **À retenir.** La MLI règle la tension moyenne en hachant la tension, sans la faire chuter dans une résistance : le transistor, ouvert ou fermé, dissipe très peu. C’est pourquoi tous les variateurs modernes l’utilisent.
---
