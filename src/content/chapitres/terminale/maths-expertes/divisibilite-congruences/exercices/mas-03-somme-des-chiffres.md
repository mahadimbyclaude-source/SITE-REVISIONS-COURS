---
titre: La somme des chiffres de 4444 puissance 4444
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - divisibilite-congruences
ordre: 3
enonce: |
  Pour tout entier naturel $n$, on note $S(n)$ la somme des chiffres de son écriture décimale. Par exemple, $S(2\,026) = 2 + 0 + 2 + 6 = 10$.

  On pose $N = 4444^{4444}$, $A = S(N)$, $B = S(A)$ et $C = S(B)$. Ce problème a été posé aux Olympiades internationales de mathématiques en 1975 : il s’agit de calculer $C$ **sans calculatrice**.

  **Partie A. La preuve par 9**

  1. Soit $n = a_k10^k + a_{k-1}10^{k-1} + \cdots + a_110 + a_0$ l’écriture décimale de $n$. Montrer que $n \equiv S(n)\;[9]$.
  2. En déduire que $N$, $A$, $B$ et $C$ ont le même reste dans la division par $9$.
  3. Montrer que $4444 \equiv 7\;[9]$ et que $7^3 \equiv 1\;[9]$. En déduire que $N \equiv 7\;[9]$.

  **Partie B. Des majorations**

  4. Montrer que $N < 10^{17\,776}$. En déduire que $N$ a au plus $17\,776$ chiffres, puis que $A \leq 159\,984$.
  5. En déduire que $B \leq 46$. On pourra distinguer les entiers inférieurs ou égaux à $99\,999$, et ceux compris entre $100\,000$ et $159\,984$.
  6. Montrer que $C \leq 12$.

  **Partie C. Conclusion**

  7. Déterminer $C$.
  8. Un ordinateur donne $A = 72\,601$. Vérifier que cette valeur est cohérente avec les parties A et B, et retrouver $B$ et $C$.
indices:
  - |
    Piste générale : $10 \equiv 1\;[9]$, donc $10^j \equiv 1\;[9]$ pour tout $j$. Pour majorer, un nombre de $m$ chiffres a une somme des chiffres au plus égale à $9m$ ; et $4444 < 10^4$.
  - |
    Plus précis : $4444 = 3 \times 1481 + 1$, donc $7^{4444} = \left(7^3\right)^{1481} \times 7$. Pour la question 5, un entier de $5$ chiffres au plus a une somme des chiffres au plus $45$ ; un entier entre $100\,000$ et $159\,984$ commence par un $1$, suivi de $5$ chiffres. Pour la question 6, parmi les entiers de $1$ à $46$, c’est $39$ qui a la plus grande somme des chiffres.
correction: |
  > **1. Démarche.** On réduit chaque puissance de $10$ modulo $9$ : $10 \equiv 1$, donc $10^j \equiv 1$.

  $10 \equiv 1\;[9]$, donc $10^j \equiv 1^j = 1\;[9]$ pour tout entier naturel $j$. Par compatibilité des congruences avec l’addition et la multiplication :

  $$
  n = \sum_{j=0}^{k} a_j10^j \equiv \sum_{j=0}^{k} a_j = S(n)\;[9].
  $$

  > **2. Démarche.** On applique la question 1 trois fois, et la transitivité de la congruence.

  $N \equiv S(N) = A\;[9]$, $A \equiv S(A) = B\;[9]$ et $B \equiv S(B) = C\;[9]$. Donc $N \equiv A \equiv B \equiv C\;[9]$.

  > **3. Démarche.** On réduit $4444$ modulo $9$ avec la question 1, puis on utilise la période $3$ des puissances de $7$ modulo $9$.

  $S(4444) = 16$, et $16 \equiv 7\;[9]$, donc $4444 \equiv 7\;[9]$. Et $7^3 = 343 = 38 \times 9 + 1$, donc $7^3 \equiv 1\;[9]$.

  $4444 = 3 \times 1481 + 1$, donc

  $$
  \begin{aligned}
  N &= 4444^{4444} \equiv 7^{4444} \\
  &= \left(7^3\right)^{1481} \times 7 \equiv 7\;[9].
  \end{aligned}
  $$

  > **4. Démarche.** On majore $4444$ par $10^4$ ; un nombre strictement inférieur à $10^m$ a au plus $m$ chiffres, chacun au plus égal à $9$.

  $4444 < 10^4$, donc $N = 4444^{4444} < \left(10^4\right)^{4444} = 10^{17\,776}$. Un entier strictement inférieur à $10^{17\,776}$ s’écrit avec au plus $17\,776$ chiffres. Chaque chiffre est au plus $9$, donc $A \leq 9 \times 17\,776 = 159\,984$.

  > **5. Démarche.** On majore la somme des chiffres de tout entier compris entre $1$ et $159\,984$, en séparant les deux cas proposés.

  On sait que $1 \leq A \leq 159\,984$. On distingue deux cas selon le nombre de chiffres de $A$.

  **Étape 1 : $A \leq 99\,999$.** $A$ a au plus $5$ chiffres, et chacun vaut au plus $9$, donc

  $$
  B = S(A) \leq 5 \times 9 = 45.
  $$

  **Étape 2 : $100\,000 \leq A \leq 159\,984$.** $A$ a $6$ chiffres, et le premier est $1$, donc

  $$
  B = S(A) \leq 1 + 5 \times 9 = 46.
  $$

  **Conclusion.** Dans tous les cas, $B \leq 46$.

  > **6. Démarche.** On cherche la plus grande somme des chiffres possible pour un entier entre $1$ et $46$.

  Si $B \leq 9$, $C = B \leq 9$. Si $10 \leq B \leq 46$, $B$ a deux chiffres : le chiffre des dizaines est au plus $3$ quand celui des unités vaut $9$ (car $49 > 46$), donc $C \leq 3 + 9 = 12$ (atteint pour $39$), et si le chiffre des dizaines est $4$, $B \leq 46$ donne $C \leq 4 + 6 = 10$. Dans tous les cas, $C \leq 12$.

  > **7. Démarche.** $C$ est un entier entre $1$ et $12$, congru à $7$ modulo $9$.

  $N \geq 1$, donc $A$, $B$, $C$ sont des entiers naturels non nuls. D’après les questions 2 et 3, $C \equiv 7\;[9]$, et d’après la question 6, $1 \leq C \leq 12$. Les entiers congrus à $7$ modulo $9$ sont $\ldots, -2, 7, 16, \ldots$ : le seul entre $1$ et $12$ est $7$. Donc $C = 7$.

  > **8. Démarche.** On vérifie la congruence modulo $9$ et la majoration, puis on calcule.

  **Étape 1 : la majoration.** On a bien $72\,601 \leq 159\,984$, comme l’annonce la question 4.

  **Étape 2 : la congruence.** $S(72\,601) = 7 + 2 + 6 + 0 + 1 = 16$, donc $A \equiv 16 \equiv 7\;[9]$, comme prévu par la partie A.

  **Étape 3 : $B$ et $C$.**

  - $B = S(A) = 16$, qui vérifie bien $B \leq 46$ ;
  - $C = S(16) = 1 + 6 = 7$.

  **Conclusion.** On retrouve la valeur $7$ de la question 7.

  **À retenir.** Un entier est congru modulo $9$ à la somme de ses chiffres. Pour déterminer un entier, il suffit parfois de connaître son reste modulo $9$ et de l’encadrer dans un intervalle de longueur inférieure à $9$.
---
