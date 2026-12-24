---
titre: Compter avec des variables indicatrices
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - sommes-variables-aleatoires
  - denombrement
  - calcul-integral
ordre: 1
enonce: |
  Soit $A$ un événement. On appelle **indicatrice** de $A$ la variable aléatoire $\mathbf{1}_A$ qui vaut $1$ si $A$ est réalisé et $0$ sinon. Pour compter combien d’événements $A_1, \ldots, A_n$ sont réalisés, on additionne leurs indicatrices : la linéarité de l’espérance donne alors l’espérance du nombre obtenu, **même si les événements ne sont pas indépendants**.

  1. Montrer que $E\left(\mathbf{1}_A\right) = P(A)$ et que $\mathbf{1}_A^2 = \mathbf{1}_A$.

  **Partie A. Les points fixes d’un mélange**

  On mélange un jeu de $n$ cartes numérotées de $1$ à $n$ ($n \geq 2$) : chacun des $n!$ ordres possibles a la même probabilité. Pour $i \in \{1, \ldots, n\}$, on note $X_i$ l’indicatrice de l’événement « la carte $i$ est à la position $i$ », et $X = X_1 + \cdots + X_n$ le nombre de cartes à leur place.

  2. Montrer que $P(X_i = 1) = \dfrac{1}{n}$. En déduire $E(X)$.
  3. Pour $i \neq j$, calculer $P(X_i = 1 \text{ et } X_j = 1)$. Les variables $X_i$ et $X_j$ sont-elles indépendantes ?
  4. En développant $X^2 = (X_1 + \cdots + X_n)^2$, montrer que $E\left(X^2\right) = 2$. En déduire $V(X)$, et comparer avec la valeur que l’on obtiendrait si les $X_i$ étaient indépendantes.
  5. À l’aide de l’inégalité de Bienaymé-Tchebychev, montrer que, quel que soit $n$, la probabilité qu’au moins $6$ cartes soient à leur place est inférieure ou égale à $0{,}04$.

  **Partie B. Les records**

  On relève une température chaque jour pendant $n$ jours. On suppose que les $n$ valeurs sont deux à deux distinctes, et que leurs $n!$ ordres d’apparition sont équiprobables. Le jour $k$ est un **record** si la température de ce jour dépasse celles de tous les jours précédents ; le jour $1$ est toujours un record. On note $R_n$ le nombre de records.

  6. Pour $k \in \{1, \ldots, n\}$, on note $Y_k$ l’indicatrice de l’événement « le jour $k$ est un record ». Montrer que $P(Y_k = 1) = \dfrac{1}{k}$. On pourra compter les ordres dans lesquels la plus grande des $k$ premières valeurs est en position $k$.
  7. En déduire que $E(R_n) = 1 + \dfrac{1}{2} + \cdots + \dfrac{1}{n}$. Vérifier ce résultat pour $n = 3$ en écrivant les $6$ ordres possibles.
  8. En admettant que $\ln(n + 1) \leq 1 + \dfrac{1}{2} + \cdots + \dfrac{1}{n} \leq 1 + \ln n$ (inégalité que l’on peut démontrer avec des intégrales), encadrer le nombre moyen de records de chaleur sur $365$ jours, puis sur $100$ ans de relevés quotidiens. Commenter.
indices:
  - |
    Piste générale : une indicatrice prend les valeurs $0$ et $1$. En A, la carte $i$ est à sa place dans $(n - 1)!$ ordres. Le carré d’une somme fait apparaître les carrés $X_i^2 = X_i$ et les produits $X_iX_j$ avec $i \neq j$ ; or $X_iX_j$ est l’indicatrice de « les cartes $i$ et $j$ sont à leur place ».
  - |
    Plus précis : il y a $n(n - 1)$ couples $(i, j)$ avec $i \neq j$, et $E(X_iX_j) = \dfrac{(n - 2)!}{n!}$. En B, pour que le jour $k$ soit un record, on choisit les $k$ valeurs des $k$ premiers jours, on place la plus grande en dernier et les $k - 1$ autres dans n’importe quel ordre ; les jours suivants sont quelconques.
