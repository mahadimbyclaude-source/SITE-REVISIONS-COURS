---
titre: L’allongement d’une tige
type: application
notion: Loi de Hooke
difficulte: Facile
ordre: 2

enonce: |
  Une tige d’acier ($E = 210\,000$ MPa) de longueur $1,5$ m et de diamètre $12$ mm est tendue par un effort de $20$ kN.

  1. Calculer la contrainte normale.
  2. Calculer l’allongement relatif, puis l’allongement de la tige.
  3. Même question pour une tige identique en aluminium ($E = 70\,000$ MPa).
  4. On relâche l’effort. Que devient la longueur de la tige si la contrainte est restée inférieure à la limite élastique ?

indices:
  - |
    $S = \dfrac{\pi\,d^2}{4}$, puis $\sigma = \dfrac{N}{S}$.
  - |
    $\varepsilon = \dfrac{\sigma}{E}$ et $\Delta L = \varepsilon\,L$ (avec $L$ en mm).

correction: |
  > **1. Démarche.** $S \approx 113$ mm², puis $\sigma = \dfrac{N}{S}$.

  $\sigma = \dfrac{20\,000}{113} \approx 177$ MPa.

  > **2. Démarche.** Loi de Hooke.

  $\varepsilon = \dfrac{177}{210\,000} \approx 8,4 \times 10^{-4}$, et $\Delta L = 8,4 \times 10^{-4} \times 1\,500 \approx 1,3$ mm.

  > **3. Démarche.** Même contrainte, module trois fois plus petit.

  $\varepsilon \approx 2,5 \times 10^{-3}$ et $\Delta L \approx 3,8$ mm : trois fois plus.

  > **4. Démarche.** Définition du domaine élastique.

  La tige reprend exactement sa longueur initiale : la déformation élastique est réversible.

  **À retenir.** Dans le domaine élastique, $\Delta L = \dfrac{\sigma\,L}{E}$ : plus le module d’Young est grand, plus le matériau est rigide.
---
