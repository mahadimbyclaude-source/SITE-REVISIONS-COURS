---
titre: Le temps caractéristique
type: application
notion: Circuit RC
difficulte: Facile
ordre: 2

enonce: |
  Un condensateur de $100$ µF, initialement déchargé, est chargé à travers une résistance de $10$ kΩ par un générateur de tension $E = 5,0$ V.

  1. Calculer le temps caractéristique $\tau$. Vérifier que $R\,C$ a la dimension d’un temps.
  2. Calculer la tension aux bornes du condensateur à $t = \tau$.
  3. Au bout de combien de temps peut-on considérer la charge terminée ?
  4. Comment faire pour charger le condensateur deux fois plus vite ?

indices:
  - |
    $R$ en ohms ($U = R\,I$), $C$ en farads ($q = C\,U$) et $I = \dfrac{q}{t}$.
  - |
    $u_C(\tau) = E\,(1 - \mathrm{e}^{-1})$.

correction: |
  > **1. Démarche.** $\tau = 10 \times 10^{3} \times 100 \times 10^{-6}$.

  $\tau = 1,0$ s. Dimension : $R\,C = \dfrac{U}{I} \times \dfrac{q}{U} = \dfrac{q}{I}$, c’est un temps.

  > **2. Démarche.** $5,0 \times 0,63$.

  $u_C(\tau) \approx 3,2$ V.

  > **3. Démarche.** $5\tau$.

  Au bout d’environ $5$ s.

  > **4. Démarche.** $\tau = R\,C$.

  Diviser par $2$ la résistance (ou la capacité).

  **À retenir.** Le temps caractéristique $\tau = R\,C$ fixe la durée de la charge, d’environ $5\tau$.
---
