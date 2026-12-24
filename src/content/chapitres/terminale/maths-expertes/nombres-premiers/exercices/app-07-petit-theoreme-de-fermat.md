---
titre: Restes de grandes puissances avec Fermat
type: application
notion: Petit théorème de Fermat
difficulte: Facile
ordre: 7

enonce: |
  À l’aide du petit théorème de Fermat, déterminer :

  1. le reste de la division euclidienne de $3^{100}$ par $7$ ;
  2. le reste de la division euclidienne de $2^{2026}$ par $13$ ;
  3. le reste de la division euclidienne de $5^{2027}$ par $11$ ;
  4. le reste de la division euclidienne de $14^{100}$ par $7$. Pourquoi le petit théorème de Fermat ne s’applique-t-il pas ici ?

indices:
  - |
    Si $p$ est premier et ne divise pas $a$, $a^{p-1} \equiv 1\;[p]$. Divise ensuite l’exposant par $p - 1$.
  - |
    $100 = 6 \times 16 + 4$, $2026 = 12 \times 168 + 10$, $2027 = 10 \times 202 + 7$.

correction: |
  > **1. Démarche.** $7$ est premier et ne divise pas $3$ : $3^6 \equiv 1\;[7]$. On divise l’exposant par $6$.

  **Étape 1 : théorème de Fermat.** $7$ est premier et ne divise pas $3$, donc $3^6 \equiv 1\;[7]$.

  **Étape 2 : division de l’exposant.** $100 = 6 \times 16 + 4$ :

  $$
  \begin{aligned}
  3^{100} &= \left(3^6\right)^{16} \times 3^4 \\
  &\equiv 1^{16} \times 81\;[7] \\
  &\equiv 4\;[7].
  \end{aligned}
  $$

  En effet, $81 = 7 \times 11 + 4$.

  **Conclusion.** Le reste est $4$.

  > **2. Démarche.** $13$ est premier et ne divise pas $2$ : $2^{12} \equiv 1\;[13]$.

  **Étape 1 : théorème de Fermat.** $13$ est premier et ne divise pas $2$, donc $2^{12} \equiv 1\;[13]$.

  **Étape 2 : division de l’exposant.** $2026 = 12 \times 168 + 10$ :

  $$
  \begin{aligned}
  2^{2026} &= \left(2^{12}\right)^{168} \times 2^{10} \\
  &\equiv 1\,024\;[13] \\
  &\equiv 10\;[13].
  \end{aligned}
  $$

  En effet, $1\,024 = 13 \times 78 + 10$.

  **Conclusion.** Le reste est $10$.

  > **3. Démarche.** $11$ est premier et ne divise pas $5$ : $5^{10} \equiv 1\;[11]$.

  **Étape 1 : théorème de Fermat.** $11$ est premier et ne divise pas $5$, donc $5^{10} \equiv 1\;[11]$.

  **Étape 2 : division de l’exposant.** $2027 = 10 \times 202 + 7$, donc $5^{2027} \equiv 5^7\;[11]$.

  **Étape 3 : calcul de $5^7$ par étapes.** $5^2 = 25 \equiv 3$ et $5^4 \equiv 3^2 = 9\;[11]$ :

  $$
  \begin{aligned}
  5^7 &= 5^4 \times 5^2 \times 5 \\
  &\equiv 9 \times 3 \times 5\;[11] \\
  &\equiv 135\;[11] \\
  &\equiv 3\;[11].
  \end{aligned}
  $$

  En effet, $135 = 11 \times 12 + 3$.

  **Conclusion.** Le reste est $3$.

  > **4. Démarche.** On vérifie d’abord l’hypothèse du théorème.

  **Étape 1 : hypothèse du théorème.** $14 = 2 \times 7$ est divisible par $7$. L’hypothèse « $p$ ne divise pas $a$ » n’est pas vérifiée : le petit théorème de Fermat ne donne pas $14^6 \equiv 1\;[7]$.

  **Étape 2 : calcul direct.** $14 \equiv 0\;[7]$, donc $14^{100} \equiv 0^{100} \equiv 0\;[7]$.

  **Conclusion.** Le reste est $0$.

  **À retenir.** Avant d’utiliser le petit théorème de Fermat, on vérifie que le module $p$ est premier et qu’il ne divise pas $a$. Ensuite, seul compte le reste de l’exposant dans la division par $p - 1$.
---
