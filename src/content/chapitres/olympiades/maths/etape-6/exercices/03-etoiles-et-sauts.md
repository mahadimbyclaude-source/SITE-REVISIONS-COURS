---
titre: Étoiles et sauts
type: olympiade
theme: Arithmétique
difficulte: Très difficile
duree_estimee: 60
ordre: 3
enonce: |
  On place $n$ points régulièrement sur un cercle, avec $n \geq 3$, et on les numérote de $0$ à $n - 1$. Une puce part du point $0$ et saute toujours dans le même sens, de $k$ points à chaque saut, avec $1 \leq k \leq n - 1$. Elle s’arrête quand elle revient au point $0$. On trace un segment pour chaque saut.

  On admet le résultat suivant : si un entier divise un produit, et s’il n’a aucun diviseur commun avec l’un des deux facteurs à part $1$, alors il divise l’autre facteur.

  1. Pour $n = 12$, donner la liste des points visités quand $k = 5$, puis quand $k = 8$.
  2. Soit $d$ le plus grand diviseur commun de $k$ et de $n$. Montrer que la puce visite exactement $\dfrac{n}{d}$ points.
  3. On prend $n = 2\,027$, qui est un nombre premier. Pour quelles valeurs de $k$ la puce visite-t-elle tous les points ? Combien de figures différentes obtient-on alors ?
  4. Même question avec $n = 100$.
  5. On change la règle : le premier saut est de $1$ point, le deuxième de $2$ points, le troisième de $3$ points, et ainsi de suite, sans jamais s’arrêter. Montrer que, si $n$ est une puissance de $2$, les $n$ premières positions (départ compris) sont toutes différentes.
  6. Avec cette nouvelle règle, montrer que, si $n$ est impair, la puce ne visite jamais tous les points.
indices:
  - |
    Piste générale : après $j$ sauts de longueur $k$, la puce a avancé de $jk$ points. Elle est au point $0$ exactement quand $jk$ est un multiple de $n$. Avec la nouvelle règle, elle a avancé de $1 + 2 + \cdots + j$ points.
  - |
    Plus précis : pour la question 3, compare les figures obtenues avec $k$ et avec $n - k$. Pour la question 5, deux positions sont égales si la différence des distances est un multiple de $n$ : montre que cette différence vaut $\dfrac{(i - j)(i + j + 1)}{2}$, et étudie la parité des deux facteurs.
