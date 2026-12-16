---
titre: La distance d’arrêt
type: application
notion: Mouvement uniformément varié
difficulte: Moyen
ordre: 4

enonce: |
  Une voiture roule à $90$ km/h. Le conducteur voit un obstacle ; il met $1,0$ s à réagir (sa voiture garde sa vitesse), puis il freine avec une décélération constante de $8,0$ m·s⁻² sur route sèche.

  1. Calculer la distance parcourue pendant le temps de réaction.
  2. Calculer la durée du freinage, puis la distance de freinage.
  3. En déduire la distance d’arrêt.
  4. Sur route mouillée, la décélération n’est plus que de $5,0$ m·s⁻². Calculer la nouvelle distance d’arrêt.
  5. Calculer la distance d’arrêt sur route sèche à $130$ km/h. La distance d’arrêt est-elle proportionnelle à la vitesse ?

indices:
  - |
    Pendant la réaction, le mouvement est uniforme : $d_r = v_0\,t_r$. Pendant le freinage, la vitesse diminue de $v_0$ à $0$ en $t_f = \dfrac{v_0}{a}$.
  - |
    La distance de freinage est l’aire d’un triangle : $d_f = \dfrac{1}{2}\,v_0\,t_f = \dfrac{v_0^2}{2\,a}$.

correction: |
  > **1. Démarche.** Mouvement uniforme pendant $t_r = 1,0$ s, à $v_0 = \dfrac{90}{3,6} = 25$ m·s⁻¹.

  $d_r = 25 \times 1,0 = 25$ m.

  > **2. Démarche.** $t_f = \dfrac{v_0}{a}$, puis aire du triangle sous la courbe de vitesse.

  $t_f = \dfrac{25}{8,0} \approx 3,1$ s et $d_f = \dfrac{v_0^2}{2\,a} = \dfrac{25^2}{16} \approx 39$ m.

  > **3. Démarche.** On additionne les deux distances.

  $d = 25 + 39 = 64$ m.

  > **4. Démarche.** Seule la distance de freinage change.

  $d_f = \dfrac{25^2}{2 \times 5,0} = 62,5$ m, donc $d = 25 + 62,5 \approx 88$ m.

  > **5. Démarche.** Même calcul avec $v_0 = \dfrac{130}{3,6} \approx 36,1$ m·s⁻¹.

  $d = 36,1 \times 1,0 + \dfrac{36,1^2}{16} \approx 36 + 81,5 \approx 118$ m. La vitesse est multipliée par $\dfrac{130}{90} \approx 1,4$, mais la distance d’arrêt par $\dfrac{118}{64} \approx 1,8$ : elle n’est pas proportionnelle à la vitesse, car la distance de freinage varie comme le **carré** de la vitesse.

  **À retenir.** Distance d’arrêt $=$ distance de réaction $v_0\,t_r$ $+$ distance de freinage $\dfrac{v_0^2}{2\,a}$. La seconde croît comme le carré de la vitesse.
---
