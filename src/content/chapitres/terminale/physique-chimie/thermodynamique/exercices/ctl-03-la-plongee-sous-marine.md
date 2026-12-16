---
titre: La plongée sous-marine
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - thermodynamique
  - Fluides au repos (Première)
ordre: 3

enonce: |
  Une bouteille de plongée de $12$ L contient de l’air comprimé à $200$ bar, à $20$ °C. $1$ bar $= 10^{5}$ Pa ; $R = 8,314$ J·mol⁻¹·K⁻¹ ; masse molaire de l’air $29$ g·mol⁻¹ ; eau de mer : $\rho = 1\,025$ kg·m⁻³ ; $g = 9,81$ N·kg⁻¹ ; $p_\text{atm} = 1,0$ bar. On utilise le modèle du gaz parfait.

  **Partie A. La bouteille**

  1. Calculer la quantité de matière et la masse d’air dans la bouteille.
  2. La bouteille est plongée dans une eau à $10$ °C. Calculer la nouvelle pression.

  **Partie B. L’autonomie**

  3. Calculer la pression de l’eau à $20$ m de profondeur.
  4. Le détendeur fournit l’air au plongeur à la pression de l’eau ambiante. Quel volume d’air la bouteille peut-elle fournir à $20$ m (à température constante) ?
  5. Par sécurité, on remonte quand la bouteille est à $50$ bar. Le plongeur respire $20$ L d’air par minute à la pression ambiante. Calculer son autonomie à $20$ m.
  6. Pourquoi l’autonomie est-elle plus grande près de la surface ?

indices:
  - |
    Statique des fluides : $p = p_\text{atm} + \rho\,g\,h$.
  - |
    Température constante : $p_1\,V_1 = p_2\,V_2$.

correction: |
  > **1. Démarche.** $n = \dfrac{p\,V}{R\,T}$.

  $n = \dfrac{200 \times 10^{5} \times 12 \times 10^{-3}}{8,314 \times 293} \approx 99$ mol ; $m \approx 99 \times 29 \approx 2,9 \times 10^{3}$ g, soit $2,9$ kg.

  > **2. Démarche.** $p$ proportionnelle à $T$.

  $p = 200 \times \dfrac{283}{293} \approx 193$ bar.

  > **3. Démarche.** $p = 1,0 \times 10^{5} + 1\,025 \times 9,81 \times 20$.

  $p \approx 3,0 \times 10^{5}$ Pa, soit $3,0$ bar.

  > **4. Démarche.** $V = \dfrac{200 \times 12}{3,0}$.

  $V = 800$ L.

  > **5. Démarche.** Air utilisable : de $200$ à $50$ bar.

  $V_\text{utile} = \dfrac{(200 - 50) \times 12}{3,0} = 600$ L, soit $\dfrac{600}{20} = 30$ min.

  > **6. Démarche.** Volume fourni et pression ambiante.

  Près de la surface, la pression ambiante est plus faible : chaque bouffée de $20$ L contient moins de molécules, et la bouteille en fournit davantage.

  **À retenir.** Le modèle du gaz parfait, combiné à la loi de la statique des fluides, explique pourquoi la consommation d’air augmente avec la profondeur.
---
