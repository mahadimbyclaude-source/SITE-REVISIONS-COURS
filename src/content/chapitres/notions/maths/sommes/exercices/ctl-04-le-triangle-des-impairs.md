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

  Ligne $1$ : $1$. Ligne $2$ : $3 + 5 = 8$. Ligne $3$ : $7 + 9 + 11 = 27$. Ligne $4$ : $13 + 15 + 17 + 19 = 64$. On obtient $1^3$, $2^3$, $3^3$, $4^3$ : la somme de la ligne $n$ semble valoir $n^3$.

  > **2. Démarche.** La ligne $k$ contient $k$ nombres ; on additionne pour $k$ de $1$ à $n$.

  Les lignes $1$ à $n$ contiennent $\displaystyle\sum_{k=1}^{n} k = \frac{n(n + 1)}{2}$ nombres impairs.

  > **3. Démarche.** Le dernier nombre de la ligne $n$ est le $N$-ième impair, avec $N$ le nombre trouvé à la question 2 ; le premier vient juste après le dernier de la ligne $n - 1$.

  Avec $N = \dfrac{n(n + 1)}{2}$, le dernier nombre de la ligne $n$ vaut $2N - 1 = n(n + 1) - 1 = n^2 + n - 1$.

  La ligne $n$ contient $n$ nombres qui se suivent de $2$ en $2$ : le premier vaut $n^2 + n - 1 - 2(n - 1) = n^2 - n + 1$. (Pour $n = 4$ : $13$ et $19$.)

  > **4. Démarche.** Les nombres de la ligne $n$ forment une suite arithmétique : nombre de termes fois moyenne du premier et du dernier.

  $$
  n \times \frac{(n^2 - n + 1) + (n^2 + n - 1)}{2} = n \times \frac{2n^2}{2} = n^3.
  $$

  > **5. Démarche.** On calcule la somme de tous les nombres des lignes $1$ à $n$ ligne par ligne, puis d’un seul coup comme somme des premiers impairs.

  Ligne par ligne, d’après la question 4 : la somme vaut $\displaystyle\sum_{k=1}^{n} k^3$.

  D’un seul coup : ce sont les $N$ premiers impairs, avec $N = \dfrac{n(n + 1)}{2}$, donc leur somme vaut $N^2 = \left(\dfrac{n(n + 1)}{2}\right)^2$. Les deux résultats sont égaux, d’où la formule.

  > **6. Démarche.** On trouve le rang $m$ de $2\,027$ parmi les impairs, puis la première ligne $n$ dont le dernier nombre a un rang au moins égal à $m$.

  $2m - 1 = 2\,027$ donne $m = 1\,014$ : c’est le $1\,014$-ième nombre impair. Les lignes $1$ à $44$ contiennent $\dfrac{44 \times 45}{2} = 990$ nombres, et les lignes $1$ à $45$ en contiennent $\dfrac{45 \times 46}{2} = 1\,035 \geq 1\,014$. Donc $2\,027$ est dans la ligne $45$, à la place $1\,014 - 990 = 24$.

  Vérification : la ligne $45$ commence par $45^2 - 45 + 1 = 1\,981$, et $1\,981 + 2 \times 23 = 2\,027$.

  **À retenir.** Compter les mêmes objets de deux façons différentes donne une égalité : c’est une méthode très efficace pour démontrer une formule de somme.
---
