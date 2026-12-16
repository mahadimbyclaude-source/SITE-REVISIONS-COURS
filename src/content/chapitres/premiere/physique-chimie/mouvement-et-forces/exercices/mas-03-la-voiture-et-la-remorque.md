---
titre: Le paradoxe de la voiture et de la remorque
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - mouvement-et-forces
ordre: 3
enonce: |
  Une voiture de masse $m_\mathrm{V} = 1\,200$ kg tire une remorque de masse $m_\mathrm{R} = 400$ kg sur une route horizontale et rectiligne. Un élève affirme : « D’après le principe des actions réciproques, la remorque tire la voiture vers l’arrière avec une force de même valeur que celle avec laquelle la voiture la tire vers l’avant. Les deux forces s’annulent, donc l’ensemble ne peut pas avancer ! »

  Données : sur la remorque, les frottements (air et roulement) valent $f_\mathrm{R} = 200$ N ; sur la voiture, $f_\mathrm{V} = 300$ N. Ces forces sont horizontales, opposées au mouvement. On utilise la relation $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$.

  **Partie A. Le démarrage**

  L’ensemble passe de $0$ à $72$ km·h⁻¹ en $10$ s, avec une variation de vitesse régulière.

  1. Calculer $\dfrac{\Delta v}{\Delta t}$, la même pour la voiture et la remorque.
  2. Faire l’inventaire des forces horizontales qui s’exercent sur la remorque. En déduire la valeur $F$ de la force exercée par la voiture sur la remorque (par l’attelage).
  3. Faire l’inventaire des forces horizontales qui s’exercent sur la voiture. On note $\vec{F}_\text{route}$ la force exercée par la route sur les roues motrices. Calculer sa valeur.
  4. Répondre à l’élève : où est son erreur ?
  5. Retrouver la valeur de $F_\text{route}$ en considérant l’ensemble {voiture + remorque} comme un seul système. Pourquoi la force de l’attelage n’intervient-elle plus ?

  **Partie B. Sur l’autoroute, puis au freinage**

  6. L’ensemble roule à vitesse constante. Que valent alors la force de l’attelage et la force exercée par la route ? (On garde les mêmes frottements.)
  7. Au freinage, seule la voiture freine (la remorque n’a pas de freins) ; l’ensemble ralentit avec $\dfrac{\Delta v}{\Delta t} = 5,0$ m·s⁻² en valeur. Déterminer la force exercée par la voiture sur la remorque : valeur, direction et sens. La remorque pousse-t-elle la voiture ou la retient-elle ?
  8. Pourquoi la loi impose-t-elle des freins aux remorques lourdes ?
indices:
  - |
    Piste générale : on applique la relation $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$ à un seul système à la fois. Le poids et la réaction de la route se compensent verticalement. Deux forces réciproques s’exercent sur deux objets **différents**.
  - |
    Plus précis : $\dfrac{\Delta v}{\Delta t} = \dfrac{20}{10} = 2,0$ m·s⁻². Remorque : $F - f_\mathrm{R} = m_\mathrm{R} \times 2,0$. Voiture : $F_\text{route} - F - f_\mathrm{V} = m_\mathrm{V} \times 2,0$. Au freinage, la remorque doit perdre $400 \times 5,0 = 2\,000$ N de « vitesse » par seconde, mais son frottement n’en fournit que $200$ N.
correction: |
  > **1. Démarche.** On convertit $72$ km·h⁻¹ en m·s⁻¹ et on divise par la durée.

  $72$ km·h⁻¹ $= \dfrac{72}{3,6} = 20$ m·s⁻¹, donc $\dfrac{\Delta v}{\Delta t} = \dfrac{20 - 0}{10} = 2,0$ m·s⁻².

  > **2. Démarche.** Sur la remorque : force de l’attelage vers l’avant, frottements vers l’arrière ; on applique la relation en valeur, selon la direction du mouvement.

  $\sum F = F - f_\mathrm{R} = m_\mathrm{R} \times \dfrac{\Delta v}{\Delta t}$, donc $F = 400 \times 2,0 + 200 = 1\,000$ N.

  > **3. Démarche.** Sur la voiture : force de la route vers l’avant, force de la remorque (réciproque de $F$) vers l’arrière, frottements vers l’arrière.

  D’après le principe des actions réciproques, la remorque exerce sur la voiture une force de $1\,000$ N, vers l’arrière. Alors

  $$
  F_\text{route} - 1\,000 - 300 = 1\,200 \times 2,0 \iff F_\text{route} = 2\,400 + 1\,300 = 3\,700\ \text{N}.
  $$

  > **4. Démarche.** On regarde sur quels objets s’exercent les deux forces réciproques.

  L’élève a raison sur un point : les deux forces de l’attelage ont la même valeur, $1\,000$ N, et des sens opposés. Mais l’une s’exerce sur la remorque, l’autre sur la voiture : on ne peut pas les additionner pour étudier un seul objet. La remorque avance parce que la force de l’attelage ($1\,000$ N) dépasse ses frottements ; la voiture avance parce que la force de la route ($3\,700$ N) dépasse la force de la remorque et ses frottements réunis.

  > **5. Démarche.** Pour le système {voiture + remorque}, les forces extérieures sont la force de la route et les deux frottements ; la masse est $1\,600$ kg.

  $F_\text{route} - 300 - 200 = 1\,600 \times 2,0$, donc $F_\text{route} = 3\,200 + 500 = 3\,700$ N : même résultat. Pour ce système, les deux forces de l’attelage sont **intérieures** : elles s’exercent entre deux parties du système, et leur somme est nulle. C’est seulement dans ce cas que le raisonnement de l’élève est juste : elles ne changent pas le mouvement de l’ensemble.

  > **6. Démarche.** Vitesse constante, en ligne droite : principe d’inertie pour chaque objet.

  Pour la remorque : $F = f_\mathrm{R} = 200$ N. Pour la voiture : $F_\text{route} = F + f_\mathrm{V} = 500$ N. La route ne fait que compenser les frottements.

  > **7. Démarche.** On applique la relation à la remorque, en orientant l’axe dans le sens du mouvement : $\dfrac{\Delta v}{\Delta t} = -5,0$ m·s⁻².

  $F_\text{attelage} - f_\mathrm{R} = m_\mathrm{R} \times (-5,0)$, donc $F_\text{attelage} = -2\,000 + 200 = -1\,800$ N. La force exercée par la voiture sur la remorque vaut $1\,800$ N, horizontale, dirigée **vers l’arrière** : la voiture retient la remorque. Réciproquement, la remorque pousse la voiture vers l’avant avec $1\,800$ N.

  > **8. Démarche.** On regarde ce que les freins de la voiture doivent compenser.

  Sans freins, toute la décélération de la remorque doit venir de la voiture : ses freins doivent arrêter $1\,600$ kg au lieu de $1\,200$ kg, et l’attelage subit une poussée importante, qui peut déstabiliser la voiture (mise en portefeuille dans un virage). Les distances de freinage augmentent. Au-delà d’une certaine masse, la remorque doit donc freiner elle-même.

  **À retenir.** Deux forces réciproques ont même valeur et des sens opposés, mais s’exercent sur deux objets différents : elles ne se compensent jamais sur un même objet. Pour appliquer la relation entre forces et vitesse, on choisit un système, et on ne compte que les forces exercées **sur** lui.
---