correction: |
  > **1. Démarche.** On écrit la loi de $\mathbf{1}_A$, et on remarque que $0^2 = 0$ et $1^2 = 1$.

  $\mathbf{1}_A$ prend la valeur $1$ avec la probabilité $P(A)$ et $0$ avec la probabilité $1 - P(A)$, donc $E\left(\mathbf{1}_A\right) = 1 \times P(A) + 0 = P(A)$. Comme $\mathbf{1}_A$ ne prend que les valeurs $0$ et $1$, qui sont égales à leur carré, $\mathbf{1}_A^2 = \mathbf{1}_A$.

  > **2. Démarche.** Équiprobabilité : on compte les ordres où la carte $i$ est à la position $i$. Puis linéarité de l’espérance.

  **Étape 1 : loi de $X_i$.** Les $n!$ ordres des cartes sont équiprobables. Si la carte $i$ est à la position $i$, les $n - 1$ autres cartes occupent les $n - 1$ autres positions dans un ordre quelconque : cela fait $(n - 1)!$ ordres. Donc

  $$
  P(X_i = 1) = \frac{(n - 1)!}{n!} = \frac{1}{n}.
  $$

  **Étape 2 : espérance de $X_i$.** $X_i$ ne prend que les valeurs $0$ et $1$, donc $E(X_i) = P(X_i = 1) = \dfrac{1}{n}$.

  **Étape 3 : linéarité de l’espérance.**

  $$
  \begin{aligned}
  E(X) &= E(X_1) + \cdots + E(X_n) \\
  &= n \times \frac{1}{n} \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** En moyenne, une seule carte est à sa place, quel que soit le nombre de cartes.

  > **3. Démarche.** Même dénombrement avec deux cartes fixées ; on compare au produit des probabilités.

  **Étape 1 : probabilité que les deux cartes soient à leur place.** Les $n - 2$ autres cartes sont alors dans un ordre quelconque :

  $$
  \begin{aligned}
  P(X_i = 1 \text{ et } X_j = 1) &= \frac{(n - 2)!}{n!} \\
  &= \frac{1}{n(n - 1)}.
  \end{aligned}
  $$

  **Étape 2 : comparaison avec le produit.**

  $$
  P(X_i = 1) \times P(X_j = 1) = \frac{1}{n^2} \neq \frac{1}{n(n - 1)}.
  $$

  **Conclusion.** Les variables $X_i$ et $X_j$ ne sont pas indépendantes. Comme $\dfrac{1}{n(n - 1)} > \dfrac{1}{n^2}$, savoir que la carte $i$ est à sa place rend un peu plus probable que la carte $j$ le soit aussi.

  > **4. Démarche.** On développe le carré de la somme, on utilise $X_i^2 = X_i$ et la linéarité de l’espérance, puis $V(X) = E\left(X^2\right) - E(X)^2$.

  **Étape 1 : développer $X^2$.** On utilise $X_i^2 = X_i$, car $X_i$ vaut $0$ ou $1$ :

  $$
  \begin{aligned}
  X^2 &= \sum_{i=1}^{n} X_i^2 + \sum_{i \neq j} X_iX_j \\
  &= X + \sum_{i \neq j} X_iX_j.
  \end{aligned}
  $$

  La seconde somme porte sur les $n(n - 1)$ couples $(i, j)$ avec $i \neq j$.

  **Étape 2 : espérance de $X_iX_j$.** Ce produit vaut $1$ si les cartes $i$ et $j$ sont toutes les deux à leur place, et $0$ sinon. D’après la question 3, $E(X_iX_j) = \dfrac{1}{n(n - 1)}$.

  **Étape 3 : espérance de $X^2$.** Par linéarité :

  $$
  \begin{aligned}
  E\left(X^2\right) &= E(X) + n(n - 1) \times \frac{1}{n(n - 1)} \\
  &= 1 + 1 \\
  &= 2.
  \end{aligned}
  $$

  **Étape 4 : variance.**

  $$
  \begin{aligned}
  V(X) &= E\left(X^2\right) - E(X)^2 \\
  &= 2 - 1 \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** $V(X) = 1$, quel que soit $n$.

  *Attention :* si les $X_i$ étaient indépendantes, on aurait

  $$
  \begin{aligned}
  V(X) &= \sum_{i=1}^{n} V(X_i) \\
  &= n \times \frac{1}{n}\left(1 - \frac{1}{n}\right) \\
  &= 1 - \frac{1}{n}.
  \end{aligned}
  $$

  Cette formule ne s’applique pas ici : il faut calculer $E\left(X^2\right)$ directement.

  > **5. Démarche.** « Au moins $6$ cartes à leur place » entraîne $|X - 1| \geq 5$ ; on applique l’inégalité avec $V(X) = 1$ et $\delta = 5$.

  Si $X \geq 6$, alors $X - E(X) \geq 5$, donc $|X - E(X)| \geq 5$. D’après l’inégalité de Bienaymé-Tchebychev :

  $$
  \begin{aligned}
  P(X \geq 6) &\leq P\big(|X - 1| \geq 5\big) \\
  &\leq \frac{V(X)}{5^2} \\
  &= \frac{1}{25} \\
  &= 0{,}04.
  \end{aligned}
  $$

  Cette majoration ne dépend pas de $n$ : même avec un million de cartes, il est rare que plus de $5$ cartes soient à leur place.

  > **6. Démarche.** On dénombre les ordres où la plus grande des $k$ premières valeurs est en position $k$ : choisir les $k$ premières valeurs, ordonner les $k - 1$ plus petites, puis ordonner les $n - k$ dernières.

  **Étape 1 : compter les ordres favorables.** Le jour $k$ est un record si et seulement si sa valeur est la plus grande des $k$ premières. Comptons ces ordres :

  - on choisit l’ensemble des $k$ valeurs des $k$ premiers jours : $\dbinom{n}{k}$ choix ;
  - la plus grande est placée au jour $k$, les $k - 1$ autres dans un ordre quelconque aux jours $1$ à $k - 1$ : $(k - 1)!$ choix ;
  - les $n - k$ valeurs restantes sont placées aux jours suivants : $(n - k)!$ choix.

  **Étape 2 : probabilité.** Il y a $n!$ ordres possibles, tous équiprobables :

  $$
  \begin{aligned}
  P(Y_k = 1) &= \frac{\binom{n}{k}(k - 1)!\,(n - k)!}{n!} \\
  &= \frac{n!}{k!\,(n - k)!} \times \frac{(k - 1)!\,(n - k)!}{n!} \\
  &= \frac{(k - 1)!}{k!} \\
  &= \frac{1}{k}.
  \end{aligned}
  $$

  (Intuitivement, la plus grande des $k$ premières valeurs a autant de chances d’être à chacune des $k$ positions.)

  **Conclusion.** $P(Y_k = 1) = \dfrac{1}{k}$.

  > **7. Démarche.** $R_n = Y_1 + \cdots + Y_n$ et linéarité de l’espérance ; puis vérification directe.

  $E(R_n) = \displaystyle\sum_{k=1}^{n} E(Y_k) = \sum_{k=1}^{n} \frac{1}{k}$.

  Pour $n = 3$, on note les valeurs $1 < 2 < 3$ et on écrit les $6$ ordres avec leur nombre de records : $123$ ($3$ records), $132$ ($2$), $213$ ($2$), $231$ ($2$), $312$ ($1$), $321$ ($1$). La moyenne vaut $\dfrac{3 + 2 + 2 + 2 + 1 + 1}{6} = \dfrac{11}{6}$, et $1 + \dfrac{1}{2} + \dfrac{1}{3} = \dfrac{11}{6}$.

  > **8. Démarche.** On applique l’encadrement pour $n = 365$ et pour $n = 36\,500$ environ.

  **Étape 1 : application numérique.**

  - Sur $365$ jours : $\ln 366 \leq E(R_{365}) \leq 1 + \ln 365$, soit $5{,}90 \leq E(R_{365}) \leq 6{,}90$. (La valeur exacte est environ $6{,}48$.)
  - Sur $100$ ans, soit environ $36\,500$ jours : $\ln 36\,501 \approx 10{,}51$ et $1 + \ln 36\,500 \approx 11{,}51$. On observerait en moyenne entre $10{,}5$ et $11{,}5$ records en un siècle.

  **Conclusion.** Le nombre moyen de records croît comme le logarithme du nombre de jours, donc très lentement : en multipliant la durée par $100$, on n’ajoute qu’environ $\ln 100 \approx 4{,}6$ records. Si l’on observe beaucoup plus de records que cela, c’est un signe que les températures ne sont pas « au hasard », par exemple qu’elles ont tendance à augmenter.

  **À retenir.** Pour calculer l’espérance d’un nombre d’événements réalisés, on l’écrit comme une somme d’indicatrices : la linéarité de l’espérance ne demande aucune indépendance. Pour la variance, quand les événements ne sont pas indépendants, on développe le carré de la somme et on calcule les espérances des produits $\mathbf{1}_{A_i}\mathbf{1}_{A_j} = \mathbf{1}_{A_i \cap A_j}$.
---
