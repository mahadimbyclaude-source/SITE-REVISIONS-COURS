---
titre: Les axes d’une imprimante 3D
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - mouvements-et-cinematique
ordre: 3

enonce: |
  Dans une imprimante 3D, la buse se déplace selon trois axes, chacun entraîné par un moteur pas à pas, qui tourne de $\dfrac{1}{200}$ de tour à chaque impulsion (un « pas »).

  - Axe vertical $Z$ : le moteur entraîne une vis de pas $8$ mm ; le plateau est lié à l’écrou.
  - Axe horizontal $X$ : le moteur entraîne une poulie crantée de $20$ dents ; une courroie crantée, dont les dents sont espacées de $2$ mm, déplace la buse.

  **Partie A. L’axe Z**

  1. De combien le plateau se déplace-t-il quand le moteur fait un pas ? Combien de pas faut-il pour descendre d’une couche de $0,2$ mm ?
  2. La vitesse maximale du moteur est de $600$ tr/min. Calculer la vitesse maximale du plateau.
  3. Nommer les liaisons entre la vis et l’écrou, et entre le plateau et ses guides verticaux.

  **Partie B. L’axe X**

  4. De quelle longueur la courroie avance-t-elle quand la poulie fait un tour ? Quelle est la résolution de l’axe $X$ (déplacement pour un pas) ?
  5. Le pilote du moteur peut découper chaque pas en $16$ « micro-pas ». Quelle est la nouvelle résolution ?
  6. La buse doit se déplacer à $60$ mm·s⁻¹. Calculer la fréquence de rotation de la poulie en tr/min. Vérifier le résultat avec la relation $v = R\,\omega$.

  **Partie C. Le profil de vitesse**

  7. L’accélération de l’axe $X$ est de $1\,500$ mm·s⁻² (et la décélération aussi). Calculer la durée et la longueur de la phase d’accélération jusqu’à $60$ mm·s⁻¹.
  8. Calculer la durée d’un déplacement de $50$ mm, puis d’un déplacement de $2$ mm.

indices:
  - |
    Un tour de vis fait avancer l’écrou d’un pas de vis ($8$ mm) ; un tour de poulie fait avancer la courroie de $20$ dents, soit $20 \times 2$ mm. Un pas moteur vaut $\dfrac{1}{200}$ de tour.
  - |
    Pour un déplacement court, vérifier si la buse a la place d’atteindre $60$ mm·s⁻¹ : sinon, le profil est un triangle, avec $d = a\,t_1^2$.

correction: |
  > **1. Démarche.** Un tour de vis déplace l’écrou de $8$ mm ; un pas moteur vaut $\dfrac{1}{200}$ de tour.

  Un pas déplace le plateau de $\dfrac{8}{200} = 0,04$ mm. Pour $0,2$ mm : $\dfrac{0,2}{0,04} = 5$ pas.

  > **2. Démarche.** $v = p \times \dfrac{N}{60}$.

  $v = 8 \times \dfrac{600}{60} = 80$ mm·s⁻¹.

  > **3. Démarche.** On cherche les mouvements relatifs possibles.

  Vis et écrou : liaison **hélicoïdale** (rotation et translation liées). Plateau et guides : liaison **glissière** (une seule translation, verticale).

  > **4. Démarche.** En un tour, la poulie entraîne $20$ dents de courroie, espacées de $2$ mm ; puis on divise par $200$ pas.

  La courroie avance de $20 \times 2 = 40$ mm par tour. Résolution : $\dfrac{40}{200} = 0,2$ mm par pas.

  > **5. Démarche.** On divise la résolution par $16$.

  $\dfrac{0,2}{16} = 0,0125$ mm, soit $12,5$ µm.

  > **6. Démarche.** Nombre de tours par seconde $= \dfrac{v}{40\ \text{mm}}$, puis conversion. Le rayon de la poulie vérifie $2\pi R = 40$ mm.

  $\dfrac{60}{40} = 1,5$ tour par seconde, soit $N = 90$ tr/min. Vérification : $\omega = \dfrac{2\pi \times 90}{60} \approx 9,42$ rad·s⁻¹, $R = \dfrac{40}{2\pi} \approx 6,37$ mm, et $R\,\omega \approx 6,37 \times 9,42 \approx 60$ mm·s⁻¹.

  > **7. Démarche.** $t_a = \dfrac{v}{a}$ et $d_a = \dfrac{1}{2}\,v\,t_a$.

  $t_a = \dfrac{60}{1\,500} = 0,040$ s et $d_a = \dfrac{1}{2} \times 60 \times 0,040 = 1,2$ mm.

  > **8. Démarche.** Pour $50$ mm, trapèze symétrique : $T = \dfrac{d}{v_\text{max}} + t_a$. Pour $2$ mm $< 2 \times 1,2$ mm : triangle, $d = a\,t_1^2$.

  - $50$ mm : $T = \dfrac{50}{60} + 0,040 \approx 0,87$ s.
  - $2$ mm : la buse n’atteint pas $60$ mm·s⁻¹. $t_1 = \sqrt{\dfrac{2}{1\,500}} \approx 0,037$ s, donc $T = 2\,t_1 \approx 0,073$ s ; la vitesse maximale atteinte est $1\,500 \times 0,037 \approx 55$ mm·s⁻¹.

  **À retenir.** Vis-écrou : un tour de vis fait avancer d’un pas. Courroie crantée : un tour de poulie fait avancer du nombre de dents multiplié par l’écart entre les dents. La résolution d’un axe est le déplacement pour un pas du moteur.
---
