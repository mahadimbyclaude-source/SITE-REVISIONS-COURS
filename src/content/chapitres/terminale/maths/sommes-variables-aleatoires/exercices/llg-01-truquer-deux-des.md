---
titre: Truquer deux dés pour rendre la somme équitable
type: llg
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - sommes-variables-aleatoires
  - Second degré (Première)
ordre: 1
enonce: |
  Avec deux dés ordinaires, la somme $7$ est bien plus fréquente que la somme $2$. Peut-on modifier les dés pour que toutes les sommes soient **équiprobables** ? Dans tout l’exercice, les lancers de deux dés (ou de deux pièces) sont indépendants.

  1. **Deux pièces truquées.** La première donne $1$ avec la probabilité $p$ et $0$ sinon, la seconde donne $1$ avec la probabilité $q$ et $0$ sinon. Peut-on choisir $p$ et $q$ pour que la somme prenne les valeurs $0$, $1$ et $2$ avec la même probabilité ?
  2. **Deux dés truqués.** Les faces de deux dés sont numérotées de $1$ à $6$, mais on peut choisir librement la probabilité de chaque face, différemment pour les deux dés. Peut-on faire en sorte que les onze sommes, de $2$ à $12$, soient équiprobables ?
  3. **Deux dés renumérotés.** Le premier dé est un dé ordinaire équilibré. Le second est équilibré aussi, mais on peut écrire sur ses six faces les entiers naturels que l’on veut, avec des répétitions. On veut que la somme prenne toutes les valeurs de $1$ à $12$ avec la même probabilité.
     - **a.** Sans chercher les numéros, déterminer l’espérance et la variance que doit avoir le résultat du second dé.
     - **b.** Déterminer tous les numérotages possibles du second dé.
  4. Toujours avec un premier dé ordinaire, numéroter le second dé pour que la somme prenne toutes les valeurs de $1$ à $36$ avec la même probabilité.
indices:
  - |
    Piste générale : les sommes extrêmes ne s’obtiennent que d’une seule façon. Écris leurs probabilités, puis regarde ce qu’elles imposent à une somme du milieu.
  - |
    Plus précis : pour 2, compare $P(S = 7)$ à $P(S = 2)$ et à $P(S = 12)$, en utilisant $x + y \geq 2\sqrt{xy}$ pour $x$ et $y$ positifs. Pour 3.b, quelle est la plus petite valeur possible sur le second dé ? Et la plus grande ? Avec quelles probabilités ?
