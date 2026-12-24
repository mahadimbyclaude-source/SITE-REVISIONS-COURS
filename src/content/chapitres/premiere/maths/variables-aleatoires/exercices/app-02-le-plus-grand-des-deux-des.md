---
titre: Le plus grand des deux dés
type: application
notion: Variable aléatoire et notations
difficulte: Moyen
ordre: 2

enonce: |
  On lance deux dés équilibrés à six faces, un rouge et un vert. Une issue est un couple $(r\,;\,v)$, où $r$ est le résultat du dé rouge et $v$ celui du dé vert. On note $X$ le plus grand des deux résultats (si les deux dés donnent le même résultat, $X$ vaut ce résultat).

  1. Combien l’univers compte-t-il d’issues ? Donner $X(2\,;\,5)$ et $X(4\,;\,4)$.
  2. Écrire l’ensemble des issues qui réalisent $\{X = 2\}$, puis celles qui réalisent $\{X \leq 2\}$. Calculer $P(X = 2)$ et $P(X \leq 2)$.
  3. Traduire avec $X$ l’événement « les deux dés donnent au plus $3$ ». Calculer sa probabilité.
  4. Pour un entier $k$ compris entre $1$ et $6$, montrer que $P(X \leq k) = \dfrac{k^2}{36}$.
  5. En déduire que $P(X = k) = \dfrac{2k - 1}{36}$, puis calculer la probabilité qu’au moins un des dés donne $6$.

indices:
  - |
    Les $36$ couples sont équiprobables. $\{X \leq k\}$ signifie que **les deux** dés donnent au plus $k$.
  - |
    Il y a $k$ résultats possibles pour chaque dé quand les deux sont au plus égaux à $k$. Puis $\{X \leq k\}$ est formé de $\{X \leq k - 1\}$ et de $\{X = k\}$, qui sont incompatibles.

correction: |
  > **1. Démarche.** On compte les couples (principe multiplicatif), puis on applique la définition de $X$ à chaque issue.

  **Étape 1 : nombre d’issues.** Il y a $6$ résultats possibles pour le dé rouge et, pour chacun d’eux, $6$ résultats possibles pour le dé vert. L’univers compte donc $6 \times 6 = 36$ issues, toutes équiprobables car les dés sont équilibrés.

  **Étape 2 : valeurs de $X$.** Le plus grand des nombres $2$ et $5$ est $5$, donc $X(2\,;\,5) = 5$. Les deux nombres $4$ et $4$ sont égaux, donc $X(4\,;\,4) = 4$.

  > **2. Démarche.** On liste les couples dont le plus grand élément vaut $2$, puis ceux dont le plus grand élément vaut au plus $2$.

  **Étape 1 : l’événement $\{X = 2\}$.** Le plus grand des deux résultats vaut $2$ : au moins un des dés donne $2$, et aucun ne donne plus. On obtient

  $$
  \begin{aligned}
  \{X &= 2\} \\
  &= \{(1\,;\,2)\,;\,(2\,;\,1)\,;\,(2\,;\,2)\}.
  \end{aligned}
  $$

  Il y a $3$ issues favorables sur $36$, donc $P(X = 2) = \dfrac{3}{36} = \dfrac{1}{12}$.

  **Étape 2 : l’événement $\{X \leq 2\}$.** Aucun des dés ne dépasse $2$. On ajoute à la liste précédente l’issue $(1\,;\,1)$, pour laquelle $X = 1$ :

  $$
  \begin{aligned}
  \{X &\leq 2\} \\
  &= \{(1\,;\,1)\,;\,(1\,;\,2)\,;\,(2\,;\,1)\,;\,(2\,;\,2)\}.
  \end{aligned}
  $$

  Il y a $4$ issues favorables sur $36$, donc $P(X \leq 2) = \dfrac{4}{36} = \dfrac{1}{9}$.

  > **3. Démarche.** « Les deux dés donnent au plus $3$ » équivaut à « le plus grand des deux vaut au plus $3$ ».

  **Étape 1 : traduction.** Si les deux dés donnent au plus $3$, leur maximum vaut au plus $3$ ; réciproquement, si le maximum vaut au plus $3$, aucun des deux dés ne dépasse $3$. L’événement s’écrit donc $\{X \leq 3\}$.

  **Étape 2 : comptage.** Chaque dé a $3$ résultats possibles ($1$, $2$ ou $3$). Il y a donc $3 \times 3 = 9$ issues favorables sur $36$ :

  $$
  P(X \leq 3) = \frac{9}{36} = \frac{1}{4}.
  $$

  > **4. Démarche.** On généralise le comptage de la question 3.

  Soit $k$ un entier compris entre $1$ et $6$. L’événement $\{X \leq k\}$ est réalisé quand **les deux** dés donnent un résultat entre $1$ et $k$ :

  - il y a $k$ résultats possibles pour le dé rouge ;
  - pour chacun d’eux, il y a $k$ résultats possibles pour le dé vert.

  Cela fait $k \times k = k^2$ issues favorables sur $36$ issues équiprobables.

  **Conclusion.** Pour tout entier $k$ entre $1$ et $6$, $P(X \leq k) = \dfrac{k^2}{36}$.

  *Vérification :* pour $k = 2$, on retrouve $\dfrac{4}{36}$ ; pour $k = 3$, on retrouve $\dfrac{9}{36}$.

  > **5. Démarche.** L’événement $\{X \leq k\}$ est la réunion des événements incompatibles $\{X \leq k - 1\}$ et $\{X = k\}$ : on obtient $P(X = k)$ par différence.

  **Étape 1 : une différence.** Comme $X$ ne prend que des valeurs entières, $X \leq k$ signifie « $X \leq k - 1$ ou $X = k$ », et ces deux événements sont incompatibles. Donc

  $$
  P(X \leq k) = P(X \leq k - 1) + P(X = k).
  $$

  **Étape 2 : calcul de $P(X = k)$.** On isole $P(X = k)$, puis on utilise la question 4 :

  $$
  \begin{aligned}
  P(X = k) &= P(X \leq k) - P(X \leq k - 1) \\
  &= \frac{k^2}{36} - \frac{(k - 1)^2}{36} \\
  &= \frac{k^2 - \left(k^2 - 2k + 1\right)}{36} \\
  &= \frac{2k - 1}{36}.
  \end{aligned}
  $$

  Pour $k = 1$, la formule reste vraie : $P(X \leq 0) = 0$, ce qui correspond bien à $\dfrac{0^2}{36}$.

  **Étape 3 : au moins un $6$.** Dire qu’au moins un des dés donne $6$, c’est dire que le plus grand des deux résultats vaut $6$. On prend $k = 6$ :

  $$
  P(X = 6) = \frac{2 \times 6 - 1}{36} = \frac{11}{36} \approx 0{,}31.
  $$

  **Conclusion.** La probabilité qu’au moins un des dés donne $6$ est $\dfrac{11}{36}$, soit environ $0{,}31$.

  **À retenir.** Pour un maximum, l’événement $\{X \leq k\}$ est le plus simple à décrire (tous les résultats sont au plus $k$). On en déduit $P(X = k) = P(X \leq k) - P(X \leq k - 1)$ quand $X$ prend des valeurs entières.
---
