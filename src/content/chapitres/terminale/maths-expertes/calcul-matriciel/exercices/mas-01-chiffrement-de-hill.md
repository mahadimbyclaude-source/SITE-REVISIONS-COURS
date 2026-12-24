---
titre: Le chiffrement de Hill
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - calcul-matriciel
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 1
enonce: |
  On numérote les lettres de l’alphabet de $0$ à $25$ : $A = 0$, $B = 1$, …, $Z = 25$.

  | A | B | C | D | E | F | G | H | I | J | K | L | M |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |

  | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |

  Pour chiffrer un message, on le découpe en blocs de deux lettres, associés à des matrices colonnes $X = \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}$. On choisit une matrice clé $K$ à coefficients entiers, on calcule $KX$, et on remplace chaque coefficient par son reste modulo $26$ : on obtient le bloc chiffré $Y$. On note $Y \equiv KX\;[26]$ (congruence coefficient par coefficient).

  On prend $K = \begin{pmatrix} 3 & 3 \\ 2 & 5 \end{pmatrix}$.

  **Partie A. Chiffrer**

  1. Chiffrer le mot EXPERT.

  **Partie B. Déchiffrer**

  2. Calculer $\det(K)$. Déterminer un entier $u$ tel que $u \det(K) \equiv 1\;[26]$ et $0 \leq u \leq 25$.
  3. On pose $K' = u\begin{pmatrix} 5 & -3 \\ -2 & 3 \end{pmatrix}$. Montrer que $K'K = u\det(K)\,I_2$. En déduire que $K'K \equiv I_2\;[26]$, puis donner une matrice $L$ à coefficients entre $0$ et $25$ telle que $L \equiv K'\;[26]$.
  4. Montrer que si $Y \equiv KX\;[26]$, alors $X \equiv LY\;[26]$.
  5. Déchiffrer le message PWNQNF.

  **Partie C. Les mauvaises clés**

  6. On prend maintenant la clé $M = \begin{pmatrix} 2 & 4 \\ 1 & 3 \end{pmatrix}$. Calculer $\det(M)$. Chiffrer les blocs AA et NN. Que remarque-t-on ? Pourquoi est-ce grave ?
  7. Plus généralement, soit $K$ une clé à coefficients entiers. Montrer que si $\operatorname{PGCD}(\det(K), 26) = 1$, il existe une matrice $L$ telle que $LK \equiv I_2\;[26]$, et que le chiffrement est alors **injectif** : deux blocs différents (à coefficients entre $0$ et $25$) ont des chiffrés différents.
indices:
  - |
    Piste générale : on calcule $KX$, puis on réduit modulo $26$. Pour inverser modulo $26$, on ne divise pas par $\det(K)$ : on multiplie par un inverse $u$ de $\det(K)$ modulo $26$, qui existe si et seulement si $\det(K)$ est premier avec $26$ (théorème de Bézout).
  - |
    Plus précis : $\det(K) = 9$ et $3 \times 9 = 27 \equiv 1\;[26]$. On trouve $L = \begin{pmatrix} 15 & 17 \\ 20 & 9 \end{pmatrix}$. Pour la question 4, multiplie $Y \equiv KX$ à gauche par $L$ (les congruences se multiplient comme pour les entiers). Pour la question 6, $M\begin{pmatrix} 13 \\ 13 \end{pmatrix} = \begin{pmatrix} 78 \\ 52 \end{pmatrix}$.
