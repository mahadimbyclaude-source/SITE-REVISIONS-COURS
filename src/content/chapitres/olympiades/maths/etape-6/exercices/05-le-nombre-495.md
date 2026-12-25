---
titre: Le nombre qui attire tous les autres
type: olympiade
theme: Algorithmes
difficulte: Très difficile
duree_estimee: 60
ordre: 5
enonce: |
  On part d’un nombre de trois chiffres qui ne sont pas tous égaux. On range ses chiffres dans l’ordre décroissant, puis dans l’ordre croissant, et on soustrait. On recommence avec le résultat, que l’on écrit **toujours avec trois chiffres**, quitte à commencer par des zéros. Par exemple, $211$ donne $211 - 112 = 99$, que l’on écrit $099$ ; puis $099$ donne $990 - 099 = 891$.

  1. Appliquer le procédé à $732$, puis à $100$, jusqu’à ce que le résultat ne change plus.
  2. On note $a$ le plus grand des trois chiffres, $c$ le plus petit, et $e = a - c$ leur **écart**. Montrer que le résultat de la soustraction est $99e$.
  3. Montrer que les trois chiffres de $99e$ sont, dans l’ordre, $e - 1$, $9$ et $10 - e$.
  4. En déduire l’écart du nombre $99e$ pour chaque valeur de $e$ de $1$ à $9$.
  5. Montrer que, quel que soit le nombre de départ, on arrive toujours à $495$. Combien d’étapes faut-il au maximum ?
  6. On applique le même procédé aux nombres de **deux** chiffres différents. Existe-t-il un nombre qui ne change plus ? Que se passe-t-il ?
indices:
  - |
    Piste générale : le chiffre du milieu disparaît dans la soustraction. Tout le procédé dépend donc d’un seul nombre : l’écart $e$. Il n’a que neuf valeurs possibles.
  - |
    Plus précis : dans $99e$, le plus grand chiffre est $9$. Le plus petit est $e - 1$ ou $10 - e$. Fais un tableau, puis suis les flèches $e \to$ nouvel écart. Pour deux chiffres, montre que le résultat est $9e$ et refais le même travail.
correction: |
  > **1. Démarche.** On applique la règle, en gardant toujours trois chiffres.

  - $732$ : $732 - 237 = 495$, puis $954 - 459 = 495$. Le résultat ne change plus.
  - $100$ : $100 - 001 = 099$, puis $990 - 099 = 891$, puis $981 - 189 = 792$, puis $972 - 279 = 693$, puis $963 - 369 = 594$, puis $954 - 459 = 495$.

  **Conclusion.** Dans les deux cas, on arrive à $495$, et on y reste.

  > **2. Démarche.** On note $b$ le chiffre du milieu et on écrit les deux nombres avec leurs chiffres.

  $$
  \begin{aligned}
  & (100a + 10b + c) \\
  & - (100c + 10b + a) \\
  =\ & 99a - 99c \\
  =\ & 99(a - c)
  \end{aligned}
  $$

  **Conclusion.** Le résultat est $99e$. Comme les chiffres ne sont pas tous égaux, $e$ est compris entre $1$ et $9$.

  > **3. Démarche.** On écrit $99e = 100e - e$ et on fait apparaître les centaines, les dizaines et les unités.

  $$
  \begin{aligned}
  99e &= 100(e - 1) + 100 - e \\
  &= 100(e - 1) + 90 + (10 - e)
  \end{aligned}
  $$

  Comme $1 \leq e \leq 9$, les nombres $e - 1$ et $10 - e$ sont compris entre $0$ et $9$ : ce sont bien des chiffres.

  **Conclusion.** Les chiffres de $99e$ sont $e - 1$, $9$ et $10 - e$. En particulier, ils ne sont jamais tous égaux : le procédé peut toujours continuer.

  > **4. Démarche.** Le plus grand chiffre est $9$. L’écart vaut donc $9$ moins le plus petit des deux autres chiffres.

  On calcule $e - 1$ et $10 - e$, et on garde le plus petit :

  | $e$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | $e - 1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
  | $10 - e$ | $9$ | $8$ | $7$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |
  | nouvel écart | $9$ | $8$ | $7$ | $6$ | $5$ | $5$ | $6$ | $7$ | $8$ |

  **Conclusion.** Les nouveaux écarts sont $9$, $8$, $7$, $6$, $5$, $5$, $6$, $7$ et $8$.

  > **5. Démarche.** On suit les flèches du tableau : elles mènent toutes à $5$.

  **Étape 1 : le parcours des écarts.** D’après le tableau, $1 \to 9 \to 8 \to 7 \to 6 \to 5 \to 5$. De plus, $2 \to 8$, $3 \to 7$ et $4 \to 6$. Tous les écarts finissent donc à $5$, et y restent.

  **Étape 2 : la conséquence.** Dès que l’écart vaut $5$, le résultat est $99 \times 5 = 495$. L’écart de $495$ est $9 - 4 = 5$ : on ne quitte plus ce nombre.

  **Étape 3 : le nombre d’étapes.** Si le nombre de départ a pour écart $5$, une étape suffit. Le plus long parcours part de $e = 1$ : il faut $5$ étapes pour que l’écart devienne $5$, puis une dernière pour obtenir $495$.

  **Conclusion.** On arrive toujours à $495$, en $6$ étapes au maximum. C’est le cas de $100$ à la question 1.

  > **6. Démarche.** On refait le même travail avec deux chiffres : $10a + c$ et $10c + a$.

  **Étape 1 : le résultat.** $(10a + c) - (10c + a) = 9(a - c) = 9e$, avec $e$ compris entre $1$ et $9$.

  **Étape 2 : ses chiffres.** $9e = 10(e - 1) + (10 - e)$ : les deux chiffres sont $e - 1$ et $10 - e$. Leur différence est $(e - 1) - (10 - e) = 2e - 11$, qui est impaire, donc jamais nulle.

  **Étape 3 : un nombre fixe ?** Un nombre qui ne change plus aurait un écart $e$ égal au nouvel écart. Il faudrait $2e - 11 = e$, donc $e = 11$, ou $2e - 11 = -e$, donc $e = \dfrac{11}{3}$. Aucune de ces valeurs n’est un entier entre $1$ et $9$.

  **Étape 4 : ce qui se passe.** Les écarts possibles sont remplacés ainsi :

  - $1 \to 9 \to 7 \to 3 \to 5 \to 1$ ;
  - $2 \to 7$, $4 \to 3$, $6 \to 1$ et $8 \to 5$.

  On entre donc toujours dans la même boucle : $09$, $81$, $63$, $27$, $45$, puis à nouveau $09$.

  **Conclusion.** Aucun nombre de deux chiffres n’est fixe : on finit toujours par tourner dans une boucle de cinq nombres.

  **À retenir.** Un procédé qui semble dépendre de $900$ nombres ne dépendait en fait que d’un écart à $9$ valeurs. Chercher **ce qui compte vraiment** transforme un problème immense en un petit tableau.
---
