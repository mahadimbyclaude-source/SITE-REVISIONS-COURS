---
titre: Le classement des pages web
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - calcul-matriciel
ordre: 3
enonce: |
  Pour classer les pages web, un moteur de recherche imagine un internaute qui navigue au hasard. On considère un mini-web de trois pages $1$, $2$, $3$ : la page $1$ contient un lien vers la page $2$ et un lien vers la page $3$, la page $2$ un lien vers la page $3$, et la page $3$ un lien vers la page $1$.

  **Partie A. L’internaute qui clique au hasard**

  À chaque étape, l’internaute clique sur l’un des liens de la page où il se trouve, choisi de façon équiprobable.

  1. Représenter le graphe orienté du mini-web, puis écrire la matrice de transition $P$ de la chaîne de Markov qui décrit la page visitée.
  2. Déterminer la distribution invariante $\pi$ de cette chaîne. Quelle page est la mieux classée ?
  3. Expliquer pourquoi, si une page ne contenait qu’un lien vers elle-même, ce modèle donnerait un mauvais classement.

  **Partie B. L’internaute qui se téléporte**

  Pour corriger ce défaut, on modifie le modèle : à chaque étape, avec probabilité $0{,}8$, l’internaute clique au hasard sur un lien de sa page ; avec probabilité $0{,}2$, il tape l’adresse d’une page choisie au hasard parmi les trois.

  4. Montrer que la nouvelle matrice de transition est $G = 0{,}8\,P + \dfrac{0{,}2}{3}J$, où $J$ est la matrice $3 \times 3$ dont tous les coefficients valent $1$. Écrire $G$.
  5. Soit $p = \begin{pmatrix} p_1 & p_2 & p_3 \end{pmatrix}$ une matrice ligne à coefficients positifs de somme $1$. Montrer que $pJ = \begin{pmatrix} 1 & 1 & 1 \end{pmatrix}$, puis que $pG = p$ si et seulement si
     $$
     p = 0{,}8\,pP + \frac{1}{15}\begin{pmatrix} 1 & 1 & 1 \end{pmatrix}.
     $$
  6. En déduire la distribution invariante de $G$, puis le classement des pages. On donnera les valeurs exactes et des valeurs approchées à $10^{-3}$ près.
  7. On admet que, puisque tous les coefficients de $G$ sont strictement positifs, la loi $\pi_n$ de la page visitée converge vers cette distribution invariante, quelle que soit la page de départ. Interpréter le score de chaque page.

  **Partie C. Ajouter un lien**

  8. Le webmaster de la page $2$ ajoute un lien vers la page $1$. Écrire la nouvelle matrice $P'$ (sans téléportation), puis déterminer la nouvelle distribution invariante de $G' = 0{,}8\,P' + \dfrac{0{,}2}{3}J$. Comment le classement change-t-il ?
indices:
  - |
    Piste générale : la ligne $i$ de la matrice de transition donne les probabilités de passer de la page $i$ à chaque page. Pour la distribution invariante, écris les trois équations de $\pi P = \pi$ et ajoute la condition $\pi_1 + \pi_2 + \pi_3 = 1$.
  - |
    Plus précis : $\pi = \begin{pmatrix} \frac{2}{5} & \frac{1}{5} & \frac{2}{5} \end{pmatrix}$. Pour la question 6, l’équation de la question 5 donne $p_1 = 0{,}8\,p_3 + \frac{1}{15}$, $p_2 = 0{,}4\,p_1 + \frac{1}{15}$ et $p_3 = 0{,}4\,p_1 + 0{,}8\,p_2 + \frac{1}{15}$ : exprime tout en fonction de $p_1$.
