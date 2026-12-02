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

  **1.** $8$ choix pour l’or, puis $7$ pour l’argent, puis $6$ pour le bronze : $8 \times 7 \times 6 = 336$ podiums.

  **2.** $12 \times 11 \times 10 = 1\,320$ bureaux.

  **3.a.** $10 \times 9 \times 8 \times 7 = 5\,040$ codes à chiffres distincts.

  **3.b.** $\dfrac{5\,040}{10\,000} = 0,504$ : environ la moitié des codes ($50,4$ %) ont leurs chiffres tous distincts.

  **4.** $9 \times 8 \times 7 = 504$ nombres.

  **5.** $5! = 120$, $6! = 6 \times 5! = 720$, et $\dfrac{10!}{7!} = \dfrac{10 \times 9 \times 8 \times 7!}{7!} = 720$.

  On remarque que $\dfrac{10!}{7!}$ est le nombre de podiums possibles avec $10$ coureurs.

  **À retenir.** Ranger $k$ objets distincts choisis parmi $n$ (podium, bureau, code sans répétition) : $n(n - 1)\cdots(n - k + 1) = \dfrac{n!}{(n - k)!}$. Le nombre de facteurs du produit est $k$.
---
