---
titre: La trottinette électrique
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - puissances-et-energies
ordre: 1

enonce: |
  Une trottinette électrique est équipée d’une batterie de $36$ V et $10,4$ Ah. Un contrôleur électronique (rendement $0,95$) dose l’énergie envoyée à un moteur-roue (rendement $0,85$) : le moteur est logé dans la roue arrière, de rayon $R = 0,125$ m, et l’entraîne directement. La puissance utile maximale du moteur est de $350$ W.

  Donnée : la vitesse $v$ de la trottinette et la vitesse angulaire $\omega$ de la roue sont liées par $v = R \times \omega$.

  **Partie A. La chaîne de puissance**

  1. Associer chaque élément (batterie, contrôleur, moteur-roue) à une ou plusieurs fonctions de la chaîne de puissance. Quel élément reçoit les ordres de la poignée d’accélérateur ?
  2. Calculer l’énergie stockée dans la batterie, en Wh puis en J.
  3. Calculer le rendement global entre la batterie et la roue.

  **Partie B. Sur le plat**

  Sur le plat, à $20$ km/h, l’ensemble des forces résistantes (air, frottements) vaut $30$ N.

  4. Calculer la puissance utile que doit fournir la roue pour maintenir cette vitesse.
  5. Calculer la vitesse angulaire de la roue, en rad·s⁻¹ puis en tr/min, et le couple fourni par le moteur. Vérifier que ce couple est égal à $30 \times R$.
  6. Calculer la puissance prélevée sur la batterie, puis l’autonomie et la distance parcourue. Le fabricant annonce « jusqu’à $40$ km » : commenter.

  **Partie C. En côte**

  7. Dans une côte, à $12$ km/h, la force à fournir monte à $80$ N. Le moteur est-il assez puissant ? Quelle puissance est alors prélevée sur la batterie ?

indices:
  - |
    $E = U \times Q$ en Wh. Les rendements des composants en série se multiplient. En translation, $P = F \times v$ avec $v$ en m·s⁻¹ ($20$ km/h $\approx 5,56$ m·s⁻¹).
  - |
    $\omega = \dfrac{v}{R}$ et $C = \dfrac{P}{\omega}$. Puissance prélevée sur la batterie : $\dfrac{P_u}{\eta_\text{global}}$ ; autonomie $\Delta t = \dfrac{E}{P}$ en h, distance $= v \times \Delta t$ en km.

correction: |
  > **1. Démarche.** On se demande, pour chaque élément, ce qu’il fait de l’énergie : la fournir, la doser, changer sa forme, l’amener à l’effecteur.

  - Batterie : **alimenter** ;
  - contrôleur : **distribuer** ; c’est lui qui reçoit les ordres de la poignée d’accélérateur (chaîne d’information) ;
  - moteur-roue : **convertir** (électrique vers mécanique) et **transmettre**, puisqu’il entraîne la roue directement, sans réducteur.

  > **2. Démarche.** Énergie d’une batterie : $E = U \times Q$, en Wh avec $Q$ en Ah.

  $E = 36 \times 10,4 = 374,4$ Wh, soit $374,4 \times 3\,600 \approx 1,35 \times 10^{6}$ J.

  > **3. Démarche.** Le contrôleur et le moteur sont en série : on multiplie leurs rendements.

  $\eta_\text{global} = 0,95 \times 0,85 = 0,8075$.

  > **4. Démarche.** À vitesse constante, la force motrice compense les forces résistantes ; puissance en translation $P = F \times v$, avec $v$ en m·s⁻¹.

  $v = \dfrac{20}{3,6} \approx 5,56$ m·s⁻¹, donc $P_u = 30 \times 5,56 \approx 167$ W.

  > **5. Démarche.** On obtient $\omega$ avec $v = R\,\omega$, puis le couple avec $P = C \times \omega$.

  $\omega = \dfrac{v}{R} = \dfrac{5,56}{0,125} \approx 44,4$ rad·s⁻¹, soit $N = \dfrac{60 \times 44,4}{2\pi} \approx 424$ tr/min.

  $C = \dfrac{P_u}{\omega} = \dfrac{167}{44,4} \approx 3,75$ N·m, et l’on a bien $30 \times 0,125 = 3,75$ N·m : le couple est la force au contact du sol multipliée par le rayon de la roue.

  > **6. Démarche.** On remonte la chaîne avec le rendement global, puis on divise l’énergie de la batterie par la puissance prélevée.

  $P_\text{batterie} = \dfrac{167}{0,8075} \approx 206$ W. Autonomie : $\Delta t = \dfrac{374,4}{206} \approx 1,82$ h, soit une distance d’environ $1,82 \times 20 \approx 36$ km.

  On trouve un peu moins que les $40$ km annoncés : le fabricant mesure l’autonomie dans des conditions favorables (conducteur léger, vitesse plus faible, pas de vent ni de côte), où les forces résistantes sont plus petites.

  > **7. Démarche.** On calcule la puissance utile nécessaire dans la côte et on la compare à la puissance maximale du moteur, puis on remonte la chaîne.

  $v = \dfrac{12}{3,6} \approx 3,33$ m·s⁻¹, donc $P_u = 80 \times 3,33 \approx 267$ W $< 350$ W : le moteur est assez puissant. La batterie fournit alors $\dfrac{267}{0,8075} \approx 330$ W.

  **À retenir.** Pour étudier un véhicule électrique : $P_u = F \times v$ à la roue, puis on remonte la chaîne avec le rendement global pour obtenir la puissance prise à la batterie, et enfin l’autonomie $\Delta t = \dfrac{E}{P}$. Le couple à la roue vaut la force au sol multipliée par le rayon.
---
