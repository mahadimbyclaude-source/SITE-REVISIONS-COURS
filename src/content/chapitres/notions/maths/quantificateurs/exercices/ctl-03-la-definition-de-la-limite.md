---
titre: La définition d’une limite infinie
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - quantificateurs
  - Limites de suites (Terminale)
ordre: 3

enonce: |
  On dit qu’une suite $(u_n)$ **tend vers** $+\infty$ si
  $$
  \forall A \in \R,\ \exists N \in \N,\ \forall n \geq N,\ u_n > A.
  $$
  On admet que pour tout réel $x$, il existe un entier naturel strictement supérieur à $x$.

  1. Traduire cette définition par une phrase en français.
  2. On considère la suite définie par $u_n = 3n - 5$.
     - **a.** Pour $A = 100$, trouver un entier $N$ tel que $\forall n \geq N,\ u_n > 100$.
     - **b.** Soit $A$ un réel quelconque, et $N$ un entier strictement supérieur à $\dfrac{A + 5}{3}$. Montrer que $\forall n \geq N,\ u_n > A$. Conclure.
  3. On considère la suite définie par $v_n = (-1)^n n$.
     - **a.** Calculer $v_0$, …, $v_5$. Écrire avec des quantificateurs « $(v_n)$ ne tend pas vers $+\infty$ ».
     - **b.** Démontrer cette phrase, avec $A = 0$.
     - **c.** Montrer que la suite $(v_n)$ n’est pas majorée.
  4. On considère la suite définie par $w_n = n + 5(-1)^n$.
     - **a.** Calculer $w_0$, …, $w_5$.
     - **b.** Montrer que $\forall n \in \N,\ w_n \geq n - 5$, puis que $(w_n)$ tend vers $+\infty$.
     - **c.** Écrire avec des quantificateurs « $(w_n)$ n’est croissante à partir d’aucun rang », et le démontrer.
     - **d.** Que penser de la phrase « toute suite qui tend vers $+\infty$ est croissante à partir d’un certain rang » ?

indices:
  - |
    Question 2 : $3n - 5 > A \iff n > \dfrac{A + 5}{3}$. Question 3.a : on échange les trois quantificateurs et on nie $u_n > A$. Question 3.b : pour un $N$ donné, choisis un entier impair supérieur à $N$.
  - |
    Question 3.c : pour un réel $M$, prends un entier $k > |M|$ et $n = 2k$. Question 4.c : calcule $w_{n+1} - w_n$ quand $n$ est pair.

