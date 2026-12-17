---
titre: Parité, divisibilité et irrationalité
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - implication
ordre: 2

enonce: |
  Dans tout l’exercice, les lettres $a$, $b$, $n$, $p$, $q$ désignent des entiers.

  **Partie A. Les multiples de 3**

  1. Montrer que si $n$ est divisible par $3$, alors $n^2$ est divisible par $3$.
  2. Montrer que si $n$ n’est pas divisible par $3$, alors $n^2$ n’est pas divisible par $3$. On distinguera les cas $n = 3k + 1$ et $n = 3k + 2$.
  3. En déduire que $n^2$ est divisible par $3$ si et seulement si $n$ est divisible par $3$.
  4. Montrer par l’absurde que $\sqrt{3}$ est irrationnel.

  **Partie B. Une équivalence**

  5. Montrer que si $a + b$ est pair, alors $a - b$ est pair, puis que $a^2 - b^2$ est divisible par $4$.
  6. Montrer par contraposée que si $a^2 - b^2$ est divisible par $4$, alors $a + b$ est pair. Conclure.

  **Partie C. Une implication surprenante**

  7. Montrer que pour tout entier naturel $n$, $n^2 + n + 1$ est impair.
  8. L’implication « pour tout entier naturel $n$, si $n^2 + n + 1$ est pair, alors $n = 7$ » est-elle vraie ?

indices:
  - |
    Question 2 : développe $(3k + 1)^2$ et $(3k + 2)^2$, et écris-les sous la forme $3m + 1$. Question 4 : suppose $\sqrt{3} = \dfrac{p}{q}$ avec une fraction irréductible, et imite la démonstration du cours pour $\sqrt{2}$.
  - |
    Question 5 : $a - b = (a + b) - 2b$. Question 6 : si $a + b$ est impair, alors $a - b$ aussi, et le produit de deux impairs est impair. Question 8 : une implication dont l’hypothèse est toujours fausse est toujours vraie.

correction: |
  > **1. Démarche.** On écrit $n = 3k$ et on calcule $n^2$.

  Si $n = 3k$, alors $n^2 = 9k^2 = 3(3k^2)$ est divisible par $3$.

  > **2. Démarche.** Un entier non divisible par $3$ a pour reste $1$ ou $2$ : on traite les deux cas.

  Si $n = 3k + 1$ : $n^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1$. Si $n = 3k + 2$ : $n^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$. Dans les deux cas, $n^2$ a pour reste $1$ dans la division par $3$ : il n’est pas divisible par $3$.

  > **3. Démarche.** La question 1 est le sens « $\Leftarrow$ », la question 2 est la contraposée du sens « $\Rightarrow$ ».

  La question 2 est la contraposée de « $n^2$ divisible par $3$ $\Rightarrow$ $n$ divisible par $3$ » : cette implication est donc vraie. Avec la question 1, on obtient l’équivalence.

  > **4. Démarche.** On suppose $\sqrt{3}$ rationnel, et on montre que $p$ et $q$ sont tous les deux multiples de $3$.

  Supposons $\sqrt{3} = \dfrac{p}{q}$, avec $p$ et $q$ entiers naturels non nuls et la fraction irréductible. Alors $p^2 = 3q^2$ : $p^2$ est divisible par $3$, donc $p$ aussi (question 3), $p = 3k$. Alors $9k^2 = 3q^2$, soit $q^2 = 3k^2$ : $q^2$ est divisible par $3$, donc $q$ aussi. Ainsi $3$ divise $p$ et $q$, ce qui contredit l’irréductibilité. Donc $\sqrt{3}$ est irrationnel.

  > **5. Démarche.** On écrit $a - b$ à l’aide de $a + b$, puis on factorise $a^2 - b^2$.

  Si $a + b$ est pair, alors $a - b = (a + b) - 2b$ est pair, comme différence de deux nombres pairs. En écrivant $a + b = 2u$ et $a - b = 2v$ : $a^2 - b^2 = (a - b)(a + b) = 4uv$ est divisible par $4$.

  > **6. Démarche.** La contraposée est « si $a + b$ est impair, alors $a^2 - b^2$ n’est pas divisible par $4$ ».

  Supposons $a + b$ impair. Alors $a - b = (a + b) - 2b$ est impair aussi, et $a^2 - b^2 = (a - b)(a + b)$ est un produit de deux impairs : il est impair, donc pas divisible par $4$. La contraposée est vraie, donc l’implication aussi. Avec la question 5 : $a + b$ est pair $\iff$ $a^2 - b^2$ est divisible par $4$.

  > **7. Démarche.** On factorise $n^2 + n$.

  $n^2 + n = n(n + 1)$ est le produit de deux entiers consécutifs, donc il est pair, et $n^2 + n + 1$ est impair.

  > **8. Démarche.** On regarde quand l’hypothèse est vraie.

  Elle est vraie ! D’après la question 7, l’hypothèse « $n^2 + n + 1$ est pair » est fausse pour tout $n$ : il n’existe aucun contre-exemple (un $n$ pour lequel l’hypothèse est vraie et la conclusion fausse). La conclusion « $n = 7$ » n’a aucune importance.

  **À retenir.** Pour démontrer une équivalence, on démontre souvent un sens directement et l’autre par contraposée. Une implication dont l’hypothèse n’est jamais vérifiée est vraie.
---
