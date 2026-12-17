---
titre: Calculer une somme écrite avec Σ
type: application
notion: Le symbole Σ
difficulte: Facile
ordre: 1

enonce: |
  1. Écrire chaque somme avec tous ses termes, puis la calculer.
     - **a.** $A = \displaystyle\sum_{k=1}^{5} (2k - 1)$
     - **b.** $B = \displaystyle\sum_{k=0}^{4} (-1)^k\, k$
     - **c.** $C = \displaystyle\sum_{k=2}^{5} \frac{1}{k}$
  2. Combien de termes compte la somme $\displaystyle\sum_{k=3}^{20} k^2$ ? Et la somme $\displaystyle\sum_{k=0}^{n} 2^k$ ?
  3. Calculer $D = \displaystyle\sum_{k=1}^{4} 3$, puis exprimer $E = \displaystyle\sum_{k=1}^{3} n\,k$ en fonction de $n$.

indices:
  - |
    Remplace $k$ par chaque entier entre les deux bornes, l’un après l’autre, puis additionne. Il y a $n - p + 1$ termes de $k = p$ à $k = n$.
  - |
    Dans $D$ et $E$, l’indice est $k$ : le nombre $3$ et le nombre $n$ ne bougent pas quand $k$ varie.

correction: |
  > **1. Démarche.** On remplace $k$ par chaque valeur entière entre les bornes, puis on additionne les termes obtenus.

  - **a.** $A = 1 + 3 + 5 + 7 + 9 = 25$.
  - **b.** $B = 0 - 1 + 2 - 3 + 4 = 2$ : le facteur $(-1)^k$ vaut $1$ pour $k$ pair et $-1$ pour $k$ impair.
  - **c.** $C = \dfrac{1}{2} + \dfrac{1}{3} + \dfrac{1}{4} + \dfrac{1}{5} = \dfrac{30 + 20 + 15 + 12}{60} = \dfrac{77}{60}$.

  > **2. Démarche.** De $k = p$ à $k = n$, il y a $n - p + 1$ termes.

  La première somme compte $20 - 3 + 1 = 18$ termes ; la seconde compte $n - 0 + 1 = n + 1$ termes.

  > **3. Démarche.** Le terme général ne dépend pas de $k$ dans $D$ : il est simplement répété. Dans $E$, $n$ est un nombre fixé.

  $D = 3 + 3 + 3 + 3 = 4 \times 3 = 12$ et $E = n \times 1 + n \times 2 + n \times 3 = 6n$.

  **À retenir.** Pour lire une somme, on fait varier l’indice seulement, entre les deux bornes. Le nombre de termes, $n - p + 1$, est la première chose à vérifier.
---
