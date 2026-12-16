---
titre: Le rejet d’une perturbation
type: application
notion: Perturbations
difficulte: Moyen
ordre: 9

enonce: |
  Un système de gain $A_2 = 5$ est commandé par un correcteur de gain $A_1 = 10$, avec un retour unitaire. Une perturbation $P$ s’ajoute à la commande, à l’entrée du système : $S = A_2\,(u + P)$, où $u$ est la sortie du correcteur. La consigne vaut $C = 100$.

  1. Sans perturbation, calculer la sortie en boucle fermée.
  2. Une perturbation $P = -5$ apparaît. Montrer que $S = \dfrac{A_1 A_2}{1 + A_1 A_2}\,C + \dfrac{A_2}{1 + A_1 A_2}\,P$, puis calculer la sortie.
  3. En boucle ouverte, on aurait réglé la commande à $u = \dfrac{C}{A_2} = 20$ pour obtenir $S = 100$ sans perturbation. Calculer la sortie avec la perturbation.
  4. Comparer les deux effets de la perturbation, en %.

indices:
  - |
    En boucle fermée, $u = A_1\,(C - S)$ ; on remplace dans $S = A_2\,(u + P)$ et on isole $S$.
  - |
    Boucle ouverte : $S = A_2\,(20 + P)$.

correction: |
  > **1. Démarche.** $A = A_1 A_2 = 50$, puis $S = \dfrac{A}{1 + A}\,C$.

  $S = \dfrac{50}{51} \times 100 \approx 98,0$.

  > **2. Démarche.** On remplace $u$ et on isole $S$.

  $S = A_2\,A_1\,(C - S) + A_2\,P$, donc $S\,(1 + A_1 A_2) = A_1 A_2\,C + A_2\,P$, ce qui donne la formule. $S = 98,0 + \dfrac{5}{51} \times (-5) \approx 98,0 - 0,5 = 97,5$.

  > **3. Démarche.** On applique $S = A_2\,(u + P)$.

  $S = 5 \times (20 - 5) = 75$.

  > **4. Démarche.** Variation de la sortie due à la perturbation, rapportée à $100$.

  En boucle ouverte, la sortie perd $25$ % ; en boucle fermée, elle ne perd qu’environ $0,5$ % : l’effet de la perturbation est divisé par $1 + A_1 A_2 = 51$.

  **À retenir.** La boucle fermée divise l’effet d’une perturbation par $1 + A_1 A_2$ : c’est sa principale raison d’être.
---