correction: |
  > **1. Démarche.** On écrit les probabilités des deux sommes extrêmes : cela donne la somme et le produit de $p$ et $q$, donc une équation du second degré.

  Soit $S$ la somme. On veut $P(S = 2) = \dfrac{1}{3}$ et $P(S = 0) = \dfrac{1}{3}$ (alors $P(S = 1) = \dfrac{1}{3}$ aussi). Par indépendance :

  $$
  \begin{cases} pq = \dfrac{1}{3} \\[2mm] (1 - p)(1 - q) = \dfrac{1}{3} \end{cases}
  \iff
  \begin{cases} pq = \dfrac{1}{3} \\[2mm] 1 - (p + q) + pq = \dfrac{1}{3} \end{cases}
  \iff
  \begin{cases} pq = \dfrac{1}{3} \\[2mm] p + q = 1 \end{cases}
  $$

  Les réels $p$ et $q$ seraient les racines de $X^2 - X + \dfrac{1}{3}$, dont le discriminant est $1 - \dfrac{4}{3} = -\dfrac{1}{3} < 0$. Il n’y a pas de solution : c’est impossible.

  > **2. Démarche.** On utilise la même idée : les sommes $2$ et $12$ fixent deux produits de probabilités, et ces deux produits obligent la somme $7$ à être trop fréquente.

  On note $a_1$ et $a_6$ les probabilités d’obtenir $1$ et $6$ avec le premier dé, $b_1$ et $b_6$ avec le second. Supposons que les onze sommes aient toutes la probabilité $\dfrac{1}{11}$. La somme $2$ ne s’obtient que par $1 + 1$, et la somme $12$ que par $6 + 6$ :

  $$
  a_1b_1 = \frac{1}{11} \qquad \text{et} \qquad a_6b_6 = \frac{1}{11}.
  $$

  La somme $7$ s’obtient, entre autres, par $1 + 6$ et par $6 + 1$, donc $P(S = 7) \geq a_1b_6 + a_6b_1$.

  Pour tous réels positifs $x$ et $y$, $(\sqrt{x} - \sqrt{y})^2 \geq 0$, donc $x + y \geq 2\sqrt{xy}$. Avec $x = a_1b_6$ et $y = a_6b_1$ :

  $$
  P(S = 7) \geq 2\sqrt{a_1b_6 \times a_6b_1} = 2\sqrt{(a_1b_1)(a_6b_6)} = \frac{2}{11}.
  $$

  C’est contradictoire avec $P(S = 7) = \dfrac{1}{11}$. Quels que soient les trucages, on ne peut pas rendre les onze sommes équiprobables.

  > **3.a. Démarche.** L’espérance d’une somme est la somme des espérances. Comme les dés sont indépendants, il en va de même pour les variances. On calcule celles de la somme voulue et du dé ordinaire, puis on soustrait.

  On note $D$ le résultat du dé ordinaire, $B$ celui du second dé et $S = D + B$.

  **Pour $D$.** $E(D) = \dfrac{1 + 2 + \cdots + 6}{6} = \dfrac{7}{2}$ et $V(D) = \dfrac{1^2 + 2^2 + \cdots + 6^2}{6} - \left(\dfrac{7}{2}\right)^2 = \dfrac{91}{6} - \dfrac{49}{4} = \dfrac{35}{12}$.

  **Pour $S$**, équiprobable sur les entiers de $1$ à $12$ : $E(S) = \dfrac{78}{12} = \dfrac{13}{2}$ et

  $$
  V(S) = \frac{1^2 + 2^2 + \cdots + 12^2}{12} - \left(\frac{13}{2}\right)^2 = \frac{650}{12} - \frac{169}{4} = \frac{143}{12}.
  $$

  **Pour $B$**, par linéarité de l’espérance et par indépendance :

  $$
  E(B) = \frac{13}{2} - \frac{7}{2} = 3 \qquad \text{et} \qquad V(B) = \frac{143}{12} - \frac{35}{12} = 9.
  $$

  > **3.b. Démarche.** On regarde encore les sommes extrêmes : $1$ et $12$ ne s’obtiennent que d’une façon, ce qui donne tout de suite les numéros et leur nombre.

  **Analyse.** La plus petite somme possible est $1 + \min(B)$ : elle doit valoir $1$, donc le plus petit numéro du second dé est $0$. La plus grande est $6 + \max(B)$ : elle doit valoir $12$, donc le plus grand numéro est $6$.

  La somme $1$ ne s’obtient que par $D = 1$ et $B = 0$, donc $\dfrac{1}{6} \times P(B = 0) = \dfrac{1}{12}$ et $P(B = 0) = \dfrac{1}{2}$. De même, la somme $12$ ne s’obtient que par $D = 6$ et $B = 6$, donc $P(B = 6) = \dfrac{1}{2}$. Ces deux probabilités ont pour somme $1$ : il n’y a pas d’autre numéro. Comme le dé est équilibré, trois faces portent $0$ et trois faces portent $6$.

  **Synthèse.** Avec les numéros $0$, $0$, $0$, $6$, $6$, $6$ : si $B = 0$, la somme va de $1$ à $6$ ; si $B = 6$, elle va de $7$ à $12$. Chaque valeur de $1$ à $12$ s’obtient d’une seule façon, avec la probabilité $\dfrac{1}{6} \times \dfrac{1}{2} = \dfrac{1}{12}$. Ce numérotage convient, et c’est le seul.

  On retrouve bien $E(B) = 3$ et $V(B) = 9$, puisque $B$ est toujours à la distance $3$ de sa moyenne.

  > **4. Démarche.** Il y a $36$ couples de faces et $36$ sommes voulues : chaque somme doit être obtenue exactement une fois. On décale le dé ordinaire de $6$ en $6$, comme pour écrire un nombre en base $6$.

  On numérote le second dé $0$, $6$, $12$, $18$, $24$, $30$. Pour chaque valeur $b$ de $B$, la somme parcourt les six entiers de $b + 1$ à $b + 6$. Ces six groupes de six entiers se suivent sans se chevaucher : de $1$ à $6$, de $7$ à $12$, …, de $31$ à $36$. Chaque entier de $1$ à $36$ s’obtient donc par un seul des $36$ couples équiprobables, avec la probabilité $\dfrac{1}{36}$.

  **À retenir.** Pour étudier la loi d’une somme, on commence par ses valeurs extrêmes : elles ne s’obtiennent que d’une façon et donnent des équations très simples. L’inégalité $x + y \geq 2\sqrt{xy}$ suffit ensuite à prouver une impossibilité. Changer les probabilités ne peut rien y faire, changer les numéros règle le problème.
---
