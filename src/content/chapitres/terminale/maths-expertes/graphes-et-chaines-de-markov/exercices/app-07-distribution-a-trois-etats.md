---
titre: Évolution d’une distribution à trois états
type: application
notion: Distributions
difficulte: Moyen
ordre: 7

enonce: |
  Un pion se déplace sur trois cases $1$, $2$, $3$ alignées. À chaque étape :
  - depuis la case $1$, il reste sur place avec la probabilité $0,5$ ou va sur la case $2$ ;
  - depuis la case $2$, il va sur la case $1$ avec la probabilité $0,25$, reste sur place avec la probabilité $0,5$, ou va sur la case $3$ ;
  - depuis la case $3$, il reste sur place avec la probabilité $0,5$ ou va sur la case $2$.

  Au départ, le pion est sur la case $1$.

  1. Écrire la matrice de transition $P$.
  2. Calculer les distributions $\pi_1$ et $\pi_2$.
  3. Quelle est la probabilité que le pion soit sur la case $3$ après deux étapes ? Pouvait-il y être après une seule étape ?
  4. Vérifier que $\pi = \begin{pmatrix} 0,25 & 0,5 & 0,25 \end{pmatrix}$ est une distribution invariante.

indices:
  - |
    La ligne $2$ de $P$ est $\begin{pmatrix} 0,25 & 0,5 & 0,25 \end{pmatrix}$. Chaque ligne a pour somme $1$.
  - |
    $\pi_0 = \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$ et $\pi_{n+1} = \pi_nP$.

correction: |
  > **1. Démarche.** Une ligne par case de départ ; on complète pour que chaque ligne ait pour somme $1$.

  $$
  P = \begin{pmatrix} 0,5 & 0,5 & 0 \\ 0,25 & 0,5 & 0,25 \\ 0 & 0,5 & 0,5 \end{pmatrix}.
  $$

  > **2. Démarche.** On multiplie la distribution à droite par $P$, étape par étape.

  $\pi_0 = \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$, donc $\pi_1 = \pi_0P = \begin{pmatrix} 0,5 & 0,5 & 0 \end{pmatrix}$ (première ligne de $P$). Puis

  $$
  \pi_2 = \pi_1P = \begin{pmatrix} 0,25 + 0,125 & 0,25 + 0,25 & 0 + 0,125 \end{pmatrix} = \begin{pmatrix} 0,375 & 0,5 & 0,125 \end{pmatrix}.
  $$

  > **3. Démarche.** On lit le troisième coefficient des distributions.

  Après deux étapes, la probabilité d’être sur la case $3$ est $0,125$ (chemin $1 \to 2 \to 3$, de probabilité $0,5 \times 0,25$). Après une étape, elle est nulle : depuis la case $1$, on ne peut pas atteindre directement la case $3$.

  > **4. Démarche.** On calcule $\pi P$ et on compare à $\pi$ ; on vérifie aussi que c’est une distribution.

  $$
  \pi P = \begin{pmatrix} 0,125 + 0,125 & 0,125 + 0,25 + 0,125 & 0,125 + 0,125 \end{pmatrix} = \begin{pmatrix} 0,25 & 0,5 & 0,25 \end{pmatrix} = \pi.
  $$

  Les coefficients de $\pi$ sont positifs et de somme $1$ : $\pi$ est une distribution invariante.

  Conclusion : $\pi_1 = \begin{pmatrix} 0,5 & 0,5 & 0 \end{pmatrix}$, $\pi_2 = \begin{pmatrix} 0,375 & 0,5 & 0,125 \end{pmatrix}$, et $\begin{pmatrix} 0,25 & 0,5 & 0,25 \end{pmatrix}$ est invariante.

  **À retenir.** Pour vérifier qu’une distribution est invariante, on calcule $\pi P$ et on constate que c’est $\pi$, sans oublier de contrôler que ses coefficients sont positifs de somme $1$.
---
