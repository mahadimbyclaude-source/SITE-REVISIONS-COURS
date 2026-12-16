---
titre: Un portail coulissant
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - mouvements-et-cinematique
  - puissances-et-energies
ordre: 1

enonce: |
  Un portail coulissant de $4,5$ m de course est motorisé. Le moteur tourne à $1\,500$ tr/min ; un réducteur de rapport $k = \dfrac{1}{30}$ entraîne un pignon de $80$ mm de diamètre, qui engrène sur une crémaillère fixée sur le portail.

  La loi de vitesse du portail est un trapèze symétrique : accélération pendant $1,0$ s, palier, décélération pendant $1,0$ s.

  **Partie A. La transmission**

  1. Calculer la fréquence de rotation du pignon, puis sa vitesse angulaire.
  2. En déduire la vitesse du portail pendant le palier.
  3. Quelle est la liaison entre le portail et ses rails de guidage ? Combien de degrés de liberté laisse-t-elle ?

  **Partie B. Le mouvement**

  4. Calculer l’accélération du portail au démarrage.
  5. Calculer la distance parcourue pendant la phase d’accélération. Vérifier que le portail atteint bien sa vitesse de palier.
  6. Calculer la durée totale de l’ouverture.
  7. Le client veut une ouverture en moins de $20$ s, avec les mêmes durées d’accélération et de décélération. Calculer la vitesse de palier nécessaire, puis la fréquence de rotation du moteur correspondante (même réducteur, même pignon).

  **Partie C. La puissance**

  8. Pendant le palier, la crémaillère doit exercer sur le portail une force de $300$ N pour vaincre les frottements. Calculer la puissance fournie au portail, puis la puissance mécanique du moteur si le rendement de l’ensemble réducteur-pignon-crémaillère vaut $0,70$.

indices:
  - |
    $N_\text{pignon} = k \times N_\text{moteur}$, $\omega = \dfrac{2\pi N}{60}$, puis $v = R\,\omega$ avec $R = 0,040$ m. Pour un trapèze symétrique : $d = v_\text{max}\,(T - t_a)$.
  - |
    Partie C : $P = F \times v$, puis $P_\text{moteur} = \dfrac{P_\text{portail}}{\eta}$.

correction: |
  > **1. Démarche.** $N_\text{pignon} = k \times N_\text{moteur}$, puis $\omega = \dfrac{2\pi N}{60}$.

  $N = \dfrac{1\,500}{30} = 50$ tr/min et $\omega = \dfrac{2\pi \times 50}{60} \approx 5,24$ rad·s⁻¹.

  > **2. Démarche.** Pignon et crémaillère : $v = R\,\omega$, avec $R = 40$ mm.

  $v = 0,040 \times 5,24 \approx 0,209$ m·s⁻¹, soit environ $0,21$ m·s⁻¹.

  > **3. Démarche.** On cherche les mouvements possibles du portail par rapport aux rails.

  Le portail ne peut que coulisser le long des rails : c’est une liaison **glissière**, avec $1$ degré de liberté.

  > **4. Démarche.** $a = \dfrac{\Delta v}{\Delta t}$ pendant la phase d’accélération.

  $a = \dfrac{0,209}{1,0} \approx 0,21$ m·s⁻².

  > **5. Démarche.** Aire du triangle sous la courbe de vitesse, comparée à la course.

  $d_a = \dfrac{1}{2} \times 1,0 \times 0,209 \approx 0,10$ m. L’accélération et la décélération ne prennent que $0,21$ m au total, bien moins que les $4,5$ m de course : le palier existe, le profil est bien un trapèze.

  > **6. Démarche.** Trapèze symétrique : $d = v_\text{max}\,(T - t_a)$, donc $T = \dfrac{d}{v_\text{max}} + t_a$.

  $T = \dfrac{4,5}{0,209} + 1,0 \approx 21,5 + 1,0 = 22,5$ s.

  > **7. Démarche.** Même relation, résolue en $v_\text{max}$ avec $T = 20$ s ; puis on remonte la chaîne : $\omega = \dfrac{v}{R}$, $N_\text{pignon}$, puis $N_\text{moteur} = \dfrac{N_\text{pignon}}{k}$.

  $v_\text{max} = \dfrac{4,5}{20 - 1,0} \approx 0,237$ m·s⁻¹, donc $\omega = \dfrac{0,237}{0,040} \approx 5,92$ rad·s⁻¹, $N_\text{pignon} = \dfrac{60 \times 5,92}{2\pi} \approx 56,5$ tr/min et $N_\text{moteur} = 30 \times 56,5 \approx 1\,700$ tr/min. Il faut un moteur plus rapide (ou un pignon plus grand).

  > **8. Démarche.** $P = F \times v$ en sortie, puis on divise par le rendement pour remonter au moteur.

  $P_\text{portail} = 300 \times 0,209 \approx 63$ W et $P_\text{moteur} = \dfrac{63}{0,70} = 90$ W.

  **À retenir.** Pour une chaîne moteur-réducteur-pignon-crémaillère, on enchaîne $N_\text{sortie} = k\,N$, $\omega = \dfrac{2\pi N}{60}$ et $v = R\,\omega$. Pour un profil en trapèze symétrique, $d = v_\text{max}\,(T - t_a)$.
---
