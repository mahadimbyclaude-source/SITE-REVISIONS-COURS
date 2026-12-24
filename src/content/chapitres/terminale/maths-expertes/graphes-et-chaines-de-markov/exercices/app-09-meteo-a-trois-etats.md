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

  **Ligne $3$, colonne $1$.** La ligne $3$ correspond à $R$ et la colonne $1$ à $S$ : un jour de pluie est suivi d’un jour ensoleillé avec la probabilité $0{,}25$.

  **Pluie après un jour ensoleillé.** C’est la ligne $1$ et la colonne $3$ : ce coefficient est $0$.

  **Conclusion.** Dans ce modèle, il ne peut pas pleuvoir le lendemain d’un jour ensoleillé.

  > **2. Démarche.** $\pi_0 = \begin{pmatrix} 0 & 0 & 1 \end{pmatrix}$, puis deux multiplications à droite par $P$.

  **Étape 1 : $\pi_1$.** Il pleut au jour $0$ : $\pi_0 = \begin{pmatrix} 0 & 0 & 1 \end{pmatrix}$. Le produit $\pi_0P$ est la troisième ligne de $P$ :

  $$
  \pi_1 = \begin{pmatrix} 0{,}25 & 0{,}25 & 0{,}5 \end{pmatrix}.
  $$

  **Étape 2 : $\pi_2 = \pi_1P$.**

  - $S$ : $0{,}25 \times 0{,}5 + 0{,}25 \times 0{,}25 + 0{,}5 \times 0{,}25 = 0{,}3125$ ;
  - $N$ : $0{,}25 \times 0{,}5 + 0{,}25 \times 0{,}5 + 0{,}5 \times 0{,}25 = 0{,}375$ ;
  - $R$ : $0{,}25 \times 0 + 0{,}25 \times 0{,}25 + 0{,}5 \times 0{,}5 = 0{,}3125$.

  **Conclusion.** $\pi_2 = \begin{pmatrix} 0{,}3125 & 0{,}375 & 0{,}3125 \end{pmatrix}$ : au jour $2$, il pleut avec la probabilité $0{,}3125$.

  > **3. Démarche.** On écrit les équations de $\pi P = \pi$, on exprime tout en fonction de $z$, puis on utilise la somme.

  **Étape 1 : équations.** $\pi P = \pi$ équivaut à :

  $$
  \begin{cases} 0{,}5x + 0{,}25y + 0{,}25z = x \\ 0{,}5x + 0{,}5y + 0{,}25z = y \\ 0{,}25y + 0{,}5z = z \end{cases}
  $$

  **Étape 2 : tout exprimer en fonction de $z$.**

  - La troisième équation donne $0{,}25y = 0{,}5z$, donc $y = 2z$.
  - La première donne $0{,}5x = 0{,}25y + 0{,}25z = 0{,}75z$, donc $x = 1{,}5z$.
  - La deuxième est alors vérifiée : $0{,}75z + z + 0{,}25z = 2z = y$.

  **Étape 3 : condition de somme.**

  $$
  \begin{aligned}
  & \begin{cases} x = 1{,}5z \\ y = 2z \\ x + y + z = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 1{,}5z \\ y = 2z \\ 4{,}5z = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = \dfrac{1}{3} \\[4pt] y = \dfrac{4}{9} \\[4pt] z = \dfrac{2}{9} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** La distribution invariante est $\pi = \begin{pmatrix} \frac{1}{3} & \frac{4}{9} & \frac{2}{9} \end{pmatrix}$.

  > **4. Démarche.** La distribution invariante décrit le comportement à long terme.

  $\pi_n$ converge vers $\pi$ : après un grand nombre de jours, la probabilité qu’un jour soit pluvieux est proche de $z = \dfrac{2}{9} \approx 0{,}22$.

  **Conclusion.** Sur une longue période, on peut attendre environ $22$ % de jours de pluie, $33$ % de jours ensoleillés et $44$ % de jours nuageux.

  **À retenir.** Pour une chaîne à trois états, le système $\pi P = \pi$ a une équation redondante : on exprime deux inconnues en fonction de la troisième, puis on conclut avec la condition de somme $1$.
---
