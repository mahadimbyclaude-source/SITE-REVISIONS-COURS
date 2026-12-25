---
titre: Quatre jeux, une même idée
type: olympiade
theme: Jeux et stratégies
difficulte: Difficile
duree_estimee: 40
ordre: 10
enonce: |
  Dans chaque jeu, deux joueurs jouent à tour de rôle. On cherche lequel des deux peut gagner à coup sûr, et comment.

  1. **Les deux tas.** Il y a deux tas de $10$ jetons. À son tour, un joueur choisit un tas et retire autant de jetons qu’il veut (au moins un) dans ce tas. Celui qui prend le dernier jeton gagne. Et si les tas ont $10$ et $15$ jetons ?
  2. **La table ronde.** Les joueurs posent des pièces de monnaie identiques sur une table ronde, sans chevauchement et sans dépasser. Celui qui ne peut plus poser de pièce perd. La table est assez grande pour au moins une pièce.
  3. **La tablette.** Une tablette de chocolat a $4$ lignes de $6$ carrés. À son tour, un joueur choisit **un** des morceaux et le casse en deux, le long d’une ligne. Celui qui ne peut plus casser perd.
  4. **Le carré empoisonné.** Une tablette a $5$ lignes de $8$ carrés. Le carré en bas à gauche est empoisonné. À son tour, un joueur casse la tablette en deux le long d’une ligne et **mange** la partie qui ne contient pas le poison. Celui qui reçoit le carré empoisonné tout seul perd.
indices:
  - |
    Piste générale : pour les jeux 1, 2 et 4, cherche une situation symétrique que tu peux toujours rétablir après le coup de l’adversaire. Pour le jeu 3, joue quelques parties et compte le nombre total de coups.
  - |
    Plus précis : dans le jeu 2, où poser la toute première pièce pour que toute la table devienne symétrique ? Dans le jeu 4, quelles tablettes jouent le rôle des « deux tas égaux » ?
correction: |
  > **1. Démarche.** Avec deux tas égaux, on peut toujours copier le coup de l’adversaire dans l’autre tas.

  **Étape 1 : deux tas de $10$.** Quand le premier joueur retire des jetons d’un tas, les tas deviennent différents. Le deuxième joueur retire **le même nombre** de jetons dans l’autre tas : les tas sont à nouveau égaux.

  **Étape 2 : la fin.** Après chaque coup du deuxième joueur, les tas sont égaux. Le deuxième peut donc toujours répondre. Le jeu se termine, car le nombre de jetons diminue : c’est le deuxième joueur qui laisse deux tas vides et prend le dernier jeton.

  **Étape 3 : $10$ et $15$ jetons.** Le premier joueur retire $5$ jetons du grand tas. Les tas sont égaux, et c’est à l’adversaire de jouer.

  **Conclusion.** Avec deux tas de $10$, le **deuxième** joueur gagne. Avec $10$ et $15$ jetons, c’est le **premier**.

  > **2. Démarche.** On utilise la symétrie par rapport au centre de la table. Le centre est le seul point qui est son propre symétrique : il faut l’occuper tout de suite.

  **Étape 1 : le premier coup.** Le premier joueur pose une pièce exactement au centre.

  **Étape 2 : la réponse.** Ensuite, chaque fois que l’adversaire pose une pièce, le premier joueur pose la sienne à l’endroit symétrique par rapport au centre.

  **Étape 3 : c’est toujours possible.** Avant le coup de l’adversaire, la disposition est symétrique. Si une place est libre, la place symétrique l’est aussi. De plus, ces deux places ne se chevauchent pas : sinon, la pièce de l’adversaire recouvrirait le centre, qui est déjà occupé.

  **Conclusion.** Le **premier** joueur peut toujours répondre : il gagne.

  > **3. Démarche.** On compte le nombre de morceaux. Il ne dépend pas de la façon de jouer.

  **Étape 1 : l’effet d’un coup.** Au départ, il y a $1$ morceau. Chaque coup remplace un morceau par deux : il y en a un de plus.

  **Étape 2 : la fin.** On ne peut plus casser quand il ne reste que des carrés isolés : $4 \times 6 = 24$ morceaux. Il y a donc eu exactement $23$ coups, quels que soient les choix.

  **Étape 3 : qui joue le dernier coup ?** Le premier joueur joue les coups $1$, $3$, $5$, …, $23$ : c’est lui qui casse en dernier.

  **Conclusion.** Le **premier** joueur gagne, même s’il joue au hasard !

  > **4. Démarche.** On cherche les positions perdantes. Une tablette carrée joue le rôle des « deux tas égaux » du jeu 1.

  **Étape 1 : le lien avec le jeu 1.** Casser la tablette, c’est diminuer le nombre de lignes **ou** le nombre de colonnes, d’autant que l’on veut, en gardant au moins une ligne et une colonne. Une tablette de $5$ lignes et $8$ colonnes se comporte comme deux tas de $4$ et $7$ jetons.

  **Étape 2 : le premier coup.** Le premier joueur casse la tablette pour laisser un carré de $5$ lignes et $5$ colonnes.

  **Étape 3 : la réponse.** L’adversaire doit casser : la tablette n’est plus carrée. Le premier joueur la rend carrée à nouveau, en enlevant autant de lignes que l’adversaire a enlevé de colonnes, ou l’inverse.

  **Étape 4 : la fin.** L’adversaire reçoit toujours une tablette carrée, de plus en plus petite. Il finit par recevoir le carré empoisonné tout seul.

  **Conclusion.** Le **premier** joueur gagne.

  **À retenir.** Avant de chercher une stratégie compliquée, teste deux idées : la **symétrie** (copier l’adversaire) et le **nombre de coups** (il est parfois fixé d’avance). Et compare toujours un nouveau jeu à ceux que tu connais déjà.
---
