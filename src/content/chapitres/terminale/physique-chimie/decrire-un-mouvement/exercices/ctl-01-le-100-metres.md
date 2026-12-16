---
titre: Le 100 mètres
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - decrire-un-mouvement
ordre: 1

enonce: |
  On modélise la course d’un sprinteur sur $100$ m en deux phases :

  - phase 1 : départ arrêté, accélération constante pendant $4,0$ s, jusqu’à la vitesse $v_\text{max} = 11,6$ m·s⁻¹ ;
  - phase 2 : mouvement rectiligne uniforme à $v_\text{max}$ jusqu’à l’arrivée.

  **Partie A. La phase d’accélération**

  1. Calculer l’accélération pendant la phase 1.
  2. Établir les équations horaires $v(t)$ et $x(t)$ pendant cette phase.
  3. Calculer la distance parcourue à la fin de la phase 1.

  **Partie B. La course complète**

  4. Calculer la durée de la phase 2, puis le temps total de la course.
  5. Calculer la vitesse moyenne sur $100$ m. Pourquoi est-elle inférieure à $v_\text{max}$ ?
  6. Tracer l’allure des graphes $v(t)$ et $x(t)$ sur toute la course.
  7. Un autre coureur a la même vitesse maximale mais l’atteint en $3,0$ s. Quel temps réalise-t-il ?

indices:
  - |
    Phase 1 : $v = a\,t$ et $x = \tfrac12\,a\,t^2$.
  - |
    Phase 2 : $\Delta t_2 = \dfrac{100 - d_1}{v_\text{max}}$.

correction: |
  > **1. Démarche.** $a = \dfrac{v_\text{max}}{\Delta t}$.

  $a = \dfrac{11,6}{4,0} = 2,9$ m·s⁻².

  > **2. Démarche.** Primitives avec $v_0 = 0$ et $x_0 = 0$.

  $v(t) = 2,9\,t$ et $x(t) = 1,45\,t^2$.

  > **3. Démarche.** $x(4,0)$.

  $d_1 = 1,45 \times 16 = 23,2$ m.

  > **4. Démarche.** $\Delta t_2 = \dfrac{76,8}{11,6}$.

  $\Delta t_2 \approx 6,6$ s ; temps total : $4,0 + 6,6 \approx 10,6$ s.

  > **5. Démarche.** $\dfrac{100}{10,6}$.

  $v_\text{moy} \approx 9,4$ m·s⁻¹, inférieure à $v_\text{max}$ à cause de la phase d’accélération, plus lente.

  > **6. Démarche.** Graphes par morceaux.

  $v(t)$ : segment croissant de $0$ à $11,6$ m·s⁻¹ sur $[0\,;4]$, puis palier horizontal. $x(t)$ : arc de parabole sur $[0\,;4]$, puis droite de pente $11,6$, raccordée sans cassure.

  > **7. Démarche.** $a = \dfrac{11,6}{3,0}$, $d_1 = \tfrac12 \times 11,6 \times 3,0 = 17,4$ m.

  $\Delta t_2 = \dfrac{82,6}{11,6} \approx 7,1$ s ; temps total : $3,0 + 7,1 \approx 10,1$ s. Gagner une seconde sur la phase d’accélération fait gagner environ $0,5$ s sur la course.

  **À retenir.** Pour un mouvement en plusieurs phases, on écrit les équations horaires de chaque phase, en raccordant positions et vitesses.
---
