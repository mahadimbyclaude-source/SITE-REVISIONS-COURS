---
titre: Le jeu des allumettes
type: olympiade
theme: Jeux et stratégies
difficulte: Moyen
duree_estimee: 25
ordre: 10
enonce: |
  Vingt allumettes sont posées sur une table. Deux joueurs jouent à tour de rôle. À son tour, un joueur retire $1$, $2$ ou $3$ allumettes. Celui qui prend la **dernière** allumette gagne.

  1. C’est à ton tour de jouer, et il reste $3$ allumettes. Que fais-tu ? Et s’il en reste $4$ ?
  2. Montrer que, si les deux joueurs jouent parfaitement, c’est le **deuxième** joueur qui gagne la partie avec $20$ allumettes. Décrire sa stratégie.
  3. Qui gagne avec $2\,027$ allumettes, et comment ?
  4. On change la règle : celui qui prend la dernière allumette **perd**. Qui gagne avec $20$ allumettes ?
indices:
  - |
    Piste générale : commence par les petites parties. Pour $1$, $2$, $3$, $4$, $5$, … allumettes, cherche si le joueur qui doit jouer est en position gagnante ou perdante.
  - |
    Plus précis : quand l’adversaire retire $k$ allumettes, on peut toujours en retirer $4 - k$. Que devient le nombre d’allumettes après ces deux coups ? Pour la question 4, cherche les positions perdantes de la nouvelle règle : $1$, puis $5$, puis…
correction: |
  > **1. Démarche.** On regarde ce que chaque coup laisse à l’adversaire.

  - S’il reste $3$ allumettes, je les prends toutes : je gagne.
  - S’il en reste $4$, je peux en laisser $3$, $2$ ou $1$. Dans les trois cas, l’adversaire prend tout et gagne.

  **Conclusion.** Avec $3$ allumettes, je gagne. Avec $4$ allumettes, je perds si l’adversaire joue bien : c’est une position **perdante**.

  > **2. Démarche.** On veut toujours laisser à l’adversaire un multiple de $4$. On vérifie que c’est possible à chaque tour.

  **Étape 1 : la stratégie.** Quand le premier joueur retire $k$ allumettes, avec $k = 1$, $2$ ou $3$, le deuxième en retire $4 - k$. C’est permis, car $4 - k$ vaut $3$, $2$ ou $1$.

  **Étape 2 : ce qui se passe.** À chaque tour complet, $4$ allumettes disparaissent. Le premier joueur se retrouve donc avec $20$, puis $16$, $12$, $8$, $4$ et enfin $0$ allumettes.

  **Étape 3 : la fin.** Quand il ne reste plus rien, c’est au premier joueur de jouer : la dernière allumette a donc été prise par le deuxième.

  **Conclusion.** Le deuxième joueur gagne en complétant toujours à $4$.

  > **3. Démarche.** On regarde si $2\,027$ est un multiple de $4$. Sinon, le premier joueur peut s’y ramener dès le premier coup.

  $2\,027 = 4 \times 506 + 3$. Le premier joueur retire $3$ allumettes : il en laisse $2\,024$, un multiple de $4$. Il complète ensuite à $4$ à chaque tour, comme à la question 2.

  **Conclusion.** Avec $2\,027$ allumettes, c’est le **premier** joueur qui gagne.

  > **4. Démarche.** On cherche les positions perdantes de la nouvelle règle, en partant des petites parties.

  **Étape 1 : les petites positions.** Avec $1$ allumette, on doit la prendre : on perd. Avec $2$, $3$ ou $4$, on peut en laisser exactement $1$ à l’adversaire : on gagne. Avec $5$, on laisse $4$, $3$ ou $2$ : l’adversaire gagne.

  **Étape 2 : la régularité.** Les positions perdantes sont $1$, $5$, $9$, $13$, $17$, … : les nombres qui ont pour reste $1$ dans la division par $4$. On les conserve encore en complétant à $4$.

  **Étape 3 : la partie à $20$.** Le premier joueur retire $3$ allumettes et en laisse $17$. Ensuite, il complète à $4$ : l’adversaire reçoit $17$, $13$, $9$, $5$, puis $1$ allumette, qu’il est obligé de prendre.

  **Conclusion.** Avec cette règle, c’est le **premier** joueur qui gagne.

  **À retenir.** Pour analyser un jeu, on part de la **fin**. Une position est perdante si tous les coups mènent à une position gagnante pour l’adversaire. Elle est gagnante s’il existe **un** coup vers une position perdante.
---
