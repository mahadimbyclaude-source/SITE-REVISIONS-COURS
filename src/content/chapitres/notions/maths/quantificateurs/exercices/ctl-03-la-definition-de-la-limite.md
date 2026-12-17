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

  « Pour tout réel $A$, il existe un rang $N$ à partir duquel tous les termes de la suite sont strictement supérieurs à $A$. » Autrement dit : aussi grand que soit $A$, la suite finit par dépasser $A$ et ne redescend plus en dessous.

  > **2.a. Démarche.** On résout l’inéquation $u_n > 100$.

  $3n - 5 > 100 \iff n > 35$. Avec $N = 36$, tous les $n \geq 36$ vérifient $u_n > 100$.

  > **2.b. Démarche.** On fixe $A$ quelconque ; le rang $N$ est choisi en fonction de $A$.

  Soit $n \geq N$. Alors $n > \dfrac{A + 5}{3}$, donc $3n > A + 5$, soit $u_n = 3n - 5 > A$. Pour tout réel $A$, on a trouvé un rang $N$ qui convient : $(u_n)$ tend vers $+\infty$.

  > **3.a. Démarche.** On calcule, puis on nie la définition.

  $v_0 = 0$, $v_1 = -1$, $v_2 = 2$, $v_3 = -3$, $v_4 = 4$, $v_5 = -5$. La négation s’écrit

  $$
  \exists A \in \R,\ \forall N \in \N,\ \exists n \geq N,\ v_n \leq A.
  $$

  > **3.b. Démarche.** Avec $A = 0$, il faut trouver, au-delà de n’importe quel rang, un terme négatif.

  Soit $N \in \N$. L’entier $n = 2N + 1$ est impair et $n \geq N$, donc $v_n = -(2N + 1) \leq 0$. Ainsi, pour $A = 0$, à partir de n’importe quel rang, il y a un terme inférieur ou égal à $A$ : $(v_n)$ ne tend pas vers $+\infty$.

  > **3.c. Démarche.** On montre $\forall M \in \R,\ \exists n \in \N,\ v_n > M$ avec un indice pair.

  Soit $M \in \R$ et $k$ un entier tel que $k > |M|$ (il en existe un). Alors $k \geq 1$, et pour $n = 2k$, $v_n = 2k \geq k > |M| \geq M$. La suite n’est pas majorée.

  > **4.a. Démarche.** On calcule.

  $w_0 = 5$, $w_1 = -4$, $w_2 = 7$, $w_3 = -2$, $w_4 = 9$, $w_5 = 0$.

  > **4.b. Démarche.** On minore $(-1)^n$ par $-1$, puis on applique la définition comme à la question 2.

  Pour tout $n$, $(-1)^n \geq -1$, donc $w_n \geq n - 5$. Soit $A \in \R$ et $N$ un entier strictement supérieur à $A + 5$. Pour tout $n \geq N$ : $w_n \geq n - 5 \geq N - 5 > A$. Donc $(w_n)$ tend vers $+\infty$.

  > **4.c. Démarche.** On nie « $\exists N \in \N,\ \forall n \geq N,\ w_{n+1} \geq w_n$ », puis on cherche, après chaque rang, une descente.

  La phrase s’écrit $\forall N \in \N,\ \exists n \geq N,\ w_{n+1} < w_n$. Si $n$ est pair, $w_{n+1} - w_n = 1 + 5\big((-1)^{n+1} - (-1)^n\big) = 1 - 10 = -9 < 0$. Soit $N \in \N$ : $n = 2N$ est pair et $n \geq N$, donc $w_{n+1} < w_n$.

  > **4.d. Démarche.** La suite $(w_n)$ est un contre-exemple.

  La phrase est fausse : $(w_n)$ tend vers $+\infty$, mais elle n’est croissante à partir d’aucun rang.

  **À retenir.** Dans la définition de la limite, $N$ dépend de $A$ : on le construit à partir de $A$. Pour nier une phrase à trois quantificateurs, on les échange tous les trois.
---
