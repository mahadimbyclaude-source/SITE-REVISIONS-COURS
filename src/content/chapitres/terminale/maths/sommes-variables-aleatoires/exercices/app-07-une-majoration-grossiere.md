---
titre: Une majoration parfois grossière
type: application
notion: Inégalité de Bienaymé-Tchebychev
difficulte: Moyen
ordre: 7

enonce: |
  On lance $100$ fois une pièce équilibrée, et l’on note $X$ le nombre de « pile ».

  1. Donner la loi de $X$, son espérance et sa variance.
  2. À l’aide de l’inégalité de Bienaymé-Tchebychev, majorer $P\big(|X - 50| \geq 10\big)$.
  3. La calculatrice donne $P(X \leq 40) \approx 0,0284$. En utilisant la symétrie de la loi de $X$, calculer la valeur exacte (approchée) de $P\big(|X - 50| \geq 10\big)$, et la comparer à la majoration.
  4. Reprendre les questions 2 et 3 avec un écart de $15$, sachant que $P(X \leq 35) \approx 0,0018$.
  5. Pour quelle valeur de $\delta$ l’inégalité de Bienaymé-Tchebychev donne-t-elle un majorant égal à $1$ ? Que vaut alors la probabilité ? Conclure sur l’intérêt de l’inégalité.

indices:
  - |
    $X$ suit $\mathcal{B}(100\,;\,0,5)$ : $E(X) = 50$, $V(X) = 25$. $|X - 50| \geq 10$ signifie $X \leq 40$ ou $X \geq 60$.
  - |
    Pour $p = 0,5$, la loi est symétrique : $P(X \geq 60) = P(X \leq 40)$. Pour la question 5, $\dfrac{25}{\delta^2} = 1$.

correction: |
  > **1. Démarche.** Schéma de Bernoulli, puis formules.

  **Étape 1 : loi.** Un lancer est une épreuve de Bernoulli de succès « pile », de probabilité $0{,}5$. On la répète $100$ fois de façon identique et indépendante : $X$ suit la loi $\mathcal{B}(100\,;\,0{,}5)$.

  **Étape 2 : espérance et variance.**

  $$
  \begin{aligned}
  E(X) &= 100 \times 0{,}5 = 50 \\
  V(X) &= 100 \times 0{,}5 \times 0{,}5 = 25
  \end{aligned}
  $$

  > **2. Démarche.** Inégalité avec $\delta = 10$.

  Avec $\mu = 50$, $V(X) = 25$ et $\delta = 10$ :

  $$
  P\big(|X - 50| \geq 10\big) \leq \frac{25}{10^2} = 0{,}25.
  $$

  > **3. Démarche.** On décompose l’événement en deux parties disjointes, puis on utilise la symétrie $P(X = k) = P(X = 100 - k)$.

  **Étape 1 : décomposition.** $|X - 50| \geq 10$ signifie $X \leq 40$ ou $X \geq 60$. Ces deux événements sont incompatibles.

  **Étape 2 : symétrie.** Comme $p = 0{,}5$, $P(X = k) = P(X = 100 - k)$, donc $P(X \geq 60) = P(X \leq 40)$ :

  $$
  P\big(|X - 50| \geq 10\big) = 2P(X \leq 40) \approx 2 \times 0{,}0284 \approx 0{,}057.
  $$

  **Conclusion.** La majoration $0{,}25$ est vraie, mais elle est environ $4$ fois plus grande que la probabilité réelle.

  > **4. Démarche.** Même méthode avec $\delta = 15$.

  **Étape 1 : majoration.** Avec $\delta = 15$ :

  $$
  \begin{aligned}
  P\big(|X - 50| \geq 15\big) \leq \frac{25}{15^2} &= \frac{25}{225} \\
  &= \frac{1}{9} \approx 0{,}111.
  \end{aligned}
  $$

  **Étape 2 : probabilité réelle.** $|X - 50| \geq 15$ signifie $X \leq 35$ ou $X \geq 65$, et par symétrie :

  $$
  P\big(|X - 50| \geq 15\big) = 2P(X \leq 35) \approx 0{,}0035.
  $$

  **Conclusion.** Le majorant est cette fois environ $30$ fois plus grand que la probabilité réelle.

  > **5. Démarche.** On résout $\dfrac{V}{\delta^2} = 1$.

  **Étape 1 : valeur de $\delta$.**

  $$
  \begin{aligned}
  & \frac{25}{\delta^2} = 1 \\
  \iff\ & \delta^2 = 25 \\
  \iff\ & \delta = 5 \qquad (\text{car } \delta > 0).
  \end{aligned}
  $$

  C’est exactement un écart-type.

  **Étape 2 : interprétation.** L’inégalité donne $P\big(|X - 50| \geq 5\big) \leq 1$, ce qui est toujours vrai et n’apprend rien. En réalité, cette probabilité est environ $0{,}37$.

  **Conclusion.** L’inégalité est valable pour **toutes** les lois : c’est son intérêt théorique, elle sert à démontrer la loi des grands nombres. Mais ses majorations sont souvent grossières : quand on connaît la loi, un calcul direct est bien plus précis.

  **À retenir.** L’inégalité de Bienaymé-Tchebychev fournit une majoration universelle, mais pas une valeur approchée : la vraie probabilité peut être beaucoup plus petite. Elle n’apporte d’information que pour $\delta$ supérieur à l’écart-type.
---
