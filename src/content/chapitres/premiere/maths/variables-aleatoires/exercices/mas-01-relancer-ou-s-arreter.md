---
titre: Relancer ou s’arrêter ?
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - variables-aleatoires
  - probabilites-conditionnelles
  - second-degre
ordre: 1
enonce: |
  Un jeu se joue avec un dé équilibré à six faces. Le joueur lance le dé ; il peut garder le résultat, ou relancer le dé une seule fois, et il doit alors garder le second résultat. Il reçoit, en euros, le nombre affiché par le dé qu’il garde.

  Pour tout entier $k$ compris entre $1$ et $7$, on appelle **stratégie $S_k$** la règle « relancer si le premier résultat est strictement inférieur à $k$ ». On note $X_k$ la somme reçue par un joueur qui applique la stratégie $S_k$.

  **Partie A. Une seule relance**

  1. Décrire les stratégies $S_1$ et $S_7$. Donner $E(X_1)$ et $E(X_7)$ en justifiant.
  2. Dans cette question, $k = 4$.
     1. À l’aide d’un arbre, montrer que $P(X_4 = j) = \dfrac{1}{12}$ pour $j \in \{1, 2, 3\}$ et $P(X_4 = j) = \dfrac{1}{4}$ pour $j \in \{4, 5, 6\}$.
     2. Calculer $E(X_4)$ et $V(X_4)$, puis comparer avec $X_1$. La stratégie $S_4$ est-elle plus rentable ? plus risquée ?
  3. Cas général. Soit $k$ un entier compris entre $1$ et $7$.
     1. Montrer que, pour tout $j \in \{1, \ldots, 6\}$ : $P(X_k = j) = \dfrac{k - 1}{36}$ si $j < k$, et $P(X_k = j) = \dfrac{k + 5}{36}$ si $j \geq k$.
     2. En déduire que $E(X_k) = \dfrac{-k^2 + 8k + 35}{12}$. On pourra utiliser $1 + 2 + \cdots + 6 = 21$ et $k + (k + 1) + \cdots + 6 = 21 - \dfrac{k(k - 1)}{2}$.
     3. Quelle est la meilleure stratégie ?

  **Partie B. Deux relances**

  Le joueur peut maintenant relancer jusqu’à deux fois (trois lancers au maximum), et il garde le dernier résultat obtenu. S’il lui reste une seule relance, il applique la stratégie $S_4$ de la partie A.

  Pour $s \in \{4, 5, 6\}$, on appelle **stratégie $T_s$** la règle : « au premier lancer, garder le résultat s’il est supérieur ou égal à $s$ ; sinon, relancer et appliquer $S_4$ avec les deux lancers restants ». On note $Y_s$ la somme reçue.

  4. Montrer que $P(Y_5 = j) = \dfrac{1}{18}$ pour $j \in \{1, 2, 3\}$, $P(Y_5 = 4) = \dfrac{1}{6}$ et $P(Y_5 = j) = \dfrac{1}{3}$ pour $j \in \{5, 6\}$. Calculer $E(Y_5)$.
  5. Montrer de même que $E(Y_4) = \dfrac{37}{8}$ et $E(Y_6) = \dfrac{109}{24}$. Quelle est la meilleure de ces trois stratégies ?
  6. Expliquer ce résultat à l’aide de $E(X_4)$ : pourquoi faut-il relancer un $4$ obtenu au premier lancer, alors qu’il faut le garder au deuxième ?
indices:
  - |
    Piste générale : fais un arbre à deux niveaux (premier lancer, puis second lancer éventuel). Le résultat final vaut $j$ soit parce que le premier lancer donne $j$ et qu’on le garde, soit parce qu’on relance et que le second lancer donne $j$ : on additionne les probabilités de ces deux chemins.
  - |
    Plus précis : pour la question 3.a, on relance avec la probabilité $\dfrac{k - 1}{6}$, et on obtient alors $j$ avec la probabilité $\dfrac{1}{6}$. Pour la partie B, $P(Y_s = j) = P(\text{garder } j \text{ au premier lancer}) + P(\text{relancer}) \times P(X_4 = j)$.
