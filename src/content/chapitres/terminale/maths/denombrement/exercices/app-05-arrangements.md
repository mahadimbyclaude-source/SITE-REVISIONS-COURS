---
titre: Podiums et bureaux
type: application
notion: Arrangements et permutations
difficulte: Facile
ordre: 5

enonce: |
  1. Huit athlètes disputent la finale du $100$ m. Combien de podiums (or, argent, bronze) sont possibles ?
  2. Une association de $12$ membres élit un président, un secrétaire et un trésorier, trois personnes différentes. Combien de bureaux sont possibles ?
  3. Un code est formé de $4$ chiffres.
     1. Combien de codes ont leurs $4$ chiffres distincts ?
     2. Quelle proportion de l’ensemble des codes cela représente-t-il ?
  4. Combien de nombres de trois chiffres peut-on écrire avec des chiffres distincts choisis parmi $1, 2, \dots, 9$ ?
  5. Calculer $5!$, $6!$ et $\dfrac{10!}{7!}$ sans calculatrice.

indices:
  - |
    L’ordre compte (l’or n’est pas l’argent, le président n’est pas le trésorier) et une même personne ne peut pas occuper deux places : ce sont des $k$-uplets d’éléments distincts, au nombre de $n(n - 1)\cdots(n - k + 1)$.
  - |
    Pour la question 3.b, compare au nombre total de codes, $10^4$. Pour la question 5, $\dfrac{10!}{7!} = 10 \times 9 \times 8$ : les facteurs de $1$ à $7$ se simplifient.

correction: |
  > **Démarche générale.** Dans chaque situation, on range $k$ éléments distincts choisis parmi $n$, et l’ordre compte : on fait des choix successifs, avec un choix de moins à chaque étape. Il y a $n(n - 1)\cdots(n - k + 1) = \dfrac{n!}{(n - k)!}$ possibilités.

  **1.** On fait trois choix successifs : $8$ athlètes possibles pour l’or, puis $7$ pour l’argent (le premier est déjà placé), puis $6$ pour le bronze. On calcule $8 \times 7 \times 6 = 336$.

  **Conclusion.** $336$ podiums sont possibles.

  **2.** Les trois fonctions sont différentes, donc l’ordre compte : $12$ choix pour le président, puis $11$ pour le secrétaire, puis $10$ pour le trésorier. On calcule $12 \times 11 \times 10 = 1\,320$.

  **Conclusion.** $1\,320$ bureaux sont possibles.

  **3.a.** $10$ choix pour le premier chiffre, puis $9$, puis $8$, puis $7$, car on ne peut pas réutiliser un chiffre : $10 \times 9 \times 8 \times 7 = 5\,040$.

  **Conclusion.** $5\,040$ codes ont leurs $4$ chiffres distincts.

  **3.b.** Il y a $10^4 = 10\,000$ codes en tout, donc la proportion est $\dfrac{5\,040}{10\,000} = 0{,}504$.

  **Conclusion.** Environ la moitié des codes ($50{,}4$ %) ont leurs chiffres tous distincts.

  **4.** Les chiffres vont de $1$ à $9$ : $9$ choix pour le premier, puis $8$, puis $7$. On calcule $9 \times 8 \times 7 = 504$.

  **Conclusion.** On peut écrire $504$ nombres.

  **5.** On utilise $n! = n \times (n - 1)!$ pour ne pas tout recalculer :

  $$
  \begin{aligned}
  5! &= 5 \times 4 \times 3 \times 2 \times 1 = 120 \\
  6! &= 6 \times 5! = 6 \times 120 = 720 \\
  \frac{10!}{7!} &= \frac{10 \times 9 \times 8 \times 7!}{7!} \\
  &= 10 \times 9 \times 8 = 720
  \end{aligned}
  $$

  *Remarque :* $\dfrac{10!}{7!}$ est le nombre de podiums possibles avec $10$ coureurs. On simplifie toujours par la plus petite factorielle avant de calculer.

  **À retenir.** Ranger $k$ objets distincts choisis parmi $n$ (podium, bureau, code sans répétition) : $n(n - 1)\cdots(n - k + 1) = \dfrac{n!}{(n - k)!}$. Le nombre de facteurs du produit est $k$.
---
