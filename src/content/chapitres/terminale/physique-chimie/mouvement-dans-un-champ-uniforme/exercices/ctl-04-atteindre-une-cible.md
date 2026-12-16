---
titre: Atteindre une cible
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - mouvement-dans-un-champ-uniforme
  - Second degré (maths)
ordre: 4

enonce: |
  Un projectile est lancé depuis le sol avec une vitesse $v_0 = 30$ m·s⁻¹, sous un angle $\alpha$ réglable. On néglige l’action de l’air ; $g = 9,81$ m·s⁻².

  **Partie A. Une cible au sol**

  La cible est au sol, à $D = 60$ m.

  1. Rappeler l’expression de la portée et montrer qu’il existe deux angles de tir qui conviennent. Les calculer.
  2. Calculer la durée du vol pour chacun. Lequel choisir pour atteindre la cible le plus vite ?
  3. Quelle vitesse minimale faut-il pour atteindre la cible ? Sous quel angle ?

  **Partie B. Une cible en hauteur**

  La cible est maintenant à $60$ m, sur un mur, à $10$ m de hauteur.

  4. En posant $T = \tan\alpha$ et en utilisant $\dfrac{1}{\cos^2\alpha} = 1 + T^2$, montrer que l’équation de la trajectoire conduit à $19,62\,T^2 - 60\,T + 29,62 = 0$.
  5. Résoudre et en déduire les deux angles de tir possibles, puis les durées de vol.
  6. Pour quelle hauteur de cible n’y aurait-il plus qu’une seule solution ?

  **Partie C. Le modèle**

  7. Dans la réalité, l’action de l’air n’est pas négligeable. Lequel des deux tirs en est le plus affecté ? Pourquoi ?

indices:
  - |
    $D = \dfrac{v_0^2\sin 2\alpha}{g}$ ; $\sin 2\alpha$ a deux antécédents entre $0$ et $90$° symétriques par rapport à $45$°.
  - |
    Une seule solution quand le discriminant est nul.

correction: |
  > **1. Démarche.** $\sin 2\alpha = \dfrac{g\,D}{v_0^2} = \dfrac{9,81 \times 60}{900} \approx 0,654$.

  $2\alpha \approx 40,8$° ou $139,2$°, soit $\alpha \approx 20,4$° ou $69,6$°.

  > **2. Démarche.** $t = \dfrac{2\,v_0\sin\alpha}{g}$.

  Tir tendu : $t \approx 2,1$ s ; tir en cloche : $t \approx 5,7$ s. Le tir tendu est le plus rapide.

  > **3. Démarche.** Portée maximale pour $\alpha = 45$° : $D = \dfrac{v_0^2}{g}$.

  $v_\text{min} = \sqrt{g\,D} \approx 24$ m·s⁻¹, sous $45$°.

  > **4. Démarche.** $10 = 60\,T - \dfrac{9,81 \times 3\,600}{2 \times 900}\,(1 + T^2)$.

  $10 = 60\,T - 19,62\,(1 + T^2)$, soit $19,62\,T^2 - 60\,T + 29,62 = 0$.

  > **5. Démarche.** $\Delta = 3\,600 - 4 \times 19,62 \times 29,62 \approx 1\,275$.

  $T = \dfrac{60 \pm 35,7}{39,24}$, soit $T \approx 2,44$ ($\alpha \approx 67,7$°) ou $T \approx 0,62$ ($\alpha \approx 31,8$°). Durées : $t = \dfrac{D}{v_0\cos\alpha}$, soit $5,3$ s et $2,4$ s.

  > **6. Démarche.** Équation générale : $19,62\,T^2 - 60\,T + 19,62 + h = 0$ ; $\Delta = 0$.

  $3\,600 = 4 \times 19,62 \times (19,62 + h)$, soit $h \approx 26$ m : au-delà, la cible est hors de portée.

  > **7. Démarche.** Durée et longueur du trajet.

  Le tir en cloche dure plus longtemps et parcourt une trajectoire plus longue : l’action de l’air y est plus importante, et l’écart au modèle plus grand.

  **À retenir.** Pour atteindre un point donné à vitesse fixée, l’équation de la trajectoire donne en général deux angles (tir tendu et tir en cloche), ou aucun si le point est hors de portée.
---
