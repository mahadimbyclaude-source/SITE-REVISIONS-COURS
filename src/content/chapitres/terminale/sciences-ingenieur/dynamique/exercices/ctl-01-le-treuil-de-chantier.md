---
titre: Le treuil de chantier
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - dynamique
  - Mouvements et cinématique (Première)
ordre: 1

enonce: |
  Un treuil de chantier lève des charges de $300$ kg sur une hauteur de $12$ m. Il comprend :

  - un moteur d’inertie $J_m = 0,020$ kg·m², qui tourne à $1\,450$ tr/min en régime établi ;
  - un réducteur de rapport $k = \dfrac{1}{25}$ et de rendement $\eta = 0,90$ ;
  - un tambour de rayon $r = 15$ cm et d’inertie $J_t = 0,50$ kg·m².

  Le moteur atteint sa vitesse en $0,60$ s (accélération angulaire constante), puis la charge monte à vitesse constante, et enfin décélère en $0,60$ s. On prend $g = 9,81$ m·s⁻².

  **Partie A. Cinématique**

  1. Calculer la vitesse angulaire du moteur en régime établi, puis la vitesse de montée de la charge.
  2. Calculer la distance parcourue pendant l’accélération, puis la durée totale de la montée.

  **Partie B. Inertie et couples**

  3. Calculer l’inertie équivalente ramenée sur l’arbre moteur. Quelle est la contribution de chaque élément ?
  4. Calculer le couple résistant dû à la charge, ramené sur l’arbre moteur, en tenant compte du rendement.
  5. Calculer le couple moteur pendant l’accélération, puis à vitesse constante.
  6. Pendant la décélération, on admet que $C_m = C_r - J_\text{éq}\,|\alpha_m|$. Calculer ce couple. Le moteur doit-il freiner ?

  **Partie C. Choix du moteur**

  7. Calculer la puissance maximale du moteur et sa puissance en régime établi. Comparer avec la puissance utile $m\,g\,v$.
  8. Le constructeur propose des moteurs de $3$ kW et de $4$ kW (puissance nominale en régime permanent), capables de fournir brièvement deux fois leur couple nominal. Lequel choisir ?

indices:
  - |
    $v = k\,r\,\omega_m$ ; distance pendant l’accélération $= \dfrac{v\,t_a}{2}$. $J_\text{éq} = J_m + J_t\,k^2 + m\,(k\,r)^2$.
  - |
    $C_r = \dfrac{m\,g\,k\,r}{\eta}$ ; $C_m = J_\text{éq}\,\alpha_m + C_r$, avec $\alpha_m = \dfrac{\omega_m}{t_a}$. Couple nominal d’un moteur de puissance $P$ : $\dfrac{P}{\omega_m}$.

correction: |
  > **1. Démarche.** $\omega_m = \dfrac{2\pi N}{60}$, puis $v = k\,r\,\omega_m$.

  $\omega_m = \dfrac{2\pi \times 1\,450}{60} \approx 152$ rad·s⁻¹ et $v = \dfrac{1}{25} \times 0,15 \times 152 \approx 0,91$ m·s⁻¹.

  > **2. Démarche.** Phase d’accélération : vitesse moyenne $\dfrac{v}{2}$ ; les phases d’accélération et de décélération sont symétriques.

  $d_a = \dfrac{0,91 \times 0,60}{2} \approx 0,27$ m. Il reste $12 - 2 \times 0,27 \approx 11,45$ m à vitesse constante, parcourus en $\dfrac{11,45}{0,91} \approx 12,6$ s. Durée totale : $12,6 + 2 \times 0,60 \approx 13,8$ s.

  > **3. Démarche.** On calcule les trois termes, avec $k\,r = 0,006$ m.

  - Moteur : $J_m = 0,020$ kg·m².
  - Tambour : $J_t\,k^2 = \dfrac{0,50}{625} = 0,000\,8$ kg·m².
  - Charge : $m\,(k\,r)^2 = 300 \times 0,006^2 = 0,010\,8$ kg·m².

  $J_\text{éq} \approx 0,031\,6$ kg·m² : le moteur lui-même représente près des deux tiers de l’inertie, la charge un tiers.

  > **4. Démarche.** $C_r = \dfrac{m\,g\,k\,r}{\eta}$.

  $C_r = \dfrac{300 \times 9,81 \times 0,006}{0,90} \approx 19,6$ N·m.

  > **5. Démarche.** $\alpha_m = \dfrac{152}{0,60} \approx 253$ rad·s⁻², puis $C_m = J_\text{éq}\,\alpha_m + C_r$.

  Accélération : $C_m = 0,031\,6 \times 253 + 19,6 \approx 8,0 + 19,6 = 27,6$ N·m. Vitesse constante : $C_m = C_r = 19,6$ N·m.

  > **6. Démarche.** On applique la formule donnée.

  $C_m = 19,6 - 8,0 = 11,6$ N·m : le couple reste positif, le moteur continue d’entraîner la charge ; il n’a pas à freiner (la pesanteur suffit à ralentir la montée).

  > **7. Démarche.** $P = C_m\,\omega_m$ ; puissance utile $m\,g\,v$.

  Puissance maximale (fin d’accélération) : $27,6 \times 152 \approx 4\,190$ W. Régime établi : $19,6 \times 152 \approx 2\,980$ W. Puissance utile : $300 \times 9,81 \times 0,91 \approx 2\,680$ W ; l’écart ($300$ W) correspond aux pertes du réducteur ($\dfrac{2\,680}{2\,980} = 0,90$).

  > **8. Démarche.** On vérifie le régime permanent, puis la pointe de couple.

  Le moteur de $3$ kW a un couple nominal de $\dfrac{3\,000}{152} \approx 19,7$ N·m : il couvre tout juste le régime établi ($19,6$ N·m), sans marge, mais supporte la pointe ($27,6 < 39,4$ N·m). Le moteur de $4$ kW ($26,3$ N·m nominal) laisse une marge pour une charge un peu plus lourde ou un rendement dégradé : c’est le choix prudent.

  **À retenir.** Pour dimensionner un moteur, on ramène inerties et couples sur son arbre, puis on vérifie le couple en régime permanent (couple nominal) et la pointe pendant l’accélération (couple maximal).
---
