---
titre: Divisibilité par un produit
type: application
notion: Théorème de Gauss
difficulte: Moyen
ordre: 9

enonce: |
  Soit $n$ un entier relatif. On pose $N = n^5 - n$.

  1. Montrer que $N = (n - 1)n(n + 1)\left(n^2 + 1\right)$, puis que $N$ est divisible par $2$ et par $3$.
  2. À l’aide d’un tableau de congruences modulo $5$, montrer que $N$ est divisible par $5$.
  3. En déduire que $N$ est divisible par $30$.
  4. Un entier divisible par $6$ et par $10$ est-il nécessairement divisible par $60$ ?

indices:
  - |
    $n^5 - n = n\left(n^4 - 1\right) = n\left(n^2 - 1\right)\left(n^2 + 1\right)$. Parmi deux (ou trois) entiers consécutifs, l’un est divisible par $2$ (ou par $3$).
  - |
    Utilise deux fois le corollaire du théorème de Gauss : si $a \mid N$, $b \mid N$ et $\operatorname{PGCD}(a\,;\,b) = 1$, alors $ab \mid N$.

correction: |
  > **1. Démarche.** On factorise par $n$, puis on utilise deux fois l’identité $A^2 - B^2 = (A - B)(A + B)$.

  **Étape 1 : factorisation.** On utilise deux fois $A^2 - B^2 = (A - B)(A + B)$ :

  $$
  \begin{aligned}
  N &= n\left(n^4 - 1\right) \\
  &= n\left(n^2 - 1\right)\left(n^2 + 1\right) \\
  &= (n - 1)n(n + 1)\left(n^2 + 1\right).
  \end{aligned}
  $$

  **Étape 2 : trois entiers consécutifs.** $n - 1$, $n$ et $n + 1$ sont consécutifs : l’un au moins est pair, et l’un est un multiple de $3$.

  **Conclusion.** $2 \mid N$ et $3 \mid N$.

  > **2. Démarche.** Le reste de $n^5 - n$ modulo $5$ ne dépend que du reste de $n$ : on teste les cinq cas.

  **Étape 1 : tableau.** Par exemple, $2^5 = 32 \equiv 2$, $3^5 = 243 \equiv 3$ et $4^5 \equiv (-1)^5 = -1 \equiv 4\;[5]$.

  | $n \equiv \dots\;[5]$ | $0$ | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- | --- |
  | $n^5 \equiv \dots\;[5]$ | $0$ | $1$ | $2$ | $3$ | $4$ |
  | $n^5 - n \equiv \dots\;[5]$ | $0$ | $0$ | $0$ | $0$ | $0$ |

  **Conclusion.** Dans les cinq cas, $N \equiv 0\;[5]$ : $5 \mid N$.

  > **3. Démarche.** On applique deux fois le corollaire du théorème de Gauss, en vérifiant à chaque fois que les diviseurs sont premiers entre eux.

  On utilise le corollaire du théorème de Gauss : si deux entiers premiers entre eux divisent $N$, leur produit divise $N$.

  **Étape 1 : par $6$.** $2 \mid N$, $3 \mid N$ et $\operatorname{PGCD}(2\,;\,3) = 1$, donc $6 \mid N$.

  **Étape 2 : par $30$.** $6 \mid N$, $5 \mid N$ et $\operatorname{PGCD}(6\,;\,5) = 1$, donc $30 \mid N$.

  **Conclusion.** Pour tout entier relatif $n$, $n^5 - n$ est divisible par $30$.

  > **4. Démarche.** $6$ et $10$ ne sont pas premiers entre eux : le corollaire ne s’applique pas. On cherche un contre-exemple.

  **Étape 1 : hypothèse non vérifiée.** $\operatorname{PGCD}(6\,;\,10) = 2 \neq 1$ : le corollaire du théorème de Gauss ne s’applique pas.

  **Étape 2 : contre-exemple.** $30 = 6 \times 5 = 10 \times 3$ est divisible par $6$ et par $10$, mais pas par $60$.

  **Conclusion.** Non : un entier divisible par $6$ et par $10$ n’est pas toujours divisible par $60$.

  **À retenir.** Pour montrer qu’un entier est divisible par un produit, on le montre pour chaque facteur, à condition que les facteurs soient **premiers entre eux**. Le résultat $5 \mid n^5 - n$ est un cas particulier du petit théorème de Fermat, vu au chapitre suivant.
---
