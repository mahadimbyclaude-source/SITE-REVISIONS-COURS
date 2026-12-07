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

  Il y a $6 \times 6 = 36$ issues, toutes équiprobables. $X(2\,;\,5) = 5$ et $X(4\,;\,4) = 4$.

  > **2. Démarche.** On liste les couples dont le plus grand élément vaut $2$, puis ceux dont le plus grand élément vaut au plus $2$.

  $\{X = 2\} = \{(1\,;\,2)\,;\,(2\,;\,1)\,;\,(2\,;\,2)\}$, donc $P(X = 2) = \dfrac{3}{36} = \dfrac{1}{12}$.

  $\{X \leq 2\} = \{(1\,;\,1)\,;\,(1\,;\,2)\,;\,(2\,;\,1)\,;\,(2\,;\,2)\}$, donc $P(X \leq 2) = \dfrac{4}{36} = \dfrac{1}{9}$.

  > **3. Démarche.** « Les deux dés donnent au plus $3$ » équivaut à « le plus grand des deux vaut au plus $3$ ».

  C’est l’événement $\{X \leq 3\}$. Chaque dé a $3$ résultats possibles ($1$, $2$ ou $3$), donc $3 \times 3 = 9$ issues : $P(X \leq 3) = \dfrac{9}{36} = \dfrac{1}{4}$.

  > **4. Démarche.** On généralise le comptage de la question 3.

  $\{X \leq k\}$ est réalisé quand les deux dés donnent un résultat entre $1$ et $k$ : il y a $k$ choix pour le dé rouge et $k$ pour le vert, soit $k^2$ issues sur $36$. Donc $P(X \leq k) = \dfrac{k^2}{36}$. (On retrouve $\dfrac{4}{36}$ pour $k = 2$ et $\dfrac{9}{36}$ pour $k = 3$.)

  > **5. Démarche.** L’événement $\{X \leq k\}$ est la réunion des événements incompatibles $\{X \leq k - 1\}$ et $\{X = k\}$ : on obtient $P(X = k)$ par différence.

  $$
  P(X = k) = P(X \leq k) - P(X \leq k - 1) = \frac{k^2 - (k - 1)^2}{36} = \frac{k^2 - k^2 + 2k - 1}{36} = \frac{2k - 1}{36}.
  $$

  (Pour $k = 1$, la formule reste vraie car $P(X \leq 0) = 0$.) « Au moins un des dés donne $6$ » signifie que le plus grand vaut $6$ : $P(X = 6) = \dfrac{11}{36} \approx 0,31$.

  **À retenir.** Pour un maximum, l’événement $\{X \leq k\}$ est le plus simple à décrire (tous les résultats sont au plus $k$). On en déduit $P(X = k) = P(X \leq k) - P(X \leq k - 1)$ quand $X$ prend des valeurs entières.
---
