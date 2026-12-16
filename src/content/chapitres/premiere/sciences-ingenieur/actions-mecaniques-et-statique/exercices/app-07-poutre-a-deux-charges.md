---
titre: Une poutre à deux charges
type: application
notion: Principe fondamental de la statique
difficulte: Moyen
ordre: 7

enonce: |
  Une passerelle de $6,0$ m, de poids négligeable, repose sur deux appuis $A$ et $B$ à ses extrémités. Elle porte deux charges verticales : $F_1 = 2\,000$ N à $1,5$ m de $A$, et $F_2 = 1\,000$ N à $4,5$ m de $A$. Les appuis exercent des forces verticales $R_A$ et $R_B$.

  1. Écrire l’équation des moments par rapport à $A$ et calculer $R_B$.
  2. Calculer $R_A$ par l’équation des forces verticales.
  3. Vérifier le résultat en écrivant l’équation des moments par rapport à $B$.
  4. On enlève $F_2$. Que deviennent $R_A$ et $R_B$ ?

indices:
  - |
    Par rapport à $A$ : $R_B$ tend à faire tourner dans un sens, $F_1$ et $F_2$ dans l’autre. $R_A$ passe par $A$ : son moment est nul.
  - |
    $R_A + R_B = F_1 + F_2$.

correction: |
  > **1. Démarche.** Moments en $A$, avec le sens trigonométrique positif.

  $R_B \times 6,0 - 2\,000 \times 1,5 - 1\,000 \times 4,5 = 0$, donc $R_B = \dfrac{3\,000 + 4\,500}{6,0} = 1\,250$ N.

  > **2. Démarche.** $R_A + R_B - F_1 - F_2 = 0$.

  $R_A = 3\,000 - 1\,250 = 1\,750$ N.

  > **3. Démarche.** Moments en $B$ : $R_B$ disparaît ; les bras de levier sont $6,0$ m pour $R_A$, $4,5$ m pour $F_1$, $1,5$ m pour $F_2$.

  $R_A \times 6,0 = 2\,000 \times 4,5 + 1\,000 \times 1,5 = 10\,500$, donc $R_A = 1\,750$ N : même résultat.

  > **4. Démarche.** Même méthode avec $F_1$ seule.

  $R_B = \dfrac{2\,000 \times 1,5}{6,0} = 500$ N et $R_A = 2\,000 - 500 = 1\,500$ N.

  **À retenir.** Pour une poutre sur deux appuis : moments en un appui pour obtenir l’autre réaction, puis somme des forces. Une troisième équation (moments en l’autre appui) permet de vérifier.
---
