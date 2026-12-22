---
titre: Amis et inconnus
type: llg
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - Raisonnement par récurrence (Terminale)
ordre: 1
enonce: |
  Dans une fête, deux personnes sont soit amies, soit inconnues l’une de l’autre. L’amitié est réciproque, et personne n’est ami avec soi-même.

  1. Montrer que, dans une fête d’au moins deux personnes, deux personnes ont toujours le même nombre d’amis présents.
  2. Peut-il y avoir neuf personnes dans une fête où chacune a exactement cinq amis présents ?
  3. Montrer que, parmi six personnes quelconques, on peut toujours en trouver trois qui sont toutes amies entre elles, ou trois qui sont toutes inconnues entre elles.
  4. Est-ce encore vrai avec cinq personnes ?
  5. Soit $p \geq 1$ un entier. Dans une fête de $2p$ personnes, on suppose qu’il n’y a pas trois personnes toutes amies entre elles. Montrer qu’il y a au plus $p^2$ paires d’amis. Peut-on atteindre ce nombre ?
indices:
  - |
    Piste générale : représente la fête par un graphe, avec une arête entre deux amis. Pour 1, liste les degrés possibles : peut-il y avoir à la fois quelqu’un qui connaît tout le monde et quelqu’un qui ne connaît personne ?
  - |
    Plus précis : pour 3, choisis une personne : parmi les cinq autres, au moins trois sont ses amies, ou au moins trois lui sont inconnues. Pour 5, raisonne par récurrence sur $p$, en retirant deux personnes amies : combien d’amitiés disparaissent au maximum ?
correction: |
  > **1. Démarche.** On compte les valeurs possibles du nombre d’amis. Il y en a autant que de personnes, mais deux d’entre elles sont incompatibles : deux personnes doivent donc avoir le même nombre.

  Soit $n \geq 2$ le nombre de personnes. Chacune a entre $0$ et $n - 1$ amis, soit $n$ valeurs possibles.

  Les valeurs $0$ et $n - 1$ ne peuvent pas apparaître toutes les deux : une personne qui a $n - 1$ amis connaît tout le monde, donc tout le monde a au moins un ami. Il y a donc au plus $n - 1$ valeurs réellement prises par les $n$ personnes. D’après le principe des tiroirs, deux personnes ont le même nombre d’amis.

  > **2. Démarche.** On utilise la propriété du cours : la somme des degrés d’un graphe est le double du nombre d’arêtes, donc elle est paire.

  Si une telle fête existait, la somme des degrés serait $9 \times 5 = 45$. Or cette somme est égale au double du nombre d’arêtes : elle est paire. C’est une contradiction, donc une telle fête n’existe pas.

  > **3. Démarche.** On se place du point de vue d’une seule personne : elle a forcément trois amis ou trois inconnus. On regarde alors les relations entre ces trois-là.

  Soit $A$ l’une des six personnes. Les cinq autres sont soit ses amies, soit des inconnues pour elle. L’un des deux groupes contient au moins trois personnes (sinon il y en aurait au plus $2 + 2 = 4$).

  **Premier cas : $A$ a au moins trois amis**, notés $B$, $C$ et $D$.

  - Si deux d’entre eux sont amis, par exemple $B$ et $C$, alors $A$, $B$ et $C$ sont tous amis entre eux.
  - Sinon, $B$, $C$ et $D$ sont tous inconnus entre eux.

  **Second cas : au moins trois personnes sont inconnues de $A$.** On échange les mots « ami » et « inconnu » dans le raisonnement précédent : on trouve trois inconnus ou trois amis.

  Dans tous les cas, le résultat est démontré.

  > **4. Démarche.** Pour montrer que ce n’est plus vrai, un seul contre-exemple suffit. On cherche un graphe le plus régulier possible.

  Non. On place cinq personnes autour d’une table ronde, et on suppose que chacune est amie avec ses deux voisines, et seulement avec elles. Le graphe est un cycle $A$, $B$, $C$, $D$, $E$.

  - **Pas trois amis.** Parmi trois personnes d’une table de cinq, deux au moins ne sont pas voisines : pour que trois personnes soient voisines deux à deux, il faudrait un cycle de longueur $3$.
  - **Pas trois inconnus.** Parmi trois personnes d’une table de cinq, deux au moins sont voisines : une personne n’a que deux non-voisines, et celles-ci sont voisines entre elles. Par exemple, $A$ n’est pas voisine de $C$ et de $D$, mais $C$ et $D$ sont voisines.

  Avec cinq personnes, le résultat est faux : six est le plus petit nombre possible.

  > **5. Démarche.** On raisonne par récurrence sur $p$, en retirant deux personnes amies. Comme il n’y a pas de triangle, une troisième personne ne peut être amie qu’avec l’une des deux : cela limite le nombre d’amitiés perdues.

  Pour $p \geq 1$, on note $H(p)$ : « tout graphe à $2p$ sommets sans triangle a au plus $p^2$ arêtes ».

  **Initialisation.** Avec $2$ sommets, il y a au plus une arête, et $1^2 = 1$ : $H(1)$ est vraie.

  **Hérédité.** Soit $p \geq 1$ tel que $H(p)$ soit vraie. On considère un graphe sans triangle à $2(p + 1) = 2p + 2$ sommets. S’il n’a aucune arête, le résultat est évident. Sinon, soit $x$ et $y$ deux sommets reliés par une arête. On retire $x$ et $y$. Les arêtes du graphe sont alors de trois sortes :

  - l’arête entre $x$ et $y$ : il y en a $1$ ;
  - les arêtes entre $x$ ou $y$ et l’un des $2p$ autres sommets. Un autre sommet ne peut pas être relié à la fois à $x$ et à $y$, sinon il formerait un triangle avec eux : il y a donc au plus $2p$ arêtes de cette sorte ;
  - les arêtes entre les $2p$ sommets restants. Ces sommets forment un graphe sans triangle : d’après $H(p)$, il y en a au plus $p^2$.

  Le nombre total d’arêtes est au plus $p^2 + 2p + 1 = (p + 1)^2$ : $H(p + 1)$ est vraie.

  **Conclusion.** Pour tout $p \geq 1$, il y a au plus $p^2$ paires d’amis.

  **Ce nombre est atteint** : on partage les $2p$ personnes en deux groupes de $p$, et on suppose que chacun est ami avec tous les membres de l’autre groupe et avec personne dans le sien. Il y a $p \times p = p^2$ paires d’amis. Parmi trois personnes, deux au moins sont dans le même groupe, donc ne sont pas amies : il n’y a pas de triangle.

  Par exemple, dans une fête de $10$ personnes, dès qu’il y a au moins $26$ paires d’amis, trois personnes sont forcément toutes amies entre elles.

  **À retenir.** Les problèmes de graphes se résolvent souvent sans calcul : un comptage des degrés, le principe des tiroirs, ou le point de vue d’un seul sommet. Pour une récurrence sur un graphe, on retire des sommets bien choisis et on compte ce qui disparaît.
---
