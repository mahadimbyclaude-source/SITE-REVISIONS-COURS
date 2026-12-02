---
titre: Somme et moyenne d’un échantillon
type: application
notion: Échantillon et moyenne
difficulte: Facile
ordre: 5

enonce: |
  On lance $100$ fois un dé équilibré. On note $X_1$, …, $X_{100}$ les résultats, $S$ leur somme et $M$ leur moyenne. On rappelle que le résultat $X$ d’un lancer vérifie $E(X) = 3,5$ et $V(X) = \dfrac{35}{12}$.

  1. Justifier que $(X_1\,;\,\dots\,;\,X_{100})$ est un échantillon de la loi de $X$.
  2. Calculer $E(S)$, $V(S)$ et $\sigma(S)$ (au centième).
  3. Calculer $E(M)$, $V(M)$ et $\sigma(M)$ (au millième).
  4. Comparer $\sigma(X)$ et $\sigma(M)$. Interpréter.
  5. Combien de lancers faut-il effectuer pour que l’écart-type de la moyenne soit inférieur ou égal à $0,01$ ?

indices:
  - |
    Un échantillon est formé de variables indépendantes de même loi. $E(S_n) = nE(X)$ et $V(S_n) = nV(X)$.
  - |
    $E(M_n) = E(X)$, $V(M_n) = \dfrac{V(X)}{n}$ et $\sigma(M_n) = \dfrac{\sigma(X)}{\sqrt{n}}$. Pour la question 5, résous $\dfrac{\sigma(X)}{\sqrt{n}} \leq 0,01$.

correction: |
  > **1. Démarche.** On vérifie les deux conditions : même loi, indépendance.

  Chaque $X_i$ est le résultat d’un lancer de dé équilibré, donc suit la même loi que $X$ ; les lancers sont indépendants. C’est un échantillon de taille $100$ de la loi de $X$.

  > **2. Démarche.** Formules de la somme d’un échantillon.

  $E(S) = 100 \times 3,5 = 350$, $V(S) = 100 \times \dfrac{35}{12} = \dfrac{875}{3} \approx 291,67$ et $\sigma(S) = \sqrt{\dfrac{875}{3}} \approx 17,08$.

  > **3. Démarche.** Formules de la moyenne d’un échantillon.

  $E(M) = 3,5$, $V(M) = \dfrac{35}{12 \times 100} = \dfrac{7}{240} \approx 0,029$ et $\sigma(M) = \sqrt{\dfrac{7}{240}} \approx 0,171$.

  > **4. Démarche.** On compare les deux écarts-types : celui de la moyenne est divisé par $\sqrt{100} = 10$.

  $\sigma(X) = \sqrt{\dfrac{35}{12}} \approx 1,708$ et $\sigma(M) \approx 0,171$ : la moyenne de $100$ lancers fluctue $10$ fois moins qu’un lancer isolé autour de $3,5$.

  > **5. Démarche.** On résout l’inéquation en $n$.

  $$
  \frac{\sigma(X)}{\sqrt{n}} \leq 0,01 \iff \sqrt{n} \geq 100\,\sigma(X) \iff n \geq 10\,000 \times \frac{35}{12} \approx 29\,166,7.
  $$

  Il faut au moins $29\,167$ lancers.

  **À retenir.** La moyenne d’un échantillon de taille $n$ a la même espérance que la loi de départ, et un écart-type divisé par $\sqrt{n}$. Pour gagner un facteur $10$ en précision, il faut un échantillon $100$ fois plus grand.
---