correction: |
  > **1. Démarche.** Chaque page répartit la probabilité $1$ équitablement entre ses liens.

  Le graphe a les arcs $1 \to 2$, $1 \to 3$, $2 \to 3$ et $3 \to 1$. La page $1$ a deux liens (probabilité $\frac{1}{2}$ chacun), les pages $2$ et $3$ en ont un :

  $$
  P = \begin{pmatrix} 0 & \frac{1}{2} & \frac{1}{2} \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}.
  $$

  > **2. Démarche.** On écrit $\pi P = \pi$ coordonnée par coordonnée, on exprime tout en fonction de $\pi_1$, puis on normalise.

  $\pi P = \pi$ s’écrit $\pi_3 = \pi_1$, $\frac{1}{2}\pi_1 = \pi_2$ et $\frac{1}{2}\pi_1 + \pi_2 = \pi_3$ (cette dernière est alors automatiquement vérifiée). Avec la condition de somme :

  $$
  \begin{cases} \pi_3 = \pi_1 \\[4pt] \pi_2 = \dfrac{1}{2}\pi_1 \\[4pt] \pi_1 + \pi_2 + \pi_3 = 1 \end{cases}
  \iff
  \begin{cases} \pi_3 = \pi_1 \\[4pt] \pi_2 = \dfrac{1}{2}\pi_1 \\[4pt] \dfrac{5}{2}\pi_1 = 1 \end{cases}
  \iff
  \begin{cases} \pi_1 = \dfrac{2}{5} \\[4pt] \pi_2 = \dfrac{1}{5} \\[4pt] \pi_3 = \dfrac{2}{5} \end{cases}
  $$

  Donc :

  $$
  \pi = \begin{pmatrix} \frac{2}{5} & \frac{1}{5} & \frac{2}{5} \end{pmatrix}.
  $$

  Les pages $1$ et $3$ sont ex æquo, devant la page $2$.

  > **3. Démarche.** On regarde ce que devient l’internaute s’il arrive sur une telle page.

  Une page qui ne pointe que vers elle-même est un piège : une fois arrivé, l’internaute n’en ressort jamais. La distribution invariante donnerait tout le poids (probabilité $1$) à cette page, et $0$ à toutes les autres, quel que soit leur intérêt. Le classement n’aurait plus de sens.

  > **4. Démarche.** Formule des probabilités totales selon que l’internaute clique ou se téléporte.

  Depuis la page $i$, l’internaute va en page $j$ avec probabilité $0{,}8\,p_{ij} + 0{,}2 \times \frac{1}{3}$ : il clique (probabilité $0{,}8$) et suit le lien vers $j$, ou il se téléporte (probabilité $0{,}2$) et tombe sur $j$ (probabilité $\frac{1}{3}$). Donc $G = 0{,}8\,P + \frac{0{,}2}{3}J$, avec $\frac{0{,}2}{3} = \frac{1}{15}$ et $0{,}8 = \frac{12}{15}$ :

  $$
  G = \begin{pmatrix} \frac{1}{15} & \frac{7}{15} & \frac{7}{15} \\ \frac{1}{15} & \frac{1}{15} & \frac{13}{15} \\ \frac{13}{15} & \frac{1}{15} & \frac{1}{15} \end{pmatrix}.
  $$

  > **5. Démarche.** Chaque coefficient de $pJ$ est la somme des $p_i$ ; puis on développe $pG$.

  Chaque coefficient de $pJ$ vaut $p_1 + p_2 + p_3 = 1$, donc $pJ = \begin{pmatrix} 1 & 1 & 1 \end{pmatrix}$. Alors $pG = 0{,}8\,pP + \frac{1}{15}pJ = 0{,}8\,pP + \frac{1}{15}\begin{pmatrix} 1 & 1 & 1 \end{pmatrix}$, et $pG = p$ équivaut à l’égalité annoncée.

  > **6. Démarche.** On écrit les trois équations, on exprime $p_2$ puis $p_3$ en fonction de $p_1$, et on reporte dans la première.

  $pP = \begin{pmatrix} p_3 & \frac{1}{2}p_1 & \frac{1}{2}p_1 + p_2 \end{pmatrix}$. L’équation de la question 5 donne :

  $$
  \begin{cases} p_1 = 0{,}8\,p_3 + \frac{1}{15} \\[4pt] p_2 = 0{,}4\,p_1 + \frac{1}{15} \\[4pt] p_3 = 0{,}4\,p_1 + 0{,}8\,p_2 + \frac{1}{15} \end{cases}
  $$

  En reportant $p_2$ dans la troisième équation : $p_3 = 0{,}4\,p_1 + 0{,}32\,p_1 + \frac{0{,}8}{15} + \frac{1}{15} = 0{,}72\,p_1 + 0{,}12$. Puis, en reportant $p_3$ dans la première : $p_1 = 0{,}8(0{,}72\,p_1 + 0{,}12) + \frac{1}{15} = 0{,}576\,p_1 + 0{,}096 + \frac{1}{15}$, soit $0{,}424\,p_1 = \frac{1{,}44 + 1}{15} = \frac{2{,}44}{15}$. Le système équivaut donc à

  $$
  \begin{cases} 0{,}424\,p_1 = \frac{2{,}44}{15} \\[4pt] p_2 = 0{,}4\,p_1 + \frac{1}{15} \\[4pt] p_3 = 0{,}72\,p_1 + 0{,}12 \end{cases}
  \iff
  \begin{cases} p_1 = \frac{61}{159} \\[4pt] p_2 = \frac{35}{159} \\[4pt] p_3 = \frac{63}{159} \end{cases}
  $$

  En effet, $p_1 = \frac{2{,}44}{6{,}36} = \frac{61}{159}$, puis $p_2 = \frac{2}{5} \times \frac{61}{159} + \frac{1}{15} = \frac{122 + 53}{795} = \frac{35}{159}$ et $p_3 = 0{,}72 \times \frac{61}{159} + 0{,}12 = \frac{43{,}92 + 19{,}08}{159} = \frac{63}{159}$. Ces nombres sont positifs et de somme $1$. La distribution invariante est

  $$
  \begin{pmatrix} \frac{61}{159} & \frac{35}{159} & \frac{63}{159} \end{pmatrix} \approx \begin{pmatrix} 0{,}384 & 0{,}220 & 0{,}396 \end{pmatrix}.
  $$

  Classement : page $3$, puis page $1$, puis page $2$. La téléportation départage les pages $1$ et $3$ : la page $3$ reçoit tout le « vote » de la page $2$ et la moitié de celui de la page $1$.

  > **7. Démarche.** On interprète la limite de $\pi_n$ comme une proportion de temps.

  Après un grand nombre d’étapes, la probabilité que l’internaute soit sur la page $3$ est proche de $0{,}396$, quelle que soit la page de départ : à long terme, il passe environ $39{,}6$ % de son temps sur la page $3$, $38{,}4$ % sur la page $1$ et $22{,}0$ % sur la page $2$. Ce score mesure la « popularité » d’une page : une page est bien classée si des pages bien classées pointent vers elle.

  > **8. Démarche.** On écrit $P'$, puis on reprend la méthode de la question 6.

  La page $2$ a maintenant deux liens :

  $$
  P' = \begin{pmatrix} 0 & \frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & 0 & \frac{1}{2} \\ 1 & 0 & 0 \end{pmatrix}.
  $$

  Les équations deviennent

  $$
  \begin{cases} p_1 = 0{,}4\,p_2 + 0{,}8\,p_3 + \frac{1}{15} \\[4pt] p_2 = 0{,}4\,p_1 + \frac{1}{15} \\[4pt] p_3 = 0{,}4\,p_1 + 0{,}4\,p_2 + \frac{1}{15} \end{cases}
  $$

  Avec $p_2 = 0{,}4\,p_1 + \frac{1}{15}$, la troisième donne $p_3 = 0{,}56\,p_1 + \frac{1{,}4}{15}$. La première donne alors

  $$
  p_1 = 0{,}16\,p_1 + \frac{0{,}4}{15} + 0{,}448\,p_1 + \frac{1{,}12}{15} + \frac{1}{15}, \qquad \text{soit} \qquad 0{,}392\,p_1 = \frac{2{,}52}{15} = 0{,}168.
  $$

  Le système équivaut donc à

  $$
  \begin{cases} 0{,}392\,p_1 = 0{,}168 \\[4pt] p_2 = 0{,}4\,p_1 + \frac{1}{15} \\[4pt] p_3 = 0{,}56\,p_1 + \frac{1{,}4}{15} \end{cases}
  \iff
  \begin{cases} p_1 = \frac{3}{7} \\[4pt] p_2 = \frac{5}{21} \\[4pt] p_3 = \frac{1}{3} \end{cases}
  $$

  car $p_1 = \frac{0{,}168}{0{,}392} = \frac{3}{7}$, $p_2 = \frac{2}{5} \times \frac{3}{7} + \frac{1}{15} = \frac{18 + 7}{105} = \frac{5}{21}$, et $p_3 = 0{,}56 \times \frac{3}{7} + \frac{1{,}4}{15} = \frac{3{,}6 + 1{,}4}{15} = \frac{1}{3}$ (on retrouve bien $p_1 + p_2 + p_3 = 1$).

  $$
  \begin{pmatrix} \frac{3}{7} & \frac{5}{21} & \frac{1}{3} \end{pmatrix} \approx \begin{pmatrix} 0{,}429 & 0{,}238 & 0{,}333 \end{pmatrix}.
  $$

  La page $1$ passe en tête, la page $3$ recule à la deuxième place. Surprise : la page $2$ améliore aussi son propre score (de $0{,}220$ à $0{,}238$), car le lien qu’elle donne à la page $1$ lui revient en partie, la page $1$ pointant vers elle.

  **À retenir.** Le score d’une page est la probabilité invariante d’une chaîne de Markov : on la trouve en résolvant $\pi G = \pi$ avec la somme des coefficients égale à $1$. Ajouter une petite probabilité de « téléportation » rend tous les coefficients strictement positifs, ce qui garantit l’unicité de la distribution invariante et la convergence.
---