correction: |
  > **1. Démarche.** On traduit chaque stratégie : on regarde quand le joueur relance.

  **Étape 1 : la stratégie $S_1$.** Le joueur relance si le résultat est inférieur à $1$, ce qui n’arrive jamais. Il garde donc toujours le premier lancer : $X_1$ suit la loi d’un dé équilibré et

  $$
  \begin{aligned}
  E(X_1) &= \frac{1 + 2 + 3 + 4 + 5 + 6}{6} \\
  &= \frac{21}{6} \\
  &= \frac{7}{2}.
  \end{aligned}
  $$

  **Étape 2 : la stratégie $S_7$.** Le joueur relance si le résultat est inférieur à $7$, c’est-à-dire toujours. Il garde donc toujours le second lancer, qui suit lui aussi la loi d’un dé équilibré :

  $$
  E(X_7) = \frac{7}{2}.
  $$

  **Conclusion.** Ces deux stratégies ont la même espérance, $\dfrac{7}{2} = 3{,}5$ : ne jamais relancer ou toujours relancer revient au même.

  > **2.a. Démarche.** On construit l’arbre : au premier niveau, le premier lancer (« $j \geq 4$ » : on garde, « $j \leq 3$ » : on relance) ; au second niveau, le second lancer. Puis on additionne les chemins qui mènent à chaque résultat.

  **Étape 1 : probabilité de relancer.** Le joueur relance s’il obtient $1$, $2$ ou $3$ : cela arrive avec la probabilité $\dfrac{3}{6} = \dfrac{1}{2}$.

  **Étape 2 : $j \in \{1\,;\,2\,;\,3\}$.** Un premier résultat $j$ serait relancé. On ne peut donc obtenir $j$ qu’au second lancer, après avoir relancé :

  $$
  P(X_4 = j) = \frac{1}{2} \times \frac{1}{6} = \frac{1}{12}.
  $$

  **Étape 3 : $j \in \{4\,;\,5\,;\,6\}$.** On obtient $j$ directement au premier lancer (il est gardé), ou au second après avoir relancé :

  $$
  \begin{aligned}
  P(X_4 = j) &= \frac{1}{6} + \frac{1}{2} \times \frac{1}{6} \\
  &= \frac{1}{6} + \frac{1}{12} \\
  &= \frac{1}{4}.
  \end{aligned}
  $$

  *Vérification :* $3 \times \dfrac{1}{12} + 3 \times \dfrac{1}{4} = \dfrac{1}{4} + \dfrac{3}{4} = 1$.

  > **2.b. Démarche.** On calcule l’espérance, puis la variance avec la formule de König-Huygens $V = E(X^2) - E(X)^2$. Pour $X_1$, on utilise la loi d’un dé équilibré.

  **Étape 1 : espérance de $X_4$.**

  $$
  \begin{aligned}
  E(X_4) &= \frac{1 + 2 + 3}{12} + \frac{4 + 5 + 6}{4} \\
  &= \frac{1}{2} + \frac{15}{4} \\
  &= \frac{17}{4} \\
  &= 4{,}25.
  \end{aligned}
  $$

  **Étape 2 : variance de $X_4$.** On calcule d’abord l’espérance du carré :

  $$
  \begin{aligned}
  E(X_4^2) &= \frac{1 + 4 + 9}{12} + \frac{16 + 25 + 36}{4} \\
  &= \frac{14}{12} + \frac{77}{4} \\
  &= \frac{245}{12}.
  \end{aligned}
  $$

  Puis on utilise $V(X_4) = E(X_4^2) - E(X_4)^2$ :

  $$
  \begin{aligned}
  V(X_4) &= \frac{245}{12} - \left(\frac{17}{4}\right)^2 \\
  &= \frac{980 - 867}{48} \\
  &= \frac{113}{48} \approx 2{,}35.
  \end{aligned}
  $$

  **Étape 3 : variance de $X_1$.** Pour $X_1$ : $E(X_1^2) = \dfrac{91}{6}$ et $V(X_1) = \dfrac{91}{6} - \dfrac{49}{4} = \dfrac{35}{12} \approx 2{,}92$.

  **Conclusion.** La stratégie $S_4$ rapporte en moyenne $0{,}75$ € de plus, et sa variance est plus petite : elle est à la fois **plus rentable et moins risquée**.

  > **3.a. Démarche.** Même raisonnement qu’en 2.a avec un seuil $k$ quelconque : on relance avec la probabilité $\dfrac{k - 1}{6}$ (résultats $1$, …, $k - 1$).

  Le joueur relance s’il obtient l’un des résultats $1$, …, $k - 1$ : cela arrive avec la probabilité $\dfrac{k - 1}{6}$.

  **Étape 1 : $j < k$.** Un premier résultat $j$ est relancé, donc $j$ ne peut venir que du second lancer :

  $$
  P(X_k = j) = \frac{k - 1}{6} \times \frac{1}{6} = \frac{k - 1}{36}.
  $$

  **Étape 2 : $j \geq k$.** Le résultat $j$ vient du premier lancer, qui est gardé, ou du second :

  $$
  \begin{aligned}
  P(X_k = j) &= \frac{1}{6} + \frac{k - 1}{36} \\
  &= \frac{6 + k - 1}{36} \\
  &= \frac{k + 5}{36}.
  \end{aligned}
  $$

  *Vérification :* pour $k = 4$, on retrouve $\dfrac{3}{36} = \dfrac{1}{12}$ et $\dfrac{9}{36} = \dfrac{1}{4}$.

  > **3.b. Démarche.** On écrit $P(X_k = j) = \dfrac{k - 1}{36} + \dfrac{6}{36}$ quand $j \geq k$ : l’espérance se sépare en une somme sur tous les $j$ et une somme sur les $j \geq k$.

  **Étape 1 : appliquer la définition de l’espérance.**

  $$
  \begin{aligned}
  E(X_k) &= \frac{k - 1}{36}(1 + 2 + \cdots + 6) + \frac{6}{36}\bigl(k + (k + 1) + \cdots + 6\bigr) \\
  &= \frac{21(k - 1)}{36} + \frac{1}{6}\left(21 - \frac{k(k - 1)}{2}\right).
  \end{aligned}
  $$

  **Étape 2 : simplifier.**

  $$
  \begin{aligned}
  E(X_k) &= \frac{7(k - 1)}{12} + \frac{7}{2} - \frac{k(k - 1)}{12} \\
  &= \frac{7k - 7 + 42 - k^2 + k}{12} \\
  &= \frac{-k^2 + 8k + 35}{12}.
  \end{aligned}
  $$

  Vérifications : pour $k = 1$ et $k = 7$, on trouve $\dfrac{42}{12} = \dfrac{7}{2}$ ; pour $k = 4$, on retrouve $\dfrac{51}{12} = \dfrac{17}{4}$.

  > **3.c. Démarche.** $E(X_k)$ est un trinôme en $k$, de coefficient dominant négatif : il est maximal en son sommet.

  Le sommet de la parabole $k \mapsto -k^2 + 8k + 35$ a pour abscisse $-\dfrac{8}{2 \times (-1)} = 4$, qui est bien un entier entre $1$ et $7$. La meilleure stratégie est $S_4$ (relancer sur $1$, $2$ ou $3$), avec $E(X_4) = \dfrac{17}{4}$.

  > **4. Démarche.** On garde un $5$ ou un $6$ au premier lancer (probabilité $\dfrac{1}{6}$ chacun) ; sinon, on relance (probabilité $\dfrac{4}{6} = \dfrac{2}{3}$) et la suite du jeu suit la loi de $X_4$.

  **Étape 1 : formule.** Le résultat final est $j$ si on le garde au premier lancer, ou si on relance et que la suite du jeu donne $j$ :

  $$
  P(Y_5 = j) = P(\text{garder } j \text{ au premier lancer}) + \frac{2}{3}\,P(X_4 = j).
  $$

  **Étape 2 : loi de $Y_5$.**

  - Pour $j \in \{1\,;\,2\,;\,3\}$ : $0 + \dfrac{2}{3} \times \dfrac{1}{12} = \dfrac{1}{18}$.
  - Pour $j = 4$ : $0 + \dfrac{2}{3} \times \dfrac{1}{4} = \dfrac{1}{6}$.
  - Pour $j \in \{5\,;\,6\}$ : $\dfrac{1}{6} + \dfrac{2}{3} \times \dfrac{1}{4} = \dfrac{1}{6} + \dfrac{1}{6} = \dfrac{1}{3}$.

  *Vérification :* $3 \times \dfrac{1}{18} + \dfrac{1}{6} + 2 \times \dfrac{1}{3} = \dfrac{1}{6} + \dfrac{1}{6} + \dfrac{4}{6} = 1$.

  **Étape 3 : espérance.**

  $$
  \begin{aligned}
  E(Y_5) &= \frac{1 + 2 + 3}{18} + \frac{4}{6} + \frac{5 + 6}{3} \\
  &= \frac{1}{3} + \frac{2}{3} + \frac{11}{3} \\
  &= \frac{14}{3} \approx 4{,}67.
  \end{aligned}
  $$

  **Conclusion.** $E(Y_5) = \dfrac{14}{3}$, soit environ $4{,}67$.

  > **5. Démarche.** Même méthode : seuls la probabilité de relancer et les résultats gardés au premier lancer changent.

  **Étape 1 : stratégie $T_4$.** On relance avec la probabilité $\dfrac{1}{2}$.

  - Pour $j \leq 3$ : $P(Y_4 = j) = \dfrac{1}{2} \times \dfrac{1}{12} = \dfrac{1}{24}$.
  - Pour $j \geq 4$ : $P(Y_4 = j) = \dfrac{1}{6} + \dfrac{1}{2} \times \dfrac{1}{4} = \dfrac{7}{24}$.

  Donc

  $$
  \begin{aligned}
  E(Y_4) &= \frac{1 + 2 + 3}{24} + \frac{7(4 + 5 + 6)}{24} \\
  &= \frac{6 + 105}{24} \\
  &= \frac{111}{24} \\
  &= \frac{37}{8} = 4{,}625.
  \end{aligned}
  $$

  **Étape 2 : stratégie $T_6$.** On relance avec la probabilité $\dfrac{5}{6}$.

  - Pour $j \leq 3$ : $P(Y_6 = j) = \dfrac{5}{6} \times \dfrac{1}{12} = \dfrac{5}{72}$.
  - Pour $j \in \{4\,;\,5\}$ : $P(Y_6 = j) = \dfrac{5}{6} \times \dfrac{1}{4} = \dfrac{5}{24}$.
  - Pour $j = 6$ : $P(Y_6 = 6) = \dfrac{1}{6} + \dfrac{5}{24} = \dfrac{9}{24} = \dfrac{3}{8}$.

  Donc

  $$
  \begin{aligned}
  E(Y_6) &= \frac{5 \times 6}{72} + \frac{5 \times 9}{24} + \frac{3 \times 6}{8} \\
  &= \frac{5}{12} + \frac{15}{8} + \frac{9}{4} \\
  &= \frac{10 + 45 + 54}{24} \\
  &= \frac{109}{24} \approx 4{,}54.
  \end{aligned}
  $$

  **Conclusion.** On a $\dfrac{109}{24} < \dfrac{37}{8} < \dfrac{14}{3}$. La meilleure stratégie est donc $T_5$ : au premier lancer, on ne garde qu’un $5$ ou un $6$.

  > **6. Démarche.** On compare ce que vaut le résultat obtenu avec ce que rapporte en moyenne la suite du jeu si l’on relance.

  - Au **deuxième** lancer, il ne reste qu’un lancer : relancer rapporte en moyenne $\dfrac{7}{2} = 3{,}5$. On garde donc tout résultat supérieur à $3{,}5$, c’est-à-dire $4$, $5$ ou $6$ : c’est la stratégie $S_4$.
  - Au **premier** lancer, relancer donne accès à toute la partie A, qui rapporte en moyenne $E(X_4) = 4{,}25$ avec la meilleure stratégie. Un $4$ rapporte moins que $4{,}25$ : il vaut mieux le relancer. Seuls $5$ et $6$ dépassent $4{,}25$.

  **À retenir.** Pour obtenir la loi d’une variable aléatoire définie par une stratégie, on additionne les probabilités de **tous les chemins** de l’arbre qui mènent à une même valeur. Pour comparer des stratégies, on compare leurs espérances ; et une bonne règle consiste à garder un résultat seulement s’il dépasse ce que la suite du jeu rapporte en moyenne.
---
