---
titre: Diagonaliser pour compter… et une matrice sans racine carrée
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - calcul-matriciel
  - Suites et récurrence (spé maths)
ordre: 2
enonce: |
  On veut paver un rectangle de $2$ cases de haut et $n$ cases de long avec des dominos $1 \times 2$ (posés verticalement ou horizontalement) et des carrés $2 \times 2$. On note $t_n$ le nombre de pavages possibles.

  **Partie A. Une récurrence**

  1. Vérifier que $t_1 = 1$ et $t_2 = 3$.
  2. En regardant comment est recouverte la dernière colonne, justifier que $t_{n+2} = t_{n+1} + 2t_n$ pour tout $n \geq 1$.

  **Partie B. Écriture matricielle et diagonalisation**

  On pose $A = \begin{pmatrix} 1 & 2 \\ 1 & 0 \end{pmatrix}$, $P = \begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$ et, pour $n \geq 1$, $X_n = \begin{pmatrix} t_{n+1} \\ t_n \end{pmatrix}$.

  3. Montrer que $X_{n+1} = AX_n$, puis que $X_n = A^{n-1}X_1$ pour tout $n \geq 1$.
  4. Montrer que $P$ est inversible, calculer $P^{-1}$, puis vérifier que $P^{-1}AP = D$ avec $D = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix}$.
  5. En déduire $A^n$ pour tout entier naturel $n$, puis montrer que
     $$
     t_n = \frac{2^{n+1} + (-1)^n}{3}.
     $$
  6. Combien y a-t-il de pavages d’un rectangle $2 \times 10$ ? Vérifier la formule pour $n = 1$, $2$ et $3$.

  **Partie C. La matrice A n’a pas de racine carrée**

  On cherche les matrices $M$, carrées d’ordre $2$ à coefficients réels, telles que $M^2 = A$.

  7. Soit $\Delta = \begin{pmatrix} \alpha & 0 \\ 0 & \beta \end{pmatrix}$ avec $\alpha \neq \beta$. Montrer que les matrices qui commutent avec $\Delta$ sont exactement les matrices diagonales.
  8. Soit $M$ telle que $M^2 = A$. Montrer que $M$ commute avec $A$, puis que $N = P^{-1}MP$ commute avec $D$.
  9. En déduire que $N$ est diagonale et que $N^2 = D$. Conclure.
  10. Que se passe-t-il si l’on remplace $D$ par $D' = \begin{pmatrix} 4 & 0 \\ 0 & 1 \end{pmatrix}$ ? Combien la matrice $B = PD'P^{-1}$ a-t-elle de racines carrées ?
indices:
  - |
    Piste générale : la dernière colonne est recouverte soit par un domino vertical, soit par la moitié de deux dominos horizontaux, soit par la moitié d’un carré $2 \times 2$. Pour le calcul de $A^n$, $A = PDP^{-1}$, donc $A^n = PD^nP^{-1}$.
  - |
    Plus précis : $P^{-1} = \dfrac{1}{3}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}$. Pour la question 7, écris $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ et compare $N\Delta$ et $\Delta N$ coefficient par coefficient. Pour la question 8, $MA = M \times M^2 = M^3 = AM$.
