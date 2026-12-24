---
titre: Reconnaître un nombre premier
type: application
notion: Test de primalité
difficulte: Facile
ordre: 1

enonce: |
  Pour chacun des entiers suivants, dire s’il est premier. S’il ne l’est pas, donner sa décomposition en produit de facteurs premiers.

  1. $391$
  2. $401$
  3. $437$
  4. $499$

indices:
  - |
    Il suffit de tester les nombres premiers $p$ tels que $p^2 \leq n$. Par exemple $\sqrt{391} \approx 19,8$.
  - |
    $17 \times 23$ et $19 \times 23$ sont des produits à calculer. Pour $499$, il faut tester jusqu’à $19$, car $23^2 = 529$.

correction: |
  > **1. Démarche.** On teste les nombres premiers jusqu’à $\sqrt{391} \approx 19{,}8$, donc jusqu’à $19$.

  **Étape 1 : diviseurs à tester.** $\sqrt{391} \approx 19{,}8$ : on teste les nombres premiers jusqu’à $19$.

  **Étape 2 : tests.**

  - $391$ est impair, et il ne se termine ni par $0$ ni par $5$ : $2$ et $5$ ne conviennent pas.
  - La somme des chiffres est $13$, qui n’est pas un multiple de $3$.
  - $391 = 7 \times 55 + 6$, $391 = 11 \times 35 + 6$ et $391 = 13 \times 30 + 1$.
  - $391 = 17 \times 23$ : le reste est nul.

  **Conclusion.** $391$ n’est pas premier. Sa décomposition est $391 = 17 \times 23$.

  > **2. Démarche.** $\sqrt{401} \approx 20{,}02$ : on teste $2, 3, 5, 7, 11, 13, 17, 19$.

  **Étape 1 : diviseurs à tester.** $\sqrt{401} \approx 20{,}02$ : on teste $2$, $3$, $5$, $7$, $11$, $13$, $17$ et $19$.

  **Étape 2 : tests.** $401$ est impair, la somme de ses chiffres est $5$, et il ne se termine ni par $0$ ni par $5$. Pour les autres :

  | Diviseur | Division | Reste |
  | --- | --- | --- |
  | $7$ | $401 = 7 \times 57 + 2$ | $2$ |
  | $11$ | $401 = 11 \times 36 + 5$ | $5$ |
  | $13$ | $401 = 13 \times 30 + 11$ | $11$ |
  | $17$ | $401 = 17 \times 23 + 10$ | $10$ |
  | $19$ | $401 = 19 \times 21 + 2$ | $2$ |

  **Conclusion.** Aucun nombre premier $p \leq \sqrt{401}$ ne divise $401$ : $401$ est premier.

  > **3. Démarche.** $\sqrt{437} \approx 20{,}9$ : on teste jusqu’à $19$.

  **Étape 1 : diviseurs à tester.** $\sqrt{437} \approx 20{,}9$ : on teste jusqu’à $19$.

  **Étape 2 : tests.** $437$ est impair, la somme de ses chiffres est $14$, et il ne se termine ni par $0$ ni par $5$. Pour les autres :

  | Diviseur | Division | Reste |
  | --- | --- | --- |
  | $7$ | $437 = 7 \times 62 + 3$ | $3$ |
  | $11$ | $437 = 11 \times 39 + 8$ | $8$ |
  | $13$ | $437 = 13 \times 33 + 8$ | $8$ |
  | $17$ | $437 = 17 \times 25 + 12$ | $12$ |
  | $19$ | $437 = 19 \times 23$ | $0$ |

  **Conclusion.** $437$ n’est pas premier. Sa décomposition est $437 = 19 \times 23$.

  > **4. Démarche.** $\sqrt{499} \approx 22{,}3$ : on teste jusqu’à $19$ (le premier suivant, $23$, dépasse la racine).

  **Étape 1 : diviseurs à tester.** $\sqrt{499} \approx 22{,}3$ : on teste jusqu’à $19$, car le nombre premier suivant, $23$, dépasse la racine.

  **Étape 2 : tests.** $499$ est impair, la somme de ses chiffres est $22$, et il ne se termine ni par $0$ ni par $5$. Pour les autres :

  | Diviseur | Division | Reste |
  | --- | --- | --- |
  | $7$ | $499 = 7 \times 71 + 2$ | $2$ |
  | $11$ | $499 = 11 \times 45 + 4$ | $4$ |
  | $13$ | $499 = 13 \times 38 + 5$ | $5$ |
  | $17$ | $499 = 17 \times 29 + 6$ | $6$ |
  | $19$ | $499 = 19 \times 26 + 5$ | $5$ |

  **Conclusion.** $499$ est premier.

  **À retenir.** Pour tester si $n$ est premier, on ne teste que les nombres premiers $p$ tels que $p^2 \leq n$. Si aucun ne divise $n$, alors $n$ est premier.
---
