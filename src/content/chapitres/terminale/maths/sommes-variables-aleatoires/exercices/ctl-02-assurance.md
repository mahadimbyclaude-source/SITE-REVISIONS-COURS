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

  **Étape 1 : espérance.**

  $$
  \begin{aligned}
  E(X) &= 0 \times 0{,}90 + 1\,000 \times 0{,}08 + 10\,000 \times 0{,}02 \\
  &= 80 + 200 \\
  &= 280.
  \end{aligned}
  $$

  **Étape 2 : espérance du carré.**

  $$
  \begin{aligned}
  E\left(X^2\right) &= 1\,000^2 \times 0{,}08 + 10\,000^2 \times 0{,}02 \\
  &= 80\,000 + 2\,000\,000 \\
  &= 2\,080\,000.
  \end{aligned}
  $$

  **Étape 3 : variance et écart-type.**

  $$
  \begin{aligned}
  V(X) &= 2\,080\,000 - 280^2 \\
  &= 2\,001\,600 \\
  \sigma(X) &= \sqrt{2\,001\,600} \approx 1\,415
  \end{aligned}
  $$

  **Conclusion.** Le coût moyen est $280$ € par client et par an, avec un écart-type d’environ $1\,415$ €.

  > **2. Démarche.** On compare la cotisation aux coûts possibles.

  **Étape 1 : dispersion.** Avec un seul client, le coût réel est $0$, $1\,000$ ou $10\,000$ €. L’écart-type ($1\,415$ €) est cinq fois plus grand que l’espérance ($280$ €).

  **Conclusion.** Avec une probabilité de $0{,}02$, la compagnie devrait payer $10\,000$ € après avoir reçu seulement quelques centaines d’euros : c’est très risqué.

  > **3. Démarche.** Somme d’un échantillon de taille $n$.

  $S$ est la somme de $n = 10\,000$ variables indépendantes de même loi que $X$ :

  $$
  \begin{aligned}
  E(S) &= 10\,000 \times 280 \\
  &= 2\,800\,000 \\
  V(S) &= 10\,000 \times 2\,001\,600 \\
  \sigma(S) &= \sqrt{10\,000} \times \sigma(X) \\
  &= 100\,\sigma(X) \approx 141\,478
  \end{aligned}
  $$

  **Conclusion.** Le coût total moyen est $2\,800\,000$ €, avec un écart-type d’environ $141\,478$ €.

  > **4. Démarche.** On se ramène à un écart à l’espérance, puis Bienaymé-Tchebychev avec $\delta = nc - E(S) > 0$ (car $c > E(X)$).

  **Étape 1 : écart positif.** $c > E(X)$, donc $nc > nE(X) = E(S)$ : on peut poser $\delta = nc - E(S) > 0$.

  **Étape 2 : inclusion.** Si $S \geq nc$, alors $S - E(S) \geq \delta > 0$, donc $\big|S - E(S)\big| \geq \delta$. L’événement $\{S \geq nc\}$ est inclus dans $\big\{|S - E(S)| \geq \delta\big\}$.

  **Étape 3 : Bienaymé-Tchebychev.**

  $$
  \begin{aligned}
  P(S \geq nc) &\leq P\big(|S - E(S)| \geq \delta\big) \\
  &\leq \frac{V(S)}{\delta^2} \\
  &\leq \frac{V(S)}{\big(nc - E(S)\big)^2}.
  \end{aligned}
  $$

  > **5. Démarche.** On choisit $c$ pour que le majorant soit au plus $0{,}01$.

  **Étape 1 : condition suffisante.** Il suffit que le majorant ne dépasse pas $0{,}01$. Comme $nc - E(S) > 0$ :

  $$
  \begin{aligned}
  & \frac{V(S)}{\big(nc - E(S)\big)^2} \leq 0{,}01 \\
  \iff\ & \big(nc - E(S)\big)^2 \geq 100\,V(S) \\
  \iff\ & nc - E(S) \geq 10\,\sigma(S) \\
  \iff\ & c \geq \frac{E(S) + 10\,\sigma(S)}{n}.
  \end{aligned}
  $$

  **Étape 2 : application.** $10\,\sigma(S) \approx 1\,414\,779$ :

  $$
  c \geq \frac{2\,800\,000 + 1\,414\,779}{10\,000} \approx 421{,}478.
  $$

  **Conclusion.** Une cotisation de $421{,}48$ € garantit un risque inférieur ou égal à $1$ %.

  > **6. Démarche.** Même calcul : $\dfrac{E(S)}{n} = E(X)$ et $\dfrac{\sigma(S)}{n} = \dfrac{\sigma(X)}{\sqrt{n}}$.

  **Étape 1 : formule générale.** $\dfrac{E(S)}{n} = E(X)$ et $\dfrac{\sigma(S)}{n} = \dfrac{\sqrt{n}\,\sigma(X)}{n} = \dfrac{\sigma(X)}{\sqrt{n}}$. La condition devient :

  $$
  c \geq E(X) + \frac{10\,\sigma(X)}{\sqrt{n}}.
  $$

  **Étape 2 : application.** Avec $n = 1\,000\,000$, $\sqrt{n} = 1\,000$ :

  $$
  c \geq 280 + \frac{14\,148}{1\,000} \approx 294{,}15.
  $$

  **Conclusion.** Une cotisation de $294{,}15$ € suffit. Plus il y a de clients, plus la cotisation nécessaire se rapproche du coût moyen de $280$ € : c’est la **mutualisation des risques**. Le coût moyen par client se concentre autour de son espérance (loi des grands nombres), ce qui rend le risque de l’assureur faible.

  **À retenir.** Pour une somme de $n$ variables indépendantes, l’espérance est multipliée par $n$ mais l’écart-type seulement par $\sqrt{n}$ : le risque relatif diminue quand $n$ augmente. L’inégalité de Bienaymé-Tchebychev permet de chiffrer une marge de sécurité.
---
