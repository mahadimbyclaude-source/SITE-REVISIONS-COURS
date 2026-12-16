---
titre: Résolution d’un convertisseur
type: application
notion: Conversion analogique-numérique
difficulte: Moyen
ordre: 4

enonce: |
  Le convertisseur analogique-numérique d’un microcontrôleur travaille sur $10$ bits, avec une tension de référence de $5,0$ V.

  1. Combien de valeurs différentes peut-il fournir ? Entre quelles bornes ?
  2. Calculer son quantum.
  3. Quelle valeur $N$ fournit-il pour une tension de $2,0$ V ?
  4. Il fournit $N = 512$. Entre quelles valeurs se trouve la tension mesurée ?
  5. Que deviendrait le quantum avec un convertisseur de $12$ bits, sous la même référence ?

indices:
  - |
    $q = \dfrac{U_\text{réf}}{2^n}$ et $N = $ partie entière de $\dfrac{U}{q}$.
  - |
    La valeur $N$ correspond à toutes les tensions de $N\,q$ (inclus) à $(N + 1)\,q$ (exclu).

correction: |
  > **1. Démarche.** $n$ bits : $2^n$ valeurs.

  $2^{10} = 1\,024$ valeurs, de $0$ à $1\,023$.

  > **2. Démarche.** $q = \dfrac{U_\text{réf}}{2^n}$.

  $q = \dfrac{5,0}{1\,024} \approx 4,88 \times 10^{-3}$ V $\approx 4,9$ mV.

  > **3. Démarche.** $N = $ partie entière de $\dfrac{U}{q}$.

  $\dfrac{2,0}{0,004\,88} \approx 409,6$, donc $N = 409$.

  > **4. Démarche.** $N\,q \leq U < (N + 1)\,q$.

  $512 \times 4,88 \approx 2,500$ V et $513 \times 4,88 \approx 2,505$ V : la tension est entre $2,500$ V et $2,505$ V.

  > **5. Démarche.** Même formule avec $2^{12} = 4\,096$.

  $q = \dfrac{5,0}{4\,096} \approx 1,2$ mV : quatre fois plus fin (chaque bit de plus divise le quantum par $2$).

  **À retenir.** Le quantum $q = \dfrac{U_\text{réf}}{2^n}$ est la précision du convertisseur : la tension n’est connue qu’à un quantum près.
---
