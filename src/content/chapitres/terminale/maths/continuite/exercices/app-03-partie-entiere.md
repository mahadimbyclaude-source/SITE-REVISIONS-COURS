---
titre: La fonction partie entière
type: application
notion: Continuité en un point
difficulte: Facile
ordre: 3

enonce: |
  Pour tout réel $x$, la **partie entière** de $x$, notée $E(x)$, est le plus grand entier inférieur ou égal à $x$.

  1. Calculer $E(2,7)$, $E(3)$, $E(-0,5)$ et $E(-2)$.
  2. Donner l’expression de $E(x)$ pour $x \in \interfo{0}{1}$, puis pour $x \in \interfo{1}{2}$.
  3. En déduire $\lim\limits_{x \to 1^-} E(x)$ et $\lim\limits_{x \to 1^+} E(x)$. La fonction $E$ est-elle continue en $1$ ?
  4. On a $E(0) = 0$ et $E(1) = 1$. L’équation $E(x) = \dfrac{1}{2}$ a-t-elle une solution dans $\interff{0}{1}$ ? Cela contredit-il le théorème des valeurs intermédiaires ?

indices:
  - |
    Attention aux nombres négatifs : $-0,5$ est compris entre $-1$ et $0$, et le plus grand entier inférieur ou égal à $-0,5$ est $-1$.
  - |
    Question 4 : quelles valeurs la fonction $E$ peut-elle prendre ? Relis les hypothèses du théorème.

correction: |
  **1.** $E(2,7) = 2$, $E(3) = 3$, $E(-0,5) = -1$ (car $-1 \leq -0,5 < 0$) et $E(-2) = -2$.

  **2.** Pour $x \in \interfo{0}{1}$, $E(x) = 0$. Pour $x \in \interfo{1}{2}$, $E(x) = 1$.

  **3.** À gauche de $1$, $E(x) = 0$, donc $\lim\limits_{x \to 1^-} E(x) = 0$. À droite, $E(x) = 1$, donc $\lim\limits_{x \to 1^+} E(x) = 1$.

  Comme $E(1) = 1$, la limite à gauche est différente de $E(1)$ : $E$ n’est **pas continue en $1$**. La courbe fait un saut d’une unité en $x = 1$ (et de même en chaque entier).

  **4.** La fonction $E$ ne prend que des valeurs entières, donc $E(x) = \dfrac{1}{2}$ n’a aucune solution.

  Cela ne contredit pas le théorème des valeurs intermédiaires : il demande que la fonction soit **continue** sur $\interff{0}{1}$, ce qui n’est pas le cas de $E$ (question 3). Cet exemple montre que l’hypothèse de continuité est indispensable.
---
