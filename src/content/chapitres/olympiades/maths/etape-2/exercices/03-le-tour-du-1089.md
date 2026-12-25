---
titre: Le tour du 1089
type: olympiade
theme: Arithmétique
difficulte: Moyen
duree_estimee: 20
ordre: 3
enonce: |
  Un magicien demande à un spectateur de suivre ces instructions :

  - choisis un nombre à trois chiffres, dont le chiffre des centaines dépasse celui des unités d’au moins $2$ ;
  - écris ses chiffres dans l’ordre inverse, et soustrais ce nouveau nombre du premier ;
  - prends le résultat, écris ses chiffres dans l’ordre inverse, et **additionne** ces deux nombres.

  Le magicien annonce le résultat sans rien demander.

  1. Faire le calcul avec $732$, puis avec un autre nombre de ton choix.
  2. On note $a$, $b$ et $c$ les chiffres des centaines, des dizaines et des unités du nombre choisi. Montrer que le résultat de la soustraction est $99(a - c)$.
  3. On pose $k = a - c$, donc $2 \leq k \leq 9$. Quels sont les trois chiffres de $99k$ ?
  4. Démontrer que le tour marche toujours.
indices:
  - |
    Piste générale : le nombre dont les chiffres sont $a$, $b$, $c$ vaut $100a + 10b + c$. Écris de même le nombre renversé.
  - |
    Plus précis : écris les multiples de $99$ de $198$ à $891$ et observe leurs chiffres. Pour le prouver, utilise $99k = 100k - k$, puis écris ce nombre sous la forme $100 \times \ldots + 10 \times 9 + \ldots$
correction: |
  > **1. Démarche.** On suit les instructions pas à pas.

  - $732 - 237 = 495$.
  - $495 + 594 = 1\,089$.

  Avec $851$ : $851 - 158 = 693$, puis $693 + 396 = 1\,089$.

  **Conclusion.** On trouve $1\,089$ dans les deux cas : c’est sans doute le nombre annoncé par le magicien.

  > **2. Démarche.** On traduit les nombres avec leurs chiffres, puis on soustrait.

  Le nombre choisi vaut $100a + 10b + c$. Le nombre renversé vaut $100c + 10b + a$.

  $$
  \begin{aligned}
  & (100a + 10b + c) \\
  & - (100c + 10b + a) \\
  =\ & 99a - 99c \\
  =\ & 99(a - c)
  \end{aligned}
  $$

  **Conclusion.** Le chiffre $b$ disparaît, et le résultat est $99(a - c)$.

  > **3. Démarche.** On écrit $99k = 100k - k$, et on fait apparaître des centaines, des dizaines et des unités.

  **Étape 1 : une écriture adaptée.** Pour pouvoir enlever $k$, on « casse » une centaine en $90 + 10$ :

  $$
  \begin{aligned}
  99k &= 100k - k \\
  &= 100(k - 1) + 100 - k \\
  &= 100(k - 1) + 90 + (10 - k)
  \end{aligned}
  $$

  **Étape 2 : vérifier que ce sont des chiffres.** Comme $2 \leq k \leq 9$, on a $1 \leq k - 1 \leq 8$ et $1 \leq 10 - k \leq 8$. Ce sont bien des chiffres.

  **Conclusion.** Les chiffres de $99k$ sont, dans l’ordre, $k - 1$, $9$ et $10 - k$.

  *Vérification :* pour $k = 5$, on trouve $4$, $9$, $5$, et $99 \times 5 = 495$.

  > **4. Démarche.** On additionne $99k$ et le nombre renversé, en utilisant les chiffres trouvés à la question 3.

  Le nombre renversé a pour chiffres $10 - k$, $9$ et $k - 1$. On additionne séparément :

  - les centaines : $(k - 1) + (10 - k) = 9$ ;
  - les dizaines : $9 + 9 = 18$ ;
  - les unités : $(10 - k) + (k - 1) = 9$.

  $$
  9 \times 100 + 18 \times 10 + 9 = 1\,089
  $$

  **Conclusion.** La lettre $k$ a disparu : le résultat est toujours $1\,089$.

  **À retenir.** Quand un exercice parle des **chiffres** d’un nombre, on écrit ce nombre $100a + 10b + c$. Tout devient alors un simple calcul avec des lettres.
---
