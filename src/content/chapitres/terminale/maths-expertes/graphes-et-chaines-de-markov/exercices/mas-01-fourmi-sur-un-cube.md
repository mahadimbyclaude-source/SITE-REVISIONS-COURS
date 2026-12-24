---
titre: Une fourmi sur un cube
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - calcul-matriciel
  - Suites (spé maths)
ordre: 1
enonce: |
  Une fourmi se déplace sur les arêtes d’un cube $ABCDEFGH$. Elle part du sommet $A$ ; un morceau de sucre l’attend au sommet $G$, opposé à $A$. Chaque minute, elle choisit au hasard, de façon équiprobable, l’une des trois arêtes partant du sommet où elle se trouve, et la parcourt. Elle s’arrête dès qu’elle atteint $G$.

  **Partie A. Le graphe**

  1. Le graphe dont les sommets sont ceux du cube et les arêtes celles du cube a combien de sommets et d’arêtes ? Quel est le degré de chaque sommet ?
  2. Combien y a-t-il de chemins de longueur $3$ allant de $A$ à $G$ ? Pourquoi n’y en a-t-il aucun de longueur $2$ ou $4$ ?

  **Partie B. Une chaîne de Markov à quatre états**

  On appelle distance d’un sommet à $A$ le nombre minimal d’arêtes pour aller de $A$ à ce sommet. Les sommets sont à distance $0$ ($A$), $1$ ($3$ sommets), $2$ ($3$ sommets) ou $3$ ($G$). On note $X_n$ la distance à $A$ de la fourmi au bout de $n$ minutes. On admet que $(X_n)$ est une chaîne de Markov sur les états $0$, $1$, $2$, $3$, l’état $3$ étant absorbant.

  3. Justifier que, depuis un sommet à distance $1$, la fourmi va à distance $0$ avec probabilité $\dfrac{1}{3}$ et à distance $2$ avec probabilité $\dfrac{2}{3}$. Écrire la matrice de transition $P$ de la chaîne.
  4. On note $\pi_n$ la loi de $X_n$ (matrice ligne), avec $\pi_0 = \begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$. Calculer $\pi_1$, $\pi_2$, $\pi_3$. Quelle est la probabilité que la fourmi atteigne le sucre en exactement $3$ minutes ?
  5. Calculer $\pi_4$ et $\pi_5$. Quelle est la probabilité qu’elle l’atteigne en exactement $5$ minutes ?

  **Partie C. Une suite géométrique cachée**

  6. Montrer que, tant qu’elle n’a pas atteint $G$, la fourmi est à distance $0$ ou $2$ aux instants pairs, et à distance $1$ aux instants impairs.
  7. Pour $k \geq 0$, on note $a_k$ la probabilité que la fourmi n’ait pas atteint $G$ à l’instant $2k + 1$. Montrer que $a_0 = 1$ et que $a_{k+1} = \dfrac{7}{9}a_k$. En déduire $a_k$.
  8. En déduire que la probabilité que la fourmi atteigne le sucre en exactement $2k + 1$ minutes ($k \geq 1$) est $\dfrac{2}{9}\left(\dfrac{7}{9}\right)^{k-1}$, et retrouver les résultats des questions 4 et 5.
  9. Au bout de combien de minutes la fourmi a-t-elle au moins $99$ % de chances d’avoir trouvé le sucre ?

  **Partie D. Le temps moyen**

  10. On note $m_0$, $m_1$, $m_2$ le nombre moyen de minutes pour atteindre $G$ en partant d’un sommet à distance $0$, $1$, $2$. On admet que ces nombres existent et vérifient
      $$
      m_0 = 1 + m_1, \qquad m_1 = 1 + \frac{1}{3}m_0 + \frac{2}{3}m_2, \qquad m_2 = 1 + \frac{2}{3}m_1.
      $$
      Expliquer la première et la dernière relation, puis résoudre le système.
