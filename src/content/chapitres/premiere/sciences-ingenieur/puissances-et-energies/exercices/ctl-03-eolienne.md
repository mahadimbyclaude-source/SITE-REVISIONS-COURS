---
titre: Une éolienne
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - puissances-et-energies
ordre: 3

enonce: |
  Une éolienne a un rotor de $80$ m de diamètre, qui tourne à $15$ tr/min. Le rotor entraîne, par un **multiplicateur** de vitesse (rendement $0,96$), une génératrice électrique (rendement $0,95$) qui tourne à $1\,500$ tr/min.

  Données : la puissance du vent qui traverse la surface $S$ balayée par les pales, à la vitesse $v$, vaut $P_\text{vent} = \dfrac{1}{2}\,\rho\,S\,v^3$, avec $\rho = 1,2$ kg·m⁻³ (masse volumique de l’air). Le rotor récupère une fraction $C_p = 0,42$ de cette puissance.

  **Partie A. La chaîne de puissance**

  1. Préciser la forme de l’énergie à l’entrée et à la sortie du rotor, du multiplicateur et de la génératrice.
  2. Le multiplicateur joue le rôle inverse d’un réducteur. Calculer son rapport de vitesses.

  **Partie B. Puissances par un vent de 10 m·s⁻¹**

  3. Calculer la surface balayée par les pales, puis la puissance du vent.
  4. Calculer la puissance mécanique récupérée par le rotor, puis le couple sur l’arbre du rotor.
  5. Calculer la puissance électrique fournie par la génératrice, et le rendement global entre le vent et le réseau.
  6. Que devient la puissance du vent si sa vitesse est divisée par $2$ ?

  **Partie C. Production annuelle**

  7. La puissance nominale de l’éolienne est de $2$ MW. Sur une année, elle produit autant d’énergie que si elle fonctionnait $2\,300$ h à sa puissance nominale. Calculer sa production annuelle, en MWh.
  8. Un foyer consomme en moyenne $4\,600$ kWh d’électricité par an. Combien de foyers cette éolienne peut-elle alimenter, en moyenne sur l’année ?

indices:
  - |
    Le rotor convertit l’énergie cinétique du vent en énergie mécanique de rotation ; la génératrice convertit l’énergie mécanique en énergie électrique. $S = \pi r^2$ avec $r = 40$ m.
  - |
    $C = \dfrac{P}{\omega}$ avec $\omega = \dfrac{2\pi N}{60}$. Le rendement global depuis le vent est $C_p \times 0,96 \times 0,95$. $P_\text{vent}$ est proportionnelle à $v^3$.

correction: |
  > **1. Démarche.** Pour chaque élément, on regarde quelle forme d’énergie il reçoit et laquelle il fournit.

  - Rotor : reçoit l’énergie cinétique du vent, fournit de l’énergie mécanique de rotation (fonction convertir) ;
  - multiplicateur : reçoit et fournit de l’énergie mécanique de rotation, mais avec une vitesse plus grande et un couple plus petit (fonction transmettre) ;
  - génératrice : reçoit de l’énergie mécanique de rotation, fournit de l’énergie électrique (fonction convertir).

  > **2. Démarche.** On compare les vitesses de rotation en sortie et en entrée du multiplicateur.

  $\dfrac{1\,500}{15} = 100$ : le multiplicateur multiplie la vitesse de rotation par $100$ (et divise donc le couple par environ $100$).

  > **3. Démarche.** La surface balayée est un disque de rayon $40$ m ; on applique ensuite la formule donnée.

  $S = \pi \times 40^2 \approx 5\,027$ m². $P_\text{vent} = \dfrac{1}{2} \times 1,2 \times 5\,027 \times 10^3 \approx 3,02 \times 10^{6}$ W, soit environ $3,02$ MW.

  > **4. Démarche.** Le rotor récupère la fraction $C_p$ de la puissance du vent ; le couple s’obtient avec $P = C \times \omega$.

  $P_\text{rotor} = 0,42 \times 3,02 \times 10^{6} \approx 1,27 \times 10^{6}$ W. $\omega = \dfrac{2\pi \times 15}{60} = 0,5\pi \approx 1,571$ rad·s⁻¹, donc $C = \dfrac{1,27 \times 10^{6}}{1,571} \approx 8,1 \times 10^{5}$ N·m : un couple énorme, à cause de la faible vitesse de rotation.

  > **5. Démarche.** Le multiplicateur et la génératrice sont en série avec le rotor : on multiplie les rendements.

  $P_\text{électrique} = 0,96 \times 0,95 \times 1,27 \times 10^{6} \approx 1,16 \times 10^{6}$ W, soit environ $1,16$ MW. Rendement global : $\eta = 0,42 \times 0,96 \times 0,95 \approx 0,38$ ; environ $38\,\%$ de la puissance du vent est convertie en électricité.

  > **6. Démarche.** La puissance du vent est proportionnelle à $v^3$ : si $v$ est divisée par $2$, elle est divisée par $2^3 = 8$.

  $\dfrac{3,02}{8} \approx 0,38$ MW. Par vent faible, l’éolienne produit très peu : c’est pourquoi on l’installe dans des zones bien ventées.

  > **7. Démarche.** On calcule l’énergie comme si l’éolienne fonctionnait $2\,300$ h à sa puissance nominale : $E = P \times \Delta t$, en MWh avec $P$ en MW et $\Delta t$ en h.

  $E = 2 \times 2\,300 = 4\,600$ MWh.

  > **8. Démarche.** On divise la production annuelle par la consommation d’un foyer, dans la même unité.

  $4\,600$ MWh $= 4\,600\,000$ kWh, donc $\dfrac{4\,600\,000}{4\,600} = 1\,000$ foyers.

  **À retenir.** Une chaîne de conversion se lit forme par forme : cinétique, mécanique de rotation, électrique. Le rendement global est le produit des rendements, et le couple sur un arbre lent est très grand ($C = \dfrac{P}{\omega}$). Pour une production annuelle, on raisonne en énergie ($E = P \times \Delta t$, en MWh).
---
