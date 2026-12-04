---
titre: L’effet Joule
type: application
notion: Effet Joule et rendement
difficulte: Facile
ordre: 9

enonce: |
  Un grille-pain contient une résistance chauffante de $R = 40\ \Omega$ et fonctionne sous $230$ V.

  1. Calculer l’intensité du courant qui le traverse.
  2. Calculer la puissance dissipée par effet Joule de deux façons.
  3. Calculer l’énergie thermique produite en $2,0$ min.
  4. Le grille-pain est branché sur une rallonge dont les fils ont une résistance totale de $0,20\ \Omega$. Calculer la puissance dissipée dans la rallonge.
  5. On branche aussi un radiateur de $3\,000$ W sur la même rallonge. Calculer la nouvelle intensité dans la rallonge et la puissance qu’elle dissipe. Pourquoi conseille-t-on de dérouler entièrement une rallonge enroulée ?
  6. Pourquoi dit-on que le rendement d’un appareil de chauffage électrique vaut $100$ % ?

indices:
  - |
    $\mathcal{P}_\text{J} = R\,I^2$, ou $\mathcal{P} = U\,I$ pour l’appareil entier.
  - |
    Dans la rallonge circulent les courants de tous les appareils branchés dessus : on additionne les puissances, puis on calcule l’intensité totale.

correction: |
  > **1. Démarche.** Loi d’Ohm : $I = \dfrac{U}{R}$.

  $$
  I = \frac{230}{40} = 5,75\ \text{A}
  $$

  > **2. Démarche.** On calcule $R\,I^2$, puis on vérifie avec $U\,I$.

  $$
  \mathcal{P}_\text{J} = R\,I^2 = 40 \times 5,75^2 \approx 1,32 \times 10^{3}\ \text{W}, \qquad U\,I = 230 \times 5,75 \approx 1,32 \times 10^{3}\ \text{W}
  $$

  Les deux résultats concordent : toute la puissance reçue est dissipée par effet Joule.

  > **3. Démarche.** $\mathcal{E} = \mathcal{P}\,\Delta t$ avec $\Delta t = 120$ s.

  $$
  \mathcal{E} = 1\,322 \times 120 \approx 1,6 \times 10^{5}\ \text{J}
  $$

  > **4. Démarche.** La rallonge est traversée par le même courant : $\mathcal{P}_\text{J} = R\,I^2$ avec sa propre résistance.

  $$
  \mathcal{P}_\text{J} = 0,20 \times 5,75^2 \approx 6,6\ \text{W}
  $$

  C’est faible : la rallonge tiédit à peine.

  > **5. Démarche.** On additionne les puissances des deux appareils, on en déduit l’intensité totale, puis les pertes.

  $$
  I = \frac{1\,322 + 3\,000}{230} \approx 18,8\ \text{A}, \qquad \mathcal{P}_\text{J} = 0,20 \times 18,8^2 \approx 71\ \text{W}
  $$

  L’intensité a été multipliée par un peu plus de $3$, et la puissance dissipée par plus de $10$, car elle varie comme $I^2$. Enroulée, la rallonge ne peut pas évacuer cette chaleur : elle s’échauffe, son isolant peut fondre et provoquer un incendie.

  > **6. Démarche.** On se demande quelle forme d’énergie est utile pour un appareil de chauffage.

  Dans un radiateur ou un grille-pain, l’énergie utile est l’énergie thermique. Or l’effet Joule convertit toute l’énergie électrique reçue en énergie thermique : énergie utile et énergie reçue sont égales, d’où un rendement de $100$ %.

  **À retenir.** Un conducteur ohmique dissipe $\mathcal{P}_\text{J} = R\,I^2$ : doubler l’intensité quadruple les pertes. L’effet Joule est utile pour chauffer, mais il échauffe aussi les fils et les rallonges, d’où des risques d’incendie.
---
