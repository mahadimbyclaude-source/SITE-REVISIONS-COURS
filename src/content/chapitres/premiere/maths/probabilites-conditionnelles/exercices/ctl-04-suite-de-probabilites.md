---
titre: Une suite de probabilités
type: controle
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - probabilites-conditionnelles
  - suites
ordre: 4

enonce: |
  Un joueur dispute une série de parties. La probabilité qu’il gagne la première partie est $\dfrac{1}{2}$. Ensuite, s’il gagne une partie, la probabilité qu’il gagne la suivante est $0{,}7$ ; s’il perd une partie, la probabilité qu’il gagne la suivante est $0{,}4$. On note $G_n$ l’événement « il gagne la $n$-ième partie » et $p_n = P(G_n)$, avec $p_1 = \dfrac{1}{2}$.

  1. Calculer $p_2$.
  2. Montrer que, pour tout entier $n \geq 1$, $p_{n+1} = 0{,}3 \, p_n + 0{,}4$.
  3. On pose $v_n = p_n - \dfrac{4}{7}$. Montrer que $(v_n)$ est une suite géométrique et préciser sa raison et son premier terme.
  4. En déduire l’expression de $p_n$ en fonction de $n$.
  5. Vers quelle valeur $p_n$ se rapproche-t-elle quand $n$ devient grand ?

indices:
  - |
    Piste générale : $G_n$ et $\overline{G_n}$ forment une partition. Applique la formule des probabilités totales pour $P(G_{n+1})$.
  - |
    Plus précis : $p_{n+1} = 0{,}7 \, p_n + 0{,}4 (1 - p_n)$. Développe.
  - |
    Pour la question 3, exprime $v_{n+1} = p_{n+1} - \dfrac{4}{7}$ avec la relation de la question 2 et factorise par $0{,}3$. Le nombre $\dfrac{4}{7}$ est la solution de $\ell = 0{,}3 \ell + 0{,}4$.

correction: |
  > **1. Démarche.** Pour gagner la deuxième partie, le joueur a gagné ou perdu la première : on utilise la formule des probabilités totales.

  $G_1$ et $\overline{G_1}$ forment une partition de l’univers, avec $P(G_1) = P(\overline{G_1}) = 0{,}5$. L’énoncé donne $P_{G_1}(G_2) = 0{,}7$ et $P_{\overline{G_1}}(G_2) = 0{,}4$. Donc

  $$
  \begin{aligned}
  p_2 &= P(G_1) \times P_{G_1}(G_2) + P(\overline{G_1}) \times P_{\overline{G_1}}(G_2) \\
  &= 0{,}5 \times 0{,}7 + 0{,}5 \times 0{,}4 \\
  &= 0{,}35 + 0{,}20 \\
  &= 0{,}55.
  \end{aligned}
  $$

  > **2. Démarche.** On refait le même calcul entre la partie $n$ et la partie $n + 1$. On remplace $P(G_n)$ par $p_n$ et $P(\overline{G_n})$ par $1 - p_n$.

  Soit $n \geq 1$. $G_n$ et $\overline{G_n}$ forment une partition de l’univers, donc

  $$
  \begin{aligned}
  p_{n+1} &= P(G_n) \times P_{G_n}(G_{n+1}) + P(\overline{G_n}) \times P_{\overline{G_n}}(G_{n+1}) \\
  &= p_n \times 0{,}7 + (1 - p_n) \times 0{,}4 \\
  &= 0{,}7\,p_n + 0{,}4 - 0{,}4\,p_n \\
  &= 0{,}3\,p_n + 0{,}4.
  \end{aligned}
  $$

  > **3. Démarche.** On exprime $v_{n+1}$ en fonction de $v_n$. Pour faire apparaître $p_n - \dfrac{4}{7}$, on factorise par $0{,}3$.

  **Étape 1 : calcul de $v_{n+1}$.** Pour tout $n \geq 1$ :

  $$
  v_{n+1} = p_{n+1} - \frac{4}{7} = 0{,}3\,p_n + 0{,}4 - \frac{4}{7}.
  $$

  **Étape 2 : on simplifie la constante.**

  $$
  \begin{aligned}
  0{,}4 - \frac{4}{7} &= \frac{2}{5} - \frac{4}{7} \\
  &= \frac{14}{35} - \frac{20}{35} \\
  &= -\frac{6}{35}.
  \end{aligned}
  $$

  **Étape 3 : on factorise par $0{,}3$.** Comme $0{,}3 \times \dfrac{4}{7} = \dfrac{3}{10} \times \dfrac{4}{7} = \dfrac{12}{70} = \dfrac{6}{35}$ :

  $$
  \begin{aligned}
  v_{n+1} &= 0{,}3\,p_n - 0{,}3 \times \frac{4}{7} \\
  &= 0{,}3\left(p_n - \frac{4}{7}\right) \\
  &= 0{,}3\,v_n.
  \end{aligned}
  $$

  **Étape 4 : premier terme.**

  $$
  \begin{aligned}
  v_1 &= p_1 - \frac{4}{7} \\
  &= \frac{1}{2} - \frac{4}{7} \\
  &= \frac{7}{14} - \frac{8}{14} \\
  &= -\frac{1}{14}.
  \end{aligned}
  $$

  **Conclusion.** $(v_n)$ est géométrique, de raison $0{,}3$ et de premier terme $v_1 = -\dfrac{1}{14}$.

  > **4. Démarche.** Le premier terme est $v_1$, et non $v_0$ : l’exposant est donc $n - 1$. On revient ensuite à $p_n = v_n + \dfrac{4}{7}$.

  Pour tout $n \geq 1$, $v_n = v_1 \times 0{,}3^{n-1} = -\dfrac{1}{14} \times 0{,}3^{n-1}$. Donc

  $$
  p_n = \frac{4}{7} - \frac{1}{14} \times 0{,}3^{n-1}.
  $$

  *Vérification :* pour $n = 1$, on trouve $\dfrac{4}{7} - \dfrac{1}{14} = \dfrac{7}{14} = \dfrac{1}{2} = p_1$. Pour $n = 2$, $\dfrac{4}{7} - \dfrac{0{,}3}{14} = \dfrac{8 - 0{,}3}{14} = \dfrac{7{,}7}{14} = 0{,}55 = p_2$.

  > **5. Démarche.** On regarde ce que devient $0{,}3^{n-1}$ quand $n$ est grand.

  La raison $0{,}3$ est comprise entre $0$ et $1$ : ses puissances deviennent de plus en plus petites ($0{,}3$ ; $0{,}09$ ; $0{,}027$ ; $0{,}0081$…) et se rapprochent de $0$. Le terme $\dfrac{1}{14} \times 0{,}3^{n-1}$ se rapproche donc aussi de $0$.

  **Conclusion.** $p_n$ se rapproche de $\dfrac{4}{7} \approx 0{,}57$. Après un grand nombre de parties, le joueur gagne environ $57\ \%$ du temps, quel que soit le résultat du début.

  **À retenir.** Quand une probabilité dépend de l’étape précédente, la formule des probabilités totales donne une relation $p_{n+1} = a\,p_n + b$. On l’étudie ensuite avec une suite auxiliaire géométrique : c’est un sujet très classique.
---
