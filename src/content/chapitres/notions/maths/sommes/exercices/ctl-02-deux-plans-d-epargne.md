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

  **Plan A.** On ajoute $10$ chaque mois : $(a_n)$ est arithmétique de raison $10$, avec $a_1 = 100$. Entre le mois $1$ et le mois $n$, il y a $n - 1$ augmentations :

  $$
  a_n = 100 + 10(n - 1) = 10n + 90.
  $$

  **Plan B.** Augmenter de $5$ %, c’est multiplier par $1{,}05$ : $(b_n)$ est géométrique de raison $1{,}05$, avec $b_1 = 100$ :

  $$
  b_n = 100 \times 1{,}05^{n-1}.
  $$

  > **2. Démarche.** On applique les formules de somme de termes consécutifs, avec $n$ termes.

  **Calcul de $A_n$.** Il y a $n$ termes, de $a_1 = 100$ à $a_n = 10n + 90$ :

  $$
  \begin{aligned}
  A_n &= n \times \frac{100 + 10n + 90}{2} \\
  &= n \times \frac{10n + 190}{2} \\
  &= n(5n + 95) \\
  &= 5n^2 + 95n.
  \end{aligned}
  $$

  **Calcul de $B_n$.** Il y a $n$ termes, et le premier est $100$ :

  $$
  \begin{aligned}
  B_n &= 100 \times \frac{1 - 1{,}05^n}{1 - 1{,}05} \\
  &= 100 \times \frac{1{,}05^n - 1}{0{,}05} \\
  &= 2\,000\,(1{,}05^n - 1).
  \end{aligned}
  $$

  > **3. Démarche.** Deux ans font $24$ mois.

  Deux ans font $24$ mois.

  **Plan A.**

  $$
  \begin{aligned}
  A_{24} &= 5 \times 24^2 + 95 \times 24 \\
  &= 2\,880 + 2\,280 \\
  &= 5\,160.
  \end{aligned}
  $$

  **Plan B.**

  $$
  \begin{aligned}
  B_{24} &= 2\,000\,(1{,}05^{24} - 1) \\
  &\approx 2\,000 \times 2{,}2251 \\
  &\approx 4\,450{,}20.
  \end{aligned}
  $$

  **Conclusion.** Au bout de deux ans, Lina a versé $5\,160$ € avec le plan A et environ $4\,450$ € avec le plan B : le plan A fait verser davantage.

  > **4. Démarche.** On met à jour les versements et les totaux mois après mois, tant que $B_n \leq A_n$.

  On suit les versements `a`, `b` et les totaux `A`, `B` mois après mois, tant que $B_n \leq A_n$ :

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

  *Explication :* à chaque tour, on passe au mois suivant, on calcule les nouveaux versements, puis on les ajoute aux totaux. La boucle s’arrête dès que $B_n > A_n$.

  > **5. Démarche.** On calcule $A_n$ et $B_n$ pour les deux valeurs de $n$ proposées.

  **Mois $38$.**

  - $A_{38} = 5 \times 1\,444 + 95 \times 38 = 7\,220 + 3\,610 = 10\,830$ ;
  - $B_{38} \approx 2\,000 \times (6{,}386 - 1) = 10\,772$.

  Donc $B_{38} < A_{38}$.

  **Mois $39$.**

  - $A_{39} = 5 \times 1\,521 + 95 \times 39 = 7\,605 + 3\,705 = 11\,310$ ;
  - $B_{39} \approx 2\,000 \times (6{,}705 - 1) = 11\,410$.

  Donc $B_{39} > A_{39}$.

  **Conclusion.** Le plan B dépasse le plan A à partir du $39$-ième mois.

  > **6. Démarche.** On compare la croissance des versements : ajouter une quantité fixe ou multiplier par un nombre plus grand que $1$.

  **Étape 1 : versements du mois $39$.**

  - $a_{39} = 10 \times 39 + 90 = 480$ € ;
  - $b_{39} = 100 \times 1{,}05^{38} \approx 638{,}60$ €.

  Le versement du plan B est nettement plus élevé.

  **Étape 2 : explication.** Avec le plan A, le versement augmente toujours de $10$ €. Avec le plan B, il augmente de $5$ % du versement précédent : cette augmentation est de plus en plus grande.

  **Conclusion.** Une suite géométrique de premier terme positif et de raison supérieure à $1$ finit par dépasser n’importe quelle suite arithmétique. L’écart entre les versements s’accumule ensuite, et le total du plan B dépasse celui du plan A.

  **À retenir.** Une somme de termes consécutifs d’une suite arithmétique est un polynôme du second degré en $n$ ; celle d’une suite géométrique de raison $q > 1$ croît comme $q^n$, et finit toujours par la dépasser.
---
