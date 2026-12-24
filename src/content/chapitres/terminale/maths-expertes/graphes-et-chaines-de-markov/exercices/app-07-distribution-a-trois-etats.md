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

  Il y a une ligne par case de départ. La probabilité manquante se trouve en complétant à $1$ : $0{,}5$ de la case $1$ vers la case $2$, $0{,}25$ de la case $2$ vers la case $3$, et $0{,}5$ de la case $3$ vers la case $2$.

  $$
  P = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \\ 0{,}25 & 0{,}5 & 0{,}25 \\ 0 & 0{,}5 & 0{,}5 \end{pmatrix}.
  $$

  *Vérification :* chaque ligne a pour somme $1$.

  > **2. Démarche.** On multiplie la distribution à droite par $P$, étape par étape.

  **Étape 1 : $\pi_1$.** Le pion part de la case $1$ : $\pi_0 = \begin{pmatrix} 1 & 0 & 0 \end{pmatrix}$. Le produit $\pi_0P$ est donc la première ligne de $P$ :

  $$
  \pi_1 = \begin{pmatrix} 0{,}5 & 0{,}5 & 0 \end{pmatrix}.
  $$

  **Étape 2 : $\pi_2$.** On calcule les trois coefficients de $\pi_1P$ :

  - case $1$ : $0{,}5 \times 0{,}5 + 0{,}5 \times 0{,}25 = 0{,}375$ ;
  - case $2$ : $0{,}5 \times 0{,}5 + 0{,}5 \times 0{,}5 = 0{,}5$ ;
  - case $3$ : $0{,}5 \times 0 + 0{,}5 \times 0{,}25 = 0{,}125$.

  **Conclusion.** $\pi_2 = \begin{pmatrix} 0{,}375 & 0{,}5 & 0{,}125 \end{pmatrix}$.

  *Vérification :* la somme est $0{,}375 + 0{,}5 + 0{,}125 = 1$.

  > **3. Démarche.** On lit le troisième coefficient des distributions.

  **Après deux étapes.** Le troisième coefficient de $\pi_2$ est $0{,}125$. Il correspond au seul chemin possible, $1 \to 2 \to 3$, de probabilité $0{,}5 \times 0{,}25 = 0{,}125$.

  **Après une étape.** Le troisième coefficient de $\pi_1$ est $0$ : depuis la case $1$, on ne peut pas aller directement sur la case $3$.

  **Conclusion.** La probabilité est $0{,}125$ après deux étapes, et le pion ne pouvait pas y être après une seule étape.

  > **4. Démarche.** On calcule $\pi P$ et on compare à $\pi$ ; on vérifie aussi que c’est une distribution.

  **Étape 1 : $\pi$ est une distribution.** Ses coefficients sont positifs, et $0{,}25 + 0{,}5 + 0{,}25 = 1$.

  **Étape 2 : calcul de $\pi P$.**

  - case $1$ : $0{,}25 \times 0{,}5 + 0{,}5 \times 0{,}25 = 0{,}125 + 0{,}125 = 0{,}25$ ;
  - case $2$ : $0{,}25 \times 0{,}5 + 0{,}5 \times 0{,}5 + 0{,}25 \times 0{,}5 = 0{,}5$ ;
  - case $3$ : $0{,}5 \times 0{,}25 + 0{,}25 \times 0{,}5 = 0{,}25$.

  **Conclusion.** $\pi P = \pi$ : $\pi$ est une distribution invariante.

  **À retenir.** Pour vérifier qu’une distribution est invariante, on calcule $\pi P$ et on constate que c’est $\pi$, sans oublier de contrôler que ses coefficients sont positifs de somme $1$.
---
