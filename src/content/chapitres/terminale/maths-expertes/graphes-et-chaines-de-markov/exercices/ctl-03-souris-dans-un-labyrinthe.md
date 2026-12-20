---
titre: Une souris dans un labyrinthe
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - calcul-matriciel
ordre: 3

enonce: |
  Un labyrinthe comporte quatre pièces numérotées $1$, $2$, $3$, $4$. Des portes relient les pièces $1$ et $2$, $1$ et $3$, $2$ et $3$, $3$ et $4$. Chaque minute, une souris quitte la pièce où elle se trouve en choisissant **au hasard, de façon équiprobable**, l’une des portes de cette pièce.

  **Partie A. Le graphe du labyrinthe.**

  1. Représenter le labyrinthe par un graphe non orienté $G$ (pièces = sommets, portes = arêtes). Donner le degré de chaque sommet.
  2. Écrire la matrice de transition $P$ de la chaîne de Markov décrivant la position de la souris.

  **Partie B. Évolution.**

  À l’instant $0$, la souris est dans la pièce $1$.

  3. Calculer $\pi_1$ et $\pi_2$.
  4. Quelle est la probabilité que la souris soit dans la pièce $4$ à l’instant $3$ ? On pourra utiliser les chemins du graphe.

  **Partie C. Distribution invariante.**

  5. On note $d_1, d_2, d_3, d_4$ les degrés des sommets et $s = d_1 + d_2 + d_3 + d_4$. Vérifier que $\pi = \begin{pmatrix} \frac{d_1}{s} & \frac{d_2}{s} & \frac{d_3}{s} & \frac{d_4}{s} \end{pmatrix}$ est une distribution invariante.
  6. Montrer que c’est la seule. On pourra poser $\pi = \begin{pmatrix} x & y & z & t \end{pmatrix}$ et exploiter les équations données par les colonnes $4$ puis $1$ de $P$.
  7. Interpréter ce résultat en termes de « temps passé » dans chaque pièce.

indices:
  - |
    Degrés : $2, 2, 3, 1$. Depuis la pièce $3$, la souris va dans chacune des pièces $1$, $2$, $4$ avec la probabilité $\dfrac{1}{3}$ ; depuis la pièce $4$, elle va forcément en $3$.
  - |
    Pour la question 4, il faut atteindre la pièce $4$ en trois déplacements : le dernier part forcément de la pièce $3$, qu’il faut atteindre en deux déplacements.
  - |
    Colonne $4$ : $t = \dfrac{z}{3}$. Colonne $1$ : $x = \dfrac{y}{2} + \dfrac{z}{3}$. Colonne $2$ : $y = \dfrac{x}{2} + \dfrac{z}{3}$.

