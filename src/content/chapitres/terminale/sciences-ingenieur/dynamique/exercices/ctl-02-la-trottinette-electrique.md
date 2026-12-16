---
titre: La trottinette électrique
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - dynamique
  - Puissances et énergies (Première)
ordre: 2

enonce: |
  Une trottinette électrique est équipée d’un moteur-roue (le moteur est dans la roue arrière, sans réducteur) de rayon $R = 10$ cm. Le moteur a une puissance nominale de $350$ W et une puissance crête de $700$ W. La batterie a une tension de $36$ V et une capacité de $10$ Ah. La masse de l’ensemble trottinette et utilisateur vaut $100$ kg ; les résistances à l’avancement valent $20$ N sur le plat. On néglige l’inertie des roues. On prend $g = 9,81$ m·s⁻².

  **Partie A. Le démarrage**

  La trottinette passe de $0$ à $25$ km/h en $10$ s sur le plat, avec une accélération constante.

  1. Calculer l’accélération et la force motrice nécessaire.
  2. Calculer le couple du moteur-roue et sa vitesse de rotation à $25$ km/h (en rad·s⁻¹ et en tr/min).
  3. Calculer la puissance mécanique en fin d’accélération. Le moteur peut-il assurer ce démarrage ?

  **Partie B. La côte**

  4. Dans une côte de pente $6$ % (le poids a une composante de $0,06\,m\,g$ parallèle à la route), calculer la force motrice nécessaire à vitesse constante.
  5. Peut-on monter cette côte à $25$ km/h en restant à la puissance nominale ? Sinon, à quelle vitesse maximale ?

  **Partie C. L’autonomie**

  6. Calculer l’énergie stockée dans la batterie, en Wh.
  7. Sur le plat à $25$ km/h, le rendement global (batterie, électronique, moteur) vaut $0,80$. Calculer la puissance prélevée sur la batterie et l’autonomie, en heures et en kilomètres.
  8. Au freinage, le moteur récupère $50$ % de l’énergie cinétique. Calculer l’énergie récupérée à chaque arrêt depuis $25$ km/h. Commenter.

indices:
  - |
    $25$ km/h $\approx 6,94$ m·s⁻¹. PFD : $F = m\,a + 20$. Moteur-roue : $C = F\,R$ et $\omega = \dfrac{v}{R}$.
  - |
    Puissance $P = F\,v$ ; vitesse maximale en côte : $v = \dfrac{P_\text{nominale}}{F}$. Énergie de la batterie : $E = U \times Q$.

correction: |
  > **1. Démarche.** $a = \dfrac{\Delta v}{\Delta t}$, puis PFD sur l’axe du mouvement.

  $a = \dfrac{6,94}{10} \approx 0,69$ m·s⁻², et $F = 100 \times 0,69 + 20 \approx 89$ N.

  > **2. Démarche.** La roue roule sans glisser : $C = F\,R$ et $\omega = \dfrac{v}{R}$.

  $C = 89 \times 0,10 \approx 8,9$ N·m ; $\omega = \dfrac{6,94}{0,10} \approx 69$ rad·s⁻¹, soit $\dfrac{69 \times 60}{2\pi} \approx 660$ tr/min.

  > **3. Démarche.** $P = F\,v$ à la vitesse finale.

  $P = 89 \times 6,94 \approx 620$ W : supérieur à la puissance nominale, mais inférieur à la puissance crête ($700$ W). Le moteur peut assurer ce démarrage, qui ne dure que quelques secondes.

  > **4. Démarche.** À vitesse constante, la force motrice compense la composante du poids et les résistances.

  $F = 0,06 \times 100 \times 9,81 + 20 \approx 59 + 20 = 79$ N.

  > **5. Démarche.** $P = F\,v$ à $25$ km/h, puis $v = \dfrac{350}{F}$.

  À $25$ km/h, il faudrait $79 \times 6,94 \approx 550$ W, plus que la puissance nominale. À $350$ W : $v = \dfrac{350}{79} \approx 4,4$ m·s⁻¹, soit environ $16$ km/h.

  > **6. Démarche.** $E = U \times Q$.

  $E = 36 \times 10 = 360$ Wh.

  > **7. Démarche.** Puissance mécanique $= 20 \times 6,94 \approx 139$ W ; puissance de la batterie $= \dfrac{139}{0,80}$.

  $P_\text{batt} \approx 174$ W, autonomie $\dfrac{360}{174} \approx 2,1$ h, soit environ $2,1 \times 25 \approx 52$ km.

  > **8. Démarche.** $E_c = \dfrac{1}{2}\,m\,v^2$, puis $50$ %.

  $E_c = \dfrac{1}{2} \times 100 \times 6,94^2 \approx 2\,410$ J, dont $1\,200$ J récupérés, soit $\dfrac{1\,200}{3\,600} \approx 0,33$ Wh : moins de $0,1$ % de la batterie. La récupération ne compte qu’en ville, avec de très nombreux arrêts ; elle sert surtout à freiner sans user les patins.

  **À retenir.** Le PFD donne la force motrice ; la puissance $F\,v$ permet de vérifier le moteur à chaque phase (pointe au démarrage, régime en côte). L’autonomie se calcule avec la puissance prélevée sur la batterie, rendement compris.
---