correction: |
  > **1. Démarche.** On dessine les pavages possibles.

  Un rectangle $2 \times 1$ ne peut être pavé que par un domino vertical : $t_1 = 1$. Un rectangle $2 \times 2$ peut être pavé par deux dominos verticaux, par deux dominos horizontaux, ou par un carré $2 \times 2$ : $t_2 = 3$.

  > **2. Démarche.** On classe les pavages d’un rectangle $2 \times (n + 2)$ selon ce qui recouvre la dernière colonne ; dans chaque cas, ce qui reste est un rectangle plus court, pavé de façon quelconque.

  - Un domino vertical occupe la dernière colonne : il reste un rectangle $2 \times (n + 1)$, d’où $t_{n+1}$ pavages.
  - Deux dominos horizontaux occupent les deux dernières colonnes : il reste $2 \times n$, d’où $t_n$ pavages.
  - Un carré $2 \times 2$ occupe les deux dernières colonnes : il reste $2 \times n$, d’où $t_n$ pavages.

  Ces cas sont distincts et couvrent toutes les possibilités (si la case du haut de la dernière colonne est couverte par un domino horizontal, celle du bas l’est aussi, sinon elle ne pourrait être couverte par rien). Donc $t_{n+2} = t_{n+1} + 2t_n$.

  > **3. Démarche.** On calcule le produit $AX_n$, puis on raisonne par récurrence.

  $AX_n = \begin{pmatrix} t_{n+1} + 2t_n \\ t_{n+1} \end{pmatrix} = \begin{pmatrix} t_{n+2} \\ t_{n+1} \end{pmatrix} = X_{n+1}$. Par récurrence : $X_1 = A^0X_1$, et si $X_n = A^{n-1}X_1$, alors $X_{n+1} = AX_n = A^nX_1$.

  > **4. Démarche.** Déterminant non nul, formule de l’inverse d’une matrice $2 \times 2$, puis calcul de $P^{-1}AP$.

  $\det(P) = -2 - 1 = -3 \neq 0$, donc $P$ est inversible et $P^{-1} = \dfrac{1}{-3}\begin{pmatrix} -1 & -1 \\ -1 & 2 \end{pmatrix} = \dfrac{1}{3}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}$.

  $AP = \begin{pmatrix} 2 + 2 & 1 - 2 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} 4 & -1 \\ 2 & 1 \end{pmatrix}$, puis

  $$
  P^{-1}AP = \frac{1}{3}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}\begin{pmatrix} 4 & -1 \\ 2 & 1 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 6 & 0 \\ 0 & -3 \end{pmatrix} = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix} = D.
  $$

  > **5. Démarche.** $A = PDP^{-1}$ donne $A^n = PD^nP^{-1}$ (les $P^{-1}P$ intermédiaires se simplifient) ; puis on lit $t_n$ sur $X_n = A^{n-1}X_1$.

  $A = PDP^{-1}$, et par récurrence $A^n = PD^nP^{-1}$, avec $D^n = \begin{pmatrix} 2^n & 0 \\ 0 & (-1)^n \end{pmatrix}$ :

  $$
  A^n = \frac{1}{3}\begin{pmatrix} 2^{n+1} & (-1)^n \\ 2^n & -(-1)^n \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 2^{n+1} + (-1)^n & 2^{n+1} - 2(-1)^n \\ 2^n - (-1)^n & 2^n + 2(-1)^n \end{pmatrix}.
  $$

  $X_1 = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$ et $t_n$ est la seconde coordonnée de $X_n = A^{n-1}X_1$ :

  $$
  t_n = \frac{3\left(2^{n-1} - (-1)^{n-1}\right) + 2^{n-1} + 2(-1)^{n-1}}{3} = \frac{4 \times 2^{n-1} - (-1)^{n-1}}{3} = \frac{2^{n+1} + (-1)^n}{3}.
  $$

  > **6. Démarche.** Application de la formule.

  $t_{10} = \dfrac{2^{11} + 1}{3} = \dfrac{2\,049}{3} = 683$ pavages. Vérification : $t_1 = \dfrac{4 - 1}{3} = 1$, $t_2 = \dfrac{8 + 1}{3} = 3$, $t_3 = \dfrac{16 - 1}{3} = 5 = t_2 + 2t_1$.

  > **7. Démarche.** On écrit $N\Delta = \Delta N$ coefficient par coefficient.

  Soit $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. $N\Delta = \begin{pmatrix} \alpha a & \beta b \\ \alpha c & \beta d \end{pmatrix}$ et $\Delta N = \begin{pmatrix} \alpha a & \alpha b \\ \beta c & \beta d \end{pmatrix}$. Donc $N\Delta = \Delta N \iff (\beta - \alpha)b = 0$ et $(\alpha - \beta)c = 0 \iff b = c = 0$, car $\alpha \neq \beta$. Les matrices qui commutent avec $\Delta$ sont les matrices diagonales.

  > **8. Démarche.** $M$ commute avec ses propres puissances ; puis on conjugue par $P$.

  $MA = M \times M^2 = M^3 = M^2 \times M = AM$. Avec $A = PDP^{-1}$ et $N = P^{-1}MP$ :

  $$
  ND = P^{-1}MP \times P^{-1}AP = P^{-1}MAP = P^{-1}AMP = P^{-1}AP \times P^{-1}MP = DN.
  $$

  > **9. Démarche.** D’après la question 7, $N$ est diagonale ; on calcule $N^2$ et on obtient une contradiction sur le signe.

  $D$ est diagonale avec $2 \neq -1$ : d’après la question 7, $N = \begin{pmatrix} x & 0 \\ 0 & y \end{pmatrix}$. Et $N^2 = P^{-1}M^2P = P^{-1}AP = D$, donc $x^2 = 2$ et $y^2 = -1$. C’est impossible pour un réel $y$ : **aucune matrice réelle $M$ ne vérifie $M^2 = A$**. Un nombre réel négatif n’a pas de racine carrée réelle ; ici, c’est la « valeur propre » $-1$ de $A$ qui bloque.

  > **10. Démarche.** On refait le raisonnement : les racines carrées de $B$ correspondent aux matrices diagonales $N$ telles que $N^2 = D'$.

  Le même raisonnement (avec $4 \neq 1$) montre que $M^2 = B$ si et seulement si $N = P^{-1}MP$ est diagonale avec $N^2 = D'$, soit $N = \begin{pmatrix} \pm 2 & 0 \\ 0 & \pm 1 \end{pmatrix}$. Réciproquement, pour chacun de ces $N$, $M = PNP^{-1}$ vérifie $M^2 = PN^2P^{-1} = PD'P^{-1} = B$. La matrice $B$ a exactement $4$ racines carrées.

  **À retenir.** Si $A = PDP^{-1}$ avec $D$ diagonale, alors $A^n = PD^nP^{-1}$, ce qui donne une formule explicite pour une suite définie par une récurrence linéaire. Conjuguer par $P$ ramène aussi les questions sur $A$ (commuter, racine carrée) à des questions sur la matrice diagonale $D$.
---
