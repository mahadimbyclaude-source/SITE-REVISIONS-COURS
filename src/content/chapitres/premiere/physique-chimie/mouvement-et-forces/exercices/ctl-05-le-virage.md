---
titre: Le virage
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - mouvement-et-forces
ordre: 5

enonce: |
  Une voiture de masse $m = 1\,000$ kg aborde un virage circulaire de rayon $R = 20$ m, sur une route horizontale, à la vitesse de valeur constante $v = 10$ m·s⁻¹. On filme la scène de dessus et on relève les positions de la voiture toutes les $\Delta t = 0,50$ s. Les vecteurs vitesse sont représentés à l’échelle $1$ cm pour $2,0$ m·s⁻¹.

  1. Convertir la vitesse en km·h⁻¹. Le mouvement est-il uniforme ? Le vecteur vitesse est-il constant ?
  2. Quelle est la longueur des flèches représentant $\vec{v}_2$ et $\vec{v}_4$ ?
  3. Pour construire $\Delta\vec{v}_3 = \vec{v}_4 - \vec{v}_2$, un élève trace les deux vecteurs depuis un même point ; la flèche obtenue mesure $2,45$ cm. Calculer la valeur de $\Delta\vec{v}_3$. Vers où est-il dirigé lorsqu’on le place au point $M_3$ ?
  4. En déduire la direction, le sens et la valeur de la somme des forces qui s’exercent sur la voiture.
  5. Faire l’inventaire des forces qui s’exercent sur la voiture. Quelle force permet à la voiture de tourner ?
  6. Sur une route verglacée, la force de frottement de la route sur les pneus ne peut pas dépasser $1,5 \times 10^{3}$ N. La voiture peut-elle prendre le virage à $10$ m·s⁻¹ ? Que se passe-t-il sinon ?
  7. On divise la vitesse par $2$.
     - a. Montrer que la somme des forces nécessaire pour prendre le même virage est divisée par $4$.
     - b. À $5,0$ m·s⁻¹, la voiture peut-elle prendre le virage sur le verglas ?
  8. Les passagers ont l’impression d’être poussés vers l’extérieur du virage. Expliquer.

indices:
  - |
    $\vec{v}_2$ et $\vec{v}_4$ sont séparés de deux intervalles : la durée correspondante vaut $1,0$ s.
  - |
    À vitesse deux fois plus faible, les flèches sont deux fois plus courtes pour le même changement de direction ; et la voiture met deux fois plus de temps à parcourir le même arc de cercle.
  - |
    Pour les passagers, appliquer le principe d’inertie : sans force, ils continueraient en ligne droite.

correction: |
  > **Démarche générale.** La valeur de la vitesse est constante, mais pas sa direction : on construit $\Delta\vec{v}$, on en déduit la somme des forces, puis on se demande quelle force peut la fournir.

  > **1. Démarche.** On multiplie par $3,6$, puis on distingue la valeur et la direction de la vitesse.

  $10 \times 3,6 = 36$ km·h⁻¹. Le mouvement est **uniforme** (valeur constante), mais il n’est pas rectiligne : la direction du vecteur vitesse change, donc le vecteur vitesse n’est **pas constant**.

  > **2. Démarche.** On applique l’échelle.

  $\dfrac{10}{2,0} = 5,0$ cm pour chacune des deux flèches.

  > **3. Démarche.** On convertit la longueur mesurée grâce à l’échelle.

  $\Delta v_3 = 2,45 \times 2,0 = 4,9$ m·s⁻¹. Placé au point $M_3$, $\Delta\vec{v}_3$ est dirigé **vers le centre** du virage.

  > **4. Démarche.** On applique $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$, avec $\Delta t = 2 \times 0,50 = 1,0$ s entre $t_2$ et $t_4$.

  $$
  \sum F \approx 1\,000 \times \frac{4,9}{1,0} = 4,9 \times 10^{3}\ \text{N}
  $$

  La somme des forces est horizontale, dirigée vers le centre du virage.

  > **5. Démarche.** On fait l’inventaire, puis on cherche quelle force est horizontale et dirigée vers le centre.

  Le poids (vertical, vers le bas) et la réaction normale de la route (verticale, vers le haut) se compensent. Les frottements dans le sens de la marche sont compensés par la force motrice. Reste la force de frottement **latérale** de la route sur les pneus, dirigée vers le centre : c’est l’adhérence des pneus qui fait tourner la voiture.

  > **6. Démarche.** On compare la force nécessaire à la force disponible.

  Il faudrait $4,9 \times 10^{3}$ N, mais la route verglacée ne peut fournir que $1,5 \times 10^{3}$ N : la voiture **ne peut pas** prendre le virage. Faute d’une force suffisante vers le centre, sa trajectoire est beaucoup moins courbée : par inertie, elle tend à continuer tout droit et sort du virage par l’extérieur.

  > **7. Démarche.** On regarde comment changent $\Delta v$ et $\Delta t$ quand la vitesse est divisée par $2$.

  - a. Pour le même changement de direction, les flèches $\vec{v}_2$ et $\vec{v}_4$ sont deux fois plus courtes, donc $\Delta v$ est **divisé par $2$**. Mais la voiture met deux fois plus de temps à parcourir le même arc, donc $\Delta t$ est **multiplié par $2$**. Au total, $\dfrac{\Delta v}{\Delta t}$, et donc la somme des forces, est divisé par $2 \times 2 = 4$.
  - b. Il faut alors $\dfrac{4,9 \times 10^{3}}{4} \approx 1,2 \times 10^{3}$ N, ce qui est inférieur à $1,5 \times 10^{3}$ N : à $5,0$ m·s⁻¹ ($18$ km·h⁻¹), la voiture peut prendre le virage. Réduire sa vitesse avant un virage est donc très efficace.

  > **8. Démarche.** On applique le principe d’inertie aux passagers.

  Par inertie, les passagers tendent à continuer en ligne droite. Comme la voiture tourne, ils se rapprochent de la portière extérieure, qui finit par exercer sur eux une force **vers le centre**. Personne ne les pousse vers l’extérieur : c’est la voiture qui tourne autour d’eux.

  **À retenir.** Dans un virage, même à vitesse constante, $\Delta\vec{v}$ et la somme des forces sont dirigés vers le centre. Cette force, fournie par l’adhérence des pneus, doit être d’autant plus grande que la vitesse est élevée : divisée par $4$ quand la vitesse est divisée par $2$.
---
