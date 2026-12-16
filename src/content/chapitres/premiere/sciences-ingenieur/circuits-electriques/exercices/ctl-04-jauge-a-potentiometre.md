---
titre: La jauge à potentiomètre
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - circuits-electriques
ordre: 4

enonce: |
  Dans un réservoir, un flotteur fait tourner le curseur d’un potentiomètre. Le potentiomètre est une piste résistive de $R = 10$ kΩ, alimentée sous $U = 5,0$ V ; le curseur la partage en deux résistances : $(1 - x)\,R$ entre le haut de la piste et le curseur, et $x\,R$ entre le curseur et le bas, où $x$, entre $0$ et $1$, est le niveau relatif du liquide. On mesure la tension $U_s$ entre le curseur et le bas de la piste.

  **Partie A. Le potentiomètre seul**

  1. Montrer que, si l’appareil de mesure ne prélève aucun courant, $U_s = x\,U$.
  2. Calculer $U_s$ pour un réservoir vide, à moitié plein et plein.

  **Partie B. Un afficheur gourmand**

  On mesure maintenant $U_s$ avec un ancien afficheur à aiguille, qui se comporte comme une résistance $R_a = 47$ kΩ branchée entre le curseur et le bas de la piste.

  3. Exprimer la résistance équivalente $R_p$ à $x\,R$ et $R_a$ en parallèle. La calculer pour $x = 0,50$.
  4. Calculer $U_s$ pour $x = 0,50$. Quel niveau l’afficheur indique-t-il, s’il est gradué en supposant $U_s = x\,U$ ? Calculer l’erreur relative.
  5. Calculer de même l’erreur pour $x = 0,25$ et $x = 1$. Pour quel niveau l’erreur est-elle nulle ? Expliquer.

  **Partie C. Un microcontrôleur**

  6. L’entrée d’un microcontrôleur se comporte comme une résistance de $10$ MΩ. Calculer l’erreur pour $x = 0,50$ et conclure.
  7. Quelle est la puissance dissipée dans la piste ? Pourquoi ne choisit-on pas un potentiomètre de $100$ Ω pour réduire l’erreur de l’afficheur ?

indices:
  - |
    À vide, la piste est un diviseur de tension : $U_s = U \times \dfrac{x\,R}{(1 - x)\,R + x\,R}$. Avec l’afficheur, on remplace $x\,R$ par $R_p = \dfrac{x\,R \times R_a}{x\,R + R_a}$.
  - |
    Pour $x = 0,50$ : $R_p = \dfrac{5 \times 47}{52} \approx 4,52$ kΩ et $U_s = 5,0 \times \dfrac{4,52}{5 + 4,52}$.

correction: |
  > **1. Démarche.** Sans courant prélevé, les deux parties de la piste forment un diviseur de tension.

  $U_s = U \times \dfrac{x\,R}{(1 - x)\,R + x\,R} = U \times \dfrac{x\,R}{R} = x\,U$.

  > **2. Démarche.** On remplace $x$ par $0$, $0,50$ et $1$.

  $U_s = 0$ V (vide), $2,5$ V (à moitié plein), $5,0$ V (plein) : la tension est proportionnelle au niveau.

  > **3. Démarche.** Deux résistances en parallèle : produit sur somme.

  $R_p = \dfrac{x\,R\,R_a}{x\,R + R_a}$. Pour $x = 0,50$ : $R_p = \dfrac{5,0 \times 47}{5,0 + 47} \approx 4,52$ kΩ.

  > **4. Démarche.** Diviseur avec $(1 - x)\,R = 5,0$ kΩ en haut et $R_p$ en bas ; le niveau affiché est $\dfrac{U_s}{U}$.

  $U_s = 5,0 \times \dfrac{4,52}{5,0 + 4,52} \approx 2,37$ V. L’afficheur indique $\dfrac{2,37}{5,0} \approx 0,475$, soit $47,5$ % au lieu de $50$ % : erreur relative d’environ $-5$ %.

  > **5. Démarche.** Même méthode pour les autres niveaux.

  - $x = 0,25$ : $R_p = \dfrac{2,5 \times 47}{49,5} \approx 2,37$ kΩ, $U_s = 5,0 \times \dfrac{2,37}{7,5 + 2,37} \approx 1,20$ V au lieu de $1,25$ V : erreur d’environ $-4$ %.
  - $x = 1$ : le curseur est en haut de la piste, relié directement à l’alimentation : $U_s = 5,0$ V, erreur nulle.

  L’erreur est nulle pour un réservoir plein (et pour un réservoir vide, où $U_s = 0$ dans tous les cas) : aux extrémités, la résistance de l’afficheur ne modifie pas la tension. Elle est maximale vers le milieu, et l’afficheur sous-estime toujours le niveau.

  > **6. Démarche.** Même calcul avec $R_a = 10\,000$ kΩ.

  $R_p = \dfrac{5,0 \times 10\,000}{10\,005} \approx 4,9975$ kΩ et $U_s \approx 2,4994$ V : l’erreur est d’environ $-0,02$ %, négligeable. Un appareil de mesure de très grande résistance ne perturbe pas le diviseur.

  > **7. Démarche.** $P = \dfrac{U^2}{R}$ pour la piste, puis même calcul avec $100$ Ω.

  $P = \dfrac{5,0^2}{10 \times 10^{3}} = 2,5$ mW. Avec $100$ Ω, l’erreur de l’afficheur deviendrait négligeable, mais la piste consommerait $\dfrac{25}{100} = 0,25$ W en permanence et chaufferait : on préfère un potentiomètre de grande résistance et un appareil de mesure de résistance encore bien plus grande.

  **À retenir.** Un appareil branché à la sortie d’un diviseur de tension se met en parallèle avec la résistance du bas et fausse la mesure, sauf si sa résistance est très grande devant celles du diviseur.
---
