---
titre: Utiliser la linéarité
type: application
notion: Règles de calcul
difficulte: Facile
ordre: 3

enonce: |
  On rappelle que $\displaystyle\sum_{k=1}^{n} k = \frac{n(n + 1)}{2}$ et $\displaystyle\sum_{k=1}^{n} k^2 = \frac{n(n + 1)(2n + 1)}{6}$.

  1. Calculer $\displaystyle\sum_{k=1}^{20} 5$ et $\displaystyle\sum_{k=0}^{20} 5$.
  2. Montrer que pour tout $n \geq 1$, $\displaystyle\sum_{k=1}^{n} (4k - 3) = 2n^2 - n$. En déduire la valeur de $\displaystyle\sum_{k=1}^{30} (4k - 3)$.
  3. Exprimer $\displaystyle\sum_{k=1}^{n} (k + 1)^2$ en fonction de $n$, puis vérifier le résultat pour $n = 3$.
  4. Un élève écrit : « $\displaystyle\sum_{k=1}^{n} k^2 = \left(\sum_{k=1}^{n} k\right)^2$ ». A-t-il raison ?

indices:
  - |
    Coupe la somme en plusieurs sommes avec la linéarité, sors les constantes, puis utilise les formules rappelées. Une constante $c$ sommée de $k = p$ à $k = n$ donne $(n - p + 1)c$.
  - |
    Pour la question 3, développe $(k + 1)^2 = k^2 + 2k + 1$. Pour la question 4, teste avec $n = 2$.

correction: |
  > **1. Démarche.** Le terme général est constant : on le multiplie par le nombre de termes.

  De $k = 1$ à $k = 20$ il y a $20$ termes : $\displaystyle\sum_{k=1}^{20} 5 = 20 \times 5 = 100$. De $k = 0$ à $k = 20$ il y en a $21$ : $\displaystyle\sum_{k=0}^{20} 5 = 105$.

  > **2. Démarche.** On coupe la somme en deux avec la linéarité, puis on utilise la somme des entiers.

  $$
  \sum_{k=1}^{n} (4k - 3) = 4\sum_{k=1}^{n} k - \sum_{k=1}^{n} 3 = 4 \times \frac{n(n + 1)}{2} - 3n = 2n^2 + 2n - 3n = 2n^2 - n.
  $$

  Pour $n = 30$ : $2 \times 900 - 30 = 1\,770$.

  > **3. Démarche.** On développe le terme général pour faire apparaître des sommes connues.

  $$
  \sum_{k=1}^{n} (k + 1)^2 = \sum_{k=1}^{n} k^2 + 2\sum_{k=1}^{n} k + \sum_{k=1}^{n} 1 = \frac{n(n + 1)(2n + 1)}{6} + n(n + 1) + n.
  $$

  Vérification pour $n = 3$ : directement, $4 + 9 + 16 = 29$ ; avec la formule, $\dfrac{3 \times 4 \times 7}{6} + 12 + 3 = 14 + 12 + 3 = 29$.

  > **4. Démarche.** Pour montrer qu’une égalité générale est fausse, un seul contre-exemple suffit.

  Pour $n = 2$ : $\displaystyle\sum_{k=1}^{2} k^2 = 1 + 4 = 5$, mais $\left(\displaystyle\sum_{k=1}^{2} k\right)^2 = 3^2 = 9$. L’élève a tort : la somme des carrés n’est pas le carré de la somme.

  **À retenir.** La linéarité permet de couper une somme et de sortir les constantes, mais rien de plus : aucune règle ne permet de « faire entrer » un carré ou un produit dans une somme.
---
