---
titre: Vérifier la loi de Mariotte
type: application
notion: Loi de Mariotte
difficulte: Moyen
ordre: 7

enonce: |
  Une seringue contenant de l’air est reliée à un capteur de pression. On enfonce lentement le piston et on relève :

  <div class="tableau-defilant">

  | $V$ (mL) | $60,0$ | $50,0$ | $40,0$ | $30,0$ | $20,0$ | $15,0$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $P$ ($10^{5}$ Pa) | $1,00$ | $1,19$ | $1,51$ | $2,02$ | $2,95$ | $3,92$ |

  </div>

  1. Calculer le produit $P \times V$ pour chaque mesure (en $10^{5}$ Pa·mL). Les résultats sont-ils en accord avec la loi de Mariotte ?
  2. Pourquoi trace-t-on souvent $P$ en fonction de $\dfrac{1}{V}$ plutôt qu’en fonction de $V$ ? Quelle allure attend-on pour cette courbe ?
  3. Les deux dernières valeurs du produit sont un peu plus faibles que les autres. Proposer une explication.
  4. Prévoir la pression pour un volume de $25,0$ mL.

indices:
  - |
    La loi de Mariotte prévoit $P \times V = \text{constante}$.
  - |
    Si $P\,V = k$, alors $P = k \times \dfrac{1}{V}$ : c’est une fonction linéaire de $\dfrac{1}{V}$.
  - |
    À forte pression, une petite fuite au niveau du raccord peut laisser s’échapper de l’air.

correction: |
  > **1. Démarche.** On calcule $P \times V$ pour chaque colonne et on regarde si le résultat est constant.

  <div class="tableau-defilant">

  | $V$ (mL) | $60,0$ | $50,0$ | $40,0$ | $30,0$ | $20,0$ | $15,0$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $P \times V$ | $60,0$ | $59,5$ | $60,4$ | $60,6$ | $59,0$ | $58,8$ |

  </div>

  Le produit reste proche de $60 \times 10^{5}$ Pa·mL, avec des écarts de l’ordre de $2$ % au plus : les mesures sont en accord avec la loi de Mariotte.

  > **2. Démarche.** On cherche une représentation qui donne une droite, plus facile à reconnaître qu’une hyperbole.

  $P$ en fonction de $V$ donne une courbe décroissante (une hyperbole), difficile à identifier à l’œil. Comme $P = k \times \dfrac{1}{V}$, la courbe de $P$ en fonction de $\dfrac{1}{V}$ doit être une **droite passant par l’origine**, de coefficient directeur $k$ : il est facile de vérifier si les points sont alignés.

  > **3. Démarche.** La loi suppose une quantité de gaz et une température constantes : on cherche ce qui a pu changer.

  À forte pression, un peu d’air peut s’échapper par le raccord entre la seringue et le capteur : la quantité de gaz diminue, et le produit $P\,V$ aussi. Le volume du tuyau de raccordement, non compté dans $V$, peut également fausser les mesures.

  > **4. Démarche.** On utilise la constante $k \approx 60 \times 10^{5}$ Pa·mL.

  $$
  P = \frac{k}{V} \approx \frac{60}{25,0} \times 10^{5} = 2,4 \times 10^{5}\ \text{Pa}
  $$

  **À retenir.** Pour vérifier la loi de Mariotte, on calcule $P\,V$ pour chaque mesure, ou on trace $P$ en fonction de $\dfrac{1}{V}$ : on doit obtenir une droite passant par l’origine.
---
