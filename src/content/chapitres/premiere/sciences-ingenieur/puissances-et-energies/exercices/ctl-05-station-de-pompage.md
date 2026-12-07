---
titre: La station de pompage d’un village
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - puissances-et-energies
ordre: 5

enonce: |
  Pour alimenter un village en eau, une station de pompage remonte de l’eau jusqu’à un château d’eau situé $40$ m plus haut. Une pompe centrifuge, entraînée par un moteur électrique tournant à $2\,900$ tr/min, débite $36$ m³ par heure. Le rendement de la pompe est $0,70$, celui du moteur $0,90$.

  Données : $g = 9,81$ N·kg⁻¹ ; masse volumique de l’eau $\rho = 1\,000$ kg·m⁻³ ; pour élever l’eau d’une hauteur $h$, la pompe doit fournir la pression $p = \rho\,g\,h$.

  1. Décrire la chaîne de puissance de la station (alimenter, distribuer, convertir, transmettre), en précisant la forme de l’énergie sur chaque liaison.
  2. Calculer la pression $p$ que doit fournir la pompe, en Pa puis en bar.
  3. Convertir le débit en m³·s⁻¹, puis calculer la puissance hydraulique fournie à l’eau.
  4. Calculer la puissance mécanique reçue par la pompe, puis le couple sur l’arbre du moteur.
  5. Calculer la puissance électrique absorbée par le moteur, puis le rendement global de la station.
  6. Le village consomme $180$ m³ d’eau par jour. Combien de temps la pompe doit-elle fonctionner chaque jour ? Calculer l’énergie électrique consommée, en kWh, et son coût avec un prix de $0,20$ € par kWh (heures creuses).
  7. Calculer l’énergie potentielle de pesanteur gagnée chaque jour par les $180$ m³ d’eau, en kWh. Comparer à l’énergie hydraulique fournie par la pompe en une journée.

indices:
  - |
    $p = \rho\,g\,h$, puis $1$ bar $= 10^{5}$ Pa. $36$ m³ par heure $= \dfrac{36}{3\,600}$ m³·s⁻¹. Puissance hydraulique : $P = p \times q_v$.
  - |
    On remonte la chaîne : la pompe reçoit $\dfrac{P_\text{hydraulique}}{0,70}$, le moteur absorbe $\dfrac{P_\text{mécanique}}{0,90}$. $C = \dfrac{P}{\omega}$. Pour la question 7, $180$ m³ d’eau ont une masse de $180\,000$ kg.

correction: |
  > **1. Démarche.** On suit l’énergie depuis le réseau jusqu’à l’eau, en nommant la fonction de chaque élément et la forme de l’énergie transmise.

  - Alimenter : réseau électrique ;
  - distribuer : contacteur ou variateur, commandé par la chaîne d’information (niveau d’eau dans le château d’eau) ;
  - convertir : le moteur (électrique vers mécanique de rotation), puis la pompe (mécanique de rotation vers hydraulique) ;
  - transmettre : les canalisations amènent l’eau sous pression jusqu’au château d’eau.

  Liaisons : énergie électrique ($U$, $I$), puis mécanique de rotation ($C$, $\omega$), puis hydraulique ($p$, $q_v$).

  > **2. Démarche.** On applique la formule donnée, puis on convertit en bar.

  $p = 1\,000 \times 9,81 \times 40 = 392\,400$ Pa, soit environ $3,92$ bar.

  > **3. Démarche.** Une heure dure $3\,600$ s ; la puissance hydraulique est $p \times q_v$.

  $q_v = \dfrac{36}{3\,600} = 0,01$ m³·s⁻¹, donc $P_h = 392\,400 \times 0,01 = 3\,924$ W, soit environ $3,92$ kW.

  > **4. Démarche.** On remonte la chaîne : la pompe reçoit sa puissance utile divisée par son rendement. Puis $C = \dfrac{P}{\omega}$ avec la vitesse du moteur.

  $P_\text{méca} = \dfrac{3\,924}{0,70} \approx 5\,606$ W. $\omega = \dfrac{2\pi \times 2\,900}{60} \approx 303,7$ rad·s⁻¹, donc $C = \dfrac{5\,606}{303,7} \approx 18,5$ N·m.

  > **5. Démarche.** On divise encore par le rendement du moteur ; le rendement global est le produit des deux rendements.

  $P_a = \dfrac{5\,606}{0,90} \approx 6\,229$ W, soit environ $6,23$ kW. $\eta_\text{global} = 0,70 \times 0,90 = 0,63$ (on vérifie : $\dfrac{3\,924}{6\,229} \approx 0,63$).

  > **6. Démarche.** La durée de fonctionnement est le volume divisé par le débit ; l’énergie est $P_a \times \Delta t$, en kWh avec $P_a$ en kW et $\Delta t$ en h.

  $\Delta t = \dfrac{180}{36} = 5$ h. $E = 6,23 \times 5 \approx 31,1$ kWh par jour, soit un coût d’environ $31,1 \times 0,20 \approx 6,2$ € par jour.

  > **7. Démarche.** On calcule $m\,g\,h$ pour la masse d’eau pompée en un jour, et l’énergie hydraulique fournie par la pompe pendant les $5$ h de fonctionnement.

  $E_{pp} = 180\,000 \times 9,81 \times 40 = 70\,632\,000$ J, soit $\dfrac{70\,632\,000}{3,6 \times 10^{6}} \approx 19,6$ kWh. Énergie hydraulique : $3,924 \times 5 \approx 19,6$ kWh. Les deux sont égales : toute l’énergie fournie à l’eau sert à la monter (on a négligé les frottements dans les tuyaux). Sur les $31,1$ kWh consommés, environ $11,5$ kWh sont perdus dans le moteur et la pompe.

  **À retenir.** Pour une pompe, $P = p \times q_v$, et élever de l’eau d’une hauteur $h$ demande $p = \rho\,g\,h$. On remonte ensuite la chaîne en divisant par chaque rendement. L’énergie hydraulique fournie se retrouve sous forme d’énergie potentielle de l’eau.
---
