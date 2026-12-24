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

  Chaque élève a $365$ dates possibles, et il y a $n$ élèves :

  $$
  \underbrace{365 \times 365 \times \dots \times 365}_{n \text{ facteurs}} = 365^n.
  $$

  **Conclusion.** $365^n$ listes sont possibles, toutes équiprobables d’après les hypothèses.

  > **2. Démarche.** Dates toutes différentes et ordre important : $n$-uplets d’éléments distincts.

  **Étape 1 : choix successifs.** $365$ dates possibles pour le premier élève, $364$ pour le deuxième, $363$ pour le troisième… Pour le dernier, $n - 1$ dates sont déjà prises : il en reste $365 - (n - 1) = 365 - n + 1$.

  **Conclusion.** Il y a $365 \times 364 \times \dots \times (365 - n + 1)$ listes de dates toutes différentes.

  > **3. Démarche.** On calcule la probabilité de l’événement contraire « toutes les dates sont différentes » (cas favorables sur cas possibles), puis on passe au complémentaire.

  **Étape 1 : événement contraire.** Le contraire de « au moins deux élèves ont le même anniversaire » est « toutes les dates sont différentes ».

  **Étape 2 : sa probabilité.** Les listes sont équiprobables, donc on divise le résultat de la question 2 par celui de la question 1 :

  $$
  1 - p_n = \frac{365 \times 364 \times \dots \times (365 - n + 1)}{365^n}.
  $$

  **Conclusion.** $p_n = 1 - \dfrac{365 \times 364 \times \dots \times (365 - n + 1)}{365^n}$.

  > **4. Démarche.** Le numérateur et le dénominateur ont chacun $n$ facteurs : on les associe deux par deux.

  **Étape 1 : produit de fractions.** $365^n$ est un produit de $n$ facteurs, comme le numérateur. On les associe deux par deux :

  $$
  1 - p_n = \frac{365}{365} \times \frac{364}{365} \times \dots \times \frac{365 - n + 1}{365}.
  $$

  **Étape 2 : facteur numéro $k$.** Dans la boucle, $k$ va de $0$ à $n - 1$. Pour $k = 0$, le facteur est $\dfrac{365}{365}$ ; pour $k = 1$, c’est $\dfrac{364}{365}$. En général, c’est $\dfrac{365 - k}{365}$.

  **Conclusion.**

  ```python
  def p(n):
      q = 1
      for k in range(n):
          q = q * (365 - k) / 365
      return 1 - q
  ```

  > **5. Démarche.** Passer de $n$ à $n + 1$ élèves multiplie la probabilité « toutes différentes » par un facteur inférieur à $1$.

  **Étape 1 : sens de variation.** Quand on ajoute un élève, on ajoute un facteur au produit :

  $$
  1 - p_{n+1} = (1 - p_n) \times \frac{365 - n}{365}.
  $$

  Ce facteur est inférieur à $1$, donc $1 - p_{n+1} \leq 1 - p_n$, c’est-à-dire $p_{n+1} \geq p_n$. La suite $(p_n)$ est croissante.

  **Étape 2 : seuil.** $p_{22} \approx 0{,}476 < 0{,}5$ et $p_{23} \approx 0{,}507 > 0{,}5$. Comme la suite est croissante, $p_n < 0{,}5$ pour tout $n \leq 22$.

  **Conclusion.** Il suffit de $23$ élèves. C’est le « paradoxe » : avec seulement $23$ personnes, une coïncidence est déjà plus probable que l’absence de coïncidence.

  > **6. Démarche.** On calcule la probabilité qu’aucune des $m$ personnes ne partage **mon** anniversaire (chacune a $364$ dates « autorisées » sur $365$), puis on résout une inéquation.

  **Étape 1 : mise en inéquation.** Chacune des $m$ personnes a $364$ chances sur $365$ de ne pas être née le même jour que moi. La probabilité qu’aucune ne partage mon anniversaire est $\left(\dfrac{364}{365}\right)^m$. On veut donc :

  $$
  \begin{aligned}
  & 1 - \left(\frac{364}{365}\right)^m > 0{,}5 \\
  \iff\ & \left(\frac{364}{365}\right)^m < 0{,}5.
  \end{aligned}
  $$

  **Étape 2 : résolution.** On applique $\ln$, qui est croissante, puis on divise par $\ln\dfrac{364}{365} < 0$, ce qui change le sens :

  $$
  \begin{aligned}
  & m\ln\frac{364}{365} < \ln 0{,}5 \\
  \iff\ & m > \frac{\ln 0{,}5}{\ln\frac{364}{365}} \\
  \iff\ & m > 252{,}6\dots
  \end{aligned}
  $$

  **Étape 3 : comparaison.** Dans le paradoxe, on accepte une coïncidence entre **n’importe quelle paire** d’élèves. Avec $23$ élèves, il y a $\dbinom{23}{2} = \dfrac{23 \times 22}{2} = 253$ paires.

  **Conclusion.** Il faut $253$ personnes pour trouver quelqu’un né le même jour que moi, contre $23$ élèves pour une coïncidence quelconque : ces $23$ élèves forment déjà $253$ paires, donc $253$ occasions de coïncidence.

  **À retenir.** Pour « au moins deux éléments égaux », on passe au contraire « tous différents », qu’on dénombre par des $n$-uplets d’éléments distincts. Le nombre de paires, $\dbinom{n}{2}$, croît beaucoup plus vite que $n$ : c’est ce qui rend les coïncidences si fréquentes.
---
