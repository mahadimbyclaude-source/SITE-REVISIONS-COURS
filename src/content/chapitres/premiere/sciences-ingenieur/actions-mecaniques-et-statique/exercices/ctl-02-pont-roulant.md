---
titre: Le pont roulant
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - actions-mecaniques-et-statique
  - mouvements-et-cinematique
ordre: 2

enonce: |
  Dans un atelier, un pont roulant est formé d’une poutre horizontale $AB$ de $10$ m, qui repose à ses extrémités sur deux rails, en $A$ et en $B$. La poutre pèse $8\,000$ N, avec son centre de gravité au milieu. Un chariot porte une charge ; l’ensemble chariot-charge pèse $20\,000$ N et se trouve à une distance $x$ de $A$, comprise entre $0$ et $10$ m. Les rails exercent sur la poutre des forces verticales $R_A$ et $R_B$.

  **Partie A. Les réactions des rails**

  1. Faire le bilan des actions extérieures sur la poutre (chariot compris).
  2. Écrire l’équation des moments par rapport à $A$ et montrer que $R_B = 4\,000 + 2\,000\,x$ (en N, avec $x$ en m).
  3. En déduire l’expression de $R_A$ en fonction de $x$.
  4. Calculer $R_A$ et $R_B$ pour $x = 0$, $x = 5$ m et $x = 10$ m. Représenter $R_A$ et $R_B$ en fonction de $x$.

  **Partie B. Une limite de sécurité**

  5. Chaque rail peut supporter au maximum $22\,000$ N. Sur quel intervalle de positions le chariot peut-il se déplacer avec cette charge ?
  6. Quelle charge maximale (chariot compris) peut-on transporter si l’on veut pouvoir aller d’un bout à l’autre de la poutre ?

  **Partie C. Le déplacement**

  7. Le chariot se déplace à $0,50$ m·s⁻¹ (on néglige les phases d’accélération). Combien de temps met-il pour parcourir l’intervalle autorisé de la question 5 ? À quelle vitesse $R_A$ diminue-t-elle alors, en N·s⁻¹ ?

indices:
  - |
    Moments en $A$ : $R_B \times 10 = 8\,000 \times 5 + 20\,000 \times x$. Puis $R_A + R_B = 28\,000$.
  - |
    Les deux conditions $R_A \leq 22\,000$ et $R_B \leq 22\,000$ donnent deux inégalités sur $x$. Pour la charge maximale, la situation la plus défavorable est le chariot à une extrémité.

correction: |
  > **1. Démarche.** Deux poids et deux appuis.

  Poids de la poutre ($8\,000$ N, au milieu, à $5$ m de $A$), poids du chariot chargé ($20\,000$ N, à $x$ de $A$), réactions verticales $R_A$ et $R_B$, vers le haut.

  > **2. Démarche.** Moments en $A$ : $R_A$ disparaît.

  $R_B \times 10 - 8\,000 \times 5 - 20\,000 \times x = 0$, donc $R_B = 4\,000 + 2\,000\,x$.

  > **3. Démarche.** Somme des forces verticales nulle.

  $R_A = 28\,000 - R_B = 24\,000 - 2\,000\,x$.

  > **4. Démarche.** On remplace $x$ ; les deux fonctions sont affines.

  | $x$ (m) | $0$ | $5$ | $10$ |
  | --- | --- | --- | --- |
  | $R_A$ (N) | $24\,000$ | $14\,000$ | $4\,000$ |
  | $R_B$ (N) | $4\,000$ | $14\,000$ | $24\,000$ |

  Les deux droites se croisent en $x = 5$ m, où la charge est partagée également.

  > **5. Démarche.** On résout $R_A \leq 22\,000$ et $R_B \leq 22\,000$.

  $24\,000 - 2\,000\,x \leq 22\,000 \iff x \geq 1$ m, et $4\,000 + 2\,000\,x \leq 22\,000 \iff x \leq 9$ m. Le chariot doit rester entre $1$ m et $9$ m de $A$.

  > **6. Démarche.** On reprend les moments avec un poids $Q$ inconnu au bout de la poutre ($x = 0$, le cas le plus défavorable pour $A$).

  Pour $x = 0$ : $R_A = 4\,000 + Q \leq 22\,000$, donc $Q \leq 18\,000$ N. Par symétrie, la condition est la même en $x = 10$ m.

  > **7. Démarche.** Mouvement uniforme : $t = \dfrac{d}{v}$. $R_A$ diminue de $2\,000$ N par mètre parcouru.

  L’intervalle fait $8$ m : $t = \dfrac{8}{0,50} = 16$ s. $R_A$ diminue de $2\,000 \times 0,50 = 1\,000$ N par seconde.

  **À retenir.** Quand une charge se déplace sur une poutre, les réactions des appuis varient de façon affine avec sa position : l’appui le plus proche porte le plus. On dimensionne pour la position la plus défavorable.
---
