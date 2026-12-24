---
titre: La clé de contrôle des codes ISBN
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - divisibilite-congruences
ordre: 1

enonce: |
  Un livre est identifié par un code ISBN de $13$ chiffres $a_1 a_2 \dots a_{13}$. Le dernier chiffre $a_{13}$, appelé **clé**, est choisi entre $0$ et $9$ de sorte que

  $$
  S = a_1 + 3a_2 + a_3 + 3a_4 + \cdots + 3a_{12} + a_{13} \equiv 0\;[10],
  $$

  les coefficients valant alternativement $1$ et $3$.

  1. Les douze premiers chiffres d’un code (fictif) sont $978\,212\,345\,678$. Calculer sa clé.
  2. Un libraire lit le code $978\,212\,345\,679\,0$. Est-il valide ?
  3. On suppose qu’un seul chiffre $a_k$ d’un code valide a été mal recopié, remplacé par $a_k' \neq a_k$. On note $e = a_k' - a_k$, avec $-9 \leq e \leq 9$ et $e \neq 0$.
     - **a.** Montrer que la nouvelle somme vaut $S' = S + e$ ou $S' = S + 3e$.
     - **b.** Montrer que $3e \equiv 0\;[10]$ implique $e \equiv 0\;[10]$. On pourra multiplier par $7$.
     - **c.** En déduire que l’erreur est toujours détectée.
  4. On suppose maintenant que deux chiffres voisins $a$ et $b$ ont été échangés (avec $a \neq b$). Montrer que la somme varie de $2(a - b)$ ou de $2(b - a)$, puis déterminer quand l’erreur n’est pas détectée. Donner un exemple.

indices:
  - |
    Pour la question 1, calcule la somme pondérée des douze premiers chiffres, puis cherche la clé qui complète cette somme jusqu’au multiple de $10$ suivant.
  - |
    $7 \times 3 = 21 \equiv 1\;[10]$ : multiplier une congruence modulo $10$ par $7$ permet d’« annuler » le facteur $3$.
  - |
    L’échange de $a$ (coefficient $1$) et $b$ (coefficient $3$) remplace $a + 3b$ par $b + 3a$. L’erreur passe inaperçue si $10 \mid 2(a - b)$, c’est-à-dire si $5 \mid a - b$.

correction: |
  > **1. Démarche.** On calcule la somme pondérée des douze premiers chiffres (coefficients $1, 3, 1, 3, \dots$), puis on choisit $a_{13}$ pour que le total soit un multiple de $10$.

  **Étape 1 : somme pondérée des douze premiers chiffres.** Ce sont $9$, $7$, $8$, $2$, $1$, $2$, $3$, $4$, $5$, $6$, $7$, $8$, avec les coefficients $1$, $3$, $1$, $3$…

  - Chiffres de coefficient $1$ : $9 + 8 + 1 + 3 + 5 + 7 = 33$.
  - Chiffres de coefficient $3$ : $3 \times (7 + 2 + 2 + 4 + 6 + 8) = 3 \times 29 = 87$.

  Le total est $33 + 87 = 120$.

  **Étape 2 : condition sur la clé.** On veut $120 + a_{13} \equiv 0\;[10]$. Or $120 \equiv 0\;[10]$, donc $a_{13} \equiv 0\;[10]$, avec $0 \leq a_{13} \leq 9$.

  **Conclusion.** La clé est $0$, et le code complet est $978\,212\,345\,678\,0$.

  > **2. Démarche.** Le code lu ne diffère du code valide que par son douzième chiffre ($9$ au lieu de $8$, coefficient $3$) : on calcule la nouvelle somme.

  **Étape 1 : différence avec le code valide.** Seul le douzième chiffre change : $9$ au lieu de $8$, avec le coefficient $3$. La somme augmente de $3 \times (9 - 8) = 3$.

  **Étape 2 : test.** La nouvelle somme est $123$, et $123 \equiv 3\;[10]$.

  **Conclusion.** La somme n’est pas un multiple de $10$ : le code lu n’est pas valide, il contient une erreur.

  > **3.a. Démarche.** Seul le terme d’indice $k$ change ; son coefficient vaut $1$ ou $3$.

  On note $c$ le coefficient de $a_k$ : $c = 1$ ou $c = 3$. Seul ce terme change :

  $$
  \begin{aligned}
  S' &= S - ca_k + ca_k' \\
  &= S + c(a_k' - a_k) \\
  &= S + ce.
  \end{aligned}
  $$

  **Conclusion.** $S' = S + e$ si $c = 1$, et $S' = S + 3e$ si $c = 3$.

  > **3.b. Démarche.** On multiplie par $7$, qui « inverse » $3$ modulo $10$.

  **Étape 1 : multiplication par $7$.** Si $3e \equiv 0\;[10]$, alors $21e \equiv 0\;[10]$.

  **Étape 2 : simplification.** $21e = 20e + e$, et $20e \equiv 0\;[10]$, donc $21e \equiv e\;[10]$.

  **Conclusion.** $e \equiv 0\;[10]$.

  > **3.c. Démarche.** L’erreur n’est pas détectée si et seulement si $S' \equiv 0\;[10]$, c’est-à-dire $ce \equiv 0\;[10]$ puisque $S \equiv 0$.

  **Étape 1 : erreur non détectée.** Le code de départ est valide, donc $S \equiv 0\;[10]$. L’erreur n’est pas détectée si et seulement si $S' \equiv 0\;[10]$, c’est-à-dire $ce \equiv 0\;[10]$.

  **Étape 2 : conséquence.** Si $c = 1$, on a directement $e \equiv 0\;[10]$. Si $c = 3$, la question 3.b donne aussi $e \equiv 0\;[10]$.

  **Étape 3 : contradiction.** Or $-9 \leq e \leq 9$ et $e \neq 0$ : $e$ n’est pas un multiple de $10$.

  **Conclusion.** $S' \equiv 0\;[10]$ est impossible : une erreur sur un seul chiffre est toujours détectée.

  > **4. Démarche.** On compare la contribution des deux chiffres avant et après l’échange.

  **Étape 1 : variation de la somme.** Si $a$ a le coefficient $1$ et $b$ le coefficient $3$, la contribution $a + 3b$ devient $b + 3a$ :

  $$
  \begin{aligned}
  (b + 3a) - (a + 3b) &= 2a - 2b \\
  &= 2(a - b).
  \end{aligned}
  $$

  Si les coefficients sont dans l’autre ordre, on obtient $2(b - a)$.

  **Étape 2 : erreur non détectée.** C’est le cas si et seulement si $10 \mid 2(a - b)$, c’est-à-dire $5 \mid a - b$. Comme $a$ et $b$ sont des chiffres distincts, $-9 \leq a - b \leq 9$ et $a - b \neq 0$, donc $a - b = 5$ ou $a - b = -5$.

  **Étape 3 : exemple.** Si l’on recopie « $6\,1$ » au lieu de « $1\,6$ », la somme varie de $10$ ou de $-10$ : elle reste un multiple de $10$. Il en est de même avec $0$ et $5$, $2$ et $7$, $3$ et $8$, $4$ et $9$.

  **Conclusion.** L’échange de deux chiffres voisins est détecté, sauf si ces chiffres diffèrent de $5$.

  **À retenir.** Les clés de contrôle reposent sur les congruences. Une erreur est détectée si elle modifie la somme d’un nombre non multiple de $10$ ; le coefficient $3$ convient car $3 \times 7 \equiv 1\;[10]$, ce qui permet de « diviser » par $3$ modulo $10$.
---
