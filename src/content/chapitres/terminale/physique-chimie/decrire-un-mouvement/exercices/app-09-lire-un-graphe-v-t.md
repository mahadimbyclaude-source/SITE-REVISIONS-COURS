---
titre: Lire un graphe v(t)
type: application
notion: Mouvements rectilignes
difficulte: Moyen
ordre: 9

enonce: |
  Le graphe de la vitesse d’un tramway entre deux stations comporte trois phases :

  - de $0$ à $4,0$ s, la vitesse augmente régulièrement de $0$ à $12$ m·s⁻¹ ;
  - de $4,0$ à $10$ s, elle reste égale à $12$ m·s⁻¹ ;
  - de $10$ à $13$ s, elle diminue régulièrement jusqu’à $0$.

  1. Décrire la nature du mouvement dans chaque phase et calculer l’accélération correspondante.
  2. Calculer la distance parcourue pendant chaque phase. Quelle est la distance entre les deux stations ?
  3. Calculer la vitesse moyenne du tramway.
  4. Tracer l’allure du graphe de l’accélération en fonction du temps.

indices:
  - |
    L’accélération est la pente du graphe $v(t)$.
  - |
    La distance parcourue est l’aire sous la courbe $v(t)$.

correction: |
  > **1. Démarche.** Pentes.

  Phase 1 : uniformément accéléré, $a = 3,0$ m·s⁻². Phase 2 : uniforme, $a = 0$. Phase 3 : uniformément ralenti, $a = -4,0$ m·s⁻².

  > **2. Démarche.** Aires : triangle, rectangle, triangle.

  $d_1 = \tfrac12 \times 4,0 \times 12 = 24$ m ; $d_2 = 6,0 \times 12 = 72$ m ; $d_3 = \tfrac12 \times 3,0 \times 12 = 18$ m. Total : $114$ m.

  > **3. Démarche.** $v_\text{moy} = \dfrac{d}{\Delta t}$.

  $v_\text{moy} = \dfrac{114}{13} \approx 8,8$ m·s⁻¹.

  > **4. Démarche.** Accélération constante par morceaux.

  Un palier à $3,0$ m·s⁻² de $0$ à $4$ s, puis $0$ de $4$ à $10$ s, puis un palier à $-4,0$ m·s⁻² de $10$ à $13$ s.

  **À retenir.** Sur un graphe $v(t)$, la pente donne l’accélération et l’aire donne la distance parcourue.
---