correction: |
  > **1. Démarche.** On découpe EXPERT en EX, PE, RT, on traduit en nombres, on multiplie par $K$ et on réduit modulo $26$.

  **Étape 1 : chiffrer chaque bloc.** On multiplie par $K$, puis on prend les restes modulo $26$.

  - EX $= (4, 23)$ : $K\begin{pmatrix} 4 \\ 23 \end{pmatrix} = \begin{pmatrix} 12 + 69 \\ 8 + 115 \end{pmatrix} = \begin{pmatrix} 81 \\ 123 \end{pmatrix} \equiv \begin{pmatrix} 3 \\ 19 \end{pmatrix}$ : DT.
  - PE $= (15, 4)$ : $K\begin{pmatrix} 15 \\ 4 \end{pmatrix} = \begin{pmatrix} 57 \\ 50 \end{pmatrix} \equiv \begin{pmatrix} 5 \\ 24 \end{pmatrix}$ : FY.
  - RT $= (17, 19)$ : $K\begin{pmatrix} 17 \\ 19 \end{pmatrix} = \begin{pmatrix} 108 \\ 129 \end{pmatrix} \equiv \begin{pmatrix} 4 \\ 25 \end{pmatrix}$ : EZ.

  **Conclusion.** EXPERT est chiffré en DTFYEZ. On remarque que les deux E du message ne donnent pas la même lettre : une simple analyse des fréquences ne suffit plus à casser ce chiffrement.

  > **2. Démarche.** Déterminant d’une matrice $2 \times 2$, puis recherche d’un inverse de $9$ modulo $26$ parmi les petits multiples de $9$.

  $\det(K) = 3 \times 5 - 3 \times 2 = 9$. $\operatorname{PGCD}(9, 26) = 1$, et $3 \times 9 = 27 = 26 + 1$ : $u = 3$ convient.

  > **3. Démarche.** On calcule le produit, puis on réduit chaque coefficient de $K' = 3\begin{pmatrix} 5 & -3 \\ -2 & 3 \end{pmatrix}$ modulo $26$.

  **Étape 1 : calculer le produit.**

  $$
  \begin{aligned}
  \begin{pmatrix} 5 & -3 \\ -2 & 3 \end{pmatrix}\begin{pmatrix} 3 & 3 \\ 2 & 5 \end{pmatrix} &= \begin{pmatrix} 15 - 6 & 15 - 15 \\ -6 + 6 & -6 + 15 \end{pmatrix} \\
  &= 9I_2,
  \end{aligned}
  $$

  donc $K'K = 3 \times 9I_2 = 27I_2 \equiv I_2\;[26]$. Et $K' = \begin{pmatrix} 15 & -9 \\ -6 & 9 \end{pmatrix} \equiv \begin{pmatrix} 15 & 17 \\ 20 & 9 \end{pmatrix} = L\;[26]$.

  Vérification : $LK = \begin{pmatrix} 45 + 34 & 45 + 85 \\ 60 + 18 & 60 + 45 \end{pmatrix} = \begin{pmatrix} 79 & 130 \\ 78 & 105 \end{pmatrix} \equiv \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}\;[26]$.

  **Conclusion.** $K'K \equiv I_2\;[26]$ et $K' \equiv L\;[26]$, donc $LK \equiv I_2\;[26]$.

  > **4. Démarche.** Les coefficients d’un produit de matrices sont des sommes de produits : on peut y remplacer chaque nombre par un nombre congru modulo $26$.

  Si $Y \equiv KX\;[26]$, alors chaque coefficient de $LY$ est congru au coefficient correspondant de $L(KX) = (LK)X$, car les congruences sont compatibles avec l’addition et la multiplication. Et $(LK)X \equiv I_2X = X\;[26]$. Donc $X \equiv LY\;[26]$ : on déchiffre en multipliant par $L$.

  > **5. Démarche.** On découpe PWNQNF en PW, NQ, NF, on multiplie par $L$ et on réduit.

  **Étape 1 : déchiffrer chaque bloc.** On multiplie par $L$, puis on prend les restes modulo $26$.

  - PW $= (15, 22)$ : $L\begin{pmatrix} 15 \\ 22 \end{pmatrix} = \begin{pmatrix} 225 + 374 \\ 300 + 198 \end{pmatrix} = \begin{pmatrix} 599 \\ 498 \end{pmatrix} \equiv \begin{pmatrix} 1 \\ 4 \end{pmatrix}$ : BE.
  - NQ $= (13, 16)$ : $L\begin{pmatrix} 13 \\ 16 \end{pmatrix} = \begin{pmatrix} 195 + 272 \\ 260 + 144 \end{pmatrix} = \begin{pmatrix} 467 \\ 404 \end{pmatrix} \equiv \begin{pmatrix} 25 \\ 14 \end{pmatrix}$ : ZO.
  - NF $= (13, 5)$ : $L\begin{pmatrix} 13 \\ 5 \end{pmatrix} = \begin{pmatrix} 195 + 85 \\ 260 + 45 \end{pmatrix} = \begin{pmatrix} 280 \\ 305 \end{pmatrix} \equiv \begin{pmatrix} 20 \\ 19 \end{pmatrix}$ : UT.

  **Conclusion.** Le message est BEZOUT.

  > **6. Démarche.** On calcule le déterminant et les deux chiffrés.

  $\det(M) = 6 - 4 = 2$, qui n’est pas premier avec $26$. AA $= (0, 0)$ donne $(0, 0)$, soit AA. NN $= (13, 13)$ donne $M\begin{pmatrix} 13 \\ 13 \end{pmatrix} = \begin{pmatrix} 78 \\ 52 \end{pmatrix} \equiv \begin{pmatrix} 0 \\ 0 \end{pmatrix}$, soit aussi AA.

  Deux blocs différents ont le même chiffré : en recevant AA, le destinataire ne peut pas savoir si le message était AA ou NN. Le chiffrement n’est pas réversible.

  > **7. Démarche.** On construit $L$ comme aux questions 2 et 3, avec un inverse $u$ de $\det(K)$ modulo $26$ donné par le théorème de Bézout ; l’injectivité vient de la question 4.

  **Étape 1 : un inverse de $\det(K)$ modulo $26$.** Soit $K = \begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix}$ et $\Delta = \det(K) = \alpha\delta - \beta\gamma$. Si $\operatorname{PGCD}(\Delta, 26) = 1$, le théorème de Bézout donne deux entiers $u$ et $v$ tels que $u\Delta + 26v = 1$. Donc $u\Delta \equiv 1\;[26]$.

  **Étape 2 : construction de $L$.** On pose

  $$
  L = u\begin{pmatrix} \delta & -\beta \\ -\gamma & \alpha \end{pmatrix}.
  $$

  Alors

  $$
  \begin{aligned}
  LK &= u\begin{pmatrix} \delta & -\beta \\ -\gamma & \alpha \end{pmatrix}\begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix} \\
  &= u\begin{pmatrix} \alpha\delta - \beta\gamma & 0 \\ 0 & \alpha\delta - \beta\gamma \end{pmatrix} \\
  &= u\Delta\,I_2,
  \end{aligned}
  $$

  donc $LK \equiv I_2\;[26]$ : $L$ permet de déchiffrer.

  **Étape 3 : deux blocs différents ont des chiffrés différents.** Si deux blocs $X$ et $X'$ ont le même chiffré $Y$, alors, d’après la question 4, $X \equiv LY \equiv X'\;[26]$. Leurs coefficients sont compris entre $0$ et $25$ et congrus modulo $26$ : ils sont égaux, donc $X = X'$.

  **Conclusion.** Si $\det(K)$ est premier avec $26$, le chiffrement est bien réversible : chaque bloc chiffré correspond à un seul bloc clair.

  **À retenir.** Modulo $26$, une matrice $2 \times 2$ est « inversible » quand son déterminant est premier avec $26$ : on remplace la division par $\det(K)$ par une multiplication par un inverse de $\det(K)$ modulo $26$.
---
