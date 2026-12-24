---
titre: Les deux derniers chiffres d’une tour de 7
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - divisibilite-congruences
  - Suites et récurrence (spé maths)
ordre: 1
enonce: |
  Les deux derniers chiffres de l’écriture décimale d’un entier naturel $N$ sont donnés par le reste de $N$ dans la division euclidienne par $100$.

  **Partie A. Des puissances de 7 et de 3**

  1. Calculer $7^2$, $7^4$, et en déduire que $7^4 \equiv 1\;[100]$.
  2. Montrer que, pour tous entiers naturels $q$ et $r$, $7^{4q + r} \equiv 7^r\;[100]$. En déduire les deux derniers chiffres de $7^{2026}$.
  3. Montrer que $3^{10} \equiv 49\;[100]$, puis que $3^{20} \equiv 1\;[100]$. En déduire les deux derniers chiffres de $3^{2026}$.

  **Partie B. Une tour de 7**

  On définit la suite $(T_n)$ par $T_1 = 7$ et, pour tout entier $n \geq 1$, $T_{n+1} = 7^{T_n}$. Ainsi $T_2 = 7^7$, $T_3 = 7^{7^7}$, etc. Ces nombres sont gigantesques : $T_3$ a déjà près de $700\,000$ chiffres.

  4. Montrer que $7 \equiv -1\;[4]$. En déduire que, pour tout entier naturel impair $m$, $7^m \equiv 3\;[4]$.
  5. Montrer par récurrence que, pour tout entier $n \geq 1$, $T_n$ est impair et $T_n \equiv 3\;[4]$.
  6. En déduire que, pour tout entier $n \geq 2$, $T_n \equiv 43\;[100]$ : les deux derniers chiffres de $T_n$ sont $43$.
  7. Vérifier le résultat sur $T_2 = 7^7 = 823\,543$.

  **Partie C. Pour aller plus loin**

  8. Les deux derniers chiffres de $3^{3^{3}}$, puis de $3^{3^{3^{3}}}$, sont-ils les mêmes ? On pourra déterminer le reste de $3^{3}$ puis de $3^{27}$ dans la division par $20$.
indices:
  - |
    Piste générale : si $a \equiv b\;[n]$, alors $a^k \equiv b^k\;[n]$ pour tout entier naturel $k$. Écris l’exposant sous la forme $4q + r$ (ou $20q + r$), avec $0 \leq r < 4$ (ou $< 20$), c’est-à-dire fais la division euclidienne de l’exposant.
  - |
    Plus précis : $7^2 = 49$ et $49^2 = 2\,401$. $3^{10} = 59\,049$ et $49^2 = 2\,401$. Pour la question 6, écris $T_n = 4q + 3$ et utilise la question 2 : $T_{n+1} = 7^{T_n} \equiv 7^3\;[100]$. Pour la question 8, $3^2 = 9$ et $3^4 = 81 \equiv 1\;[20]$.
correction: |
  > **1. Démarche.** Calcul direct, puis lecture du reste modulo $100$.

  **Étape 1 : $7^2$.** $7^2 = 49$.

  **Étape 2 : $7^4$.**

  $$
  \begin{aligned}
  7^4 &= \left(7^2\right)^2 \\
  &= 49^2 \\
  &= 2\,401 \\
  &= 24 \times 100 + 1.
  \end{aligned}
  $$

  **Conclusion.** Le reste de $7^4$ dans la division par $100$ est $1$, donc $7^4 \equiv 1\;[100]$.

  > **2. Démarche.** On élève la congruence de la question 1 à la puissance $q$, puis on multiplie par $7^r$ ; ensuite, division euclidienne de $2026$ par $4$.

  $7^{4q + r} = \left(7^4\right)^q \times 7^r \equiv 1^q \times 7^r = 7^r\;[100]$.

  $2026 = 4 \times 506 + 2$, donc $7^{2026} \equiv 7^2 = 49\;[100]$ : les deux derniers chiffres de $7^{2026}$ sont $49$.

  > **3. Démarche.** On calcule $3^{10}$, on l’élève au carré modulo $100$, puis on applique la même méthode avec la période $20$.

  $3^{10} = 59\,049 \equiv 49\;[100]$, donc $3^{20} = \left(3^{10}\right)^2 \equiv 49^2 = 2\,401 \equiv 1\;[100]$.

  $2026 = 20 \times 101 + 6$, donc $3^{2026} = \left(3^{20}\right)^{101} \times 3^6 \equiv 3^6 = 729 \equiv 29\;[100]$ : les deux derniers chiffres sont $29$.

  > **4. Démarche.** $7 = 8 - 1$ ; une puissance impaire de $-1$ vaut $-1$.

  $7 = 2 \times 4 - 1$, donc $7 \equiv -1\;[4]$. Pour $m$ impair, $7^m \equiv (-1)^m = -1 \equiv 3\;[4]$.

  > **5. Démarche.** Récurrence : l’hérédité utilise qu’une puissance d’un nombre impair est impaire, et la question 4.

  Soit $\mathcal{P}(n)$ : « $T_n$ est impair et $T_n \equiv 3\;[4]$ ».

  - **Initialisation.** $T_1 = 7$ est impair et $7 = 4 + 3$ : $\mathcal{P}(1)$ est vraie.
  - **Hérédité.** Supposons $\mathcal{P}(n)$ vraie. $T_{n+1} = 7^{T_n}$ est un produit de nombres impairs, donc impair. Et $T_n$ est impair, donc d’après la question 4, $T_{n+1} = 7^{T_n} \equiv 3\;[4]$. $\mathcal{P}(n + 1)$ est vraie.

  Par récurrence, $\mathcal{P}(n)$ est vraie pour tout $n \geq 1$.

  > **6. Démarche.** On écrit $T_{n-1} = 4q + 3$ et on applique la question 2 à l’exposant.

  Soit $n \geq 2$. D’après la question 5, $T_{n-1} \equiv 3\;[4]$ : il existe un entier naturel $q$ tel que $T_{n-1} = 4q + 3$. D’après la question 2,

  $$
  \begin{aligned}
  T_n &= 7^{T_{n-1}} \\
  &= 7^{4q + 3} \equiv 7^3 \\
  &= 343 \equiv 43\;[100].
  \end{aligned}
  $$

  Les deux derniers chiffres de $T_n$ sont $43$, quel que soit $n \geq 2$.

  > **7. Démarche.** Lecture directe.

  $7^7 = 823\,543$ se termine bien par $43$.

  > **8. Démarche.** Modulo $100$, une puissance de $3$ ne dépend que du reste de l’exposant modulo $20$ ; on calcule donc les exposants $3^3 = 27$ et $3^{27}$ modulo $20$.

  - $3^{3^3} = 3^{27}$, et $27 = 20 + 7$, donc $3^{27} \equiv 3^7 = 2\,187 \equiv 87\;[100]$.
  - $3^{3^{3^3}} = 3^{3^{27}}$. Modulo $20$ : $3^4 = 81 \equiv 1\;[20]$, et $27 = 4 \times 6 + 3$, donc $3^{27} \equiv 3^3 = 27 \equiv 7\;[20]$. Ainsi $3^{27} = 20q + 7$ pour un certain entier $q$, et $3^{3^{27}} = \left(3^{20}\right)^q \times 3^7 \equiv 87\;[100]$.

  Les deux nombres se terminent tous les deux par $87$.

  **À retenir.** Pour calculer $a^N$ modulo $n$, on cherche une petite puissance $a^p \equiv 1\;[n]$ ; alors seul compte le reste de $N$ dans la division par $p$. Pour une tour d’exposants, on applique l’idée à chaque étage.
---
