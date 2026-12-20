---
titre: Un modèle météo à trois états
type: application
notion: Distribution invariante
difficulte: Moyen
ordre: 9

enonce: |
  Dans une ville, chaque jour est classé ensoleillé ($S$), nuageux ($N$) ou pluvieux ($R$). On modélise le temps par une chaîne de Markov de matrice de transition, les états étant rangés dans l’ordre $S$, $N$, $R$ :
  $$
  P = \begin{pmatrix} 0,5 & 0,5 & 0 \\ 0,25 & 0,5 & 0,25 \\ 0,25 & 0,25 & 0,5 \end{pmatrix}.
  $$

  1. Interpréter le coefficient $0,25$ situé ligne $3$, colonne $1$. Peut-il pleuvoir le lendemain d’un jour ensoleillé ?
  2. Aujourd’hui (jour $0$), il pleut. Calculer la distribution du temps au jour $2$.
  3. Déterminer la distribution invariante $\pi = \begin{pmatrix} x & y & z \end{pmatrix}$.
  4. Interpréter le résultat : sur une longue période, quelle proportion de jours de pluie peut-on attendre ? On admet que la distribution $\pi_n$ converge vers $\pi$.

indices:
  - |
    $\pi P = \pi$ donne trois équations ; la troisième s’écrit $0,25y + 0,5z = z$, soit $y = 2z$.
  - |
    Exprime $x$ et $y$ en fonction de $z$, puis utilise $x + y + z = 1$.

correction: |
  > **1. Démarche.** Le coefficient ligne $i$, colonne $j$ est la probabilité de passer de l’état $i$ à l’état $j$ en une étape.

  Le coefficient ligne $3$ ($R$), colonne $1$ ($S$) signifie : un jour de pluie est suivi d’un jour ensoleillé avec la probabilité $0,25$. Le coefficient ligne $1$, colonne $3$ est nul : il ne pleut jamais le lendemain d’un jour ensoleillé (dans ce modèle).

  > **2. Démarche.** $\pi_0 = \begin{pmatrix} 0 & 0 & 1 \end{pmatrix}$, puis deux multiplications à droite par $P$.

  $\pi_1 = \pi_0P$ est la troisième ligne de $P$ : $\pi_1 = \begin{pmatrix} 0,25 & 0,25 & 0,5 \end{pmatrix}$. Puis

  $$
  \pi_2 = \pi_1P = \begin{pmatrix} 0,125 + 0,0625 + 0,125 & 0,125 + 0,125 + 0,125 & 0 + 0,0625 + 0,25 \end{pmatrix} = \begin{pmatrix} 0,3125 & 0,375 & 0,3125 \end{pmatrix}.
  $$

  Au jour $2$, il pleut avec la probabilité $0,3125$.

  > **3. Démarche.** On écrit les équations de $\pi P = \pi$, on exprime tout en fonction de $z$, puis on utilise la somme.

  $\pi P = \pi$ équivaut à

  $$
  \begin{cases} 0,5x + 0,25y + 0,25z = x \\ 0,5x + 0,5y + 0,25z = y \\ 0,25y + 0,5z = z \end{cases}
  $$

  La troisième équation donne $0,25y = 0,5z$, soit $y = 2z$. La première donne $0,5x = 0,25y + 0,25z = 0,75z$, soit $x = 1,5z$. La deuxième est alors vérifiée : $0,75z + z + 0,25z = 2z = y$.

  On ajoute la condition de somme $x + y + z = 1$ :

  $$
  \begin{cases} x = 1{,}5z \\ y = 2z \\ x + y + z = 1 \end{cases}
  \iff
  \begin{cases} x = 1{,}5z \\ y = 2z \\ 4{,}5z = 1 \end{cases}
  \iff
  \begin{cases} x = \dfrac{1}{3} \\[4pt] y = \dfrac{4}{9} \\[4pt] z = \dfrac{2}{9} \end{cases}
  $$

  $$
  \pi = \begin{pmatrix} \frac{1}{3} & \frac{4}{9} & \frac{2}{9} \end{pmatrix}.
  $$

  > **4. Démarche.** La distribution invariante décrit le comportement à long terme.

  À long terme, la probabilité qu’un jour soit pluvieux est proche de $\dfrac{2}{9} \approx 0,22$ : on peut s’attendre à environ $22$ % de jours de pluie, $33$ % de jours ensoleillés et $44$ % de jours nuageux.

  Conclusion : $\pi_2 = \begin{pmatrix} 0,3125 & 0,375 & 0,3125 \end{pmatrix}$ et la distribution invariante est $\begin{pmatrix} \frac{1}{3} & \frac{4}{9} & \frac{2}{9} \end{pmatrix}$.

  **À retenir.** Pour une chaîne à trois états, le système $\pi P = \pi$ a une équation redondante : on exprime deux inconnues en fonction de la troisième, puis on conclut avec la condition de somme $1$.
---
