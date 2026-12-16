---
titre: Du capteur au nombre
type: application
notion: Chaîne d’information
difficulte: Moyen
ordre: 10

enonce: |
  Une station mesure la pression atmosphérique avec un capteur qui fournit une tension de $0$ V pour $800$ hPa et de $5,0$ V pour $1\,100$ hPa, en variant proportionnellement entre les deux. La tension est convertie par un convertisseur de $10$ bits, de référence $5,0$ V.

  1. Exprimer la tension $U$ en fonction de la pression $p$ (en hPa).
  2. Calculer la tension, puis le nombre $N$ obtenu, pour $p = 1\,013$ hPa.
  3. Quelle est la plus petite variation de pression détectable ?
  4. Le microcontrôleur reçoit $N = 700$. Quelle est la pression ?

indices:
  - |
    $U$ est une fonction affine de $p$ : $U = 5,0 \times \dfrac{p - 800}{300}$.
  - |
    Le quantum vaut $\dfrac{5,0}{1\,024}$ V ; une variation de $1$ hPa change la tension de $\dfrac{5,0}{300}$ V.

correction: |
  > **1. Démarche.** $U$ varie de $5,0$ V quand $p$ varie de $300$ hPa, à partir de $800$ hPa.

  $U = 5,0 \times \dfrac{p - 800}{300}$ (en V, avec $p$ en hPa).

  > **2. Démarche.** On remplace $p$, puis $N = $ partie entière de $\dfrac{U}{q}$.

  $U = 5,0 \times \dfrac{213}{300} = 3,55$ V et $N = $ partie entière de $\dfrac{3,55}{0,004\,88} = 727$.

  > **3. Démarche.** Un quantum correspond à $\dfrac{300}{1\,024}$ hPa.

  $\dfrac{300}{1\,024} \approx 0,29$ hPa.

  > **4. Démarche.** $U \approx N\,q$, puis on inverse la relation de la question 1.

  $U \approx 700 \times 0,004\,88 \approx 3,42$ V, donc $p = 800 + 300 \times \dfrac{3,42}{5,0} \approx 1\,005$ hPa.

  **À retenir.** Une chaîne d’acquisition enchaîne capteur (grandeur physique vers tension) et convertisseur (tension vers nombre) ; la résolution finale est le quantum ramené à la grandeur mesurée.
---
