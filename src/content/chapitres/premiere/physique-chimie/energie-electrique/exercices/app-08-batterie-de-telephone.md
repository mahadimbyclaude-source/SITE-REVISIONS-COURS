---
titre: La batterie d’un téléphone
type: application
notion: Puissance et énergie
difficulte: Moyen
ordre: 8

enonce: |
  La batterie d’un téléphone porte les indications « $3,85$ V » et « $4\,000$ mAh ». On considère que la tension à ses bornes reste égale à $3,85$ V pendant la décharge.

  1. Calculer, en coulombs, la charge que la batterie peut faire circuler.
  2. Montrer que l’énergie stockée vaut $\mathcal{E} = U\,Q$. La calculer en joules, puis en wattheures (Wh).
  3. En utilisation courante, le téléphone consomme en moyenne $0,70$ W. Estimer son autonomie.
  4. Le chargeur fournit une tension de $5,0$ V et un courant de $2,0$ A. Le rendement de la charge est de $80$ %. Estimer la durée d’une charge complète.
  5. Que devient l’énergie qui n’est pas stockée pendant la charge ?

indices:
  - |
    $\mathcal{E} = \mathcal{P}\,\Delta t$ et $\mathcal{P} = U\,I$ ; or $I\,\Delta t = Q$.
  - |
    $1$ Wh $= 3\,600$ J ; on peut aussi calculer directement $3,85\ \text{V} \times 4,000\ \text{Ah}$.
  - |
    Avec un rendement de $80$ %, le chargeur doit fournir $\dfrac{\mathcal{E}_\text{stockée}}{0,80}$.

correction: |
  > **1. Démarche.** $Q = I\,\Delta t$ : on convertit $4\,000$ mAh en $4,000$ A pendant $3\,600$ s.

  $$
  Q = 4,000 \times 3\,600 = 1,44 \times 10^{4}\ \text{C}
  $$

  > **2. Démarche.** On écrit l’énergie avec la puissance, puis on fait apparaître la charge.

  $\mathcal{E} = \mathcal{P}\,\Delta t = U\,I\,\Delta t = U\,Q$.

  $$
  \mathcal{E} = 3,85 \times 1,44 \times 10^{4} \approx 5,5 \times 10^{4}\ \text{J}
  $$

  En wattheures : $\mathcal{E} = 3,85\ \text{V} \times 4,000\ \text{Ah} = 15,4$ Wh (on vérifie : $15,4 \times 3\,600 \approx 5,5 \times 10^{4}$ J).

  > **3. Démarche.** $\Delta t = \dfrac{\mathcal{E}}{\mathcal{P}}$, en Wh et en W pour obtenir des heures.

  $$
  \Delta t = \frac{15,4}{0,70} = 22\ \text{h}
  $$

  > **4. Démarche.** On calcule la puissance du chargeur, l’énergie qu’il doit fournir compte tenu du rendement, puis la durée.

  $\mathcal{P}_\text{chargeur} = 5,0 \times 2,0 = 10$ W. Énergie à fournir : $\dfrac{15,4}{0,80} \approx 19,3$ Wh.

  $$
  \Delta t = \frac{19,3}{10} \approx 1,9\ \text{h}, \quad \text{soit environ } 1\ \text{h}\ 55\ \text{min}
  $$

  > **5. Démarche.** On fait le bilan : énergie fournie $=$ énergie stockée $+$ énergie perdue.

  Les $19,3 - 15,4 \approx 3,9$ Wh non stockés sont dissipés sous forme **thermique** (effet Joule dans le chargeur, le câble et la batterie) : c’est pourquoi un téléphone tiédit pendant la charge.

  **À retenir.** L’énergie stockée dans une batterie vaut $\mathcal{E} = U\,Q$ ; en Wh, c’est le produit de la tension (V) par la capacité (Ah). Le rendement de la charge oblige à fournir plus d’énergie qu’il n’en est stocké.
---
