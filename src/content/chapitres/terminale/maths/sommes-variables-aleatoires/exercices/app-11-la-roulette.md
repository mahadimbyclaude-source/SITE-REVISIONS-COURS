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

  $X$ vaut $1$ avec la probabilité $\dfrac{18}{37}$ et $-1$ avec la probabilité $\dfrac{19}{37}$. Donc $E(X) = \dfrac{18 - 19}{37} = -\dfrac{1}{37}$. Comme $X^2 = 1$, $E\left(X^2\right) = 1$ et $V(X) = 1 - \dfrac{1}{1\,369} = \dfrac{1\,368}{1\,369}$.

  > **2. Démarche.** $S_n$ est la somme d’un échantillon de taille $n$ de la loi de $X$.

  $E(S_n) = -\dfrac{n}{37}$ et $V(S_n) = \dfrac{1\,368\,n}{1\,369}$.

  > **3. Démarche.** On écrit l’écart à l’espérance et on utilise $S_n \geq 0$.

  $S_n - E(S_n) = S_n + \dfrac{n}{37}$. Si $S_n \geq 0$, alors $S_n + \dfrac{n}{37} \geq \dfrac{n}{37} > 0$, donc $\big|S_n - E(S_n)\big| \geq \dfrac{n}{37}$.

  > **4. Démarche.** L’événement $\{S_n \geq 0\}$ est inclus dans $\left\{\big|S_n - E(S_n)\big| \geq \dfrac{n}{37}\right\}$ ; on majore la probabilité de ce dernier avec Bienaymé-Tchebychev.

  $$
  P(S_n \geq 0) \leq P\left(\big|S_n - E(S_n)\big| \geq \frac{n}{37}\right) \leq \frac{V(S_n)}{\left(\frac{n}{37}\right)^2} = \frac{1\,368\,n}{1\,369} \times \frac{1\,369}{n^2} = \frac{1\,368}{n}.
  $$

  > **5. Démarche.** On remplace $n$ par $100\,000$.

  $P(S_{100\,000} \geq 0) \leq \dfrac{1\,368}{100\,000} \approx 0,014$ : un joueur a moins de $1,4$ % de chances d’être gagnant après $100\,000$ parties, et il a perdu en moyenne $\dfrac{100\,000}{37} \approx 2\,700$ €. Le casino, qui joue des millions de parties, gagne presque à coup sûr environ $\dfrac{1}{37}$ € par euro misé : c’est la loi des grands nombres qui assure ses revenus.

  **À retenir.** Une espérance de gain négative, même petite, conduit presque sûrement à une perte sur un grand nombre de parties : la moyenne des gains se concentre autour de l’espérance. L’inégalité de Bienaymé-Tchebychev permet de le quantifier.
---
