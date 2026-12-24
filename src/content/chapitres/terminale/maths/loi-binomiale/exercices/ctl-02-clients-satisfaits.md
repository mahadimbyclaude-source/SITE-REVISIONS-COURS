---
titre: 90 % de clients satisfaits ?
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - loi-binomiale
ordre: 2

enonce: |
  Une entreprise affirme que $90$ % de ses clients sont satisfaits. Une association de consommateurs interroge $200$ clients choisis au hasard ; $170$ se déclarent satisfaits. Le nombre de clients est assez grand pour assimiler ce choix à des tirages avec remise.

  On fait l’hypothèse que l’affirmation de l’entreprise est exacte, et l’on note $X$ le nombre de clients satisfaits parmi les $200$ interrogés.

  1. Sous cette hypothèse, quelle est la loi de $X$ ? Calculer $E(X)$ et $\sigma(X)$ (au centième).
  2. La calculatrice donne, pour cette loi, les valeurs suivantes (arrondies au dix-millième) :

     | $k$ | $170$ | $171$ | $187$ | $188$ |
     | --- | --- | --- | --- | --- |
     | $P(X \leq k)$ | $0,0163$ | $0,0271$ | $0,9680$ | $0,9832$ |

     Déterminer un intervalle de fluctuation $\interff{a}{b}$ de $X$ au seuil de $95$ %, avec $a$ le plus petit entier tel que $P(X \leq a) > 0,025$ et $b$ le plus petit entier tel que $P(X \leq b) \geq 0,975$.
  3. L’association peut-elle mettre en doute l’affirmation de l’entreprise ? Quel est le risque de se tromper ?
  4. Une autre association interroge seulement $50$ clients ; $42$ se déclarent satisfaits, soit $84$ %, la même proportion que dans la première enquête. On note $Y$ le nombre de clients satisfaits parmi les $50$. On donne, pour la loi de $Y$ sous l’hypothèse : $P(Y \leq 40) \approx 0,0245$, $P(Y \leq 41) \approx 0,0579$, $P(Y \leq 48) \approx 0,9662$ et $P(Y \leq 49) \approx 0,9948$.
     1. Déterminer l’intervalle de fluctuation de $Y$ au seuil de $95$ %.
     2. Que conclut cette seconde association ?
  5. Comment expliquer que deux enquêtes donnant la même proportion de clients satisfaits conduisent à des conclusions différentes ?

indices:
  - |
    Sous l’hypothèse, chaque client interrogé est satisfait avec la probabilité $0,9$, indépendamment des autres : $X$ suit $\mathcal{B}(200\,;\,0,9)$. Pour l’intervalle, lis le tableau : première valeur au-dessus de $0,025$, première valeur au moins égale à $0,975$.
  - |
    Si la valeur observée sort de l’intervalle, on rejette l’hypothèse avec un risque d’environ $5$ %. Pour la question 5, compare les écarts-types relatifs : $\dfrac{\sigma}{n}$ diminue quand $n$ augmente.

correction: |
  > **1. Démarche.** Schéma de Bernoulli sous l’hypothèse, puis formules de l’espérance et de l’écart-type.

  **Étape 1 : loi.** On interroge un client : le succès est « il est satisfait », de probabilité $0{,}9$ si l’entreprise dit vrai. On répète l’épreuve $200$ fois, de façon identique et indépendante. $X$ suit la loi $\mathcal{B}(200\,;\,0{,}9)$.

  **Étape 2 : espérance et écart-type.**

  $$
  \begin{aligned}
  E(X) &= 200 \times 0{,}9 \\
  &= 180 \\
  \sigma(X) &= \sqrt{200 \times 0{,}9 \times 0{,}1} \\
  &= \sqrt{18} \approx 4{,}24
  \end{aligned}
  $$

  **Conclusion.** On attend en moyenne $180$ clients satisfaits, avec un écart-type d’environ $4{,}24$.

  > **2. Démarche.** Lecture du tableau.

  **Entier $a$.** $P(X \leq 170) \approx 0{,}0163$ ne dépasse pas $0{,}025$, mais $P(X \leq 171) \approx 0{,}0271$ le dépasse. Donc $a = 171$.

  **Entier $b$.** $P(X \leq 187) \approx 0{,}9680$ n’atteint pas $0{,}975$, mais $P(X \leq 188) \approx 0{,}9832$ l’atteint. Donc $b = 188$.

  **Conclusion.** L’intervalle de fluctuation au seuil de $95$ % est $\interff{171}{188}$.

  > **3. Démarche.** On compare l’observation à l’intervalle.

  **Étape 1 : comparaison.** On a observé $170$ clients satisfaits, et $170$ n’appartient pas à $\interff{171}{188}$.

  **Conclusion.** On rejette l’hypothèse : l’association peut mettre en doute l’affirmation de l’entreprise. Le risque de se tromper, c’est-à-dire de rejeter l’affirmation alors qu’elle est vraie, est inférieur à $5$ %.

  > **4. Démarche.** Même méthode avec la loi $\mathcal{B}(50\,;\,0{,}9)$.

  **4.a.** On procède comme à la question 2.

  - $P(Y \leq 40) \approx 0{,}0245 \leq 0{,}025$ et $P(Y \leq 41) \approx 0{,}0579 > 0{,}025$, donc $a = 41$.
  - $P(Y \leq 48) \approx 0{,}9662 < 0{,}975$ et $P(Y \leq 49) \approx 0{,}9948 \geq 0{,}975$, donc $b = 49$.

  L’intervalle de fluctuation de $Y$ est $\interff{41}{49}$.

  **4.b.** $42$ appartient à $\interff{41}{49}$ : la seconde association ne peut pas rejeter l’affirmation de l’entreprise.

  > **5. Démarche.** On compare la précision des deux enquêtes à l’aide de l’écart-type de la **proportion** observée $\dfrac{X}{n}$, qui vaut $\dfrac{\sigma(X)}{n} = \sqrt{\dfrac{p(1 - p)}{n}}$.

  **Étape 1 : écart-type de la proportion.** Il vaut $\sqrt{\dfrac{p(1 - p)}{n}}$, avec $p(1 - p) = 0{,}9 \times 0{,}1 = 0{,}09$ :

  $$
  \begin{aligned}
  n = 200 &: \quad \sqrt{\frac{0{,}09}{200}} \approx 0{,}021 \\
  n = 50 &: \quad \sqrt{\frac{0{,}09}{50}} \approx 0{,}042
  \end{aligned}
  $$

  **Étape 2 : interprétation.** L’écart observé est de $6$ points ($84$ % au lieu de $90$ %).

  - Avec $50$ clients, il représente moins d’un écart-type et demi : il peut s’expliquer par le hasard.
  - Avec $200$ clients, il représente presque trois écarts-types : il devient significatif.

  **Conclusion.** Plus l’échantillon est grand, moins la proportion observée fluctue, et plus le test est capable de détecter un écart.

  **À retenir.** Pour tester une proportion annoncée $p$, on compare le nombre de succès observé à un intervalle de fluctuation calculé avec $\mathcal{B}(n\,;\,p)$. Une même proportion observée peut être compatible avec l’hypothèse pour un petit échantillon et incompatible pour un grand.
---
