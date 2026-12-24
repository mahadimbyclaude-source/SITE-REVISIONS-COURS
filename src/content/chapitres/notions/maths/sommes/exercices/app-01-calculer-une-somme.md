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

  **1.a.** $k$ prend les valeurs $1$, $2$, $3$, $4$, $5$, et $2k - 1$ donne $1$, $3$, $5$, $7$, $9$ :

  $$
  \begin{aligned}
  A &= 1 + 3 + 5 + 7 + 9 \\
  &= 25.
  \end{aligned}
  $$

  **1.b.** Le facteur $(-1)^k$ est égal à $1$ si $k$ est pair, et à $-1$ si $k$ est impair :

  $$
  \begin{aligned}
  B &= 0 - 1 + 2 - 3 + 4 \\
  &= 2.
  \end{aligned}
  $$

  **1.c.** $k$ va de $2$ à $5$. Le dénominateur commun est $60$ :

  $$
  \begin{aligned}
  C &= \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5} \\
  &= \frac{30 + 20 + 15 + 12}{60} \\
  &= \frac{77}{60}.
  \end{aligned}
  $$

  > **2. Démarche.** De $k = p$ à $k = n$, il y a $n - p + 1$ termes.

  **Première somme.** $k$ va de $3$ à $20$ : $20 - 3 + 1 = 18$ termes.

  **Seconde somme.** $k$ va de $0$ à $n$ : $n - 0 + 1 = n + 1$ termes.

  *Attention :* on n’oublie pas le « $+\,1$ », car les deux bornes sont comprises.

  > **3. Démarche.** Le terme général ne dépend pas de $k$ dans $D$ : il est simplement répété. Dans $E$, $n$ est un nombre fixé.

  **Calcul de $D$.** Pour chaque valeur de $k$, le terme est $3$. Il y a $4$ termes :

  $$
  \begin{aligned}
  D &= 3 + 3 + 3 + 3 \\
  &= 4 \times 3 \\
  &= 12.
  \end{aligned}
  $$

  **Calcul de $E$.** Seul $k$ varie ; $n$ ne change pas :

  $$
  \begin{aligned}
  E &= n \times 1 + n \times 2 + n \times 3 \\
  &= n(1 + 2 + 3) \\
  &= 6n.
  \end{aligned}
  $$

  **À retenir.** Pour lire une somme, on fait varier l’indice seulement, entre les deux bornes. Le nombre de termes, $n - p + 1$, est la première chose à vérifier.
---
