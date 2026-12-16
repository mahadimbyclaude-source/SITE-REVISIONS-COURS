---
titre: Le trajet d’un ascenseur
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - mouvements-et-cinematique
ordre: 2

enonce: |
  La cabine d’un ascenseur se déplace verticalement. Pour le confort des passagers, son accélération et sa décélération sont limitées à $0,50$ m·s⁻², et sa vitesse à $1,0$ m·s⁻¹. Les étages sont séparés de $3,0$ m.

  La cabine est suspendue à un câble qui s’enroule sur un tambour de $0,50$ m de diamètre, entraîné par un moteur à travers un réducteur de rapport $\dfrac{1}{40}$.

  **Partie A. Un trajet de cinq étages**

  1. Calculer la durée et la distance de la phase d’accélération de $0$ à $1,0$ m·s⁻¹. Même question pour la décélération.
  2. Calculer la durée d’un trajet de $5$ étages, puis la vitesse moyenne de la cabine.
  3. Tracer l’allure du profil de vitesse de ce trajet, en indiquant les valeurs remarquables.

  **Partie B. Des trajets courts**

  4. Calculer la durée d’un trajet d’un seul étage.
  5. Quelle est la distance minimale d’un trajet pour que la cabine atteigne sa vitesse maximale ?
  6. Pour accéder à une mezzanine située $1,5$ m plus haut, la cabine accélère puis décélère aussitôt. Calculer la durée du trajet et la vitesse maximale atteinte.

  **Partie C. Le treuil**

  7. Calculer la vitesse angulaire du tambour quand la cabine monte à $1,0$ m·s⁻¹, puis la fréquence de rotation du moteur.
  8. Combien de tours fait le tambour pendant un trajet de $5$ étages ?

indices:
  - |
    Phase d’accélération depuis l’arrêt : $t_a = \dfrac{v_\text{max}}{a}$ et $d_a = \dfrac{1}{2}\,a\,t_a^2$. Le reste du trajet se fait à vitesse constante.
  - |
    Profil triangulaire symétrique : deux phases de même durée $t_1$, qui parcourent chacune $\dfrac{1}{2}\,a\,t_1^2$. Câble et tambour : $v = R\,\omega$ avec $R = 0,25$ m.

correction: |
  > **1. Démarche.** Mouvement uniformément accéléré depuis l’arrêt : $t_a = \dfrac{v}{a}$, $d_a = \dfrac{1}{2}\,a\,t_a^2$.

  $t_a = \dfrac{1,0}{0,50} = 2,0$ s et $d_a = \dfrac{1}{2} \times 0,50 \times 2,0^2 = 1,0$ m. La décélération, symétrique, dure aussi $2,0$ s et prend $1,0$ m.

  > **2. Démarche.** Distance restante à parcourir à $1,0$ m·s⁻¹, puis somme des durées.

  Le trajet fait $5 \times 3,0 = 15$ m. Il reste $15 - 2 \times 1,0 = 13$ m à $1,0$ m·s⁻¹, soit $13$ s. Durée totale : $2,0 + 13 + 2,0 = 17$ s. Vitesse moyenne : $\dfrac{15}{17} \approx 0,88$ m·s⁻¹.

  > **3. Démarche.** Trois segments : montée de $0$ à $1,0$ m·s⁻¹ entre $0$ et $2,0$ s, palier jusqu’à $15$ s, descente à $0$ à $17$ s.

  Le profil est un trapèze de sommets $(0\ ;\ 0)$, $(2,0\ ;\ 1,0)$, $(15\ ;\ 1,0)$ et $(17\ ;\ 0)$. Son aire vaut bien $1,0 \times (17 - 2,0) = 15$ m.

  > **4. Démarche.** Même méthode avec $3,0$ m.

  Il reste $3,0 - 2,0 = 1,0$ m à vitesse constante, soit $1,0$ s. Durée : $2,0 + 1,0 + 2,0 = 5,0$ s.

  > **5. Démarche.** Il faut au moins la place d’accélérer puis de freiner.

  $d_\text{min} = 1,0 + 1,0 = 2,0$ m.

  > **6. Démarche.** $1,5$ m $< 2,0$ m : le profil est un triangle. Chaque phase dure $t_1$ et parcourt $\dfrac{1}{2}\,a\,t_1^2$, donc $a\,t_1^2 = 1,5$.

  $t_1 = \sqrt{\dfrac{1,5}{0,50}} = \sqrt{3} \approx 1,73$ s. Durée totale : $2\,t_1 \approx 3,5$ s. Vitesse maximale atteinte : $a\,t_1 = 0,50 \times 1,73 \approx 0,87$ m·s⁻¹, inférieure à $1,0$ m·s⁻¹.

  > **7. Démarche.** Le câble avance à la vitesse de la cabine : $\omega = \dfrac{v}{R}$ ; puis $N = \dfrac{60\,\omega}{2\pi}$ et on divise par le rapport du réducteur.

  $\omega = \dfrac{1,0}{0,25} = 4,0$ rad·s⁻¹, $N_\text{tambour} = \dfrac{60 \times 4,0}{2\pi} \approx 38,2$ tr/min, et $N_\text{moteur} = 40 \times 38,2 \approx 1\,530$ tr/min.

  > **8. Démarche.** À chaque tour, le tambour enroule un périmètre de câble, $\pi \times 0,50$ m.

  $\dfrac{15}{\pi \times 0,50} \approx 9,5$ tours.

  **À retenir.** Pour un trajet en trapèze : durée et distance des phases d’accélération, puis palier pour le reste. Si le trajet est trop court pour atteindre la vitesse maximale, le profil devient un triangle.
---
