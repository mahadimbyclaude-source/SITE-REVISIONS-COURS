---
titre: Le TGV dans un virage
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - decrire-un-mouvement
ordre: 3

enonce: |
  Pour le confort des passagers, l’accélération horizontale ressentie dans un TGV ne doit pas dépasser environ $1,0$ m·s⁻² (une fois compensée la part due à l’inclinaison de la voie, qu’on ne prend pas en compte ici).

  **Partie A. Le tracé d’une ligne**

  1. Un TGV roule à $300$ km·h⁻¹ dans une courbe de rayon $4,0$ km, à vitesse constante. Calculer son accélération et la comparer à la limite de confort.
  2. Quel rayon minimal faut-il donner aux courbes d’une ligne parcourue à $300$ km·h⁻¹ ?
  3. Pourquoi les lignes à grande vitesse ont-elles des tracés plus rectilignes que les lignes classiques ?

  **Partie B. Ralentir avant la courbe**

  Sur une ligne ancienne, la courbe de rayon $4,0$ km impose de passer à $230$ km·h⁻¹. Le TGV ralentit de $300$ à $230$ km·h⁻¹ en $60$ s, avec une décélération constante, avant la courbe.

  4. Calculer la décélération et la distance parcourue pendant le ralentissement.
  5. Calculer l’accélération dans la courbe à $230$ km·h⁻¹.
  6. Le conducteur commence à freiner en entrant dans la courbe, au lieu de freiner avant. Calculer l’accélération totale au début de la courbe. Conclure.

indices:
  - |
    $a_n = \dfrac{v^2}{R}$ ; $R_\text{min} = \dfrac{v^2}{a_\text{max}}$.
  - |
    $d = \dfrac{v_0 + v_1}{2}\,\Delta t$ pour un mouvement uniformément varié.

correction: |
  > **1. Démarche.** $v = 83,3$ m·s⁻¹.

  $a = \dfrac{83,3^2}{4\,000} \approx 1,7$ m·s⁻², au-dessus de la limite de confort.

  > **2. Démarche.** $R = \dfrac{v^2}{1,0}$.

  $R_\text{min} \approx 6,9 \times 10^{3}$ m, soit environ $7$ km.

  > **3. Démarche.** $R_\text{min}$ croît avec $v^2$.

  À grande vitesse, les courbes doivent avoir des rayons de plusieurs kilomètres : le tracé est presque rectiligne.

  > **4. Démarche.** $a = \dfrac{\Delta v}{\Delta t}$ avec $230$ km·h⁻¹ $= 63,9$ m·s⁻¹.

  $a = \dfrac{63,9 - 83,3}{60} \approx -0,32$ m·s⁻² ; $d = \dfrac{83,3 + 63,9}{2} \times 60 \approx 4,4$ km.

  > **5. Démarche.** $a_n = \dfrac{63,9^2}{4\,000}$.

  $a_n \approx 1,0$ m·s⁻² : juste à la limite.

  > **6. Démarche.** $a = \sqrt{a_t^2 + a_n^2}$, avec $a_n = 1,7$ m·s⁻² à $300$ km·h⁻¹.

  $a = \sqrt{0,32^2 + 1,74^2} \approx 1,8$ m·s⁻² : inconfortable. Il faut ralentir avant la courbe.

  **À retenir.** Dans une courbe, l’accélération normale $\dfrac{v^2}{R}$ croît comme le carré de la vitesse : à grande vitesse, il faut de très grands rayons de courbure.
---
