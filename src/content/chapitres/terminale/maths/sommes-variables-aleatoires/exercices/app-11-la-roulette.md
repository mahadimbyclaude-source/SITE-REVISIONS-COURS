---
titre: Peut-on gagner à la roulette ?
type: application
notion: Concentration et loi des grands nombres
difficulte: Moyen
ordre: 11

enonce: |
  Une roulette comporte $37$ cases : $18$ rouges, $18$ noires et le zéro, vert. Un joueur mise $1$ € sur « rouge » à chaque partie : il gagne $1$ € si la bille tombe sur une case rouge, et perd sa mise sinon. Les parties sont indépendantes. On note $X$ le gain algébrique du joueur lors d’une partie.

  1. Déterminer la loi de $X$, puis montrer que $E(X) = -\dfrac{1}{37}$ et $V(X) = \dfrac{1\,368}{1\,369}$.
  2. Le joueur joue $n$ parties. On note $S_n$ son gain total. Calculer $E(S_n)$ et $V(S_n)$.
  3. Le joueur est gagnant après $n$ parties si $S_n \geq 0$. Justifier que, si $S_n \geq 0$, alors $\big|S_n - E(S_n)\big| \geq \dfrac{n}{37}$.
  4. En déduire que $P(S_n \geq 0) \leq \dfrac{1\,368}{n}$.
  5. Majorer la probabilité qu’un joueur soit gagnant après $100\,000$ parties. Interpréter du point de vue du casino, qui joue des millions de parties.

indices:
  - |
    $P(X = 1) = \dfrac{18}{37}$ et $P(X = -1) = \dfrac{19}{37}$. Comme $X^2 = 1$ toujours, $E\left(X^2\right) = 1$. Les $n$ gains forment un échantillon de la loi de $X$.
  - |
    Question 3 : $S_n - E(S_n) = S_n + \dfrac{n}{37}$. Question 4 : un événement inclus dans un autre a une probabilité plus petite ; applique ensuite l’inégalité de Bienaymé-Tchebychev avec $\delta = \dfrac{n}{37}$.

correction: |
  > **1. Démarche.** On décrit la loi, puis espérance et König-Huygens.

  **Étape 1 : loi de $X$.** Il y a $18$ cases rouges sur $37$, et $37 - 18 = 19$ autres cases :

  | $x$ | $1$ | $-1$ |
  | --- | --- | --- |
  | $P(X = x)$ | $\dfrac{18}{37}$ | $\dfrac{19}{37}$ |

  **Étape 2 : espérance.**

  $$
  E(X) = 1 \times \frac{18}{37} - 1 \times \frac{19}{37} = -\frac{1}{37}.
  $$

  **Étape 3 : variance.** $X$ vaut $1$ ou $-1$, donc $X^2 = 1$ et $E\left(X^2\right) = 1$ :

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - E(X)^2 \\
  &= 1 - \frac{1}{37^2} \\
  &= 1 - \frac{1}{1\,369} \\
  &= \frac{1\,368}{1\,369}.
  \end{aligned}
  $$

  > **2. Démarche.** $S_n$ est la somme d’un échantillon de taille $n$ de la loi de $X$.

  Le gain total est la somme des gains des $n$ parties, qui sont indépendants et de même loi que $X$ :

  $$
  \begin{aligned}
  E(S_n) &= nE(X) = -\frac{n}{37} \\
  V(S_n) &= nV(X) = \frac{1\,368\,n}{1\,369}
  \end{aligned}
  $$

  > **3. Démarche.** On écrit l’écart à l’espérance et on utilise $S_n \geq 0$.

  **Étape 1 : écart à l’espérance.** $S_n - E(S_n) = S_n + \dfrac{n}{37}$.

  **Étape 2 : cas $S_n \geq 0$.** Alors $S_n + \dfrac{n}{37} \geq \dfrac{n}{37} > 0$. Ce nombre est positif, donc égal à sa valeur absolue.

  **Conclusion.** Si $S_n \geq 0$, alors $\big|S_n - E(S_n)\big| \geq \dfrac{n}{37}$.

  > **4. Démarche.** L’événement $\{S_n \geq 0\}$ est inclus dans $\left\{\big|S_n - E(S_n)\big| \geq \dfrac{n}{37}\right\}$ ; on majore la probabilité de ce dernier avec Bienaymé-Tchebychev.

  **Étape 1 : inclusion.** D’après la question 3, l’événement $\{S_n \geq 0\}$ est inclus dans $\left\{\big|S_n - E(S_n)\big| \geq \dfrac{n}{37}\right\}$. Sa probabilité est donc plus petite.

  **Étape 2 : Bienaymé-Tchebychev avec $\delta = \dfrac{n}{37}$.**

  $$
  \begin{aligned}
  P(S_n \geq 0) &\leq \frac{V(S_n)}{\left(\frac{n}{37}\right)^2} \\
  &\leq \frac{1\,368\,n}{1\,369} \times \frac{1\,369}{n^2} \\
  &\leq \frac{1\,368}{n}.
  \end{aligned}
  $$

  On a utilisé $37^2 = 1\,369$.

  > **5. Démarche.** On remplace $n$ par $100\,000$.

  **Étape 1 : majoration.** Avec $n = 100\,000$ :

  $$
  P(S_{100\,000} \geq 0) \leq \frac{1\,368}{100\,000} \approx 0{,}014.
  $$

  **Étape 2 : perte moyenne du joueur.** $\dfrac{100\,000}{37} \approx 2\,700$ €.

  **Conclusion.** Un joueur a moins de $1{,}4$ % de chances d’être gagnant après $100\,000$ parties. Le casino joue des millions de parties : il gagne presque à coup sûr environ $\dfrac{1}{37}$ € par euro misé. C’est la loi des grands nombres qui assure ses revenus.

  **À retenir.** Une espérance de gain négative, même petite, conduit presque sûrement à une perte sur un grand nombre de parties : la moyenne des gains se concentre autour de l’espérance. L’inégalité de Bienaymé-Tchebychev permet de le quantifier.
---
