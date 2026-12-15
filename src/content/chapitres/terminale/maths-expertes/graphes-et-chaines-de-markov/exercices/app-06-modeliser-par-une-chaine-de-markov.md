---
titre: Modéliser une situation par une chaîne de Markov
type: application
notion: Matrice de transition
difficulte: Facile
ordre: 6

enonce: |
  Chaque samedi, Lina va soit à la piscine ($A$), soit à la médiathèque ($B$). Si elle est allée à la piscine un samedi, elle y retourne le samedi suivant avec la probabilité $0,9$. Si elle est allée à la médiathèque, elle va à la piscine le samedi suivant avec la probabilité $0,3$. Le premier samedi (semaine $0$), elle va à la piscine.

  On note $X_n$ le lieu où elle se rend la semaine $n$, et $\pi_n$ la distribution de $X_n$.

  1. Représenter la situation par un graphe probabiliste à deux sommets.
  2. Écrire la matrice de transition $P$, les états étant rangés dans l’ordre $A$, $B$. Vérifier qu’il s’agit bien d’une matrice de transition.
  3. Donner $\pi_0$, puis calculer $\pi_1$ et $\pi_2$. Interpréter $\pi_2$.
  4. Calculer $P^2$. Retrouver $\pi_2$ à partir de $P^2$.

indices:
  - |
    De $A$, on va en $A$ avec probabilité $0,9$ et en $B$ avec probabilité $0,1$. De $B$, on va en $A$ avec probabilité $0,3$ et en $B$ avec probabilité $0,7$.
  - |
    $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ et $\pi_{n+1} = \pi_nP$. On a aussi $\pi_2 = \pi_0P^2$.

correction: |
  > **1. Démarche.** On place les deux états et un arc pour chaque transition, avec sa probabilité ; les arcs qui partent d’un sommet ont des poids de somme $1$.

  Le graphe a deux sommets $A$ et $B$ : une boucle sur $A$ de poids $0,9$, un arc $A \to B$ de poids $0,1$, un arc $B \to A$ de poids $0,3$ et une boucle sur $B$ de poids $0,7$. (C’est le graphe représenté dans le cours.)

  > **2. Démarche.** La ligne $i$ contient les probabilités de transition depuis l’état $i$.

  $$
  P = \begin{pmatrix} 0,9 & 0,1 \\ 0,3 & 0,7 \end{pmatrix}.
  $$

  Ses coefficients sont positifs et chaque ligne a pour somme $1$ : c’est une matrice de transition.

  > **3. Démarche.** On part de $\pi_0$ et on multiplie à droite par $P$.

  $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$, $\pi_1 = \pi_0P = \begin{pmatrix} 0,9 & 0,1 \end{pmatrix}$ et

  $$
  \pi_2 = \pi_1P = \begin{pmatrix} 0,9 \times 0,9 + 0,1 \times 0,3 & 0,9 \times 0,1 + 0,1 \times 0,7 \end{pmatrix} = \begin{pmatrix} 0,84 & 0,16 \end{pmatrix}.
  $$

  La semaine $2$, Lina va à la piscine avec la probabilité $0,84$ et à la médiathèque avec la probabilité $0,16$.

  > **4. Démarche.** Calcul de $P^2$, puis $\pi_2 = \pi_0P^2$.

  $$
  P^2 = \begin{pmatrix} 0,81 + 0,03 & 0,09 + 0,07 \\ 0,27 + 0,21 & 0,03 + 0,49 \end{pmatrix} = \begin{pmatrix} 0,84 & 0,16 \\ 0,48 & 0,52 \end{pmatrix}.
  $$

  $\pi_0P^2$ est la première ligne de $P^2$, soit $\begin{pmatrix} 0,84 & 0,16 \end{pmatrix}$ : on retrouve $\pi_2$.

  Conclusion : $P = \begin{pmatrix} 0,9 & 0,1 \\ 0,3 & 0,7 \end{pmatrix}$, $\pi_1 = \begin{pmatrix} 0,9 & 0,1 \end{pmatrix}$ et $\pi_2 = \begin{pmatrix} 0,84 & 0,16 \end{pmatrix}$.

  **À retenir.** La ligne $i$ de la matrice de transition donne les probabilités de passer de l’état $i$ à chaque état ; la distribution, matrice ligne, se multiplie à droite par $P$.
---
