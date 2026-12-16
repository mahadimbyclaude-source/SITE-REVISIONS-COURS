---
titre: Un poteau en compression
type: application
notion: Compression
difficulte: Facile
ordre: 4

enonce: |
  Un poteau en bois de section carrée $100 \times 100$ mm soutient une charge de $50$ kN. La résistance du bois en compression vaut $20$ MPa.

  1. Calculer la contrainte de compression dans le poteau.
  2. Calculer le coefficient de sécurité.
  3. On veut un coefficient de sécurité de $5$. Quelle section carrée minimale faut-il ?
  4. Le poteau mesure $2,5$ m et $E = 11\,000$ MPa. Calculer son raccourcissement sous $50$ kN, avec la section $100 \times 100$ mm.

indices:
  - |
    $S = 100 \times 100$ mm² ; $\sigma = \dfrac{N}{S}$.
  - |
    Section minimale : $S \geq \dfrac{N\,s}{R}$, puis côté $a = \sqrt{S}$. Raccourcissement : $\Delta L = \dfrac{\sigma\,L}{E}$.

correction: |
  > **1. Démarche.** $\sigma = \dfrac{N}{S}$.

  $\sigma = \dfrac{50\,000}{10\,000} = 5,0$ MPa.

  > **2. Démarche.** $s = \dfrac{R}{\sigma}$.

  $s = \dfrac{20}{5,0} = 4,0$.

  > **3. Démarche.** $S \geq \dfrac{50\,000 \times 5}{20} = 12\,500$ mm².

  $a \geq \sqrt{12\,500} \approx 112$ mm : on choisit par exemple un poteau de $120 \times 120$ mm.

  > **4. Démarche.** Loi de Hooke en compression.

  $\Delta L = \dfrac{5,0 \times 2\,500}{11\,000} \approx 1,1$ mm.

  **À retenir.** La compression se traite comme la traction, avec $\sigma = \dfrac{N}{S}$. (Pour une pièce longue et fine, il faut aussi vérifier le **flambement**, étudié après le bac.)
---
