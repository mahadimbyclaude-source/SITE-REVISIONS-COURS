---
titre: Changer d’indice
type: application
notion: Changement d’indice
difficulte: Moyen
ordre: 5

enonce: |
  Dans tout l’exercice, $n$ est un entier supérieur ou égal à $1$.

  1. En posant $j = k - 2$, écrire $\displaystyle\sum_{k=3}^{n+2} (k - 2)^2$ comme une somme d’indice $j$, puis donner sa valeur en fonction de $n$.
  2. En posant $j = k + 1$, montrer que $\displaystyle\sum_{k=0}^{n-1} 2^{k+1} = \sum_{j=1}^{n} 2^j$, puis calculer cette somme.
  3. En posant $j = n - k$, montrer que $\displaystyle\sum_{k=0}^{n} (n - k)^2 = \sum_{j=0}^{n} j^2$.
  4. Montrer que $\displaystyle\sum_{k=1}^{n} (2k + 1) = \sum_{k=0}^{n-1} (2k + 3)$.

indices:
  - |
    Un changement d’indice modifie trois choses en même temps : la borne du bas, la borne du haut et le terme général. Calcule les nouvelles bornes en remplaçant $k$ par ses valeurs extrêmes.
  - |
    Avec $j = k + 1$, on a $k = j - 1$ : remplace $k$ par $j - 1$ dans le terme général. Pour la question 2, $\displaystyle\sum_{j=1}^{n} 2^j$ est la somme de $j = 0$ à $j = n$, moins le terme $2^0$.

correction: |
  > **1. Démarche.** On calcule les nouvelles bornes et on exprime le terme général avec $j$.

  Quand $k$ va de $3$ à $n + 2$, $j = k - 2$ va de $1$ à $n$, et $(k - 2)^2 = j^2$. Donc

  $$
  \sum_{k=3}^{n+2} (k - 2)^2 = \sum_{j=1}^{n} j^2 = \frac{n(n + 1)(2n + 1)}{6}.
  $$

  > **2. Démarche.** Même méthode ; ensuite on se ramène à la somme géométrique qui commence à $0$.

  Quand $k$ va de $0$ à $n - 1$, $j = k + 1$ va de $1$ à $n$, et $2^{k+1} = 2^j$ : l’égalité est démontrée. Puis

  $$
  \sum_{j=1}^{n} 2^j = \sum_{j=0}^{n} 2^j - 2^0 = (2^{n+1} - 1) - 1 = 2^{n+1} - 2.
  $$

  > **3. Démarche.** On renverse l’ordre de la somme.

  Quand $k$ va de $0$ à $n$, $j = n - k$ va de $n$ à $0$, c’est-à-dire prend toutes les valeurs de $0$ à $n$, et $(n - k)^2 = j^2$. Les deux sommes ont les mêmes termes, dans l’ordre inverse : elles sont égales.

  > **4. Démarche.** On transforme la somme de droite avec $j = k + 1$, donc $k = j - 1$.

  Quand $k$ va de $0$ à $n - 1$, $j$ va de $1$ à $n$, et $2k + 3 = 2(j - 1) + 3 = 2j + 1$. Donc $\displaystyle\sum_{k=0}^{n-1} (2k + 3) = \sum_{j=1}^{n} (2j + 1)$, qui est la somme de gauche (l’indice est muet).

  **À retenir.** Avec $j = k + q$, on remplace $k$ par $j - q$ dans le terme général et on décale les deux bornes de $q$. Le nombre de termes ne change pas, ce qui permet de vérifier.
---
