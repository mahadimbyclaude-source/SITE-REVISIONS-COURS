---
titre: Mesurer le pKa d’un indicateur
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - force-des-acides-et-des-bases
  - methodes-physiques-d-analyse
ordre: 2

enonce: |
  On veut déterminer le $\mathrm{p}K_A$ du bleu de bromothymol, noté $\couple{HInd}{Ind^-}$ : $\mathrm{HInd}$ est jaune, $\mathrm{Ind^-}$ est bleu. On prépare plusieurs solutions tampons de pH connus, contenant toutes la même concentration totale $c$ d’indicateur, et on mesure leur absorbance à $620$ nm. À cette longueur d’onde, seule la forme $\mathrm{Ind^-}$ absorbe.

  | pH | $3,0$ | $6,5$ | $7,1$ | $7,6$ | $11,0$ |
  | --- | --- | --- | --- | --- | --- |
  | $A$ | $0,00$ | $0,16$ | $0,40$ | $0,61$ | $0,80$ |

  **Partie A. Exploitation**

  1. Pourquoi l’absorbance est-elle nulle à $\mathrm{pH} = 3,0$ et maximale à $\mathrm{pH} = 11,0$ ?
  2. On note $A_\text{max} = 0,80$. Montrer que, pour une solution de pH donné, $\dfrac{[\mathrm{Ind^-}]}{c} = \dfrac{A}{A_\text{max}}$.
  3. En déduire que $\mathrm{pH} = \mathrm{p}K_A + \log\dfrac{A}{A_\text{max} - A}$.
  4. Calculer le $\mathrm{p}K_A$ à partir des trois mesures intermédiaires. Commenter.

  **Partie B. Utilisation**

  5. Déterminer la zone de virage de l’indicateur et la teinte à $\mathrm{pH} = 7,1$.
  6. Quelle absorbance attend-on à $\mathrm{pH} = 8,1$ ?
  7. Pourquoi les mesures doivent-elles être faites dans des solutions tampons plutôt que dans de l’eau acidifiée ?

indices:
  - |
    Loi de Beer-Lambert : $A = \varepsilon\,\ell\,[\mathrm{Ind^-}]$ ; à $\mathrm{pH} = 11$, tout l’indicateur est sous forme $\mathrm{Ind^-}$.
  - |
    $[\mathrm{HInd}] = c - [\mathrm{Ind^-}]$, donc $\dfrac{[\mathrm{Ind^-}]}{[\mathrm{HInd}]} = \dfrac{A}{A_\text{max} - A}$.

correction: |
  > **1. Démarche.** Prédominance.

  À $\mathrm{pH} = 3,0$, très inférieur au $\mathrm{p}K_A$, l’indicateur est entièrement sous forme $\mathrm{HInd}$, qui n’absorbe pas à $620$ nm. À $\mathrm{pH} = 11,0$, il est entièrement sous forme $\mathrm{Ind^-}$ : $A$ est maximale.

  > **2. Démarche.** Beer-Lambert pour les deux solutions.

  $A = \varepsilon\,\ell\,[\mathrm{Ind^-}]$ et $A_\text{max} = \varepsilon\,\ell\,c$ ; le rapport donne $\dfrac{[\mathrm{Ind^-}]}{c} = \dfrac{A}{A_\text{max}}$.

  > **3. Démarche.** $[\mathrm{HInd}] = c - [\mathrm{Ind^-}]$.

  $\dfrac{[\mathrm{Ind^-}]}{[\mathrm{HInd}]} = \dfrac{\frac{A}{A_\text{max}}}{1 - \frac{A}{A_\text{max}}} = \dfrac{A}{A_\text{max} - A}$, d’où la relation, avec $\mathrm{pH} = \mathrm{p}K_A + \log\dfrac{[\mathrm{Ind^-}]}{[\mathrm{HInd}]}$.

  > **4. Démarche.** $\mathrm{p}K_A = \mathrm{pH} - \log\dfrac{A}{A_\text{max} - A}$.

  $\mathrm{pH} = 6,5$ : $6,5 - \log\dfrac{0,16}{0,64} \approx 7,10$ ; $\mathrm{pH} = 7,1$ : $7,1 - \log 1 = 7,10$ ; $\mathrm{pH} = 7,6$ : $7,6 - \log\dfrac{0,61}{0,19} \approx 7,09$. Les trois valeurs concordent : $\mathrm{p}K_A \approx 7,1$.

  > **5. Démarche.** $\mathrm{p}K_A \pm 1$.

  Zone de virage de $6,1$ à $8,1$. À $\mathrm{pH} = 7,1$, les deux formes sont à égale concentration : teinte verte.

  > **6. Démarche.** $\dfrac{A}{A_\text{max} - A} = 10^{8,1 - 7,1} = 10$.

  $A = \dfrac{10}{11}\,A_\text{max} \approx 0,73$.

  > **7. Démarche.** Que fait l’indicateur au pH ?

  L’indicateur est lui-même un acide : en solution non tamponnée, il modifierait le pH. La solution tampon impose un pH connu et stable.

  **À retenir.** La spectrophotométrie permet de mesurer le rapport $\dfrac{[\mathrm{A^-}]}{[\mathrm{AH}]}$ à pH connu, donc le $\mathrm{p}K_A$ d’un couple dont une forme est colorée.
---
