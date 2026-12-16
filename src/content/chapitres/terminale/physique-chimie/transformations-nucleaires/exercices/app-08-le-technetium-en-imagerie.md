---
titre: Le technétium en imagerie médicale
type: application
notion: Activité
difficulte: Moyen
ordre: 8

enonce: |
  Pour une scintigraphie osseuse, on injecte à un patient du technétium 99m, émetteur $\gamma$ de demi-vie $6,0$ h, avec une activité de $5,0 \times 10^{8}$ Bq.

  1. Calculer le nombre de noyaux de technétium 99m injectés.
  2. Quelle est l’activité résiduelle au bout de $24$ h (en négligeant l’élimination par l’organisme) ?
  3. Pourquoi choisit-on un nucléide de demi-vie courte ? Pourquoi pas trop courte ?
  4. Pourquoi un émetteur $\gamma$ est-il adapté à l’imagerie, alors qu’un émetteur $\alpha$ ne l’est pas ?

indices:
  - |
    $N_0 = \dfrac{A_0}{\lambda}$, avec $\lambda$ en s⁻¹.
  - |
    $24$ h $= 4$ demi-vies.

correction: |
  > **1. Démarche.** $\lambda = \dfrac{\ln 2}{6,0 \times 3\,600}$ s⁻¹, puis $N_0 = \dfrac{A_0}{\lambda}$.

  $\lambda \approx 3,2 \times 10^{-5}$ s⁻¹ et $N_0 \approx \dfrac{5,0 \times 10^{8}}{3,2 \times 10^{-5}} \approx 1,6 \times 10^{13}$ noyaux.

  > **2. Démarche.** Quatre demi-vies : division par $2^4 = 16$.

  $A \approx 3,1 \times 10^{7}$ Bq.

  > **3. Démarche.** Compromis.

  Une demi-vie courte limite l’exposition du patient après l’examen. Mais elle doit laisser le temps de préparer le produit, de l’injecter et de faire les images (quelques heures).

  > **4. Démarche.** Pouvoir de pénétration.

  Le rayonnement $\gamma$ traverse le corps et atteint la caméra placée à l’extérieur. Les particules $\alpha$ sont arrêtées en quelques micromètres de tissu : elles ne sortiraient pas du corps, et elles irradieraient fortement les cellules voisines.

  **À retenir.** En médecine, on choisit un nucléide dont la demi-vie et le type de rayonnement sont adaptés à l’usage : imagerie ($\gamma$, demi-vie de quelques heures) ou traitement.
---
