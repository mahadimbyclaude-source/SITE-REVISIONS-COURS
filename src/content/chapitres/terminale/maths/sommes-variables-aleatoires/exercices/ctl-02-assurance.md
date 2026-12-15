---
titre: Fixer le prix d’une assurance
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - sommes-variables-aleatoires
ordre: 2

enonce: |
  Une compagnie assure des habitations. Pour un client, le coût annuel $X$ des sinistres (en euros) suit la loi suivante :

  | $x$ | $0$ | $1\,000$ | $10\,000$ |
  | --- | --- | --- | --- |
  | $P(X = x)$ | $0,90$ | $0,08$ | $0,02$ |

  **Partie A. Un client**

  1. Calculer $E(X)$, puis montrer que $V(X) = 2\,001\,600$. En déduire $\sigma(X)$ à l’euro près.
  2. Si la compagnie fait payer à chaque client une cotisation égale à $E(X)$, elle ne gagne rien en moyenne. Pourquoi, avec un seul client, une cotisation de quelques centaines d’euros serait-elle très risquée ?

  **Partie B. Dix mille clients**

  La compagnie a $n = 10\,000$ clients, dont les coûts $X_1$, …, $X_n$ sont indépendants et de même loi que $X$. Le coût total est $S = X_1 + \dots + X_n$. Chaque client paie une cotisation de $c$ euros.

  3. Calculer $E(S)$ et $\sigma(S)$ (à l’euro près).
  4. La compagnie est en difficulté si le coût total dépasse les cotisations encaissées, c’est-à-dire si $S \geq nc$. On suppose $c > E(X)$. Montrer que
     $$
     P(S \geq nc) \leq \frac{V(S)}{\big(nc - E(S)\big)^2}.
     $$
  5. Déterminer une cotisation $c$ (arrondie au centime supérieur) qui garantit que $P(S \geq nc) \leq 0,01$.
  6. Reprendre la question 5 avec $n = 1\,000\,000$ clients. Commenter l’intérêt, pour un assureur, d’avoir beaucoup de clients.

indices:
  - |
    $E\left(X^2\right) = 0,08 \times 1\,000^2 + 0,02 \times 10\,000^2$. Pour la partie B, $E(S) = nE(X)$ et $V(S) = nV(X)$ (indépendance).
  - |
    Question 4 : si $S \geq nc$, alors $S - E(S) \geq nc - E(S) > 0$, donc $|S - E(S)| \geq nc - E(S)$. Question 5 : résous $\dfrac{V(S)}{\big(nc - E(S)\big)^2} \leq 0,01$, c’est-à-dire $nc - E(S) \geq 10\,\sigma(S)$.

correction: |
  > **1. Démarche.** Formules de l’espérance et de König-Huygens.

  $E(X) = 0 + 0,08 \times 1\,000 + 0,02 \times 10\,000 = 280$ €. $E\left(X^2\right) = 80\,000 + 2\,000\,000 = 2\,080\,000$, donc $V(X) = 2\,080\,000 - 280^2 = 2\,001\,600$ et $\sigma(X) \approx 1\,415$ €.

  > **2. Démarche.** On compare la cotisation aux coûts possibles.

  Avec un seul client, le coût réel vaut $0$, $1\,000$ ou $10\,000$ € : il est très dispersé ($\sigma \approx 1\,415$ €, cinq fois l’espérance). Avec $2$ % de risque, la compagnie paierait $10\,000$ € pour une cotisation de quelques centaines d’euros.

  > **3. Démarche.** Somme d’un échantillon de taille $n$.

  $E(S) = 10\,000 \times 280 = 2\,800\,000$ € et $V(S) = 10\,000 \times 2\,001\,600$, donc $\sigma(S) = 100\,\sigma(X) \approx 141\,478$ €.

  > **4. Démarche.** On se ramène à un écart à l’espérance, puis Bienaymé-Tchebychev avec $\delta = nc - E(S) > 0$ (car $c > E(X)$).

  Si $S \geq nc$, alors $S - E(S) \geq nc - E(S) > 0$, donc $\big|S - E(S)\big| \geq nc - E(S)$. L’événement $\{S \geq nc\}$ est inclus dans $\big\{|S - E(S)| \geq nc - E(S)\big\}$, d’où

  $$
  P(S \geq nc) \leq P\big(|S - E(S)| \geq nc - E(S)\big) \leq \frac{V(S)}{\big(nc - E(S)\big)^2}.
  $$

  > **5. Démarche.** On choisit $c$ pour que le majorant soit au plus $0,01$.

  $\dfrac{V(S)}{\big(nc - E(S)\big)^2} \leq 0,01 \iff \big(nc - E(S)\big)^2 \geq 100\,V(S) \iff nc - E(S) \geq 10\,\sigma(S)$. Donc

  $$
  c \geq \frac{E(S) + 10\,\sigma(S)}{n} \approx \frac{2\,800\,000 + 1\,414\,779}{10\,000} \approx 421,48 \text{ euros}.
  $$

  Une cotisation de $421,48$ € garantit un risque inférieur ou égal à $1$ %.

  > **6. Démarche.** Même calcul : $\dfrac{E(S)}{n} = E(X)$ et $\dfrac{\sigma(S)}{n} = \dfrac{\sigma(X)}{\sqrt{n}}$.

  $c \geq E(X) + \dfrac{10\,\sigma(X)}{\sqrt{n}} \approx 280 + \dfrac{14\,148}{1\,000} \approx 294,15$ €.

  Avec beaucoup de clients, la cotisation nécessaire se rapproche du coût moyen $280$ € : c’est la **mutualisation des risques**. Le coût moyen par client se concentre autour de son espérance (loi des grands nombres), ce qui rend le risque de l’assureur faible.

  **À retenir.** Pour une somme de $n$ variables indépendantes, l’espérance est multipliée par $n$ mais l’écart-type seulement par $\sqrt{n}$ : le risque relatif diminue quand $n$ augmente. L’inégalité de Bienaymé-Tchebychev permet de chiffrer une marge de sécurité.
---
