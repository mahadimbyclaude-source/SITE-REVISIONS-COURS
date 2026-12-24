---
titre: Un chiffrement affine
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 2

enonce: |
  On numérote les lettres de l’alphabet de $0$ à $25$ : $A = 0$, $B = 1$, …, $Z = 25$. Pour chiffrer une lettre de numéro $x$, on calcule le reste $y$ de $11x + 8$ dans la division par $26$, et on remplace la lettre par celle de numéro $y$.

  | Lettre | A | B | C | D | E | F | G | H | I | J | K | L | M |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | Numéro | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

  | Lettre | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | Numéro | $13$ | $14$ | $15$ | $16$ | $17$ | $18$ | $19$ | $20$ | $21$ | $22$ | $23$ | $24$ | $25$ |

  1. Chiffrer le mot MATHS.
  2. Montrer que $11 \times 19 \equiv 1\;[26]$.
  3. Montrer que $y \equiv 11x + 8\;[26]$ si et seulement si $x \equiv 19y + 4\;[26]$.
  4. En déduire que deux lettres différentes sont toujours chiffrées par deux lettres différentes, puis déchiffrer le mot ABRANJ.
  5. On remplace la clé $11$ par $12$, c’est-à-dire $y \equiv 12x + 8\;[26]$. Montrer que les lettres A et N sont chiffrées de la même façon. Pourquoi ce chiffrement n’est-il pas utilisable ?

indices:
  - |
    Pour chiffrer M ($x = 12$) : $11 \times 12 + 8 = 140$, puis reste modulo $26$.
  - |
    Pour la question 3, multiplie $y - 8 \equiv 11x$ par $19$, l’inverse de $11$ modulo $26$, et réduis $-19 \times 8$ modulo $26$.
  - |
    Pour la question 5, compare $12 \times 0 + 8$ et $12 \times 13 + 8$ modulo $26$. Le PGCD de $12$ et $26$ n’est pas $1$.

correction: |
  > **1. Démarche.** Pour chaque lettre, on calcule $11x + 8$ puis son reste modulo $26$.

  **Étape 1 : exemple.** Pour M, $x = 12$ : $11 \times 12 + 8 = 140 = 5 \times 26 + 10$. Le reste est $10$, donc M est remplacé par K.

  **Étape 2 : toutes les lettres.**

  | Lettre | M | A | T | H | S |
  | --- | --- | --- | --- | --- | --- |
  | $x$ | $12$ | $0$ | $19$ | $7$ | $18$ |
  | $11x + 8$ | $140$ | $8$ | $217$ | $85$ | $206$ |
  | $y$ | $10$ | $8$ | $9$ | $7$ | $24$ |
  | Lettre chiffrée | K | I | J | H | Y |

  **Conclusion.** MATHS est chiffré en KIJHY.

  > **2. Démarche.** Calcul direct.

  $11 \times 19 = 209 = 8 \times 26 + 1$.

  **Conclusion.** $11 \times 19 \equiv 1\;[26]$ : $19$ est un inverse de $11$ modulo $26$.

  > **3. Démarche.** On isole $x$ en multipliant par l’inverse de $11$ ; pour l’équivalence, on fait les deux sens.

  **Sens direct.** On suppose que $y \equiv 11x + 8\;[26]$ et on multiplie par $19$ :

  $$
  \begin{aligned}
  19y &\equiv 209x + 152\;[26] \\
  &\equiv x + 152\;[26]
  \end{aligned}
  $$

  Donc $x \equiv 19y - 152\;[26]$. Or $-152 = -6 \times 26 + 4$, donc $x \equiv 19y + 4\;[26]$.

  **Réciproque.** On suppose que $x \equiv 19y + 4\;[26]$. Comme $209 \equiv 1$ et $52 = 2 \times 26 \equiv 0\;[26]$ :

  $$
  \begin{aligned}
  11x + 8 &\equiv 209y + 44 + 8\;[26] \\
  &\equiv y + 52\;[26] \\
  &\equiv y\;[26].
  \end{aligned}
  $$

  **Conclusion.** Les deux congruences sont équivalentes.

  > **4. Démarche.** La question 3 montre que $x$ se retrouve à partir de $y$ : deux lettres de même chiffrement sont identiques. On déchiffre avec $x \equiv 19y + 4\;[26]$.

  **Étape 1 : deux lettres différentes.** On suppose que deux lettres de numéros $x$ et $x'$ ont le même chiffrement $y$. D’après la question 3, $x \equiv 19y + 4 \equiv x'\;[26]$. Comme $x$ et $x'$ sont compris entre $0$ et $25$, $x = x'$. Deux lettres différentes sont donc toujours chiffrées par deux lettres différentes.

  **Étape 2 : déchiffrement.** On calcule le reste de $19y + 4$ dans la division par $26$. Par exemple, pour R, $19 \times 17 + 4 = 327 = 12 \times 26 + 15$.

  | Lettre chiffrée | A | B | R | A | N | J |
  | --- | --- | --- | --- | --- | --- | --- |
  | $y$ | $0$ | $1$ | $17$ | $0$ | $13$ | $9$ |
  | $19y + 4$ | $4$ | $23$ | $327$ | $4$ | $251$ | $175$ |
  | $x$ | $4$ | $23$ | $15$ | $4$ | $17$ | $19$ |
  | Lettre claire | E | X | P | E | R | T |

  **Conclusion.** ABRANJ se déchiffre en EXPERT.

  > **5. Démarche.** On calcule les deux chiffrements et on explique le problème avec le PGCD.

  **Étape 1 : les deux chiffrements.**

  - Pour A, $x = 0$ : $12 \times 0 + 8 = 8$, donc A est chiffré en I.
  - Pour N, $x = 13$ : $12 \times 13 + 8 = 164 = 6 \times 26 + 8$, donc N est aussi chiffré en I.

  **Étape 2 : conséquence.** Quand on reçoit un I, on ne peut pas savoir s’il vient de A ou de N : le message ne peut pas être déchiffré sans ambiguïté.

  **Étape 3 : cause.** $\operatorname{PGCD}(12\,;\,26) = 2 \neq 1$. Si $12$ avait un inverse $a'$ modulo $26$, on aurait $12a' - 26m = 1$ avec $m$ entier, et $2$ diviserait $1$ : c’est impossible.

  **Conclusion.** Ce chiffrement n’est pas utilisable. Un chiffrement $y \equiv ax + b\;[26]$ ne l’est que si $a$ est premier avec $26$.

  **À retenir.** Une clé de chiffrement affine $x \mapsto ax + b$ modulo $n$ est décodable si et seulement si $a$ a un inverse modulo $n$, c’est-à-dire si $\operatorname{PGCD}(a\,;\,n) = 1$ (théorème de Bézout). Le déchiffrement s’obtient en multipliant par cet inverse.
---
