---
titre: Dimensionner un tirant
type: application
notion: Condition de résistance
difficulte: Moyen
ordre: 3

enonce: |
  Un tirant en acier S235 ($R_e = 235$ MPa) doit supporter un effort de traction de $30$ kN, avec un coefficient de sécurité de $2$.

  1. Calculer la contrainte admissible.
  2. Calculer la section minimale du tirant, puis son diamètre minimal.
  3. Les diamètres disponibles sont $16$, $18$, $20$ et $22$ mm. Lequel choisir ? Calculer alors le coefficient de sécurité réel.
  4. Pourquoi prend-on un coefficient de sécurité ?

indices:
  - |
    $R_{pe} = \dfrac{R_e}{s}$ et $S \geq \dfrac{N}{R_{pe}}$.
  - |
    $d = \sqrt{\dfrac{4\,S}{\pi}}$ ; on choisit le diamètre disponible juste supérieur.

correction: |
  > **1. Démarche.** $R_{pe} = \dfrac{R_e}{s}$.

  $R_{pe} = \dfrac{235}{2} = 117,5$ MPa.

  > **2. Démarche.** $S \geq \dfrac{N}{R_{pe}}$, puis $d = \sqrt{\dfrac{4\,S}{\pi}}$.

  $S \geq \dfrac{30\,000}{117,5} \approx 255$ mm², donc $d \geq \sqrt{\dfrac{4 \times 255}{\pi}} \approx 18,0$ mm.

  > **3. Démarche.** On prend le diamètre supérieur au minimum, puis $s = \dfrac{R_e}{\sigma}$.

  $18$ mm est trop juste (le calcul donne $18,03$ mm) : on choisit $20$ mm. Alors $S \approx 314$ mm², $\sigma \approx 95,5$ MPa et $s = \dfrac{235}{95,5} \approx 2,5$.

  > **4. Démarche.** On liste les incertitudes.

  Les charges réelles peuvent dépasser les charges prévues (chocs, surcharges), le matériau peut avoir des défauts, et le modèle de calcul est simplifié. Le coefficient de sécurité couvre ces incertitudes.

  **À retenir.** Pour dimensionner : $S \geq \dfrac{N\,s}{R_e}$, puis on arrondit à la dimension disponible **supérieure**.
---
