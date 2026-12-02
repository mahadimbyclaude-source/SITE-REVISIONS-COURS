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

  $E(F) = p$ et $V(F) = \dfrac{p(1 - p)}{1\,000}$. Comme $p(1 - p) = \dfrac{1}{4} - \left(p - \dfrac{1}{2}\right)^2 \leq \dfrac{1}{4}$, on obtient $V(F) \leq \dfrac{1}{4\,000}$.

  > **2. Démarche.** Inégalité de concentration avec la majoration de la variance, puis on résout « majorant $\leq 0,05$ ».

  $P\big(|F - p| \geq \delta\big) \leq \dfrac{V(F)}{\delta^2} \leq \dfrac{1}{4\,000\,\delta^2}$. Il suffit que $\delta^2 \geq \dfrac{1}{200}$, soit $\delta \geq 0,0707\ldots$ : on prend $\delta = 0,071$.

  > **3. Démarche.** On renverse l’inégalité $|F - p| < \delta$ pour encadrer $p$.

  Avec une probabilité d’au moins $0,95$, $|F - p| < 0,071$, c’est-à-dire $F - 0,071 < p < F + 0,071$. Avec $F = 0,53$ : $p \in \interoo{0,459}{0,601}$. Cet intervalle contient des valeurs inférieures à $0,5$ : on ne peut pas affirmer que le « oui » est majoritaire.

  > **4. Démarche.** Schéma de Bernoulli sous l’hypothèse, puis lecture des valeurs.

  $X$ suit $\mathcal{B}(1\,000\,;\,0,5)$. $P(X \leq 468) \leq 0,025 < P(X \leq 469)$, donc $a = 469$ ; $P(X \leq 530) < 0,975 \leq P(X \leq 531)$, donc $b = 531$. L’intervalle de fluctuation est $\interff{469}{531}$.

  > **5. Démarche.** On compare la valeur observée à l’intervalle.

  $530 \in \interff{469}{531}$ : on ne rejette pas l’hypothèse $p = 0,5$. Le résultat est compatible avec une égalité parfaite des deux camps.

  > **6. Démarche.** On ramène l’intervalle de $X$ à un intervalle de la fréquence en divisant par $1\,000$.

  L’intervalle de fluctuation de la fréquence est $\interff{0,469}{0,531}$, de demi-largeur $0,031$, soit environ $2,3$ fois moins que $\delta = 0,071$. L’inégalité de Bienaymé-Tchebychev, valable pour toutes les lois, est beaucoup plus prudente que le calcul fait avec la loi binomiale.

  > **7. Démarche.** On résout $\dfrac{1}{4n\,\delta^2} \leq 0,05$ avec $\delta = 0,02$.

  $n \geq \dfrac{1}{4 \times 0,0004 \times 0,05} = 12\,500$ personnes.

  **À retenir.** L’inégalité de concentration permet d’estimer une proportion inconnue avec une garantie, en majorant $p(1 - p)$ par $\dfrac{1}{4}$, mais sa marge est large. Quand on teste une valeur précise de $p$, la loi binomiale donne un intervalle plus étroit.
---
