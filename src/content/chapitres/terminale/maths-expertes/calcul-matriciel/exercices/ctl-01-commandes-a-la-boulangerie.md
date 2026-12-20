---
titre: Commandes à la boulangerie
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - calcul-matriciel
ordre: 1

enonce: |
  Une boulangerie vend des croissants, des pains au chocolat et des brioches, aux prix unitaires respectifs $x$, $y$ et $z$ (en euros). Trois clients passent les commandes suivantes :

  | | Croissants | Pains au chocolat | Brioches | Montant payé |
  | --- | --- | --- | --- | --- |
  | Client 1 | $2$ | $1$ | $1$ | $5$ € |
  | Client 2 | $1$ | $1$ | $1$ | $3,80$ € |
  | Client 3 | $1$ | $2$ | $3$ | $7,50$ € |

  1. Montrer que $(x\,;\,y\,;\,z)$ est solution d’un système que l’on écrira sous la forme $QX = T$, en précisant $Q$, $X$ et $T$.
  2. On donne $B = \begin{pmatrix} 1 & -1 & 0 \\ -2 & 5 & -1 \\ 1 & -3 & 1 \end{pmatrix}$. Calculer $QB$. Que peut-on en déduire ?
  3. Déterminer les prix unitaires.
  4. Le lendemain, deux autres clients commandent : le premier $1$ croissant et $2$ brioches, le second $3$ pains au chocolat et $1$ brioche. Écrire la matrice $R$ de ces commandes, puis calculer à l’aide d’un produit matriciel les montants à payer.
  5. La boulangerie augmente tous ses prix de $10$ %. Exprimer la nouvelle matrice des prix en fonction de $X$, et en déduire, sans nouveau calcul de produit, les nouveaux montants payés par les trois premiers clients.

indices:
  - |
    Chaque ligne du tableau donne une équation : par exemple $2x + y + z = 5$. La matrice $Q$ contient les quantités, $X$ les prix, $T$ les montants.
  - |
    Si $QB = I_3$, alors $Q^{-1} = B$ et $X = BT$. Pour la question 5, les nouveaux prix sont $1,1X$, et $Q(1,1X) = 1,1QX$.

correction: |
  > **1. Démarche.** Une ligne du tableau = une équation ; on range quantités, prix et montants dans des matrices.

  Les montants payés par les clients 1, 2 et 3 donnent le système

  $$
  \begin{cases} 2x + y + z = 5 \\ x + y + z = 3,8 \\ x + 2y + 3z = 7,5 \end{cases}
  $$

  qui s’écrit $QX = T$ avec

  $$
  Q = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 2 & 3 \end{pmatrix}, \quad X = \begin{pmatrix} x \\ y \\ z \end{pmatrix}, \quad T = \begin{pmatrix} 5 \\ 3,8 \\ 7,5 \end{pmatrix}.
  $$

  > **2. Démarche.** On calcule le produit coefficient par coefficient.

  $$
  QB = \begin{pmatrix} 2 - 2 + 1 & -2 + 5 - 3 & 0 - 1 + 1 \\ 1 - 2 + 1 & -1 + 5 - 3 & 0 - 1 + 1 \\ 1 - 4 + 3 & -1 + 10 - 9 & 0 - 2 + 3 \end{pmatrix} = I_3.
  $$

  Donc $Q$ est inversible et $Q^{-1} = B$.

  > **3. Démarche.** $X = Q^{-1}T = BT$, puis vérification.

  $$
  X = \begin{pmatrix} 1 & -1 & 0 \\ -2 & 5 & -1 \\ 1 & -3 & 1 \end{pmatrix}\begin{pmatrix} 5 \\ 3,8 \\ 7,5 \end{pmatrix} = \begin{pmatrix} 5 - 3,8 \\ -10 + 19 - 7,5 \\ 5 - 11,4 + 7,5 \end{pmatrix} = \begin{pmatrix} 1,2 \\ 1,5 \\ 1,1 \end{pmatrix}.
  $$

  Un croissant coûte $1,20$ €, un pain au chocolat $1,50$ €, une brioche $1,10$ €. Vérification : $2,4 + 1,5 + 1,1 = 5$ ; $1,2 + 1,5 + 1,1 = 3,8$ ; $1,2 + 3 + 3,3 = 7,5$.

  > **4. Démarche.** Matrice des quantités ($2$ clients, $3$ produits) fois matrice colonne des prix.

  $$
  R = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 3 & 1 \end{pmatrix}, \qquad RX = \begin{pmatrix} 1,2 + 2,2 \\ 4,5 + 1,1 \end{pmatrix} = \begin{pmatrix} 3,4 \\ 5,6 \end{pmatrix}.
  $$

  Le premier client paie $3,40$ €, le second $5,60$ €.

  > **5. Démarche.** On utilise la règle $Q(kX) = k(QX)$.

  Les nouveaux prix sont $X' = 1,1X$. Les nouveaux montants sont $QX' = 1,1\,QX = 1,1\,T = \begin{pmatrix} 5,5 \\ 4,18 \\ 8,25 \end{pmatrix}$.

  Conclusion : les prix sont $1,20$ €, $1,50$ € et $1,10$ € ; les commandes du lendemain coûtent $3,40$ € et $5,60$ € ; après la hausse, les trois premiers clients paieraient $5,50$ €, $4,18$ € et $8,25$ €.

  **À retenir.** Un tableau de quantités se traduit par une matrice ; « quantités fois prix » est un produit matriciel. Connaître l’inverse de la matrice des quantités permet de retrouver les prix.
---
