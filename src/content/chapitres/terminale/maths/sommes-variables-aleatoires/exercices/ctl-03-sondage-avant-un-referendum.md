---
titre: Un sondage avant un référendum
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - sommes-variables-aleatoires
  - loi-binomiale
ordre: 3

enonce: |
  Avant un référendum, un institut interroge $1\,000$ électeurs choisis au hasard (on assimile ce choix à des tirages avec remise) ; $530$ déclarent vouloir voter « oui ». On note $p$ la proportion (inconnue) d’électeurs favorables au « oui » dans la population, et $F$ la fréquence de « oui » dans un échantillon de $1\,000$ électeurs.

  **Partie A. Avec l’inégalité de concentration**

  1. Justifier que $E(F) = p$ et $V(F) = \dfrac{p(1 - p)}{1\,000}$, puis que $V(F) \leq \dfrac{1}{4\,000}$.
  2. Déterminer un réel $\delta$ tel que $P\big(|F - p| \geq \delta\big) \leq 0,05$ quelle que soit la valeur de $p$. On arrondira $\delta$ au millième par excès.
  3. En déduire un intervalle, construit à partir de la fréquence observée $0,53$, qui contient $p$ « avec une confiance d’au moins $95$ % ». Peut-on affirmer que le « oui » est majoritaire ?

  **Partie B. Avec la loi binomiale**

  On fait l’hypothèse $p = 0,5$ (les deux camps sont à égalité), et l’on note $X$ le nombre de « oui » parmi les $1\,000$ personnes interrogées.

  4. Quelle est la loi de $X$ ? La calculatrice donne $P(X \leq 468) \approx 0,0231$, $P(X \leq 469) \approx 0,0268$, $P(X \leq 530) \approx 0,9732$ et $P(X \leq 531) \approx 0,9769$. Déterminer l’intervalle de fluctuation de $X$ au seuil de $95$ %.
  5. Le résultat du sondage permet-il de rejeter l’hypothèse $p = 0,5$ ?
  6. Comparer la demi-largeur de l’intervalle de fluctuation de la fréquence (partie B) avec la valeur de $\delta$ trouvée dans la partie A. Commenter.
  7. Combien faudrait-il interroger de personnes pour que l’inégalité de concentration garantisse $\delta = 0,02$, avec une probabilité d’au moins $0,95$ ?

indices:
  - |
    $F$ est la moyenne d’un échantillon de taille $1\,000$ d’une loi de Bernoulli de paramètre $p$. On a $p(1 - p) \leq \dfrac{1}{4}$. Question 2 : il suffit que $\dfrac{1}{4\,000\,\delta^2} \leq 0,05$.
  - |
    Question 3 : $|F - p| < \delta$ équivaut à $F - \delta < p < F + \delta$. Question 4 : $a$ est le plus petit entier tel que $P(X \leq a) > 0,025$, $b$ le plus petit tel que $P(X \leq b) \geq 0,975$. Question 6 : l’intervalle de la fréquence est $\interff{\frac{a}{1000}}{\frac{b}{1000}}$.

