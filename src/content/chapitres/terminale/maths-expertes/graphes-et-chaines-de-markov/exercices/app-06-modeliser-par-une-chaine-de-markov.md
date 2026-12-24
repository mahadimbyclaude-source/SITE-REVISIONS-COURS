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

  **Étape 1 : arcs et poids.** La somme des poids des arcs qui partent d’un sommet est $1$ :

  | Départ | Arrivée | Poids |
  | --- | --- | --- |
  | $A$ | $A$ (boucle) | $0{,}9$ |
  | $A$ | $B$ | $1 - 0{,}9 = 0{,}1$ |
  | $B$ | $A$ | $0{,}3$ |
  | $B$ | $B$ (boucle) | $1 - 0{,}3 = 0{,}7$ |

  **Conclusion.** Le graphe a deux sommets $A$ et $B$, avec une boucle sur chacun et un arc dans chaque sens. C’est le graphe représenté dans le cours.

  > **2. Démarche.** La ligne $i$ contient les probabilités de transition depuis l’état $i$.

  **Étape 1 : matrice.** La première ligne donne les probabilités depuis $A$, et la seconde celles depuis $B$ :

  $$
  P = \begin{pmatrix} 0{,}9 & 0{,}1 \\ 0{,}3 & 0{,}7 \end{pmatrix}.
  $$

  **Étape 2 : vérification.** Tous les coefficients sont positifs. La somme de chaque ligne est $1$ : $0{,}9 + 0{,}1 = 1$ et $0{,}3 + 0{,}7 = 1$.

  **Conclusion.** $P$ est bien une matrice de transition.

  > **3. Démarche.** On part de $\pi_0$ et on multiplie à droite par $P$.

  **Étape 1 : distribution initiale.** La semaine $0$, Lina va à la piscine de façon certaine : $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$.

  **Étape 2 : calcul de $\pi_1$.** $\pi_1 = \pi_0P = \begin{pmatrix} 0{,}9 & 0{,}1 \end{pmatrix}$.

  **Étape 3 : calcul de $\pi_2$.**

  - Premier coefficient : $0{,}9 \times 0{,}9 + 0{,}1 \times 0{,}3 = 0{,}81 + 0{,}03 = 0{,}84$.
  - Second coefficient : $0{,}9 \times 0{,}1 + 0{,}1 \times 0{,}7 = 0{,}09 + 0{,}07 = 0{,}16$.

  Donc $\pi_2 = \pi_1P = \begin{pmatrix} 0{,}84 & 0{,}16 \end{pmatrix}$.

  **Conclusion.** La semaine $2$, Lina va à la piscine avec la probabilité $0{,}84$ et à la médiathèque avec la probabilité $0{,}16$.

  > **4. Démarche.** Calcul de $P^2$, puis $\pi_2 = \pi_0P^2$.

  **Étape 1 : calcul de $P^2$.**

  $$
  \begin{aligned}
  P^2 &= \begin{pmatrix} 0{,}81 + 0{,}03 & 0{,}09 + 0{,}07 \\ 0{,}27 + 0{,}21 & 0{,}03 + 0{,}49 \end{pmatrix} \\
  &= \begin{pmatrix} 0{,}84 & 0{,}16 \\ 0{,}48 & 0{,}52 \end{pmatrix}.
  \end{aligned}
  $$

  **Étape 2 : retour à $\pi_2$.** $\pi_2 = \pi_0P^2$. Comme $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$, ce produit est la première ligne de $P^2$.

  **Conclusion.** On retrouve $\pi_2 = \begin{pmatrix} 0{,}84 & 0{,}16 \end{pmatrix}$.

  **À retenir.** La ligne $i$ de la matrice de transition donne les probabilités de passer de l’état $i$ à chaque état ; la distribution, matrice ligne, se multiplie à droite par $P$.
---