correction: |
  **Partie A.**

  > **1. Démarche.** On traduit chaque porte par une arête et on compte.

  $G$ a pour sommets $1, 2, 3, 4$ et pour arêtes $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$. Degrés : $d_1 = 2$, $d_2 = 2$, $d_3 = 3$, $d_4 = 1$.

  > **2. Démarche.** Depuis une pièce de degré $d$, chaque pièce voisine est atteinte avec la probabilité $\dfrac{1}{d}$.

  $$
  P = \begin{pmatrix} 0 & \frac{1}{2} & \frac{1}{2} & 0 \\ \frac{1}{2} & 0 & \frac{1}{2} & 0 \\ \frac{1}{3} & \frac{1}{3} & 0 & \frac{1}{3} \\ 0 & 0 & 1 & 0 \end{pmatrix}.
  $$

  Chaque ligne a bien pour somme $1$.

  **Partie B.**

  > **3. Démarche.** $\pi_0 = \begin{pmatrix} 1 & 0 & 0 & 0 \end{pmatrix}$ et $\pi_{n+1} = \pi_nP$.

  $\pi_1$ est la première ligne de $P$ : $\pi_1 = \begin{pmatrix} 0 & \frac{1}{2} & \frac{1}{2} & 0 \end{pmatrix}$. Puis

  $$
  \pi_2 = \pi_1P = \begin{pmatrix} \frac{1}{4} + \frac{1}{6} & \frac{1}{6} & \frac{1}{4} & \frac{1}{6} \end{pmatrix} = \begin{pmatrix} \frac{5}{12} & \frac{1}{6} & \frac{1}{4} & \frac{1}{6} \end{pmatrix}.
  $$

  (La somme vaut bien $\dfrac{5 + 2 + 3 + 2}{12} = 1$.)

  > **4. Démarche.** On n’entre dans la pièce $4$ que depuis la pièce $3$ : on utilise la probabilité d’être en $3$ à l’instant $2$.

  La probabilité d’être dans la pièce $4$ à l’instant $3$ est $P(X_2 = 3) \times \dfrac{1}{3} = \dfrac{1}{4} \times \dfrac{1}{3} = \dfrac{1}{12}$. C’est aussi le quatrième coefficient de $\pi_3 = \pi_2P$, qui vaut $\dfrac{1}{4} \times \dfrac{1}{3}$ car seule la ligne $3$ de $P$ a un coefficient non nul dans la colonne $4$.

  **Partie C.**

  > **5. Démarche.** On calcule $\pi P$ avec $s = 8$, soit $\pi = \begin{pmatrix} \frac{2}{8} & \frac{2}{8} & \frac{3}{8} & \frac{1}{8} \end{pmatrix}$.

  Les coefficients de $\pi P$ sont :

  - colonne $1$ : $\dfrac{2}{8} \times \dfrac{1}{2} + \dfrac{3}{8} \times \dfrac{1}{3} = \dfrac{1}{8} + \dfrac{1}{8} = \dfrac{2}{8}$ ;
  - colonne $2$ : $\dfrac{2}{8} \times \dfrac{1}{2} + \dfrac{3}{8} \times \dfrac{1}{3} = \dfrac{2}{8}$ ;
  - colonne $3$ : $\dfrac{2}{8} \times \dfrac{1}{2} + \dfrac{2}{8} \times \dfrac{1}{2} + \dfrac{1}{8} \times 1 = \dfrac{3}{8}$ ;
  - colonne $4$ : $\dfrac{3}{8} \times \dfrac{1}{3} = \dfrac{1}{8}$.

  Donc $\pi P = \pi$, et $\pi$ a des coefficients positifs de somme $1$ : c’est une distribution invariante.

  > **6. Démarche.** On suppose $\pi P = \pi$ et on exprime tout en fonction de $z$.

  Les colonnes $4$, $1$ et $2$ de $\pi P = \pi$ (celle de la colonne $3$ s’en déduit), avec la condition de somme, forment un système. On remplace la troisième ligne par $L_2 - L_3$ : $x - y = \dfrac{y - x}{2}$, donc $\dfrac{3}{2}(x - y) = 0$, soit $x = y$.

  $$
  \begin{cases} t = \dfrac{z}{3} \\[4pt] x = \dfrac{y}{2} + \dfrac{z}{3} \\[4pt] y = \dfrac{x}{2} + \dfrac{z}{3} \\[4pt] x + y + z + t = 1 \end{cases}
  \iff
  \begin{cases} t = \dfrac{z}{3} \\[4pt] x = \dfrac{x}{2} + \dfrac{z}{3} \\[4pt] y = x \\[4pt] x + y + z + t = 1 \end{cases}
  \iff
  \begin{cases} t = \dfrac{z}{3} \\[4pt] x = \dfrac{2z}{3} \\[4pt] y = \dfrac{2z}{3} \\[4pt] \dfrac{8z}{3} = 1 \end{cases}
  \iff
  \begin{cases} t = \dfrac{1}{8} \\[4pt] x = \dfrac{2}{8} \\[4pt] y = \dfrac{2}{8} \\[4pt] z = \dfrac{3}{8} \end{cases}
  $$

  Le système a une unique solution : la distribution invariante est unique.

  > **7. Démarche.** On interprète la distribution invariante comme une proportion de temps à long terme.

  À long terme, la souris passe dans chaque pièce une proportion du temps proportionnelle au nombre de portes de cette pièce : $37,5$ % dans la pièce $3$, $25$ % dans chacune des pièces $1$ et $2$, $12,5$ % dans la pièce $4$.

  Conclusion : $\pi_2 = \begin{pmatrix} \frac{5}{12} & \frac{1}{6} & \frac{1}{4} & \frac{1}{6} \end{pmatrix}$, la souris est en pièce $4$ à l’instant $3$ avec la probabilité $\dfrac{1}{12}$, et l’unique distribution invariante est $\begin{pmatrix} \frac{1}{4} & \frac{1}{4} & \frac{3}{8} & \frac{1}{8} \end{pmatrix}$, proportionnelle aux degrés.

  **À retenir.** Pour une marche aléatoire sur un graphe non orienté (passage équiprobable vers chaque voisin), la distribution invariante est proportionnelle aux degrés des sommets.
---
