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

  Chiffres : $9, 7, 8, 2, 1, 2, 3, 4, 5, 6, 7, 8$.

  $$
  9 + 3 \times 7 + 8 + 3 \times 2 + 1 + 3 \times 2 + 3 + 3 \times 4 + 5 + 3 \times 6 + 7 + 3 \times 8 = 120.
  $$

  Il faut $120 + a_{13} \equiv 0\;[10]$, soit $a_{13} \equiv 0\;[10]$ : la clé est $0$, et le code complet est $978\,212\,345\,678\,0$.

  > **2. Démarche.** Le code lu ne diffère du code valide que par son douzième chiffre ($9$ au lieu de $8$, coefficient $3$) : on calcule la nouvelle somme.

  La somme devient $120 + 3 \times (9 - 8) = 123 \not\equiv 0\;[10]$. Le code lu n’est pas valide : une erreur est détectée.

  > **3.a. Démarche.** Seul le terme d’indice $k$ change ; son coefficient vaut $1$ ou $3$.

  Si le coefficient de $a_k$ est $c \in \{1, 3\}$, alors $S' = S - ca_k + ca_k' = S + ce$, soit $S + e$ ou $S + 3e$.

  > **3.b. Démarche.** On multiplie par $7$, qui « inverse » $3$ modulo $10$.

  Si $3e \equiv 0\;[10]$, alors $21e \equiv 0\;[10]$. Or $21e = 20e + e \equiv e\;[10]$. Donc $e \equiv 0\;[10]$.

  > **3.c. Démarche.** L’erreur n’est pas détectée si et seulement si $S' \equiv 0\;[10]$, c’est-à-dire $ce \equiv 0\;[10]$ puisque $S \equiv 0$.

  Si $c = 1$ : $e \equiv 0\;[10]$. Si $c = 3$ : d’après la question 3.b, $e \equiv 0\;[10]$ aussi. Or $-9 \leq e \leq 9$ et $e \neq 0$, donc $e$ n’est pas multiple de $10$. Ainsi $S' \not\equiv 0\;[10]$ : toute erreur sur un seul chiffre est détectée.

  > **4. Démarche.** On compare la contribution des deux chiffres avant et après l’échange.

  Si $a$ a le coefficient $1$ et $b$ le coefficient $3$, la contribution $a + 3b$ devient $b + 3a$ : la somme varie de $(b + 3a) - (a + 3b) = 2(a - b)$. Dans l’autre cas, elle varie de $2(b - a)$.

  L’erreur n’est pas détectée si et seulement si $10 \mid 2(a - b)$, c’est-à-dire $5 \mid a - b$. Comme $a$ et $b$ sont des chiffres distincts, cela signifie $a - b = 5$ ou $a - b = -5$.

  Exemple : si un code valide contient les chiffres voisins « $1\,6$ », les recopier en « $6\,1$ » change la somme de $\pm 10$, qui reste un multiple de $10$ : l’erreur n’est pas détectée. Il en est de même pour les paires $0$ et $5$, $2$ et $7$, $3$ et $8$, $4$ et $9$.

  Conclusion : la clé du code proposé est $0$ ; le code $978\,212\,345\,679\,0$ est invalide ; toute erreur sur un chiffre est détectée ; l’échange de deux chiffres voisins est détecté sauf s’ils diffèrent de $5$.

  **À retenir.** Les clés de contrôle reposent sur les congruences. Une erreur est détectée si elle modifie la somme d’un nombre non multiple de $10$ ; le coefficient $3$ convient car $3 \times 7 \equiv 1\;[10]$, ce qui permet de « diviser » par $3$ modulo $10$.
---
