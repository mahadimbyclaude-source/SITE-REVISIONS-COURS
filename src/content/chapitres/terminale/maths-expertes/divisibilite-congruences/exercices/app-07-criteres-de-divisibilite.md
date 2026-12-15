---
titre: Critères de divisibilité par 9 et par 11
type: application
notion: Congruences
difficulte: Moyen
ordre: 7

enonce: |
  Soit $N = \overline{a_p \dots a_1 a_0}$ un entier naturel écrit en base $10$, c’est-à-dire $N = a_p 10^p + \cdots + a_1 10 + a_0$.

  1. Justifier que $10 \equiv -1\;[11]$, puis que $10^k \equiv (-1)^k\;[11]$ pour tout entier naturel $k$.
  2. En déduire que $N \equiv a_0 - a_1 + a_2 - \cdots + (-1)^p a_p\;[11]$.
  3. L’entier $918\,082$ est-il divisible par $11$ ? Par $9$ ? Donner son reste dans la division par $9$.
  4. Déterminer le chiffre $x$ pour que l’entier $\overline{7x52}$ (à quatre chiffres) soit divisible par $11$.

indices:
  - |
    $10 - (-1) = 11$. Puis élève la congruence à la puissance $k$.
  - |
    La somme alternée part du chiffre des unités, avec le signe $+$. Pour le critère par $9$, utilise $10 \equiv 1\;[9]$.

correction: |
  > **1. Démarche.** On revient à la définition de la congruence, puis on applique la compatibilité avec les puissances.

  $10 - (-1) = 11$, multiple de $11$, donc $10 \equiv -1\;[11]$. En élevant à la puissance $k$ : $10^k \equiv (-1)^k\;[11]$.

  > **2. Démarche.** On remplace chaque puissance de $10$ par $(-1)^k$, ce qui est permis car on peut multiplier et additionner des congruences.

  $N = \displaystyle\sum_{k=0}^{p} a_k 10^k \equiv \sum_{k=0}^{p} a_k(-1)^k = a_0 - a_1 + a_2 - \cdots\;[11]$.

  > **3. Démarche.** On calcule la somme alternée (en partant des unités) et la somme des chiffres.

  Les chiffres de $918\,082$, des unités vers la gauche, sont $2, 8, 0, 8, 1, 9$. Somme alternée : $2 - 8 + 0 - 8 + 1 - 9 = -22$, multiple de $11$. Donc $918\,082$ est divisible par $11$ (en effet, $918\,082 = 11 \times 83\,462$).

  Somme des chiffres : $9 + 1 + 8 + 0 + 8 + 2 = 28 \equiv 1\;[9]$. L’entier n’est pas divisible par $9$ ; son reste dans la division par $9$ est $1$.

  > **4. Démarche.** On écrit la condition avec la somme alternée, puis on cherche le chiffre $x$ entre $0$ et $9$.

  Les chiffres de $\overline{7x52}$, des unités vers la gauche, sont $2, 5, x, 7$. Somme alternée : $2 - 5 + x - 7 = x - 10$. Il faut $x - 10 \equiv 0\;[11]$, soit $x \equiv 10\;[11]$. Aucun chiffre entre $0$ et $9$ ne convient.

  Conclusion : $918\,082$ est divisible par $11$ et a pour reste $1$ modulo $9$ ; aucun entier de la forme $\overline{7x52}$ n’est divisible par $11$.

  **À retenir.** Les critères de divisibilité viennent des congruences des puissances de $10$ : $10 \equiv 1\;[9]$ donne la somme des chiffres, $10 \equiv -1\;[11]$ donne la somme alternée. Une équation sans solution est une réponse correcte, à condition de la justifier.
---
