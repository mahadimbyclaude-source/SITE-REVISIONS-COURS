---
titre: Le stand de la fête foraine
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - variables-aleatoires
  - probabilites-conditionnelles
ordre: 1

enonce: |
  Un stand de fête foraine propose le jeu suivant. Le joueur paie une mise de $2$ €, puis lance un dé équilibré à six faces.

  - S’il obtient $5$ ou $6$, il tire une boule au hasard dans l’urne $U_1$, qui contient $1$ boule dorée et $1$ boule blanche.
  - Sinon, il tire une boule au hasard dans l’urne $U_2$, qui contient $1$ boule dorée et $3$ boules blanches.

  Une boule dorée rapporte $6$ € ; une boule blanche ne rapporte rien. On note $D$ l’événement « le joueur tire une boule dorée » et $G$ son gain algébrique (somme reçue moins mise).

  1. Construire un arbre pondéré, puis montrer que $P(D) = \dfrac{1}{3}$.
  2. Un joueur a tiré une boule dorée. Quelle est la probabilité qu’il ait tiré dans l’urne $U_1$ ?
  3. Donner la loi de $G$, puis calculer $E(G)$. Le jeu est-il équitable ?
  4. Calculer $V(G)$ et $\sigma(G)$.
  5. Le forain veut gagner en moyenne $0,50$ € par partie.
     1. En gardant le lot de $6$ €, quelle mise doit-il demander ?
     2. En gardant la mise de $2$ €, quelle somme doit rapporter une boule dorée ?
  6. Avec la mise trouvée au 5.a, quel bénéfice le forain peut-il espérer sur une soirée de $300$ parties ?

indices:
  - |
    Premier niveau de l’arbre : l’urne ($U_1$ avec la probabilité $\dfrac{2}{6}$). Deuxième niveau : la couleur. Puis $P(D) = P(U_1 \cap D) + P(U_2 \cap D)$ (probabilités totales), et $P_D(U_1) = \dfrac{P(U_1 \cap D)}{P(D)}$.
  - |
    $G$ vaut $6 - 2 = 4$ avec la probabilité $\dfrac{1}{3}$, et $-2$ sinon. Le forain gagne $0,50$ € en moyenne si $E(G) = -0,5$ : écris $E(G)$ en fonction de la mise $m$ (ou du lot $a$).

