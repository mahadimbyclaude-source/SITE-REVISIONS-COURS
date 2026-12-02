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

  Interroger un client est une épreuve de Bernoulli de succès « satisfait », de probabilité $0,9$ ; elle est répétée $200$ fois de façon identique et indépendante. $X$ suit $\mathcal{B}(200\,;\,0,9)$, avec $E(X) = 180$ et $\sigma(X) = \sqrt{200 \times 0,9 \times 0,1} = \sqrt{18} \approx 4,24$.

  > **2. Démarche.** Lecture du tableau.

  $P(X \leq 170) \approx 0,0163 \leq 0,025 < P(X \leq 171) \approx 0,0271$, donc $a = 171$. $P(X \leq 187) \approx 0,9680 < 0,975 \leq P(X \leq 188) \approx 0,9832$, donc $b = 188$. L’intervalle de fluctuation est $\interff{171}{188}$.

  > **3. Démarche.** On compare l’observation à l’intervalle.

  $170 \notin \interff{171}{188}$ : on rejette l’hypothèse. L’association peut mettre en doute l’affirmation de l’entreprise, avec un risque d’erreur inférieur à $5$ % (le risque de rejeter l’affirmation alors qu’elle est vraie).

  > **4. Démarche.** Même méthode avec la loi $\mathcal{B}(50\,;\,0,9)$.

  1. $P(Y \leq 40) \approx 0,0245 \leq 0,025 < P(Y \leq 41) \approx 0,0579$, donc $a = 41$ ; $P(Y \leq 48) \approx 0,9662 < 0,975 \leq P(Y \leq 49) \approx 0,9948$, donc $b = 49$. L’intervalle est $\interff{41}{49}$.
  2. $42 \in \interff{41}{49}$ : la seconde association ne peut pas rejeter l’affirmation de l’entreprise.

  > **5. Démarche.** On compare la précision des deux enquêtes à l’aide de l’écart-type de la **proportion** observée $\dfrac{X}{n}$, qui vaut $\dfrac{\sigma(X)}{n} = \sqrt{\dfrac{p(1 - p)}{n}}$.

  Pour $n = 200$, cet écart-type vaut $\sqrt{\dfrac{0,09}{200}} \approx 0,021$ ; pour $n = 50$, il vaut $\sqrt{\dfrac{0,09}{50}} \approx 0,042$, deux fois plus. Avec un petit échantillon, la proportion observée fluctue beaucoup : un écart de $6$ points ($84$ % au lieu de $90$ %) peut s’expliquer par le hasard. Avec un échantillon plus grand, le même écart devient significatif. Plus l’échantillon est grand, plus le test est capable de détecter un écart.

  **À retenir.** Pour tester une proportion annoncée $p$, on compare le nombre de succès observé à un intervalle de fluctuation calculé avec $\mathcal{B}(n\,;\,p)$. Une même proportion observée peut être compatible avec l’hypothèse pour un petit échantillon et incompatible pour un grand.
---
