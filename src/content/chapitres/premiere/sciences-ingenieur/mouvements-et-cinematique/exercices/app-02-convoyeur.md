---
titre: Un tapis convoyeur
type: application
notion: Mouvement uniforme
difficulte: Facile
ordre: 2

enonce: |
  Un tapis convoyeur avance à la vitesse constante $v = 0,40$ m·s⁻¹. On repère la position d’un colis sur un axe orienté dans le sens du tapis. À l’instant $t = 0$, un colis est posé à la position $x_0 = 0,50$ m.

  1. Exprimer la position $x(t)$ du colis en fonction du temps.
  2. Où se trouve le colis au bout de $10$ s ?
  3. Le bout du tapis est à la position $8,5$ m. Au bout de combien de temps le colis l’atteint-il ?
  4. Un robot pose un colis au même endroit toutes les $3,0$ s. Quelle distance sépare deux colis sur le tapis ? Combien de colis arrivent au bout du tapis par minute ?

indices:
  - |
    Mouvement uniforme : $x(t) = x_0 + v\,t$.
  - |
    Pendant $3,0$ s, un colis avance de $v \times 3,0$ : c’est l’écart avec le colis suivant.

correction: |
  > **1. Démarche.** La vitesse est constante : mouvement uniforme, $x(t) = x_0 + v\,t$.

  $x(t) = 0,50 + 0,40\,t$, avec $x$ en m et $t$ en s.

  > **2. Démarche.** On remplace $t$ par $10$.

  $x(10) = 0,50 + 0,40 \times 10 = 4,5$ m.

  > **3. Démarche.** On résout $x(t) = 8,5$.

  $0,50 + 0,40\,t = 8,5 \iff t = \dfrac{8,0}{0,40} = 20$ s.

  > **4. Démarche.** Pendant les $3,0$ s qui séparent deux poses, le premier colis avance de $v \times 3,0$ ; un colis arrive au bout du tapis toutes les $3,0$ s.

  L’écart entre deux colis est $0,40 \times 3,0 = 1,2$ m. Il arrive un colis toutes les $3,0$ s, soit $\dfrac{60}{3,0} = 20$ colis par minute.

  **À retenir.** Dans un mouvement uniforme, $x(t) = x_0 + v\,t$ : la distance parcourue est proportionnelle à la durée. Sur un convoyeur, l’écart entre les objets vaut la vitesse multipliée par la durée entre deux poses.
---
