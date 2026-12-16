---
titre: Le café qui refroidit
type: application
notion: Loi de Newton
difficulte: Moyen
ordre: 7

enonce: |
  Un café, servi à $80$ °C dans une pièce à $20$ °C, refroidit selon la loi $T(t) = 20 + 60\,\mathrm{e}^{-\frac{t}{\tau}}$ (en °C, $t$ en minutes), avec $\tau = 15$ min.

  1. Vérifier que $T(0) = 80$ °C. Quelle est la limite de $T(t)$ ? L’interpréter.
  2. Calculer la température au bout de $10$ min.
  3. On aime le café à $40$ °C. Au bout de combien de temps est-il à cette température ?
  4. Le café est versé dans une tasse en métal de même forme. $\tau$ est-il plus grand ou plus petit ? Justifier.

indices:
  - |
    $\mathrm{e}^{-\frac{t}{\tau}} \to 0$ quand $t \to +\infty$.
  - |
    $60\,\mathrm{e}^{-\frac{t}{15}} = 20 \iff t = 15 \ln 3$.

correction: |
  > **1. Démarche.** $\mathrm{e}^{0} = 1$.

  $T(0) = 20 + 60 = 80$ °C. La limite est $20$ °C : le café finit à la température de la pièce (équilibre thermique).

  > **2. Démarche.** $T(10) = 20 + 60\,\mathrm{e}^{-\frac{10}{15}}$.

  $T(10) \approx 51$ °C.

  > **3. Démarche.** $\mathrm{e}^{-\frac{t}{15}} = \dfrac13$.

  $t = 15 \ln 3 \approx 16$ min.

  > **4. Démarche.** $\tau = \dfrac{C}{h\,S}$.

  Le métal conduit mieux : les échanges sont plus intenses ($h$ plus grand), donc $\tau$ est plus petit et le café refroidit plus vite.

  **À retenir.** Selon la loi de Newton, l’écart de température au milieu extérieur décroît exponentiellement, avec un temps caractéristique $\tau$.
---
