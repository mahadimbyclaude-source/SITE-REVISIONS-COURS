---
titre: Le triangle des nombres impairs
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - sommes
ordre: 4

enonce: |
  On range les nombres impairs dans l’ordre, en lignes de plus en plus longues : la ligne $1$ contient un nombre, la ligne $2$ en contient deux, la ligne $n$ en contient $n$.

  | Ligne | Nombres |
  | --- | --- |
  | $1$ | $1$ |
  | $2$ | $3$, $5$ |
  | $3$ | $7$, $9$, $11$ |
  | $4$ | $13$, $15$, $17$, $19$ |

  On rappelle que le $m$-ième nombre impair est $2m - 1$, et que $\displaystyle\sum_{m=1}^{N} (2m - 1) = N^2$.

  1. Calculer la somme des nombres de chacune des quatre premières lignes. Que remarque-t-on ?
  2. Combien de nombres impairs contiennent les lignes $1$ à $n$ réunies ?
  3. En déduire que le dernier nombre de la ligne $n$ est $n^2 + n - 1$, puis que le premier est $n^2 - n + 1$.
  4. Démontrer que la somme des nombres de la ligne $n$ vaut $n^3$.
  5. En calculant de deux façons la somme de tous les nombres des lignes $1$ à $n$, démontrer que

     $$
     \sum_{k=1}^{n} k^3 = \left(\frac{n(n + 1)}{2}\right)^2.
     $$

  6. Dans quelle ligne se trouve le nombre $2\,027$, et à quelle place dans cette ligne ?

indices:
  - |
    La ligne $k$ contient $k$ nombres : les lignes $1$ à $n$ en contiennent $1 + 2 + \cdots + n$. Le dernier nombre de la ligne $n$ est donc le $N$-ième impair, avec $N = \dfrac{n(n + 1)}{2}$.
  - |
    Les nombres d’une ligne forment une suite arithmétique de raison $2$. Pour la question 5, la somme de toutes les lignes est la somme des $N$ premiers impairs, c’est-à-dire $N^2$.

correction: |
  > **1. Démarche.** On additionne chaque ligne et on cherche une régularité.

  | Ligne | Somme | Cube |
  | --- | --- | --- |
  | $1$ | $1$ | $1^3$ |
  | $2$ | $3 + 5 = 8$ | $2^3$ |
  | $3$ | $7 + 9 + 11 = 27$ | $3^3$ |
  | $4$ | $13 + 15 + 17 + 19 = 64$ | $4^3$ |

  **Conclusion.** Il semble que la somme des nombres de la ligne $n$ soit égale à $n^3$.

  > **2. Démarche.** La ligne $k$ contient $k$ nombres ; on additionne pour $k$ de $1$ à $n$.

  La ligne $k$ contient $k$ nombres. On additionne pour $k$ allant de $1$ à $n$ :

  $$
  \sum_{k=1}^{n} k = \frac{n(n + 1)}{2}.
  $$

  **Conclusion.** Les lignes $1$ à $n$ contiennent $\dfrac{n(n + 1)}{2}$ nombres impairs.

  > **3. Démarche.** Le dernier nombre de la ligne $n$ est le $N$-ième impair, avec $N$ le nombre trouvé à la question 2 ; le premier vient juste après le dernier de la ligne $n - 1$.

  **Étape 1 : dernier nombre.** Les nombres impairs sont rangés dans l’ordre. Le dernier de la ligne $n$ est donc le $N$-ième nombre impair, avec $N = \dfrac{n(n + 1)}{2}$ :

  $$
  \begin{aligned}
  2N - 1 &= n(n + 1) - 1 \\
  &= n^2 + n - 1.
  \end{aligned}
  $$

  **Étape 2 : premier nombre.** La ligne $n$ contient $n$ nombres, qui vont de $2$ en $2$. Du premier au dernier, il y a $n - 1$ écarts de $2$ :

  $$
  \begin{aligned}
  & n^2 + n - 1 - 2(n - 1) \\
  =\ & n^2 + n - 1 - 2n + 2 \\
  =\ & n^2 - n + 1.
  \end{aligned}
  $$

  *Vérification :* pour $n = 4$, on obtient $16 - 4 + 1 = 13$ et $16 + 4 - 1 = 19$.

  > **4. Démarche.** Les nombres de la ligne $n$ forment une suite arithmétique : nombre de termes fois moyenne du premier et du dernier.

  Les nombres de la ligne $n$ sont $n$ termes consécutifs d’une suite arithmétique de raison $2$. Leur somme est le nombre de termes, multiplié par la moyenne du premier et du dernier :

  $$
  \begin{aligned}
  & n \times \frac{(n^2 - n + 1) + (n^2 + n - 1)}{2} \\
  =\ & n \times \frac{2n^2}{2} \\
  =\ & n^3.
  \end{aligned}
  $$

  **Conclusion.** La somme des nombres de la ligne $n$ est bien $n^3$.

  > **5. Démarche.** On calcule la somme de tous les nombres des lignes $1$ à $n$ ligne par ligne, puis d’un seul coup comme somme des premiers impairs.

  **Étape 1 : ligne par ligne.** D’après la question 4, la somme de la ligne $k$ est $k^3$. La somme de tous les nombres est donc $\displaystyle\sum_{k=1}^{n} k^3$.

  **Étape 2 : d’un seul coup.** Ces nombres sont les $N$ premiers nombres impairs, avec $N = \dfrac{n(n + 1)}{2}$. Leur somme est donc $N^2$.

  **Conclusion.** On a calculé la même somme de deux façons :

  $$
  \sum_{k=1}^{n} k^3 = \left(\frac{n(n + 1)}{2}\right)^2.
  $$

  > **6. Démarche.** On trouve le rang $m$ de $2\,027$ parmi les impairs, puis la première ligne $n$ dont le dernier nombre a un rang au moins égal à $m$.

  **Étape 1 : rang de $2\,027$ parmi les impairs.**

  $$
  \begin{aligned}
  2m - 1 = 2\,027 &\iff 2m = 2\,028 \\
  &\iff m = 1\,014.
  \end{aligned}
  $$

  **Étape 2 : numéro de la ligne.**

  - Les lignes $1$ à $44$ contiennent $\dfrac{44 \times 45}{2} = 990$ nombres : ce n’est pas assez.
  - Les lignes $1$ à $45$ contiennent $\dfrac{45 \times 46}{2} = 1\,035$ nombres : c’est suffisant.

  Donc $2\,027$ est dans la ligne $45$.

  **Étape 3 : place dans la ligne.** $1\,014 - 990 = 24$.

  **Conclusion.** $2\,027$ est le $24$-ième nombre de la ligne $45$.

  *Vérification :* la ligne $45$ commence par $45^2 - 45 + 1 = 1\,981$, et $1\,981 + 2 \times 23 = 2\,027$.

  **À retenir.** Compter les mêmes objets de deux façons différentes donne une égalité : c’est une méthode très efficace pour démontrer une formule de somme.
---
