---
titre: Pair ou impair ?
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - loi-binomiale
  - suites
  - denombrement
ordre: 2
enonce: |
  On répète $n$ fois, de façon indépendante, une épreuve de Bernoulli dont la probabilité de succès est $p$, avec $0 < p < 1$. On note $X_n$ le nombre de succès, et $q_n$ la probabilité que $X_n$ soit **pair** ($0$ compte comme pair). On pose $q_0 = 1$ : sans épreuve, il y a $0$ succès.

  **Partie A. Par une suite**

  1. Calculer $q_1$ et $q_2$.
  2. Montrer que, pour tout $n \in \N$, $q_{n+1} = (1 - 2p)\,q_n + p$. On pourra utiliser la formule des probabilités totales, selon la parité de $X_n$.
  3. En déduire que, pour tout $n \in \N$ :
     $$
     q_n = \frac{1}{2} + \frac{1}{2}(1 - 2p)^n.
     $$
  4. Déterminer la limite de $(q_n)$. Pour quelles valeurs de $p$ a-t-on $q_n > \dfrac{1}{2}$ pour tout $n$ ? Pour $p = \dfrac{1}{2}$, que remarque-t-on ?

  **Partie B. Par la formule du binôme**

  5. Écrire $(1 - p + p)^n$ et $(1 - p - p)^n$ à l’aide de la formule du binôme de Newton. En faisant la somme de ces deux égalités, retrouver la formule de la question 3.

  **Partie C. Applications**

  6. **Une lampe.** Une lampe est éteinte. Trois personnes passent, et chacune appuie sur l’interrupteur avec la probabilité $0{,}3$, indépendamment des autres. Calculer, de deux façons, la probabilité que la lampe soit allumée à la fin.
  7. **Un bit de parité.** On transmet des messages de $8$ bits ($0$ ou $1$). Chaque bit est modifié pendant la transmission avec la probabilité $0{,}01$, indépendamment des autres. Pour détecter les erreurs, on vérifie la parité du nombre de $1$ du message, que l’émetteur a transmise à part sans erreur : le contrôle signale une erreur si et seulement si un nombre impair de bits a été modifié.
     1. Calculer la probabilité qu’un message soit modifié, puis celle qu’il soit modifié sans que le contrôle le signale. Arrondir à $10^{-4}$.
     2. Parmi les messages modifiés, quelle proportion le contrôle détecte-t-il ?
indices:
  - |
    Piste générale : $X_{n+1}$ est pair si $X_n$ est pair et la $(n + 1)$-ième épreuve est un échec, ou si $X_n$ est impair et c’est un succès. La suite $(q_n)$ est arithmético-géométrique : cherche le réel $\ell$ tel que $\ell = (1 - 2p)\ell + p$.
  - |
    Plus précis : $\ell = \dfrac{1}{2}$, et la suite $\left(q_n - \dfrac{1}{2}\right)$ est géométrique de raison $1 - 2p$. En B, dans $\big((1 - p) - p\big)^n$, les termes d’indice $k$ pair sont comptés avec le signe $+$, ceux d’indice impair avec le signe $-$. En 7, un message modifié sans être détecté a un nombre pair, non nul, de bits modifiés.