indices:
  - |
    Piste générale : un sommet du cube correspond à trois coordonnées égales à $0$ ou $1$ ; sa distance à $A(0, 0, 0)$ est le nombre de coordonnées égales à $1$, et chaque arête change exactement une coordonnée. On a $\pi_{n+1} = \pi_nP$.
  - |
    Plus précis : $P = \begin{pmatrix} 0 & 1 & 0 & 0 \\ \frac{1}{3} & 0 & \frac{2}{3} & 0 \\ 0 & \frac{2}{3} & 0 & \frac{1}{3} \\ 0 & 0 & 0 & 1 \end{pmatrix}$. Depuis la distance $1$, en deux minutes, la fourmi revient à distance $1$ avec probabilité $\dfrac{1}{3} \times 1 + \dfrac{2}{3} \times \dfrac{2}{3} = \dfrac{7}{9}$.
correction: |
  > **1. Démarche.** On compte les sommets, les arêtes, et on utilise la relation entre somme des degrés et nombre d’arêtes.

  Le graphe a $8$ sommets et $12$ arêtes. Chaque sommet est relié à $3$ autres : tous les degrés valent $3$ (et $8 \times 3 = 24 = 2 \times 12$).

  > **2. Démarche.** On repère les sommets par leurs coordonnées : aller de $(0, 0, 0)$ à $(1, 1, 1)$ demande de changer chaque coordonnée un nombre impair de fois.

  **Étape 1 : chemins de longueur $3$.** On place $A(0\,;\,0\,;\,0)$ et $G(1\,;\,1\,;\,1)$ ; chaque arête change exactement une coordonnée. Un chemin de longueur $3$ de $A$ à $G$ change chaque coordonnée exactement une fois : il est déterminé par l’ordre dans lequel on change les trois coordonnées, soit $3 \times 2 \times 1 = 6$ chemins.

  **Étape 2 : longueurs $2$ et $4$.** À chaque pas, la somme des coordonnées change de $\pm 1$, donc change de parité. Partant de $0$ (pair), on ne peut atteindre $G$, de somme $3$ (impaire), qu’en un nombre impair de pas : aucun chemin de longueur $2$ ou $4$.

  > **3. Démarche.** On regarde les trois voisins d’un sommet à distance $1$, par exemple $B(1\,;\,0\,;\,0)$ ; puis on fait de même pour les autres distances.

  **Étape 1 : depuis la distance $0$.** La fourmi est en $A$. Ses trois voisins sont à distance $1$ : elle y va avec la probabilité $1$.

  **Étape 2 : depuis la distance $1$.** On prend par exemple $B(1\,;\,0\,;\,0)$. Ses voisins sont :

  - $(0\,;\,0\,;\,0)$, à distance $0$ : probabilité $\dfrac{1}{3}$ ;
  - $(1\,;\,1\,;\,0)$ et $(1\,;\,0\,;\,1)$, à distance $2$ : probabilité $\dfrac{2}{3}$.

  **Étape 3 : depuis la distance $2$.** Deux coordonnées valent $1$. Deux des voisins sont à distance $1$ (probabilité $\dfrac{2}{3}$) et un est à distance $3$ (probabilité $\dfrac{1}{3}$).

  **Étape 4 : depuis la distance $3$.** La fourmi a trouvé le sucre et s’arrête : elle reste dans cet état avec la probabilité $1$. On dit qu’il est absorbant.

  **Conclusion.** La matrice de transition est

  $$
  P = \begin{pmatrix} 0 & 1 & 0 & 0 \\ \frac{1}{3} & 0 & \frac{2}{3} & 0 \\ 0 & \frac{2}{3} & 0 & \frac{1}{3} \\ 0 & 0 & 0 & 1 \end{pmatrix}.
  $$

  > **4. Démarche.** On calcule $\pi_{n+1} = \pi_nP$ pas à pas.

  **Étape 1 : multiplier par $P$ à chaque étape.** Au départ, $\pi_0 = \begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$ :

  $$
  \pi_1 = \begin{pmatrix} 0 & 1 & 0 & 0 \end{pmatrix},
  $$

  $$
  \pi_2 = \begin{pmatrix} \frac{1}{3} & 0 & \frac{2}{3} & 0 \end{pmatrix},
  $$

  $$
  \begin{aligned}
  \pi_3 &= \begin{pmatrix} 0 & \frac{1}{3} + \frac{4}{9} & 0 & \frac{2}{9} \end{pmatrix} \\
  &= \begin{pmatrix} 0 & \frac{7}{9} & 0 & \frac{2}{9} \end{pmatrix}.
  \end{aligned}
  $$

  **Étape 2 : interpréter.** La fourmi ne peut pas avoir atteint $G$ avant l’instant $3$ ; la probabilité de l’atteindre en exactement $3$ minutes est $\dfrac{2}{9}$. (On retrouve les $6$ chemins de la question 2 : chacun a la probabilité $\left(\frac{1}{3}\right)^3 = \frac{1}{27}$, et $\frac{6}{27} = \frac{2}{9}$.)

  > **5. Démarche.** Deux pas de plus ; la probabilité d’arriver exactement à l’instant $5$ est l’augmentation de la dernière coordonnée.

  $$
  \pi_4 = \begin{pmatrix} \frac{7}{27} & 0 & \frac{14}{27} & \frac{2}{9} \end{pmatrix},
  $$

  $$
  \begin{aligned}
  \pi_5 &= \begin{pmatrix} 0 & \frac{7}{27} + \frac{28}{81} & 0 & \frac{2}{9} + \frac{14}{81} \end{pmatrix} \\
  &= \begin{pmatrix} 0 & \frac{49}{81} & 0 & \frac{32}{81} \end{pmatrix}.
  \end{aligned}
  $$

  La probabilité d’atteindre $G$ en exactement $5$ minutes est $\dfrac{32}{81} - \dfrac{2}{9} = \dfrac{14}{81}$.

  > **6. Démarche.** À chaque minute, la distance change de $\pm 1$, donc change de parité.

  À chaque déplacement, la distance à $A$ augmente ou diminue de $1$ : sa parité change. Partant de $0$, la distance est paire aux instants pairs ($0$ ou $2$, puisque $G$ n’est pas encore atteint) et impaire aux instants impairs ($1$, si $G$ n’est pas atteint).

  > **7. Démarche.** Si la fourmi n’a pas atteint $G$ à l’instant $2k + 1$, elle est à distance $1$ ; on calcule la probabilité d’être encore à distance $1$ deux minutes plus tard.

  **Étape 1 : ce qui peut se passer en deux minutes.** À l’instant $1$, la fourmi est à distance $1$ : $a_0 = 1$. Si elle n’a pas atteint $G$ à l’instant $2k + 1$, elle est à distance $1$. Deux minutes plus tard, elle est :

  - de retour à distance $1$ en passant par $A$ (probabilité $\frac{1}{3} \times 1$) ou par la distance $2$ (probabilité $\frac{2}{3} \times \frac{2}{3}$), soit en tout $\frac{1}{3} + \frac{4}{9} = \frac{7}{9}$ ;
  - en $G$, avec probabilité $\frac{2}{3} \times \frac{1}{3} = \frac{2}{9}$.

  **Conclusion.** Par la formule des probabilités totales, $a_{k+1} = \dfrac{7}{9}a_k$ : $(a_k)$ est géométrique, et $a_k = \left(\dfrac{7}{9}\right)^k$.

  > **8. Démarche.** Arriver exactement à l’instant $2k + 1$, c’est ne pas être arrivée à l’instant $2k - 1$, puis arriver dans les deux minutes suivantes.

  Pour $k \geq 1$, la fourmi atteint $G$ exactement à l’instant $2k + 1$ si et seulement si elle ne l’a pas atteint à l’instant $2k - 1$ (probabilité $a_{k-1}$), puis l’atteint dans les deux minutes (probabilité $\frac{2}{9}$). Cette probabilité vaut $\dfrac{2}{9}\left(\dfrac{7}{9}\right)^{k-1}$.

  Pour $k = 1$ : $\dfrac{2}{9}$ (question 4) ; pour $k = 2$ : $\dfrac{2}{9} \times \dfrac{7}{9} = \dfrac{14}{81}$ (question 5).

  > **9. Démarche.** On cherche le plus petit $k$ tel que $a_k \leq 0{,}01$, avec le logarithme.

  **Étape 1 : traduction.** La fourmi a trouvé le sucre à l’instant $2k + 1$ avec la probabilité $1 - a_k$. On veut donc $a_k \leq 0{,}01$.

  **Étape 2 : inéquation.** La fonction $\ln$ est croissante. À la dernière ligne, on divise par $\ln\left(\dfrac{7}{9}\right) < 0$, donc le sens change :

  $$
  \begin{aligned}
  & \left(\frac{7}{9}\right)^k \leq 0{,}01 \\
  \iff\ & k\ln\left(\frac{7}{9}\right) \leq \ln(0{,}01) \\
  \iff\ & k \geq \frac{\ln(0{,}01)}{\ln\left(\frac{7}{9}\right)}.
  \end{aligned}
  $$

  Ce quotient vaut environ $18{,}3$, et $k$ est entier : le plus petit $k$ est $19$.

  **Étape 3 : retour au temps.** $2 \times 19 + 1 = 39$.

  **Conclusion.** Au bout de $39$ minutes, la probabilité que la fourmi ait trouvé le sucre dépasse $99\,\%$.

  *Vérification :* aux instants pairs, rien ne change. À $38$ minutes, la probabilité est encore $1 - a_{18} < 0{,}99$.

  > **10. Démarche.** Depuis $A$, la fourmi passe forcément à distance $1$ en une minute ; depuis la distance $2$, elle finit en une minute avec probabilité $\frac{1}{3}$, ou repasse à distance $1$. Puis on résout par substitution.

  **Étape 1 : les équations.** Depuis $A$, la première minute amène toujours à distance $1$, d’où $m_0 = 1 + m_1$. Depuis la distance $2$, après une minute, la fourmi est en $G$ (probabilité $\frac{1}{3}$, plus rien à attendre) ou à distance $1$ (probabilité $\frac{2}{3}$), d’où $m_2 = 1 + \frac{2}{3}m_1$.

  **Étape 2 : une équation en $m_1$.** En remplaçant dans la deuxième équation :

  $$
  \begin{aligned}
  m_1 &= 1 + \frac{1}{3}(1 + m_1) + \frac{2}{3}\left(1 + \frac{2}{3}m_1\right) \\
  &= 2 + \frac{1}{3}m_1 + \frac{4}{9}m_1 \\
  &= 2 + \frac{7}{9}m_1.
  \end{aligned}
  $$

  **Étape 3 : résoudre le système.** L’étape 2 donne $\frac{2}{9}m_1 = 2$. Le système se résout ainsi :

  $$
  \begin{aligned}
  & \begin{cases} m_0 = 1 + m_1 \\[4pt] m_1 = 1 + \frac{1}{3}m_0 + \frac{2}{3}m_2 \\[4pt] m_2 = 1 + \frac{2}{3}m_1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} m_0 = 1 + m_1 \\[4pt] \frac{2}{9}m_1 = 2 \\[4pt] m_2 = 1 + \frac{2}{3}m_1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} m_0 = 10 \\ m_1 = 9 \\ m_2 = 7 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** En moyenne, la fourmi met $10$ minutes à trouver le sucre, alors que le plus court chemin n’en demande que $3$.

  **À retenir.** Quand un graphe a beaucoup de symétries, on peut regrouper les sommets « équivalents » et obtenir une chaîne de Markov avec peu d’états. Une parité qui change à chaque pas et un retour dans le même état révèlent souvent une suite géométrique.
---
