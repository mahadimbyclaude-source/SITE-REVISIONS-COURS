---
titre: Divisibilité de n puissance 7 moins n par 42
type: application
notion: Petit théorème de Fermat
difficulte: Moyen
ordre: 8

enonce: |
  Soit $n$ un entier naturel. On pose $A = n^7 - n$.

  1. Montrer que $A$ est divisible par $7$.
  2. Montrer que $A$ est divisible par $2$ et par $3$. On pourra utiliser $n^2 \equiv n\;[2]$ et $n^3 \equiv n\;[3]$.
  3. En déduire que $A$ est divisible par $42$.
  4. Vérifier le résultat pour $n = 2$ et $n = 3$.

indices:
  - |
    Le petit théorème de Fermat, sous la forme $n^p \equiv n\;[p]$, est valable pour tout entier $n$, sans hypothèse.
  - |
    Modulo $3$ : $n^7 = n^3 \times n^3 \times n$. Modulo $2$ : $n^7 = (n^2)^3 \times n$. Pour conclure, $2$, $3$, $7$ sont premiers entre eux deux à deux.

correction: |
  > **1. Démarche.** On applique le petit théorème de Fermat avec $p = 7$, sous la forme valable pour tout entier.

  $7$ est premier. D’après le petit théorème de Fermat, sous la forme valable pour tout entier, $n^7 \equiv n\;[7]$.

  **Conclusion.** $A = n^7 - n \equiv 0\;[7]$ : $A$ est divisible par $7$.

  > **2. Démarche.** On ramène $n^7$ à $n$ en utilisant Fermat pour $p = 2$ et $p = 3$.

  **Modulo $2$.** On utilise plusieurs fois $n^2 \equiv n\;[2]$ :

  $$
  \begin{aligned}
  n^7 &= \left(n^2\right)^3 \times n \\
  &\equiv n^3 \times n = n^4\;[2] \\
  &\equiv \left(n^2\right)^2 \equiv n^2\;[2] \\
  &\equiv n\;[2].
  \end{aligned}
  $$

  **Modulo $3$.** On utilise plusieurs fois $n^3 \equiv n\;[3]$ :

  $$
  \begin{aligned}
  n^7 &= n^3 \times n^3 \times n \\
  &\equiv n \times n \times n = n^3\;[3] \\
  &\equiv n\;[3].
  \end{aligned}
  $$

  **Conclusion.** $A \equiv 0\;[2]$ et $A \equiv 0\;[3]$ : $A$ est divisible par $2$ et par $3$.

  > **3. Démarche.** On applique deux fois le corollaire du théorème de Gauss (divisibilité par un produit de nombres premiers entre eux).

  **Étape 1 : par $6$.** $2 \mid A$, $3 \mid A$ et $\operatorname{PGCD}(2\,;\,3) = 1$. D’après le corollaire du théorème de Gauss, $6 \mid A$.

  **Étape 2 : par $42$.** $6 \mid A$, $7 \mid A$ et $\operatorname{PGCD}(6\,;\,7) = 1$, donc $6 \times 7 = 42$ divise $A$.

  **Conclusion.** Pour tout entier naturel $n$, $n^7 - n$ est divisible par $42$.

  > **4. Démarche.** Calcul direct.

  $$
  \begin{aligned}
  2^7 - 2 &= 128 - 2 \\
  &= 126 \\
  &= 42 \times 3 \\
  3^7 - 3 &= 2\,187 - 3 \\
  &= 2\,184 \\
  &= 42 \times 52
  \end{aligned}
  $$

  **Conclusion.** Le résultat est bien vérifié pour $n = 2$ et $n = 3$.

  **À retenir.** Pour montrer qu’une expression est divisible par un produit de nombres premiers distincts, on montre la divisibilité par chacun d’eux (souvent avec Fermat), puis on conclut avec le corollaire du théorème de Gauss.
---