correction: |
  > **1. Démarche.** $F$ est la moyenne de $1\,000$ variables de Bernoulli indépendantes de paramètre $p$ ; puis on majore $p(1 - p)$.

  **Étape 1 : échantillon.** On note $X_i = 1$ si la $i$-ème personne répond « oui », et $0$ sinon. Les $X_i$ sont indépendantes, de loi de Bernoulli de paramètre $p$, et $F$ est leur moyenne. Donc $E(F) = p$ et $V(F) = \dfrac{p(1 - p)}{1\,000}$.

  **Étape 2 : majoration de $p(1 - p)$.** $\dfrac{1}{4} - p(1 - p) = \left(p - \dfrac{1}{2}\right)^2 \geq 0$, donc $p(1 - p) \leq \dfrac{1}{4}$.

  **Conclusion.** $V(F) \leq \dfrac{1}{4} \times \dfrac{1}{1\,000} = \dfrac{1}{4\,000}$.

  > **2. Démarche.** Inégalité de concentration avec la majoration de la variance, puis on résout « majorant $\leq 0{,}05$ ».

  **Étape 1 : inégalité.**

  $$
  P\big(|F - p| \geq \delta\big) \leq \frac{V(F)}{\delta^2} \leq \frac{1}{4\,000\,\delta^2}.
  $$

  **Étape 2 : condition suffisante.**

  $$
  \begin{aligned}
  \frac{1}{4\,000\,\delta^2} \leq 0{,}05 &\iff \delta^2 \geq \frac{1}{200} \\
  &\iff \delta \geq \frac{1}{\sqrt{200}}.
  \end{aligned}
  $$

  Or $\dfrac{1}{\sqrt{200}} \approx 0{,}0707$.

  **Conclusion.** En arrondissant par excès, on prend $\delta = 0{,}071$.

  > **3. Démarche.** On renverse l’inégalité $|F - p| < \delta$ pour encadrer $p$.

  **Étape 1 : encadrement de $p$.** Avec une probabilité d’au moins $0{,}95$, $|F - p| < 0{,}071$, c’est-à-dire $F - 0{,}071 < p < F + 0{,}071$.

  **Étape 2 : application.** Avec la fréquence observée $0{,}53$ : $0{,}53 - 0{,}071 = 0{,}459$ et $0{,}53 + 0{,}071 = 0{,}601$.

  **Conclusion.** L’intervalle est $\interoo{0{,}459}{0{,}601}$. Il contient des valeurs inférieures à $0{,}5$ : on ne peut pas affirmer que le « oui » est majoritaire.

  > **4. Démarche.** Schéma de Bernoulli sous l’hypothèse, puis lecture des valeurs.

  **Étape 1 : loi.** On répète $1\,000$ fois, de façon identique et indépendante, une épreuve de Bernoulli de succès « répondre oui », de probabilité $0{,}5$ : $X$ suit la loi $\mathcal{B}(1\,000\,;\,0{,}5)$.

  **Étape 2 : bornes.**

  - $P(X \leq 468) \approx 0{,}0231 \leq 0{,}025$ et $P(X \leq 469) \approx 0{,}0268 > 0{,}025$, donc $a = 469$.
  - $P(X \leq 530) \approx 0{,}9732 < 0{,}975$ et $P(X \leq 531) \approx 0{,}9769 \geq 0{,}975$, donc $b = 531$.

  **Conclusion.** L’intervalle de fluctuation au seuil de $95$ % est $\interff{469}{531}$.

  > **5. Démarche.** On compare la valeur observée à l’intervalle.

  On a observé $530$ « oui », et $530$ appartient à $\interff{469}{531}$.

  **Conclusion.** On ne rejette pas l’hypothèse $p = 0{,}5$ : le résultat du sondage est compatible avec une égalité parfaite des deux camps.

  > **6. Démarche.** On ramène l’intervalle de $X$ à un intervalle de la fréquence en divisant par $1\,000$.

  **Étape 1 : intervalle pour la fréquence.** On divise par $1\,000$ : $\interff{0{,}469}{0{,}531}$. Sa demi-largeur est $\dfrac{0{,}531 - 0{,}469}{2} = 0{,}031$.

  **Étape 2 : comparaison.** $\dfrac{0{,}071}{0{,}031} \approx 2{,}3$.

  **Conclusion.** L’intervalle obtenu avec la loi binomiale est environ $2{,}3$ fois plus étroit. L’inégalité de Bienaymé-Tchebychev, valable pour toutes les lois, est beaucoup plus prudente.

  > **7. Démarche.** On résout $\dfrac{1}{4n\,\delta^2} \leq 0{,}05$ avec $\delta = 0{,}02$.

  Avec $\delta = 0{,}02$ et $\delta^2 = 0{,}0004$ :

  $$
  \begin{aligned}
  & \frac{1}{4n \times 0{,}0004} \leq 0{,}05 \\
  \iff\ & n \geq \frac{1}{4 \times 0{,}0004 \times 0{,}05} \\
  \iff\ & n \geq 12\,500.
  \end{aligned}
  $$

  **Conclusion.** Il faudrait interroger $12\,500$ personnes.

  **À retenir.** L’inégalité de concentration permet d’estimer une proportion inconnue avec une garantie, en majorant $p(1 - p)$ par $\dfrac{1}{4}$, mais sa marge est large. Quand on teste une valeur précise de $p$, la loi binomiale donne un intervalle plus étroit.
---
