---
titre: Couper le plan avec des droites
type: olympiade
theme: Dénombrement
difficulte: Difficile
duree_estimee: 35
ordre: 5
enonce: |
  On trace $n$ droites dans le plan. Elles sont en **position générale** : deux droites quelconques se coupent toujours, et trois droites ne passent jamais par un même point. On note $R_n$ le nombre de régions obtenues. Ainsi, $R_0 = 1$ et $R_1 = 2$.

  1. Faire des dessins et trouver $R_2$, $R_3$ et $R_4$.
  2. On ajoute une droite à $n$ droites déjà tracées. En combien de morceaux les anciennes droites la coupent-elles ? En déduire que $R_{n + 1} = R_n + n + 1$.
  3. En déduire une formule pour $R_n$.
  4. Combien de coups de couteau droits faut-il donner, au minimum, pour couper une très grande pizza en au moins $100$ morceaux ? (On admet que la position générale donne le plus de morceaux.)
  5. Certaines régions sont **infinies**, d’autres sont **bornées** (entourées de tous les côtés). Pour $n \geq 1$, montrer qu’il y a $2n$ régions infinies, puis que le nombre de régions bornées est $\dfrac{(n - 1)(n - 2)}{2}$.
indices:
  - |
    Piste générale : suis la nouvelle droite avec ton doigt. Chaque fois qu’elle traverse une ancienne région, elle la coupe en deux. Combien de régions traverse-t-elle ?
  - |
    Plus précis : la nouvelle droite rencontre $n$ droites en $n$ points différents, donc elle est coupée en $n + 1$ morceaux. Pour la question 5, imagine un cercle immense qui contient tous les points d’intersection : combien de fois les droites le coupent-elles ?
correction: |
  > **1. Démarche.** On ajoute les droites une par une, sans parallèles et sans faire passer trois droites par le même point.

  **Conclusion.** On compte $R_2 = 4$, $R_3 = 7$ et $R_4 = 11$.

  > **2. Démarche.** On suit la nouvelle droite et on compte les régions qu’elle traverse.

  **Étape 1 : les points d’intersection.** La nouvelle droite coupe chacune des $n$ anciennes droites. Comme trois droites ne passent jamais par le même point, cela donne $n$ points différents.

  **Étape 2 : les morceaux.** Ces $n$ points partagent la nouvelle droite en $n + 1$ morceaux : $n - 1$ segments et deux demi-droites (pour $n \geq 1$).

  **Étape 3 : les régions.** Chaque morceau traverse une ancienne région et la coupe en deux. Il apparaît donc $n + 1$ régions supplémentaires.

  **Conclusion.** $R_{n + 1} = R_n + n + 1$.

  > **3. Démarche.** On part de $R_0 = 1$ et on ajoute $1$, puis $2$, puis $3$, … jusqu’à $n$.

  $$
  \begin{aligned}
  R_n &= 1 + (1 + 2 + \cdots + n) \\
  &= 1 + \frac{n(n + 1)}{2}
  \end{aligned}
  $$

  **Conclusion.** $R_n = 1 + \dfrac{n(n + 1)}{2}$. On vérifie : $R_4 = 1 + \dfrac{4 \times 5}{2} = 11$.

  > **4. Démarche.** On cherche le plus petit $n$ tel que $R_n \geq 100$.

  - $R_{13} = 1 + \dfrac{13 \times 14}{2} = 92$
  - $R_{14} = 1 + \dfrac{14 \times 15}{2} = 106$

  La suite augmente à chaque étape : $13$ coups ne suffisent pas, et $14$ suffisent.

  **Conclusion.** Il faut au minimum $14$ coups de couteau.

  > **5. Démarche.** On trace un cercle assez grand pour contenir tous les points d’intersection. Les régions infinies sont celles qui dépassent du cercle.

  **Étape 1 : le cercle et les droites.** Chaque droite coupe le grand cercle en $2$ points. Les $n$ droites donnent $2n$ points, tous différents, car les droites ne se coupent qu’à l’intérieur du cercle.

  **Étape 2 : les régions infinies.** Ces $2n$ points partagent le cercle en $2n$ arcs. À l’extérieur du cercle, les droites ne se coupent plus : chaque arc correspond à une seule région infinie, et chaque région infinie à un seul arc. Il y a donc $2n$ régions infinies.

  **Étape 3 : les régions bornées.** On les obtient par différence :

  $$
  \begin{aligned}
  R_n - 2n &= 1 + \frac{n(n + 1)}{2} - 2n \\
  &= \frac{2 + n^2 + n - 4n}{2} \\
  &= \frac{n^2 - 3n + 2}{2} \\
  &= \frac{(n - 1)(n - 2)}{2}
  \end{aligned}
  $$

  **Conclusion.** Il y a $\dfrac{(n - 1)(n - 2)}{2}$ régions bornées. On vérifie : pour $n = 3$, on trouve $1$, le triangle central.

  **À retenir.** Pour compter une figure qui grandit, on regarde ce que **la dernière étape ajoute**. On obtient une relation entre deux termes consécutifs, puis une somme que l’on sait calculer.
---
