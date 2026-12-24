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

  **Étape 1 : congruence.** $10 - (-1) = 11$ est un multiple de $11$, donc $10 \equiv -1\;[11]$.

  **Étape 2 : puissances.** La congruence est compatible avec les puissances : pour tout $k \in \N$, $10^k \equiv (-1)^k\;[11]$.

  > **2. Démarche.** On remplace chaque puissance de $10$ par $(-1)^k$, ce qui est permis car on peut multiplier et additionner des congruences.

  On remplace chaque $10^k$ par $(-1)^k$ :

  $$
  \begin{aligned}
  N &= \sum_{k=0}^{p} a_k 10^k \\
  &\equiv \sum_{k=0}^{p} a_k(-1)^k\;[11] \\
  &\equiv a_0 - a_1 + a_2 - \cdots + (-1)^p a_p\;[11].
  \end{aligned}
  $$

  C’est permis, car on peut multiplier une congruence par un entier et additionner des congruences.

  > **3. Démarche.** On calcule la somme alternée (en partant des unités) et la somme des chiffres.

  **Étape 1 : divisibilité par $11$.** Les chiffres de $918\,082$, à partir des unités, sont $2$, $8$, $0$, $8$, $1$ et $9$. La somme alternée est :

  $$
  \begin{aligned}
  2 - 8 + 0 - 8 + 1 - 9 &= -22 \\
  &= -2 \times 11.
  \end{aligned}
  $$

  Donc $918\,082 \equiv 0\;[11]$ : il est divisible par $11$.

  *Vérification :* $918\,082 = 11 \times 83\,462$.

  **Étape 2 : division par $9$.** $10 \equiv 1\;[9]$, donc un entier est congru à la somme de ses chiffres modulo $9$ :

  $$
  \begin{aligned}
  9 + 1 + 8 + 0 + 8 + 2 &= 28 \\
  &= 3 \times 9 + 1.
  \end{aligned}
  $$

  **Conclusion.** $918\,082$ est divisible par $11$. Il n’est pas divisible par $9$ : son reste dans la division par $9$ est $1$.

  > **4. Démarche.** On écrit la condition avec la somme alternée, puis on cherche le chiffre $x$ entre $0$ et $9$.

  **Étape 1 : somme alternée.** Les chiffres, à partir des unités, sont $2$, $5$, $x$ et $7$ :

  $$
  2 - 5 + x - 7 = x - 10.
  $$

  **Étape 2 : condition.** L’entier est divisible par $11$ si et seulement si $x - 10 \equiv 0\;[11]$, c’est-à-dire $x \equiv 10\;[11]$.

  **Étape 3 : chiffres possibles.** $x$ est compris entre $0$ et $9$ : aucun de ces nombres n’est congru à $10$ modulo $11$.

  **Conclusion.** Aucun chiffre $x$ ne convient : aucun entier de la forme $\overline{7x52}$ n’est divisible par $11$.

  **À retenir.** Les critères de divisibilité viennent des congruences des puissances de $10$ : $10 \equiv 1\;[9]$ donne la somme des chiffres, $10 \equiv -1\;[11]$ donne la somme alternée. Une équation sans solution est une réponse correcte, à condition de la justifier.
---
