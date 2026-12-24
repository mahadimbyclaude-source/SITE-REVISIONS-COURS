---
titre: Le carré d’un nombre premier moins un
type: application
notion: Nombres premiers et congruences
difficulte: Moyen
ordre: 9

enonce: |
  Soit $p$ un nombre premier supérieur ou égal à $5$.

  1. Expliquer pourquoi $p$ n’est divisible ni par $2$ ni par $3$.
  2. Montrer que $p^2 - 1$ est divisible par $3$.
  3. Montrer que $p^2 - 1$ est divisible par $8$. On pourra écrire $p^2 - 1 = (p - 1)(p + 1)$ et remarquer que $p - 1$ et $p + 1$ sont deux entiers pairs consécutifs.
  4. En déduire que $p^2 - 1$ est divisible par $24$. Vérifier avec $p = 5$, $p = 7$ et $p = 11$.
  5. La propriété est-elle vraie pour $p = 2$ et $p = 3$ ?

indices:
  - |
    Les seuls diviseurs positifs de $p$ sont $1$ et $p$. Modulo $3$, $p \equiv 1$ ou $p \equiv 2$.
  - |
    Parmi deux nombres pairs consécutifs, l’un est multiple de $4$. Pour conclure, $3$ et $8$ sont premiers entre eux.

correction: |
  > **1. Démarche.** On utilise la définition d’un nombre premier.

  $p$ est premier : ses seuls diviseurs positifs sont $1$ et $p$. Comme $p \geq 5$, $p$ est différent de $2$ et de $3$.

  **Conclusion.** $2$ et $3$ ne divisent pas $p$.

  > **2. Démarche.** On raisonne sur le reste de $p$ modulo $3$, qui vaut $1$ ou $2$.

  **Étape 1 : restes possibles.** $3$ ne divise pas $p$, donc $p \equiv 1$ ou $p \equiv 2\;[3]$.

  **Étape 2 : calcul.**

  | $p \equiv \dots\;[3]$ | $1$ | $2$ |
  | --- | --- | --- |
  | $p^2 \equiv \dots\;[3]$ | $1$ | $4 \equiv 1$ |
  | $p^2 - 1 \equiv \dots\;[3]$ | $0$ | $0$ |

  **Conclusion.** Dans les deux cas, $3$ divise $p^2 - 1$.

  *Autre méthode :* $3$ est premier et ne divise pas $p$. D’après le petit théorème de Fermat, $p^{3-1} = p^2 \equiv 1\;[3]$.

  > **3. Démarche.** On factorise et on étudie deux nombres pairs consécutifs.

  **Étape 1 : factorisation.** $p^2 - 1 = (p - 1)(p + 1)$.

  **Étape 2 : deux pairs consécutifs.** $p$ est impair, donc $p - 1$ est pair : $p - 1 = 2k$ et $p + 1 = 2k + 2 = 2(k + 1)$. Alors :

  $$
  p^2 - 1 = 2k \times 2(k + 1) = 4k(k + 1).
  $$

  **Étape 3 : facteur $2$ supplémentaire.** $k$ et $k + 1$ sont consécutifs : l’un des deux est pair, donc $k(k + 1) = 2m$ avec $m$ entier. Alors $p^2 - 1 = 8m$.

  **Conclusion.** $8$ divise $p^2 - 1$.

  > **4. Démarche.** $3$ et $8$ divisent $p^2 - 1$ et sont premiers entre eux : on applique le corollaire de Gauss.

  **Étape 1 : corollaire du théorème de Gauss.** $3 \mid p^2 - 1$, $8 \mid p^2 - 1$ et $\operatorname{PGCD}(3\,;\,8) = 1$, donc $3 \times 8 = 24$ divise $p^2 - 1$.

  **Étape 2 : vérifications.**

  $$
  \begin{aligned}
  5^2 - 1 &= 24 = 24 \times 1 \\
  7^2 - 1 &= 48 = 24 \times 2 \\
  11^2 - 1 &= 120 = 24 \times 5
  \end{aligned}
  $$

  **Conclusion.** Pour tout nombre premier $p \geq 5$, $24$ divise $p^2 - 1$.

  > **5. Démarche.** Calcul direct.

  $2^2 - 1 = 3$ et $3^2 - 1 = 8$ ne sont pas divisibles par $24$.

  **Conclusion.** La propriété est fausse pour $p = 2$ et $p = 3$ : l’hypothèse $p \geq 5$ est nécessaire.

  **À retenir.** Un nombre premier $p \geq 5$ n’est divisible ni par $2$ ni par $3$ : cette simple remarque, combinée à des congruences et au corollaire de Gauss, donne de nombreuses divisibilités.
---
