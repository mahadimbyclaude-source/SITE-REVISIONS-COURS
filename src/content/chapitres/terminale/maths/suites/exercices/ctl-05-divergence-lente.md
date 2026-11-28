---
titre: Une suite qui tend lentement vers l’infini
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - suites
ordre: 5

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = u_n + \dfrac{1}{u_n}$.

  1. Calculer $u_1$, $u_2$ et $u_3$.
  2. Montrer par récurrence que, pour tout $n \in \N$, $u_n \geq 1$.
  3. Montrer que la suite $(u_n)$ est croissante.
  4. Dans cette question, on suppose que la suite $(u_n)$ converge vers un réel $\ell$.
     1. Justifier que $\ell \geq 1$.
     2. On admet que $\ell = \ell + \dfrac{1}{\ell}$. Aboutir à une contradiction.
     3. En déduire la limite de la suite $(u_n)$.
  5. Une minoration plus précise.
     1. Montrer que, pour tout $n \in \N$, $u_{n+1}^2 \geq u_n^2 + 2$.
     2. En déduire par récurrence que, pour tout $n \in \N$, $u_n \geq \sqrt{2n + 1}$. Retrouver la limite de $(u_n)$.
  6. Justifier que $u_n \geq 10$ pour tout $n \geq 50$. Le programme ci-dessous affiche $49$ : que signifie ce résultat ? Est-il en contradiction avec ce qui précède ?

  ```python
  n = 0
  u = 1
  while u < 10:
      n = n + 1
      u = u + 1 / u
  print(n)
  ```

indices:
  - |
    Question 2 : si $u_n \geq 1$, alors $\dfrac{1}{u_n} > 0$. Question 3 : calcule $u_{n+1} - u_n$.
  - |
    Question 4 : la contradiction vient de $\dfrac{1}{\ell} = 0$. Pour conclure, souviens-toi qu’une suite croissante et majorée converge : une suite croissante qui ne converge pas n’est donc pas majorée.
  - |
    Question 5 : développe $u_{n+1}^2 = \left(u_n + \dfrac{1}{u_n}\right)^2$. Dans l’hérédité, raisonne sur les carrés : comme les deux membres sont positifs, $u_n \geq \sqrt{2n + 1}$ équivaut à $u_n^2 \geq 2n + 1$.

correction: |
  **1.** $u_1 = 1 + \dfrac{1}{1} = 2$, $u_2 = 2 + \dfrac{1}{2} = \dfrac{5}{2}$ et $u_3 = \dfrac{5}{2} + \dfrac{2}{5} = \dfrac{29}{10} = 2,9$.

  **2.** Pour tout $n \in \N$, on note $P(n)$ : $u_n \geq 1$.

  **Initialisation.** $u_0 = 1 \geq 1$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $u_n \geq 1$. Alors $u_n \neq 0$, donc $u_{n+1}$ est bien défini, et $\dfrac{1}{u_n} > 0$. Ainsi $u_{n+1} = u_n + \dfrac{1}{u_n} > u_n \geq 1$ : $P(n+1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $u_n \geq 1$.

  **3.** Pour tout $n \in \N$, $u_{n+1} - u_n = \dfrac{1}{u_n} > 0$, car $u_n \geq 1 > 0$. La suite $(u_n)$ est (strictement) croissante.

  **4.a.** Pour tout $n \in \N$, $u_n \geq 1$. Par passage à la limite dans cette inégalité, $\ell \geq 1$.

  **4.b.** En particulier $\ell \neq 0$. L’égalité $\ell = \ell + \dfrac{1}{\ell}$ donne $\dfrac{1}{\ell} = 0$, ce qui est impossible : un quotient de numérateur $1$ n’est jamais nul. L’hypothèse « $(u_n)$ converge » est donc fausse.

  **4.c.** La suite $(u_n)$ est croissante et ne converge pas. Si elle était majorée, elle convergerait d’après le théorème de convergence monotone : elle n’est donc pas majorée. Une suite croissante et non majorée tend vers $+\infty$, donc $\lim\limits_{n \to +\infty} u_n = +\infty$.

  **5.a.** Pour tout $n \in \N$ :

  $$
  u_{n+1}^2 = \left(u_n + \frac{1}{u_n}\right)^2 = u_n^2 + 2 + \frac{1}{u_n^2} \geq u_n^2 + 2,
  $$

  car $\dfrac{1}{u_n^2} > 0$.

  **5.b.** Pour tout $n \in \N$, on note $Q(n)$ : $u_n \geq \sqrt{2n + 1}$.

  **Initialisation.** $u_0 = 1$ et $\sqrt{2 \times 0 + 1} = 1$ : $Q(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $u_n \geq \sqrt{2n + 1}$. Les deux membres sont positifs, donc $u_n^2 \geq 2n + 1$. D’après la question 5.a :

  $$
  u_{n+1}^2 \geq u_n^2 + 2 \geq 2n + 3 = 2(n + 1) + 1.
  $$

  Comme $u_{n+1} \geq 1 > 0$ et que la fonction racine carrée est croissante sur $\interfo{0}{+\infty}$, on obtient $u_{n+1} \geq \sqrt{2(n + 1) + 1}$ : $Q(n+1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $u_n \geq \sqrt{2n + 1}$.

  Comme $\sqrt{2n + 1} \geq \sqrt{n}$ et que $\lim\limits_{n \to +\infty} \sqrt{n} = +\infty$, on a $\lim\limits_{n \to +\infty} \sqrt{2n + 1} = +\infty$ par comparaison. Une nouvelle comparaison donne $\lim\limits_{n \to +\infty} u_n = +\infty$, ce qui confirme la question 4.

  **6.** Si $n \geq 50$, alors $2n + 1 \geq 101$, donc $u_n \geq \sqrt{2n + 1} \geq \sqrt{101} > \sqrt{100} = 10$.

  Le programme calcule les termes un par un tant que $u_n < 10$ : il affiche le plus petit entier $n$ tel que $u_n \geq 10$. On a $u_{48} \approx 9,98$ et $u_{49} \approx 10,08$.

  Ce n’est pas contradictoire. La question 6 garantit que le seuil est atteint **au plus tard** au rang $50$ ; le programme montre qu’il l’est en fait dès le rang $49$. La minoration $u_n \geq \sqrt{2n + 1}$ n’est pas une égalité, et elle donne donc un rang un peu trop grand.
---
