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

  $X$ suit $\mathcal{B}(100\,;\,0,5)$, avec $E(X) = 50$ et $V(X) = 100 \times 0,5 \times 0,5 = 25$.

  > **2. Démarche.** Inégalité avec $\delta = 10$.

  $P\big(|X - 50| \geq 10\big) \leq \dfrac{25}{100} = 0,25$.

  > **3. Démarche.** On décompose l’événement en deux parties disjointes, puis on utilise la symétrie $P(X = k) = P(X = 100 - k)$.

  $P\big(|X - 50| \geq 10\big) = P(X \leq 40) + P(X \geq 60) = 2P(X \leq 40) \approx 0,057$.

  La majoration ($0,25$) est vraie, mais environ $4$ fois plus grande que la valeur réelle.

  > **4. Démarche.** Même méthode avec $\delta = 15$.

  Majoration : $\dfrac{25}{225} \approx 0,111$. Valeur : $2P(X \leq 35) \approx 0,0035$, soit environ $30$ fois moins que le majorant.

  > **5. Démarche.** On résout $\dfrac{V}{\delta^2} = 1$.

  $\delta^2 = 25$, soit $\delta = 5$ (un écart-type). L’inégalité donne alors $P\big(|X - 50| \geq 5\big) \leq 1$, ce qui ne dit rien. (En réalité, cette probabilité vaut environ $0,37$.)

  L’inégalité de Bienaymé-Tchebychev est valable pour **toutes** les lois, d’où son intérêt théorique (elle sert à démontrer la loi des grands nombres), mais elle donne des majorations souvent grossières. Quand on connaît la loi, un calcul direct est bien plus précis.

  **À retenir.** L’inégalité de Bienaymé-Tchebychev fournit une majoration universelle, mais pas une valeur approchée : la vraie probabilité peut être beaucoup plus petite. Elle n’apporte d’information que pour $\delta$ supérieur à l’écart-type.
---
