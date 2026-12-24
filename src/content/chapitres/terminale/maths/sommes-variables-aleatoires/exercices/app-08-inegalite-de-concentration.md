---
titre: L’inégalité de concentration
type: application
notion: Concentration et loi des grands nombres
difficulte: Moyen
ordre: 8

enonce: |
  On lance $n$ fois un dé équilibré et l’on note $M_n$ la moyenne des résultats. On rappelle que le résultat $X$ d’un lancer vérifie $E(X) = 3,5$ et $V(X) = \dfrac{35}{12}$.

  1. Énoncer l’inégalité de concentration pour $M_n$, avec un écart $\delta = 0,1$.
  2. Pour $n = 1\,000$, majorer la probabilité que la moyenne des résultats s’écarte de $3,5$ d’au moins $0,1$.
  3. Déterminer une valeur de $n$ à partir de laquelle on est sûr que $P\big(|M_n - 3,5| \geq 0,1\big) \leq 0,05$.
  4. Avec ce nombre de lancers, que peut-on dire de la probabilité que la moyenne soit comprise strictement entre $3,4$ et $3,6$ ?
  5. Énoncer la loi des grands nombres dans cette situation, et l’interpréter en une phrase.

indices:
  - |
    $P\big(|M_n - \mu| \geq \delta\big) \leq \dfrac{V(X)}{n\,\delta^2}$. Avec $\delta = 0,1$, $\delta^2 = 0,01$.
  - |
    Question 3 : résous $\dfrac{35}{12 \times n \times 0,01} \leq 0,05$. Question 4 : $3,4 < M_n < 3,6$ équivaut à $|M_n - 3,5| < 0,1$, contraire de l’événement de la question 3.

correction: |
  > **1. Démarche.** On remplace dans l’inégalité de concentration : $\mu = 3{,}5$, $V = \dfrac{35}{12}$, $\delta = 0{,}1$.

  L’inégalité de concentration s’écrit $P\big(|M_n - \mu| \geq \delta\big) \leq \dfrac{V(X)}{n\,\delta^2}$. Ici $\mu = 3{,}5$, $V(X) = \dfrac{35}{12}$ et $\delta^2 = 0{,}01$ :

  $$
  \begin{aligned}
  P\big(|M_n - 3{,}5| \geq 0{,}1\big) &\leq \frac{35}{12 \times n \times 0{,}01} \\
  &\leq \frac{875}{3n}.
  \end{aligned}
  $$

  *Détail du calcul :* $\dfrac{35}{0{,}12\,n} = \dfrac{3\,500}{12\,n} = \dfrac{875}{3n} \approx \dfrac{291{,}7}{n}$.

  > **2. Démarche.** On remplace $n$ par $1\,000$.

  On remplace $n$ par $1\,000$ :

  $$
  P\big(|M_{1000} - 3{,}5| \geq 0{,}1\big) \leq \frac{875}{3\,000} \approx 0{,}292.
  $$

  **Conclusion.** La moyenne de $1\,000$ lancers s’écarte de $3{,}5$ d’au moins $0{,}1$ avec une probabilité d’au plus $0{,}292$.

  > **3. Démarche.** On cherche $n$ tel que le majorant soit inférieur ou égal à $0{,}05$.

  Il suffit que le majorant ne dépasse pas $0{,}05$ :

  $$
  \begin{aligned}
  \frac{875}{3n} \leq 0{,}05 &\iff 3n \geq \frac{875}{0{,}05} \\
  &\iff n \geq \frac{875}{0{,}15}.
  \end{aligned}
  $$

  Or $\dfrac{875}{0{,}15} \approx 5\,833{,}3$.

  **Conclusion.** À partir de $5\,834$ lancers, on est sûr que cette probabilité est inférieure ou égale à $0{,}05$.

  > **4. Démarche.** Complémentaire.

  **Étape 1 : événement contraire.** $3{,}4 < M_n < 3{,}6$ signifie $|M_n - 3{,}5| < 0{,}1$.

  **Étape 2 : minoration.** Pour $n \geq 5\,834$ :

  $$
  \begin{aligned}
  & P(3{,}4 < M_n < 3{,}6) \\
  =\ & 1 - P\big(|M_n - 3{,}5| \geq 0{,}1\big) \\
  \geq\ & 0{,}95.
  \end{aligned}
  $$

  **Conclusion.** La moyenne est strictement entre $3{,}4$ et $3{,}6$ avec une probabilité d’au moins $0{,}95$.

  > **5. Démarche.** On applique la loi des grands nombres avec $\mu = 3{,}5$.

  **Étape 1 : énoncé.** Pour tout $\delta > 0$ :

  $$
  \lim_{n \to +\infty} P\big(|M_n - 3{,}5| \geq \delta\big) = 0.
  $$

  **Conclusion.** En lançant le dé suffisamment de fois, la moyenne des résultats est aussi proche de $3{,}5$ qu’on le souhaite, avec une probabilité aussi proche de $1$ qu’on le souhaite.

  **À retenir.** L’inégalité de concentration $P\big(|M_n - \mu| \geq \delta\big) \leq \dfrac{V}{n\,\delta^2}$ permet de choisir une taille d’échantillon garantissant une précision $\delta$ avec une probabilité donnée. Le majorant tend vers $0$ : c’est la loi des grands nombres.
---
