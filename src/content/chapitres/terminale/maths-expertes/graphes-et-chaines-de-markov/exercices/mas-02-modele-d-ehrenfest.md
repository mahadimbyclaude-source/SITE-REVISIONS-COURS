---
titre: Le modèle des urnes d’Ehrenfest
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - calcul-matriciel
  - Loi binomiale (spé maths)
ordre: 2
enonce: |
  Pour modéliser la diffusion d’un gaz entre deux compartiments, les physiciens Paul et Tatiana Ehrenfest ont proposé en 1907 le modèle suivant. $N$ boules numérotées de $1$ à $N$ sont réparties entre deux urnes $U$ et $V$. À chaque étape, on tire au hasard un numéro entre $1$ et $N$ (de façon équiprobable), et on change d’urne la boule portant ce numéro.

  On note $X_n$ le nombre de boules dans l’urne $U$ après $n$ étapes. On admet que $(X_n)$ est une chaîne de Markov sur les états $0, 1, \ldots, N$.

  **Partie A. Le cas de trois boules**

  On prend $N = 3$. Au départ, l’urne $U$ est vide : $\pi_0 = \begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$.

  1. Justifier que, si $X_n = k$, alors $X_{n+1} = k - 1$ avec probabilité $\dfrac{k}{3}$ et $X_{n+1} = k + 1$ avec probabilité $\dfrac{3 - k}{3}$. Dessiner le graphe probabiliste et écrire la matrice de transition $P$ (états $0$, $1$, $2$, $3$).
  2. Déterminer la distribution invariante $\pi$ de la chaîne, en résolvant $\pi P = \pi$ avec la somme des coefficients égale à $1$. Reconnaître une loi binomiale.
  3. Calculer $\pi_1$, $\pi_2$, $\pi_3$ et $\pi_4$.
  4. Montrer que, pour tout $n$, $X_n$ a la parité de $n$. En déduire que la suite $(\pi_n)$ ne converge pas vers $\pi$.

  **Partie B. Une version paresseuse**

  On modifie le modèle : à chaque étape, on lance d’abord une pièce équilibrée ; si elle tombe sur Pile, on ne fait rien ; sinon, on procède comme avant.

  5. Montrer que la nouvelle matrice de transition est $Q = \dfrac{1}{2}\left(I_4 + P\right)$.
  6. Montrer que $\pi$ est aussi invariante pour $Q$.
  7. Calculer $\pi_1$ et $\pi_2$ pour cette nouvelle chaîne. À la calculatrice, on obtient $\pi_{30} \approx \begin{pmatrix} 0{,}125 & 0{,}375 & 0{,}375 & 0{,}125 \end{pmatrix}$ : commenter.

  **Partie C. Le cas général**

  8. Pour $N$ boules, on pose $\pi(k) = \dbinom{N}{k}\dfrac{1}{2^N}$ pour $0 \leq k \leq N$. Montrer que, pour $1 \leq k \leq N$, $\dbinom{N}{k - 1}(N - k + 1) = N\dbinom{N - 1}{k - 1}$, et que, pour $0 \leq k \leq N - 1$, $\dbinom{N}{k + 1}(k + 1) = N\dbinom{N - 1}{k}$.
  9. En déduire que la loi binomiale $\mathcal{B}\left(N, \frac{1}{2}\right)$ est invariante : pour tout $k$,
     $$
     \pi(k - 1)\frac{N - k + 1}{N} + \pi(k + 1)\frac{k + 1}{N} = \pi(k),
     $$
     avec la convention $\pi(-1) = \pi(N + 1) = 0$. Interpréter physiquement.
