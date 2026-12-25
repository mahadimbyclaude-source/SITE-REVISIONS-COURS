---
titre: Cinq points dans un carré
type: olympiade
theme: Géométrie
difficulte: Difficile
duree_estimee: 25
ordre: 6
enonce: |
  1. Placer $4$ points dans un carré de côté $2$ (bords compris) de sorte que deux points quelconques soient toujours à une distance d’au moins $2$.
  2. On place maintenant $5$ points n’importe où dans ce carré. Montrer que deux d’entre eux au moins sont à une distance inférieure ou égale à $\sqrt{2}$.
  3. On place $10$ points n’importe où dans un triangle équilatéral de côté $3$. Montrer que deux d’entre eux au moins sont à une distance inférieure ou égale à $1$.
  4. Dans une cible carrée de côté $70$ cm, on tire $50$ fléchettes. Montrer que deux d’entre elles au moins sont à moins de $15$ cm l’une de l’autre.
indices:
  - |
    Piste générale : on veut appliquer le principe des tiroirs. Les objets sont les points. Il faut découper la figure en morceaux : un de moins que le nombre de points.
  - |
    Plus précis : découpe le carré en $4$ petits carrés, et le triangle en $9$ petits triangles équilatéraux. Dans un petit carré, quelle est la plus grande distance possible entre deux points ?
correction: |
  > **1. Démarche.** On place les points le plus loin possible les uns des autres : aux sommets.

  Les distances entre les quatre sommets valent $2$ (les côtés) ou $2\sqrt{2}$ (les diagonales).

  **Conclusion.** Les quatre sommets du carré conviennent.

  > **2. Démarche.** On découpe le carré en $4$ petits carrés, et on applique le principe des tiroirs avec $5$ points.

  **Étape 1 : le découpage.** On trace les deux segments qui joignent les milieux des côtés opposés. On obtient $4$ petits carrés de côté $1$, bords compris.

  **Étape 2 : les tiroirs.** Il y a $5$ points pour $4$ petits carrés : l’un d’eux contient au moins deux points. (Un point situé sur un bord commun est rangé dans l’un des petits carrés, au choix.)

  **Étape 3 : la distance.** Dans un carré de côté $1$, la plus grande distance entre deux points est la diagonale. D’après le théorème de Pythagore, elle vaut $\sqrt{1^2 + 1^2} = \sqrt{2}$.

  **Conclusion.** Les deux points de ce petit carré sont à une distance inférieure ou égale à $\sqrt{2}$.

  > **3. Démarche.** Il y a $10$ points : on cherche un découpage en $9$ morceaux, dans lesquels les distances ne dépassent pas $1$.

  **Étape 1 : le découpage.** On partage chaque côté du triangle en trois segments de longueur $1$, puis on trace les parallèles aux côtés passant par ces points. On obtient des petits triangles équilatéraux de côté $1$ : $1$ sur la première ligne, $3$ sur la deuxième et $5$ sur la troisième. Il y en a $1 + 3 + 5 = 9$.

  **Étape 2 : les tiroirs.** Avec $10$ points pour $9$ petits triangles, l’un d’eux contient au moins deux points.

  **Étape 3 : la distance.** Dans un triangle, la plus grande distance entre deux points est la longueur du plus grand côté : ici, $1$.

  **Conclusion.** Deux points au moins sont à une distance inférieure ou égale à $1$.

  > **4. Démarche.** On cherche $49$ morceaux. Comme $49 = 7 \times 7$, on découpe la cible en petits carrés.

  **Étape 1 : le découpage.** On partage la cible en $7 \times 7 = 49$ petits carrés de côté $10$ cm.

  **Étape 2 : les tiroirs.** Avec $50$ fléchettes pour $49$ carrés, deux fléchettes au moins sont dans le même petit carré.

  **Étape 3 : la distance.** Leur distance est au plus la diagonale : $10\sqrt{2} \approx 14{,}1$ cm.

  **Conclusion.** Deux fléchettes au moins sont à moins de $15$ cm l’une de l’autre.

  **À retenir.** Quand un énoncé donne $5$, $10$ ou $50$ points, pense à un découpage en $4$, $9$ ou $49$ morceaux. Le nombre de points indique souvent la forme du découpage.
---
