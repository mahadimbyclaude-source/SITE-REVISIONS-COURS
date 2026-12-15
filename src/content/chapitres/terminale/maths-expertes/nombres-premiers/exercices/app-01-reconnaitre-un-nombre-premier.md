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
  > **1. Démarche.** On teste les nombres premiers jusqu’à $\sqrt{391} \approx 19,8$, donc jusqu’à $19$.

  $391$ est impair, la somme de ses chiffres $13$ n’est pas multiple de $3$, et il ne finit ni par $0$ ni par $5$. $391 = 7 \times 55 + 6$, $391 = 11 \times 35 + 6$, $391 = 13 \times 30 + 1$, mais $391 = 17 \times 23$. Donc $391$ n’est pas premier : $391 = 17 \times 23$.

  > **2. Démarche.** $\sqrt{401} \approx 20,02$ : on teste $2, 3, 5, 7, 11, 13, 17, 19$.

  $401$ est impair, $4 + 0 + 1 = 5$ n’est pas multiple de $3$, il ne finit ni par $0$ ni par $5$. De plus $401 = 7 \times 57 + 2$, $401 = 11 \times 36 + 5$, $401 = 13 \times 30 + 11$, $401 = 17 \times 23 + 10$, $401 = 19 \times 21 + 2$. Aucun de ces nombres premiers ne divise $401$ : $401$ est premier.

  > **3. Démarche.** $\sqrt{437} \approx 20,9$ : on teste jusqu’à $19$.

  Les tests par $2, 3, 5, 7, 11, 13, 17$ échouent ($437 = 7 \times 62 + 3 = 11 \times 39 + 8 = 13 \times 33 + 8 = 17 \times 25 + 12$), mais $437 = 19 \times 23$. Donc $437$ n’est pas premier.

  > **4. Démarche.** $\sqrt{499} \approx 22,3$ : on teste jusqu’à $19$ (le premier suivant, $23$, dépasse la racine).

  $499$ est impair, $4 + 9 + 9 = 22$ n’est pas multiple de $3$, il ne finit ni par $0$ ni par $5$. Puis $499 = 7 \times 71 + 2$, $499 = 11 \times 45 + 4$, $499 = 13 \times 38 + 5$, $499 = 17 \times 29 + 6$, $499 = 19 \times 26 + 5$. Donc $499$ est premier.

  Conclusion : $401$ et $499$ sont premiers ; $391 = 17 \times 23$ et $437 = 19 \times 23$ ne le sont pas.

  **À retenir.** Pour tester si $n$ est premier, on ne teste que les nombres premiers $p$ tels que $p^2 \leq n$. Si aucun ne divise $n$, alors $n$ est premier.
---