indices:
  - |
    Piste générale : si $U$ contient $k$ boules, le numéro tiré est celui d’une boule de $U$ avec probabilité $\frac{k}{3}$. Pour la distribution invariante, écris $\pi = \begin{pmatrix} a & b & c & d \end{pmatrix}$ et traduis $\pi P = \pi$ coordonnée par coordonnée.
  - |
    Plus précis : on trouve $\pi = \begin{pmatrix} \frac{1}{8} & \frac{3}{8} & \frac{3}{8} & \frac{1}{8} \end{pmatrix}$, la loi $\mathcal{B}\left(3, \frac{1}{2}\right)$. Pour la question 8, écris les coefficients binomiaux avec des factorielles. Pour la question 9, utilise la formule de Pascal $\dbinom{N - 1}{k - 1} + \dbinom{N - 1}{k} = \dbinom{N}{k}$.
correction: |
  > **1. Démarche.** On tire une boule de $U$ (qui passe dans $V$) ou une boule de $V$ (qui passe dans $U$), selon le numéro tiré.

  **Étape 1 : les deux cas.** Si $U$ contient $k$ boules, le numéro tiré est celui d’une boule de $U$ avec probabilité $\frac{k}{3}$ : elle passe dans $V$ et $X_{n+1} = k - 1$. Sinon (probabilité $\frac{3 - k}{3}$), une boule de $V$ passe dans $U$ et $X_{n+1} = k + 1$. Donc

  $$
  P = \begin{pmatrix} 0 & 1 & 0 & 0 \\ \frac{1}{3} & 0 & \frac{2}{3} & 0 \\ 0 & \frac{2}{3} & 0 & \frac{1}{3} \\ 0 & 0 & 1 & 0 \end{pmatrix}.
  $$

  **Étape 2 : le graphe.** Le graphe a pour sommets $0$, $1$, $2$, $3$ et des arcs $0 \to 1$ ($1$), $1 \to 0$ ($\frac{1}{3}$), $1 \to 2$ ($\frac{2}{3}$), $2 \to 1$ ($\frac{2}{3}$), $2 \to 3$ ($\frac{1}{3}$), $3 \to 2$ ($1$).

  > **2. Démarche.** On écrit les quatre équations de $\pi P = \pi$, on exprime tout en fonction de $a$, puis on normalise.

  **Étape 1 : le système.** Avec $\pi = \begin{pmatrix} a & b & c & d \end{pmatrix}$, $\pi P = \pi$ s’écrit :

  $$
  \begin{cases} \frac{b}{3} = a \\[4pt] a + \frac{2c}{3} = b \\[4pt] \frac{2b}{3} + d = c \\[4pt] \frac{c}{3} = d \\[4pt] a + b + c + d = 1 \end{cases}
  $$

  La dernière équation traduit que la somme des probabilités vaut $1$.

  **Étape 2 : résolution.** La première équation donne $b = 3a$. La deuxième donne alors $\frac{2c}{3} = 2a$, donc $c = 3a$. La quatrième donne $d = a$. La somme vaut donc $8a$ :

  $$
  \begin{cases} b = 3a \\ c = 3a \\ d = a \\ 8a = 1 \end{cases}
  \iff
  \begin{cases} a = \frac{1}{8} \\[4pt] b = \frac{3}{8} \\[4pt] c = \frac{3}{8} \\[4pt] d = \frac{1}{8} \end{cases}
  $$

  La troisième équation est bien vérifiée : $2a + a = 3a$. Donc

  $$
  \pi = \begin{pmatrix} \frac{1}{8} & \frac{3}{8} & \frac{3}{8} & \frac{1}{8} \end{pmatrix}.
  $$

  **Étape 3 : reconnaître une loi.** Ce sont les probabilités $\dbinom{3}{k}\left(\dfrac{1}{2}\right)^3$ de la loi binomiale $\mathcal{B}\left(3, \frac{1}{2}\right)$ : c’est la loi du nombre de boules dans $U$ si chaque boule est placée au hasard dans l’une des deux urnes, indépendamment des autres.

  > **3. Démarche.** On calcule $\pi_{n+1} = \pi_nP$ pas à pas.

  On multiplie par $P$ à chaque étape :

  $$
  \pi_1 = \begin{pmatrix} 0 & 1 & 0 & 0 \end{pmatrix},
  $$

  $$
  \pi_2 = \begin{pmatrix} \frac{1}{3} & 0 & \frac{2}{3} & 0 \end{pmatrix},
  $$

  $$
  \pi_3 = \begin{pmatrix} 0 & \frac{7}{9} & 0 & \frac{2}{9} \end{pmatrix},
  $$

  $$
  \pi_4 = \begin{pmatrix} \frac{7}{27} & 0 & \frac{20}{27} & 0 \end{pmatrix}.
  $$

  (Par exemple, pour $\pi_4$ : $\frac{7}{9} \times \frac{1}{3} = \frac{7}{27}$ et $\frac{7}{9} \times \frac{2}{3} + \frac{2}{9} \times 1 = \frac{14}{27} + \frac{6}{27} = \frac{20}{27}$.)

  > **4. Démarche.** À chaque étape, $X_n$ change de $\pm 1$, donc de parité. Une suite dont certaines coordonnées valent $0$ une fois sur deux ne peut pas converger vers une limite strictement positive.

  **Étape 1 : parité de $X_n$.** À chaque étape, $X_{n+1} = X_n + 1$ ou $X_{n+1} = X_n - 1$ : la parité change. Comme $X_0 = 0$ est pair, $X_n$ a la même parité que $n$.

  **Étape 2 : première coordonnée de $\pi_n$.** Pour $n$ impair, $X_n$ est impair, donc $P(X_n = 0) = 0$.

  **Étape 3 : raisonnement par l’absurde.** Si $(\pi_n)$ convergeait vers $\pi$, cette première coordonnée tendrait vers $\dfrac{1}{8}$. C’est impossible, puisqu’elle vaut $0$ une fois sur deux.

  **Conclusion.** La chaîne a une distribution invariante, mais la suite $(\pi_n)$ ne converge pas.

  > **5. Démarche.** Formule des probabilités totales selon le résultat de la pièce.

  **Étape 1 : les deux cas.**

  - Avec la probabilité $\dfrac{1}{2}$, on ne bouge pas. La matrice de transition de cette étape est $I_4$.
  - Avec la probabilité $\dfrac{1}{2}$, on fait une étape du modèle initial, de matrice $P$.

  **Étape 2 : formule des probabilités totales.** Pour tous états $i$ et $j$ :

  $$
  P(X_{n+1} = j \mid X_n = i) = \frac{1}{2}\mathbf{1}_{i = j} + \frac{1}{2}p_{ij},
  $$

  où $\mathbf{1}_{i = j}$ vaut $1$ si $i = j$ et $0$ sinon. C’est le coefficient de $I_4$ situé ligne $i$, colonne $j$.

  **Conclusion.** $Q = \dfrac{1}{2}(I_4 + P)$.

  > **6. Démarche.** Calcul direct avec $\pi P = \pi$.

  On utilise $\pi P = \pi$ (question 2) :

  $$
  \begin{aligned}
  \pi Q &= \frac{1}{2}(\pi I_4 + \pi P) \\
  &= \frac{1}{2}(\pi + \pi) \\
  &= \pi.
  \end{aligned}
  $$

  **Conclusion.** $\pi$ est aussi invariante pour la nouvelle chaîne.

  > **7. Démarche.** On calcule $\pi_1 = \pi_0Q$ et $\pi_2 = \pi_1Q$.

  **Étape 1 : la matrice.**

  $$
  Q = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} & 0 & 0 \\ \frac{1}{6} & \frac{1}{2} & \frac{1}{3} & 0 \\ 0 & \frac{1}{3} & \frac{1}{2} & \frac{1}{6} \\ 0 & 0 & \frac{1}{2} & \frac{1}{2} \end{pmatrix}.
  $$

  **Étape 2 : les deux premières distributions.** $\pi_1 = \pi_0Q$ est la première ligne de $Q$, et $\pi_2 = \pi_1Q$ :

  $$
  \pi_1 = \begin{pmatrix} \frac{1}{2} & \frac{1}{2} & 0 & 0 \end{pmatrix},
  $$

  $$
  \pi_2 = \begin{pmatrix} \frac{1}{3} & \frac{1}{2} & \frac{1}{6} & 0 \end{pmatrix}.
  $$

  (Par exemple, la première coordonnée de $\pi_2$ vaut $\frac{1}{2} \times \frac{1}{2} + \frac{1}{2} \times \frac{1}{6} = \frac{1}{3}$.)

  **Étape 3 : commentaire.** La parité ne change plus forcément à chaque étape, et $\pi_{30}$ est très proche de $\pi = \begin{pmatrix} 0{,}125 & 0{,}375 & 0{,}375 & 0{,}125 \end{pmatrix}$ : cette fois, $(\pi_n)$ semble converger vers la distribution invariante. Le fait de pouvoir « rester sur place » supprime l’alternance.

  > **8. Démarche.** On écrit les coefficients binomiaux avec des factorielles et on simplifie.

  $$
  \begin{aligned}
  \binom{N}{k - 1}(N - k + 1) &= \frac{N!}{(k - 1)!\,(N - k + 1)!}(N - k + 1) \\
  &= \frac{N \times (N - 1)!}{(k - 1)!\,(N - k)!} \\
  &= N\binom{N - 1}{k - 1}.
  \end{aligned}
  $$

  $$
  \begin{aligned}
  \binom{N}{k + 1}(k + 1) &= \frac{N!}{(k + 1)!\,(N - k - 1)!}(k + 1) \\
  &= \frac{N \times (N - 1)!}{k!\,(N - 1 - k)!} \\
  &= N\binom{N - 1}{k}.
  \end{aligned}
  $$

  > **9. Démarche.** On remplace $\pi(k \pm 1)$, on utilise la question 8 pour simplifier par $N$, puis la formule de Pascal.

  **Étape 1 : cas $1 \leq k \leq N - 1$.** On remplace $\pi(k - 1)$ et $\pi(k + 1)$, puis on utilise la question 8, qui donne $(N - k + 1)\dbinom{N}{k - 1} = N\dbinom{N - 1}{k - 1}$ et $(k + 1)\dbinom{N}{k + 1} = N\dbinom{N - 1}{k}$ :

  $$
  \begin{aligned}
  & \pi(k - 1)\frac{N - k + 1}{N} + \pi(k + 1)\frac{k + 1}{N} \\
  =\ & \frac{1}{2^N} \times \frac{N\binom{N - 1}{k - 1} + N\binom{N - 1}{k}}{N} \\
  =\ & \frac{1}{2^N}\left(\binom{N - 1}{k - 1} + \binom{N - 1}{k}\right) \\
  =\ & \frac{1}{2^N}\binom{N}{k} \\
  =\ & \pi(k).
  \end{aligned}
  $$

  L’avant-dernière égalité est la formule de Pascal.

  **Étape 2 : cas $k = 0$ et $k = N$.** Pour $k = 0$, seul le second terme existe :

  $$
  \begin{aligned}
  \pi(1) \times \frac{1}{N} &= \frac{N}{2^N} \times \frac{1}{N} \\
  &= \frac{1}{2^N} \\
  &= \pi(0).
  \end{aligned}
  $$

  Le calcul est le même pour $k = N$, par symétrie.

  **Conclusion.** La loi $\mathcal{B}\left(N\,;\,\dfrac{1}{2}\right)$ est invariante.

  *Interprétation :* à l’équilibre, chaque molécule est dans l’un ou l’autre compartiment avec la probabilité $\dfrac{1}{2}$, indépendamment des autres. Pour $N$ très grand (de l’ordre de $10^{23}$ molécules), cette loi binomiale est très concentrée autour de $\dfrac{N}{2}$ : les deux compartiments contiennent presque exactement autant de gaz.

  **À retenir.** Une chaîne de Markov peut avoir une distribution invariante sans que $(\pi_n)$ converge vers elle : c’est le cas lorsqu’un phénomène de parité fait alterner les états possibles. Pour vérifier qu’une loi est invariante, on vérifie $\pi P = \pi$ coordonnée par coordonnée.
---
