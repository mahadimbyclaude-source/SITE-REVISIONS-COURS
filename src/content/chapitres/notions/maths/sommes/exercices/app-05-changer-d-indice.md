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

  **Étape 1 : nouvelles bornes.** Pour $k = 3$, $j = 1$. Pour $k = n + 2$, $j = n$. Donc $j$ va de $1$ à $n$.

  **Étape 2 : terme général.** $(k - 2)^2 = j^2$.

  **Conclusion.** On reconnaît la somme des carrés :

  $$
  \begin{aligned}
  \sum_{k=3}^{n+2} (k - 2)^2 &= \sum_{j=1}^{n} j^2 \\
  &= \frac{n(n + 1)(2n + 1)}{6}.
  \end{aligned}
  $$

  > **2. Démarche.** Même méthode ; ensuite on se ramène à la somme géométrique qui commence à $0$.

  **Étape 1 : changement d’indice.** Pour $k = 0$, $j = 1$. Pour $k = n - 1$, $j = n$. De plus, $2^{k+1} = 2^j$. Donc :

  $$
  \sum_{k=0}^{n-1} 2^{k+1} = \sum_{j=1}^{n} 2^j.
  $$

  **Étape 2 : calcul.** On ajoute puis on retire le terme $j = 0$, qui est égal à $2^0 = 1$ :

  $$
  \begin{aligned}
  \sum_{j=1}^{n} 2^j &= \sum_{j=0}^{n} 2^j - 1 \\
  &= (2^{n+1} - 1) - 1 \\
  &= 2^{n+1} - 2.
  \end{aligned}
  $$

  *Vérification :* pour $n = 2$, $2 + 4 = 6$, et $2^3 - 2 = 6$.

  > **3. Démarche.** On renverse l’ordre de la somme.

  **Étape 1 : nouvelles bornes.** Pour $k = 0$, $j = n$. Pour $k = n$, $j = 0$. Quand $k$ augmente de $0$ à $n$, $j$ diminue de $n$ à $0$ : il prend toutes les valeurs entières de $0$ à $n$.

  **Étape 2 : terme général.** $(n - k)^2 = j^2$.

  **Conclusion.** Les deux sommes ont les mêmes termes, dans l’ordre inverse. L’ordre ne change pas une somme : elles sont égales.

  > **4. Démarche.** On transforme la somme de droite avec $j = k + 1$, donc $k = j - 1$.

  **Étape 1 : changement d’indice à droite.** On pose $j = k + 1$, donc $k = j - 1$. Quand $k$ va de $0$ à $n - 1$, $j$ va de $1$ à $n$.

  **Étape 2 : terme général.**

  $$
  \begin{aligned}
  2k + 3 &= 2(j - 1) + 3 \\
  &= 2j + 1.
  \end{aligned}
  $$

  **Conclusion.** Le nom de l’indice n’a pas d’importance (l’indice est muet), donc :

  $$
  \begin{aligned}
  \sum_{k=0}^{n-1} (2k + 3) &= \sum_{j=1}^{n} (2j + 1) \\
  &= \sum_{k=1}^{n} (2k + 1).
  \end{aligned}
  $$

  **À retenir.** Avec $j = k + q$, on remplace $k$ par $j - q$ dans le terme général et on décale les deux bornes de $q$. Le nombre de termes ne change pas, ce qui permet de vérifier.
---
