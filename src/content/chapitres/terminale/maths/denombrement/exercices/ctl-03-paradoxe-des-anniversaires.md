---
titre: Le paradoxe des anniversaires
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - denombrement
  - Probabilités (Seconde et Première)
ordre: 3

enonce: |
  Dans une classe de $n$ élèves ($2 \leq n \leq 365$), quelle est la probabilité que deux élèves au moins soient nés le même jour de l’année ? On ignore les années bissextiles, et on suppose que les $365$ jours sont équiprobables pour chaque élève, indépendamment des autres.

  1. On note la liste des dates d’anniversaire des élèves, dans l’ordre alphabétique. Combien de listes sont possibles ?
  2. Combien de ces listes sont formées de $n$ dates toutes différentes ?
  3. En déduire que la probabilité $p_n$ qu’au moins deux élèves aient le même anniversaire est
     $$
     p_n = 1 - \frac{365 \times 364 \times \dots \times (365 - n + 1)}{365^n}.
     $$
  4. Montrer que $1 - p_n = \dfrac{365}{365} \times \dfrac{364}{365} \times \dots \times \dfrac{365 - n + 1}{365}$, puis compléter la fonction Python suivante pour qu’elle renvoie $p_n$.
     ```python
     def p(n):
         q = 1
         for k in range(n):
             q = q * ...
         return 1 - q
     ```
  5. On obtient $p_{22} \approx 0,476$ et $p_{23} \approx 0,507$. Expliquer pourquoi la suite $(p_n)$ est croissante, puis déterminer le plus petit nombre d’élèves pour lequel il y a plus d’une chance sur deux que deux d’entre eux aient le même anniversaire.
  6. Comparer avec la question suivante : combien faut-il d’autres personnes pour avoir plus d’une chance sur deux que l’une d’elles soit née **le même jour que moi** ? Expliquer la différence.

indices:
  - |
    Question 1 : une liste est un $n$-uplet de l’ensemble des $365$ jours. Question 2 : dates toutes différentes, ordre important. Question 3 : l’événement contraire de « au moins deux le même jour » est « toutes les dates sont différentes ».
  - |
    Question 5 : $1 - p_{n+1} = (1 - p_n) \times \dfrac{365 - n}{365}$. Question 6 : la probabilité qu’aucune des $m$ personnes ne soit née le même jour que moi est $\left(\dfrac{364}{365}\right)^m$ ; résous l’inéquation avec le logarithme.

correction: |
  > **1. Démarche.** Chaque élève a $365$ dates possibles, avec répétitions possibles, et la liste est ordonnée : $n$-uplets.

  $365^n$ listes, toutes équiprobables d’après les hypothèses.

  > **2. Démarche.** Dates toutes différentes et ordre important : $n$-uplets d’éléments distincts.

  $365 \times 364 \times \dots \times (365 - n + 1) = \dfrac{365!}{(365 - n)!}$ listes.

  > **3. Démarche.** On calcule la probabilité de l’événement contraire « toutes les dates sont différentes » (cas favorables sur cas possibles), puis on passe au complémentaire.

  La probabilité que les $n$ dates soient différentes vaut $\dfrac{365 \times 364 \times \dots \times (365 - n + 1)}{365^n}$, d’où la formule de $p_n$.

  > **4. Démarche.** Le numérateur et le dénominateur ont chacun $n$ facteurs : on les associe deux par deux.

  $\dfrac{365 \times 364 \times \dots \times (365 - n + 1)}{365 \times 365 \times \dots \times 365} = \dfrac{365}{365} \times \dfrac{364}{365} \times \dots \times \dfrac{365 - n + 1}{365}$. Pour $k$ allant de $0$ à $n - 1$, le facteur numéro $k$ vaut $\dfrac{365 - k}{365}$ :

  ```python
  def p(n):
      q = 1
      for k in range(n):
          q = q * (365 - k) / 365
      return 1 - q
  ```

  > **5. Démarche.** Passer de $n$ à $n + 1$ élèves multiplie la probabilité « toutes différentes » par un facteur inférieur à $1$.

  $1 - p_{n+1} = (1 - p_n) \times \dfrac{365 - n}{365} \leq 1 - p_n$, donc $p_{n+1} \geq p_n$ : la suite est croissante. Comme $p_{22} < 0,5 < p_{23}$, le plus petit nombre d’élèves est $23$. C’est le « paradoxe » : avec seulement $23$ personnes, une coïncidence d’anniversaires est plus probable que l’inverse.

  > **6. Démarche.** On calcule la probabilité qu’aucune des $m$ personnes ne partage **mon** anniversaire (chacune a $364$ dates « autorisées » sur $365$), puis on résout une inéquation.

  On veut $1 - \left(\dfrac{364}{365}\right)^m > 0,5$, soit $\left(\dfrac{364}{365}\right)^m < 0,5$. En appliquant $\ln$ (croissante) puis en divisant par $\ln\dfrac{364}{365} < 0$ :

  $$
  m > \frac{\ln 0,5}{\ln\frac{364}{365}} \approx 252,7.
  $$

  Il faut donc $253$ personnes. La différence vient de ce que, dans le paradoxe, on accepte une coïncidence entre **n’importe quelle paire** d’élèves : avec $23$ élèves, il y a déjà $\dbinom{23}{2} = 253$ paires, autant d’occasions de coïncidence que les $253$ personnes comparées à moi.

  **À retenir.** Pour « au moins deux éléments égaux », on passe au contraire « tous différents », qu’on dénombre par des $n$-uplets d’éléments distincts. Le nombre de paires, $\dbinom{n}{2}$, croît beaucoup plus vite que $n$ : c’est ce qui rend les coïncidences si fréquentes.
---