correction: |
  > **1. Démarche.** On lit les quantificateurs dans l’ordre.

  On lit les quantificateurs dans l’ordre : pour tout réel $A$, il existe un rang $N$, tel que pour tout $n$ à partir de ce rang, $u_n > A$.

  **Conclusion.** « Pour tout réel $A$, tous les termes de la suite sont strictement supérieurs à $A$ à partir d’un certain rang. »

  *Remarque :* aussi grand que soit $A$, la suite finit par le dépasser, et elle ne redescend plus en dessous.

  > **2.a. Démarche.** On résout l’inéquation $u_n > 100$.

  **Étape 1 : inéquation.**

  $$
  \begin{aligned}
  3n - 5 > 100 &\iff 3n > 105 \\
  &\iff n > 35.
  \end{aligned}
  $$

  **Conclusion.** $N = 36$ convient : pour tout $n \geq 36$, $u_n > 100$.

  > **2.b. Démarche.** On fixe $A$ quelconque ; le rang $N$ est choisi en fonction de $A$.

  **Étape 1 : inégalité.** Soit $n$ un entier tel que $n \geq N$. Comme $N > \dfrac{A + 5}{3}$ :

  $$
  \begin{aligned}
  n > \frac{A + 5}{3} &\iff 3n > A + 5 \\
  &\iff 3n - 5 > A.
  \end{aligned}
  $$

  Donc $u_n > A$ pour tout $n \geq N$.

  **Conclusion.** Pour tout réel $A$, on a trouvé un rang $N$ qui convient : $(u_n)$ tend vers $+\infty$.

  > **3.a. Démarche.** On calcule, puis on nie la définition.

  **Étape 1 : premiers termes.**

  | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $v_n$ | $0$ | $-1$ | $2$ | $-3$ | $4$ | $-5$ |

  **Étape 2 : négation.** On échange les trois quantificateurs, et $>$ devient $\leq$ :

  $$
  \exists A \in \R,\ \forall N \in \N,\ \exists n \geq N,\ v_n \leq A.
  $$

  > **3.b. Démarche.** Avec $A = 0$, il faut trouver, au-delà de n’importe quel rang, un terme négatif.

  **Étape 1 : ce qu’il faut trouver.** On prend $A = 0$. Pour tout rang $N$, on cherche un indice $n \geq N$ tel que $v_n \leq 0$.

  **Étape 2 : choix de $n$.** Soit $N$ un entier naturel quelconque. On pose $n = 2N + 1$. Cet entier est impair, et $n \geq N$. Donc :

  $$
  \begin{aligned}
  v_n &= (-1)^{2N+1}(2N + 1) \\
  &= -(2N + 1) \leq 0.
  \end{aligned}
  $$

  **Conclusion.** La phrase de la question 3.a est démontrée : $(v_n)$ ne tend pas vers $+\infty$.

  > **3.c. Démarche.** On montre $\forall M \in \R,\ \exists n \in \N,\ v_n > M$ avec un indice pair.

  **Étape 1 : ce qu’il faut montrer.** $\forall M \in \R,\ \exists n \in \N,\ v_n > M$.

  **Étape 2 : choix de $n$.** Soit $M$ un réel quelconque. Il existe un entier naturel $k$ tel que $k > |M|$. On pose $n = 2k$, qui est pair :

  $$
  v_n = 2k \geq k > |M| \geq M.
  $$

  **Conclusion.** Aucun réel $M$ ne majore la suite : $(v_n)$ n’est pas majorée.

  > **4.a. Démarche.** On calcule.

  Si $n$ est pair, $w_n = n + 5$. Si $n$ est impair, $w_n = n - 5$ :

  | $n$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $w_n$ | $5$ | $-4$ | $7$ | $-2$ | $9$ | $0$ |

  > **4.b. Démarche.** On minore $(-1)^n$ par $-1$, puis on applique la définition comme à la question 2.

  **Étape 1 : minoration.** Pour tout entier $n$, $(-1)^n \geq -1$. On multiplie par $5$, puis on ajoute $n$ : $w_n \geq n - 5$.

  **Étape 2 : limite.** Soit $A$ un réel quelconque, et $N$ un entier naturel strictement supérieur à $A + 5$. Pour tout $n \geq N$ :

  $$
  w_n \geq n - 5 \geq N - 5 > A.
  $$

  **Conclusion.** Pour tout réel $A$, on a trouvé un rang $N$ qui convient : $(w_n)$ tend vers $+\infty$.

  > **4.c. Démarche.** On nie « $\exists N \in \N,\ \forall n \geq N,\ w_{n+1} \geq w_n$ », puis on cherche, après chaque rang, une descente.

  **Étape 1 : écriture.** « $(w_n)$ est croissante à partir d’un certain rang » s’écrit $\exists N \in \N,\ \forall n \geq N,\ w_{n+1} \geq w_n$. On nie cette phrase :

  $$
  \forall N \in \N,\ \exists n \geq N,\ w_{n+1} < w_n.
  $$

  **Étape 2 : différence pour $n$ pair.** Si $n$ est pair, $n + 1$ est impair :

  $$
  \begin{aligned}
  w_{n+1} - w_n &= (n + 1 - 5) - (n + 5) \\
  &= -9.
  \end{aligned}
  $$

  Donc $w_{n+1} < w_n$.

  **Étape 3 : choix de $n$.** Soit $N$ un entier naturel quelconque. L’entier $n = 2N$ est pair, et $n \geq N$. D’après l’étape 2, $w_{n+1} < w_n$.

  **Conclusion.** $(w_n)$ n’est croissante à partir d’aucun rang.

  > **4.d. Démarche.** La suite $(w_n)$ est un contre-exemple.

  La suite $(w_n)$ tend vers $+\infty$ (question 4.b), mais elle n’est croissante à partir d’aucun rang (question 4.c). C’est un contre-exemple.

  **Conclusion.** La phrase est fausse.

  **À retenir.** Dans la définition de la limite, $N$ dépend de $A$ : on le construit à partir de $A$. Pour nier une phrase à trois quantificateurs, on les échange tous les trois.
---