correction: |
  > **1. Démarche.** On ajoute $k$ à chaque saut, et on retire $12$ quand on dépasse $11$.

  - $k = 5$ : $0$, $5$, $10$, $3$, $8$, $1$, $6$, $11$, $4$, $9$, $2$, $7$, puis retour à $0$. Les $12$ points sont visités.
  - $k = 8$ : $0$, $8$, $4$, puis retour à $0$. Seulement $3$ points sont visités.

  > **2. Démarche.** On cherche le premier nombre de sauts $j \geq 1$ qui ramène la puce au point $0$. On vérifie ensuite qu’elle n’est jamais passée deux fois au même endroit.

  **Étape 1 : simplifier par $d$.** On écrit $n = dn'$ et $k = dk'$. Comme $d$ est le **plus grand** diviseur commun, $n'$ et $k'$ n’ont plus de diviseur commun à part $1$.

  **Étape 2 : le premier retour.** La puce est au point $0$ quand $jk$ est un multiple de $n$, c’est-à-dire quand $jk'$ est un multiple de $n'$. D’après le résultat admis, $n'$ divise alors $j$. Le premier retour a donc lieu pour $j = n'$.

  **Étape 3 : pas de répétition avant.** Si la puce était au même point après $i$ sauts et après $j$ sauts, avec $0 \leq i < j < n'$, alors $(j - i)k$ serait un multiple de $n$. Elle serait donc revenue au point $0$ après $j - i$ sauts, soit plus tôt que prévu : c’est impossible.

  **Conclusion.** La puce visite exactement $n' = \dfrac{n}{d}$ points.

  *Vérification :* pour $n = 12$ et $k = 8$, $d = 4$ et $\dfrac{12}{4} = 3$.

  > **3. Démarche.** Tous les points sont visités quand $d = 1$. On compte ensuite les valeurs de $k$ qui donnent la même figure.

  **Étape 1 : les valeurs de $k$.** $2\,027$ est premier et $k$ est compris entre $1$ et $2\,026$ : le seul diviseur commun est $1$. La puce visite donc tous les points pour **toutes** les valeurs de $k$.

  **Étape 2 : les figures identiques.** Avancer de $n - k$ points revient à reculer de $k$ points. Les sauts de $k$ et de $n - k$ tracent donc les mêmes segments. En revanche, deux valeurs différentes de $k$ inférieures à $\dfrac{n}{2}$ donnent des segments de longueurs différentes, donc des figures différentes.

  **Étape 3 : compter.** Les $2\,026$ valeurs de $k$ se rangent par paires $\{k\,;\,n - k\}$, et ces deux nombres sont différents car $n$ est impair. Il y a $\dfrac{2\,026}{2} = 1\,013$ figures.

  **Conclusion.** On obtient $1\,013$ figures différentes : le polygone régulier ($k = 1$) et $1\,012$ étoiles.

  > **4. Démarche.** On compte les entiers $k$ entre $1$ et $99$ qui n’ont pas de diviseur commun avec $100$, à part $1$.

  **Étape 1 : traduire.** $100 = 2^2 \times 5^2$. Il faut que $k$ ne soit ni un multiple de $2$, ni un multiple de $5$.

  **Étape 2 : compter les valeurs à éliminer.** Entre $1$ et $100$, il y a $50$ multiples de $2$, $20$ multiples de $5$, et $10$ multiples de $10$, comptés deux fois. On élimine $50 + 20 - 10 = 60$ nombres.

  **Étape 3 : conclure.** Il reste $100 - 60 = 40$ valeurs de $k$. Elles vont encore par paires $\{k\,;\,100 - k\}$. La valeur $k = 50$, qui serait seule, est déjà éliminée.

  **Conclusion.** $40$ valeurs de $k$ conviennent, et elles donnent $20$ figures différentes.

  > **5. Démarche.** Après $j$ sauts, la puce a avancé de $\dfrac{j(j + 1)}{2}$ points. On suppose que deux positions sont égales, et on cherche une contradiction.

  **Étape 1 : la différence des distances.** Soit $0 \leq j < i \leq n - 1$ :

  $$
  \begin{aligned}
  & \frac{i(i + 1)}{2} - \frac{j(j + 1)}{2} \\
  =\ & \frac{i^2 - j^2 + i - j}{2} \\
  =\ & \frac{(i - j)(i + j + 1)}{2}
  \end{aligned}
  $$

  **Étape 2 : si les positions sont égales.** Avec $n = 2^m$, cette différence est un multiple de $2^m$, donc $(i - j)(i + j + 1)$ est un multiple de $2^{m + 1}$.

  **Étape 3 : la parité.** La différence des deux facteurs est $(i + j + 1) - (i - j) = 2j + 1$, un nombre impair. L’un des facteurs est donc impair. D’après le résultat admis, $2^{m + 1}$ divise l’autre facteur.

  **Étape 4 : la contradiction.** Les deux facteurs sont strictement positifs. Or $i - j \leq n - 1 < 2^{m + 1}$. De plus, $j \leq i - 1 \leq n - 2$, donc

  $$
  \begin{aligned}
  i + j + 1 &\leq (n - 1) + (n - 2) + 1 \\
  &< 2n.
  \end{aligned}
  $$

  Comme $2n = 2^{m + 1}$, aucun des facteurs ne peut être un multiple de $2^{m + 1}$.

  **Conclusion.** Les $n$ premières positions sont toutes différentes : la puce visite tous les points en $n - 1$ sauts.

  > **6. Démarche.** On montre que les positions se répètent tous les $n$ sauts. On montre ensuite que, parmi les $n$ premières, deux sont égales.

  **Étape 1 : la répétition.** De la position $j$ à la position $j + n$, la puce fait les sauts $j + 1$, $j + 2$, …, $j + n$. Elle avance de

  $$
  nj + \frac{n(n + 1)}{2} = n\left(j + \frac{n + 1}{2}\right).
  $$

  Comme $n$ est impair, $\dfrac{n + 1}{2}$ est un entier : la distance est un multiple de $n$. La puce est donc au même point.

  **Étape 2 : deux positions égales.** Après $n - 1$ sauts, la puce a avancé de $\dfrac{(n - 1)n}{2} = n \times \dfrac{n - 1}{2}$ points. C’est un multiple de $n$, car $\dfrac{n - 1}{2}$ est un entier. Elle est donc revenue au point $0$.

  **Étape 3 : conclure.** Les $n$ premières positions contiennent deux fois le point $0$ : elles donnent au plus $n - 1$ points différents. Ensuite, tout se répète.

  **Conclusion.** Si $n$ est impair, la puce ne visite jamais tous les points.

  **À retenir.** Tourner sur un cercle, c’est travailler avec des **restes**. Pour montrer que des positions sont toutes différentes, on suppose que deux sont égales et on factorise la différence : l’arithmétique fait le reste.
---
