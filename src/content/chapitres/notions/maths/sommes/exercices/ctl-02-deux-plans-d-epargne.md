---
titre: Deux plans d’épargne
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - sommes
  - Suites (Première)
ordre: 2

enonce: |
  Lina veut mettre de l’argent de côté chaque mois. Elle hésite entre deux plans.

  - **Plan A** : elle verse $100$ € le premier mois, puis chaque mois $10$ € de plus que le mois précédent.
  - **Plan B** : elle verse $100$ € le premier mois, puis chaque mois $5$ % de plus que le mois précédent.

  Pour tout entier $n \geq 1$, on note $a_n$ et $b_n$ les versements du $n$-ième mois avec les plans A et B, et $A_n$ et $B_n$ les sommes totales versées au bout de $n$ mois. On ne tient compte d’aucun intérêt.

  1. Exprimer $a_n$ et $b_n$ en fonction de $n$.
  2. Montrer que $A_n = 5n^2 + 95n$ et que $B_n = 2\,000\,(1,05^n - 1)$.
  3. Comparer les sommes versées au bout de deux ans avec chaque plan.
  4. Écrire une fonction Python qui renvoie le premier mois $n$ à partir duquel $B_n > A_n$.
  5. On donne : $1,05^{38} \approx 6,386$ et $1,05^{39} \approx 6,705$. Déterminer ce mois.
  6. Comparer les versements $a_{39}$ et $b_{39}$. Expliquer pourquoi le plan B finit toujours par dépasser le plan A.

indices:
  - |
    $(a_n)$ est arithmétique de raison $10$, $(b_n)$ est géométrique de raison $1,05$, toutes deux de premier terme $100$. $A_n$ et $B_n$ sont des sommes de $n$ termes consécutifs.
  - |
    $A_n = n \times \dfrac{a_1 + a_n}{2}$ et $B_n = b_1 \times \dfrac{1 - 1,05^n}{1 - 1,05}$. Pour la question 4, calcule $A_n$ et $B_n$ mois après mois dans une boucle `while`.

correction: |
  > **1. Démarche.** On reconnaît une suite arithmétique et une suite géométrique, toutes deux de premier terme $a_1 = b_1 = 100$, indexées à partir de $1$.

  Plan A : on ajoute $10$ chaque mois, donc $a_n = 100 + 10(n - 1) = 10n + 90$. Plan B : on multiplie par $1,05$ chaque mois, donc $b_n = 100 \times 1,05^{n-1}$.

  > **2. Démarche.** On applique les formules de somme de termes consécutifs, avec $n$ termes.

  $$
  A_n = n \times \frac{a_1 + a_n}{2} = n \times \frac{100 + 10n + 90}{2} = n(5n + 95) = 5n^2 + 95n.
  $$

  $$
  B_n = 100 \times \frac{1 - 1,05^n}{1 - 1,05} = 100 \times \frac{1,05^n - 1}{0,05} = 2\,000\,(1,05^n - 1).
  $$

  > **3. Démarche.** Deux ans font $24$ mois.

  $A_{24} = 5 \times 576 + 95 \times 24 = 2\,880 + 2\,280 = 5\,160$ €, et $B_{24} = 2\,000\,(1,05^{24} - 1) \approx 2\,000 \times 2,2251 \approx 4\,450,20$ €. Au bout de deux ans, le plan A a fait verser davantage.

  > **4. Démarche.** On met à jour les versements et les totaux mois après mois, tant que $B_n \leq A_n$.

  ```python
  def premier_mois():
      n = 1
      a, b = 100, 100
      A, B = 100, 100
      while B <= A:
          n = n + 1
          a = a + 10
          b = b * 1.05
          A = A + a
          B = B + b
      return n
  ```

  > **5. Démarche.** On calcule $A_n$ et $B_n$ pour les deux valeurs de $n$ proposées.

  Pour $n = 38$ : $A_{38} = 5 \times 1\,444 + 95 \times 38 = 10\,830$ et $B_{38} \approx 2\,000 \times 5,386 = 10\,772$, donc $B_{38} < A_{38}$.

  Pour $n = 39$ : $A_{39} = 5 \times 1\,521 + 95 \times 39 = 11\,310$ et $B_{39} \approx 2\,000 \times 5,705 = 11\,410$, donc $B_{39} > A_{39}$.

  Le plan B dépasse le plan A à partir du $39$-ième mois (la fonction renvoie $39$).

  > **6. Démarche.** On compare la croissance des versements : ajouter une quantité fixe ou multiplier par un nombre plus grand que $1$.

  $a_{39} = 10 \times 39 + 90 = 480$ € et $b_{39} = 100 \times 1,05^{38} \approx 638,60$ €. Les versements du plan A augmentent de $10$ € par mois, toujours la même quantité ; ceux du plan B augmentent de $5$ % du versement précédent, une quantité de plus en plus grande. Une suite géométrique de raison $1,05 > 1$ finit par dépasser n’importe quelle suite arithmétique, et les totaux suivent.

  **À retenir.** Une somme de termes consécutifs d’une suite arithmétique est un polynôme du second degré en $n$ ; celle d’une suite géométrique de raison $q > 1$ croît comme $q^n$, et finit toujours par la dépasser.
---