correction: |
  > **1. Démarche.** L’expérience a deux étapes (le dé choisit l’urne, puis on tire une boule) : on construit l’arbre, puis on applique la formule des probabilités totales avec la partition $\{U_1\,;\,U_2\}$.

  **Étape 1 : premier niveau (le dé).** Le joueur tire dans $U_1$ s’il obtient $5$ ou $6$ : $P(U_1) = \dfrac{2}{6} = \dfrac{1}{3}$. Sinon il tire dans $U_2$ : $P(U_2) = \dfrac{4}{6} = \dfrac{2}{3}$.

  **Étape 2 : second niveau (la boule).**

  - L’urne $U_1$ contient $2$ boules, dont $1$ dorée : $P_{U_1}(D) = \dfrac{1}{2}$ et $P_{U_1}(\overline{D}) = \dfrac{1}{2}$.
  - L’urne $U_2$ contient $4$ boules, dont $1$ dorée : $P_{U_2}(D) = \dfrac{1}{4}$ et $P_{U_2}(\overline{D}) = \dfrac{3}{4}$.

  **Étape 3 : arbre.**

  $$
  \begin{array}{ccccc}
   & & & \overset{\frac{1}{2}}{\nearrow} & D \\
   & \overset{\frac{1}{3}}{\nearrow} & U_1 & & \\
   & & & \underset{\frac{1}{2}}{\searrow} & \overline{D} \\
  \bullet & & & & \\
   & & & \overset{\frac{1}{4}}{\nearrow} & D \\
   & \underset{\frac{2}{3}}{\searrow} & U_2 & & \\
   & & & \underset{\frac{3}{4}}{\searrow} & \overline{D}
  \end{array}
  $$

  **Étape 4 : calcul de $P(D)$.** $U_1$ et $U_2$ forment une partition de l’univers. D’après la formule des probabilités totales :

  $$
  \begin{aligned}
  P(D) &= P(U_1) \times P_{U_1}(D) + P(U_2) \times P_{U_2}(D) \\
  &= \frac{1}{3} \times \frac{1}{2} + \frac{2}{3} \times \frac{1}{4} \\
  &= \frac{1}{6} + \frac{1}{6} \\
  &= \frac{1}{3}.
  \end{aligned}
  $$

  **Conclusion.** $P(D) = \dfrac{1}{3}$.

  > **2. Démarche.** On « remonte » l’arbre : on cherche $P_D(U_1)$, avec la définition d’une probabilité conditionnelle.

  On sait que l’événement $D$ est réalisé, et on cherche la probabilité de $U_1$. Le chemin $U_1 \cap D$ a pour probabilité $\dfrac{1}{6}$ (question 1), donc

  $$
  \begin{aligned}
  P_D(U_1) &= \frac{P(U_1 \cap D)}{P(D)} \\
  &= \frac{\ \dfrac{1}{6}\ }{\dfrac{1}{3}} \\
  &= \frac{1}{6} \times 3 \\
  &= \frac{1}{2}.
  \end{aligned}
  $$

  **Conclusion.** Sachant que le joueur a tiré une boule dorée, la probabilité qu’il ait tiré dans $U_1$ est $\dfrac{1}{2}$ : parmi les gagnants, la moitié a tiré dans l’urne $U_1$.

  > **3. Démarche.** Le gain ne dépend que de la couleur de la boule : on retire la mise à la somme reçue, puis on calcule l’espérance.

  **Étape 1 : valeurs de $G$.** La mise est de $2$ €.

  - Avec une boule dorée, le joueur reçoit $6$ € : $G = 6 - 2 = 4$, avec la probabilité $P(D) = \dfrac{1}{3}$.
  - Avec une boule blanche, il ne reçoit rien : $G = 0 - 2 = -2$, avec la probabilité $1 - \dfrac{1}{3} = \dfrac{2}{3}$.

  | $g_i$ | $4$ | $-2$ |
  | --- | --- | --- |
  | $P(G = g_i)$ | $\dfrac{1}{3}$ | $\dfrac{2}{3}$ |

  **Étape 2 : espérance.**

  $$
  \begin{aligned}
  E(G) &= 4 \times \frac{1}{3} + (-2) \times \frac{2}{3} \\
  &= \frac{4}{3} - \frac{4}{3} \\
  &= 0.
  \end{aligned}
  $$

  **Conclusion.** L’espérance est nulle : le jeu est équitable. En moyenne, ni le joueur ni le forain ne gagne d’argent.

  > **4. Démarche.** Formule de König-Huygens, puis racine carrée.

  **Étape 1 : espérance de $G^2$.** Les carrés des valeurs sont $4^2 = 16$ et $(-2)^2 = 4$ :

  $$
  \begin{aligned}
  E\left(G^2\right) &= 16 \times \frac{1}{3} + 4 \times \frac{2}{3} \\
  &= \frac{16 + 8}{3} \\
  &= 8.
  \end{aligned}
  $$

  **Étape 2 : variance.** Comme $E(G) = 0$ :

  $$
  \begin{aligned}
  V(G) &= E\left(G^2\right) - \left(E(G)\right)^2 \\
  &= 8 - 0^2 \\
  &= 8.
  \end{aligned}
  $$

  **Étape 3 : écart-type.**

  $$
  \sigma(G) = \sqrt{8} = 2\sqrt{2} \approx 2{,}83.
  $$

  **Conclusion.** $V(G) = 8$ et $\sigma(G) = 2\sqrt{2}$, soit environ $2{,}83$ €.

  > **5.a. Démarche.** On appelle $m$ la nouvelle mise : $G$ vaut $6 - m$ ou $-m$, avec les mêmes probabilités. On résout $E(G) = -0{,}5$.

  **Étape 1 : traduction.** Si le forain gagne en moyenne $0{,}50$ € par partie, le joueur perd en moyenne $0{,}50$ € : on veut $E(G) = -0{,}5$.

  **Étape 2 : espérance en fonction de $m$.** Avec une mise de $m$ euros, $G$ vaut $6 - m$ avec la probabilité $\dfrac{1}{3}$, et $-m$ avec la probabilité $\dfrac{2}{3}$ :

  $$
  \begin{aligned}
  E(G) &= (6 - m) \times \frac{1}{3} + (-m) \times \frac{2}{3} \\
  &= \frac{6 - m - 2m}{3} \\
  &= \frac{6 - 3m}{3} \\
  &= 2 - m.
  \end{aligned}
  $$

  **Étape 3 : résolution.**

  $$
  \begin{aligned}
  2 - m = -0{,}5 &\iff m = 2 + 0{,}5 \\
  &\iff m = 2{,}5.
  \end{aligned}
  $$

  **Conclusion.** Le forain doit demander une mise de $2{,}50$ €.

  > **5.b. Démarche.** La mise reste $2$ € et l’inconnue est le lot $a$ : $G$ vaut $a - 2$ ou $-2$.

  **Étape 1 : espérance en fonction de $a$.** Le gain vaut $a - 2$ avec la probabilité $\dfrac{1}{3}$, et $-2$ avec la probabilité $\dfrac{2}{3}$ :

  $$
  \begin{aligned}
  E(G) &= (a - 2) \times \frac{1}{3} + (-2) \times \frac{2}{3} \\
  &= \frac{a - 2 - 4}{3} \\
  &= \frac{a - 6}{3}.
  \end{aligned}
  $$

  **Étape 2 : résolution.** On veut toujours $E(G) = -0{,}5$ :

  $$
  \begin{aligned}
  \frac{a - 6}{3} = -0{,}5 &\iff a - 6 = -1{,}5 \\
  &\iff a = 4{,}5.
  \end{aligned}
  $$

  **Conclusion.** Une boule dorée doit rapporter $4{,}50$ €.

  > **6. Démarche.** L’espérance est un gain moyen par partie ; sur $300$ parties, on multiplie.

  Avec une mise de $2{,}50$ €, le joueur perd en moyenne $0{,}50$ € par partie, donc le forain gagne en moyenne $0{,}50$ € par partie. Sur $300$ parties :

  $$
  300 \times 0{,}5 = 150.
  $$

  **Conclusion.** Le forain peut espérer un bénéfice d’environ $150$ € sur la soirée.

  **À retenir.** Un arbre pondéré et la formule des probabilités totales donnent la loi d’un gain obtenu en plusieurs étapes. Pour fixer une mise ou un lot, on écrit l’espérance du gain en fonction de l’inconnue et on la rend égale à la valeur voulue ($0$ pour un jeu équitable).
---