correction: |
  > **1. Démarche.** $X_1$ est pair si et seulement si $X_1 = 0$ ; $X_2$ est pair si $X_2 = 0$ ou $X_2 = 2$.

  **Étape 1 : $q_1$.** $X_1$ vaut $0$ ou $1$, donc il est pair seulement s’il vaut $0$ :

  $$
  q_1 = P(X_1 = 0) = 1 - p.
  $$

  **Étape 2 : $q_2$.** $X_2$ vaut $0$, $1$ ou $2$, donc il est pair s’il vaut $0$ ou $2$ :

  $$
  \begin{aligned}
  q_2 &= P(X_2 = 0) + P(X_2 = 2) \\
  &= (1 - p)^2 + p^2 \\
  &= 1 - 2p + 2p^2.
  \end{aligned}
  $$

  > **2. Démarche.** On conditionne par la parité de $X_n$ ; l’épreuve numéro $n + 1$ est indépendante des précédentes.

  On note $A$ l’événement « $X_n$ est pair » et $S$ l’événement « la $(n + 1)$-ième épreuve est un succès ». $X_{n+1} = X_n + 1$ si $S$ est réalisé, $X_n$ sinon. Donc « $X_{n+1}$ est pair » $= \left(A \cap \overline{S}\right) \cup \left(\overline{A} \cap S\right)$, réunion d’événements incompatibles. Par indépendance :

  $$
  \begin{aligned}
  q_{n+1} &= q_n(1 - p) + (1 - q_n)p \\
  &= q_n - 2p\,q_n + p \\
  &= (1 - 2p)\,q_n + p.
  \end{aligned}
  $$

  > **3. Démarche.** Suite arithmético-géométrique : on retranche le point fixe $\dfrac{1}{2}$ pour obtenir une suite géométrique.

  Le réel $\dfrac{1}{2}$ vérifie $(1 - 2p) \times \dfrac{1}{2} + p = \dfrac{1}{2}$. Donc :

  $$
  \begin{aligned}
  q_{n+1} - \frac{1}{2} &= (1 - 2p)\,q_n + p - \left((1 - 2p) \times \frac{1}{2} + p\right) \\
  &= (1 - 2p)\left(q_n - \frac{1}{2}\right).
  \end{aligned}
  $$

  La suite $\left(q_n - \dfrac{1}{2}\right)$ est géométrique de raison $1 - 2p$ et de premier terme $q_0 - \dfrac{1}{2} = \dfrac{1}{2}$. D’où $q_n = \dfrac{1}{2} + \dfrac{1}{2}(1 - 2p)^n$.

  > **4. Démarche.** Comme $0 < p < 1$, la raison $1 - 2p$ est strictement comprise entre $-1$ et $1$.

  **Étape 1 : limite de $q_n$.** $0 < p < 1$ donne $-1 < 1 - 2p < 1$, donc $(1 - 2p)^n \to 0$ et $q_n \to \dfrac{1}{2}$ : après beaucoup d’épreuves, le nombre de succès a autant de chances d’être pair qu’impair.

  **Étape 2 : à quelle condition $q_n$ dépasse-t-il toujours $\dfrac{1}{2}$ ?** $q_n > \dfrac{1}{2}$ pour tout $n$ si et seulement si $(1 - 2p)^n > 0$ pour tout $n$, c’est-à-dire $1 - 2p > 0$ (si $1 - 2p < 0$, les puissances impaires sont négatives ; si $1 - 2p = 0$, elles sont nulles pour $n \geq 1$). C’est le cas si et seulement si $p < \dfrac{1}{2}$.

  **Étape 3 : cas où $p = \dfrac{1}{2}$.** Pour $p = \dfrac{1}{2}$, $q_n = \dfrac{1}{2}$ dès $n = 1$ : avec une pièce équilibrée, la parité du nombre de « pile » est équilibrée dès le premier lancer.

  > **5. Démarche.** On développe les deux puissances avec la formule du binôme ; en les additionnant, les termes d’indice impair s’éliminent.

  **Étape 1 : deux développements par la formule du binôme.**

  $$
  \begin{aligned}
  1 &= \big((1 - p) + p\big)^n \\
  &= \sum_{k=0}^{n} \binom{n}{k}p^k(1 - p)^{n-k} \\
  &= \sum_{k=0}^{n} P(X_n = k),
  \end{aligned}
  $$

  $$
  \begin{aligned}
  (1 - 2p)^n &= \big((1 - p) - p\big)^n \\
  &= \sum_{k=0}^{n} \binom{n}{k}(-p)^k(1 - p)^{n-k} \\
  &= \sum_{k=0}^{n} (-1)^k\,P(X_n = k).
  \end{aligned}
  $$

  **Étape 2 : additionner.** En additionnant, $1 + (-1)^k$ vaut $2$ pour $k$ pair et $0$ pour $k$ impair :

  $$
  \begin{aligned}
  1 + (1 - 2p)^n &= 2\sum_{k \text{ pair}} P(X_n = k) \\
  &= 2q_n,
  \end{aligned}
  $$

  donc

  $$
  q_n = \frac{1}{2} + \frac{1}{2}(1 - 2p)^n.
  $$

  (En faisant la différence, on obtient de même $P(X_n \text{ impair}) = \dfrac{1}{2} - \dfrac{1}{2}(1 - 2p)^n$.)

  > **6. Démarche.** La lampe est allumée si et seulement si le nombre d’appuis est impair ; ce nombre suit la loi $\mathcal{B}(3\,;0{,}3)$.

  Le nombre d’appuis suit la loi $\mathcal{B}(3\,;\,0{,}3)$, et la lampe est allumée si et seulement si ce nombre est impair. La probabilité cherchée est donc $1 - q_3$.

  **Étape 1 : avec la formule.** On a $1 - 2p = 1 - 0{,}6 = 0{,}4$, donc

  $$
  \begin{aligned}
  1 - q_3 &= \frac{1}{2} - \frac{1}{2} \times 0{,}4^3 \\
  &= 0{,}5 - 0{,}032 \\
  &= 0{,}468.
  \end{aligned}
  $$

  **Étape 2 : directement.** Les valeurs impaires possibles sont $1$ et $3$ :

  $$
  \begin{aligned}
  & P(X_3 = 1) + P(X_3 = 3) \\
  =\ & 3 \times 0{,}3 \times 0{,}7^2 + 0{,}3^3 \\
  =\ & 0{,}441 + 0{,}027 \\
  =\ & 0{,}468.
  \end{aligned}
  $$

  **Conclusion.** Les deux méthodes donnent la même probabilité : $0{,}468$.

  > **7.a. Démarche.** Le nombre $Y$ de bits modifiés suit la loi $\mathcal{B}(8\,;0{,}01)$. Un message modifié sans être détecté correspond à $Y$ pair et non nul.

  $P(Y \geq 1) = 1 - 0{,}99^8 \approx 0{,}077\,3$.

  Le contrôle ne signale rien si $Y$ est pair. L’erreur passe inaperçue si $Y$ est pair et $Y \neq 0$ :

  $$
  \begin{aligned}
  & P(Y \text{ pair}) - P(Y = 0) \\
  =\ & \frac{1}{2} + \frac{1}{2} \times 0{,}98^8 - 0{,}99^8 \approx 0{,}925\,38 - 0{,}922\,74 \approx 0{,}002\,6.
  \end{aligned}
  $$

  > **7.b. Démarche.** Probabilité conditionnelle : détecté sachant modifié.

  Parmi les messages modifiés, la proportion de ceux qui ne sont pas détectés est $\dfrac{0{,}002\,64}{0{,}077\,26} \approx 0{,}034$. Le contrôle détecte donc environ $96{,}6\,\%$ des messages modifiés : les erreurs non détectées demandent au moins deux bits modifiés, ce qui est rare.

  **À retenir.** Pour une question de parité sur une répétition d’épreuves, on peut conditionner par le résultat des $n$ premières épreuves (on obtient une suite arithmético-géométrique), ou développer $\big((1 - p) - p\big)^n$ avec la formule du binôme, où le signe $(-1)^k$ sépare les indices pairs et impairs.
---
