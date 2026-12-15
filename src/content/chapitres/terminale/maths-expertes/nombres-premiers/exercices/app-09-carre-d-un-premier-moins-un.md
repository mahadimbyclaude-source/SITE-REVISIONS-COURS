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

  Les diviseurs positifs de $p$ sont $1$ et $p$. Comme $p \geq 5$, ni $2$ ni $3$ ne sont égaux à $p$ : ils ne divisent pas $p$.

  > **2. Démarche.** On raisonne sur le reste de $p$ modulo $3$, qui vaut $1$ ou $2$.

  Si $p \equiv 1\;[3]$, $p^2 \equiv 1$. Si $p \equiv 2\;[3]$, $p^2 \equiv 4 \equiv 1$. Dans les deux cas, $p^2 - 1 \equiv 0\;[3]$.

  (On peut aussi invoquer le petit théorème de Fermat : $3$ ne divise pas $p$, donc $p^{3-1} = p^2 \equiv 1\;[3]$.)

  > **3. Démarche.** On factorise et on étudie deux nombres pairs consécutifs.

  $p$ est impair, donc $p - 1$ et $p + 1$ sont pairs, et ce sont deux nombres pairs consécutifs : on peut écrire $p - 1 = 2k$ et $p + 1 = 2k + 2 = 2(k + 1)$. Alors

  $$
  p^2 - 1 = 4k(k + 1).
  $$

  Parmi les entiers consécutifs $k$ et $k + 1$, l’un est pair : $k(k + 1)$ est pair, et $8$ divise $4k(k + 1)$.

  > **4. Démarche.** $3$ et $8$ divisent $p^2 - 1$ et sont premiers entre eux : on applique le corollaire de Gauss.

  Donc $24 = 3 \times 8$ divise $p^2 - 1$. Vérifications : $5^2 - 1 = 24$, $7^2 - 1 = 48 = 24 \times 2$, $11^2 - 1 = 120 = 24 \times 5$.

  > **5. Démarche.** Calcul direct.

  $2^2 - 1 = 3$ et $3^2 - 1 = 8$ ne sont pas divisibles par $24$ : la propriété est fausse pour $p = 2$ et $p = 3$, ce qui montre que l’hypothèse $p \geq 5$ a bien servi.

  Conclusion : pour tout nombre premier $p \geq 5$, $24$ divise $p^2 - 1$.

  **À retenir.** Un nombre premier $p \geq 5$ n’est divisible ni par $2$ ni par $3$ : cette simple remarque, combinée à des congruences et au corollaire de Gauss, donne de nombreuses divisibilités.
---
