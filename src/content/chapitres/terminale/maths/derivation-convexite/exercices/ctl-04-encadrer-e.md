---
titre: Encadrer le nombre e grâce à la convexité
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - derivation-convexite
  - suites
ordre: 4

enonce: |
  **Partie A. Deux inégalités.**

  1. Justifier que la fonction exponentielle est convexe sur $\R$, et déterminer une équation de sa tangente au point d’abscisse $0$. En déduire que, pour tout réel $x$ :

     $$
     \mathrm{e}^x \geq 1 + x. \qquad (1)
     $$

  2. En appliquant l’inégalité $(1)$ à $-x$, montrer que, pour tout réel $x < 1$ :

     $$
     \mathrm{e}^x \leq \frac{1}{1 - x}. \qquad (2)
     $$

  **Partie B. Deux suites qui encadrent $\mathrm{e}$.** Pour tout entier $n \geq 1$, on pose :

  $$
  u_n = \left(1 + \frac{1}{n}\right)^n \quad \text{et} \quad v_n = \left(1 + \frac{1}{n}\right)^{n+1}.
  $$

  1. En utilisant l’inégalité $(1)$ avec $x = \dfrac{1}{n}$, montrer que $u_n \leq \mathrm{e}$.
  2. En utilisant l’inégalité $(2)$ avec $x = \dfrac{1}{n + 1}$, montrer que $\mathrm{e} \leq v_n$.
  3. Calculer $v_5$ sous forme de fraction, puis sa valeur décimale. En déduire que $\mathrm{e} < 3$.
  4. Montrer que $v_n - u_n = \dfrac{u_n}{n}$, puis que $0 \leq \mathrm{e} - u_n \leq \dfrac{3}{n}$.
  5. En déduire la limite de la suite $(u_n)$.
  6. On considère la fonction Python suivante.

     ```python
     def encadrement(n):
         u = (1 + 1/n)**n
         v = (1 + 1/n)**(n + 1)
         return u, v
     ```

     L’appel `encadrement(300)` renvoie environ `(2.71377, 2.72281)`. Justifier que $u_{300}$ est une valeur approchée de $\mathrm{e}$ à $10^{-2}$ près, et donner un encadrement de $\mathrm{e}$.

indices:
  - |
    Partie A, question 2 : $(1)$ appliquée à $-x$ donne $\mathrm{e}^{-x} \geq 1 - x$. Pour $x < 1$, les deux membres sont strictement positifs : passe à l’inverse, sans oublier que la fonction inverse est décroissante sur $\interoo{0}{+\infty}$.
  - |
    Partie B, questions 1 et 2 : la fonction $x \mapsto x^n$ est croissante sur $\interfo{0}{+\infty}$, et $\left(\mathrm{e}^{\frac{1}{n}}\right)^n = \mathrm{e}$. Vérifie aussi que $\dfrac{1}{1 - \frac{1}{n + 1}} = 1 + \dfrac{1}{n}$.
  - |
    Partie B, question 4 : $v_n = u_n \times \left(1 + \dfrac{1}{n}\right)$. Puis $\mathrm{e} - u_n \leq v_n - u_n$, car $\mathrm{e} \leq v_n$. Question 5 : théorème des gendarmes.

correction: |
  **Partie A.**

  **1.** La dérivée seconde de l’exponentielle est $\mathrm{e}^x > 0$, donc la fonction exponentielle est convexe sur $\R$. Sa tangente au point d’abscisse $0$ a pour équation $y = \mathrm{e}^0(x - 0) + \mathrm{e}^0$, soit $y = x + 1$. La courbe d’une fonction convexe est au-dessus de ses tangentes, donc $\mathrm{e}^x \geq 1 + x$ pour tout réel $x$.

  **2.** Soit $x < 1$. D’après $(1)$ appliquée à $-x$ : $\mathrm{e}^{-x} \geq 1 - x$, avec $1 - x > 0$. La fonction inverse est décroissante sur $\interoo{0}{+\infty}$, donc $\dfrac{1}{\mathrm{e}^{-x}} \leq \dfrac{1}{1 - x}$, c’est-à-dire $\mathrm{e}^x \leq \dfrac{1}{1 - x}$.

  **Partie B.**

  **1.** D’après $(1)$, $\mathrm{e}^{\frac{1}{n}} \geq 1 + \dfrac{1}{n} > 0$. La fonction $x \mapsto x^n$ est croissante sur $\interfo{0}{+\infty}$, donc $\left(\mathrm{e}^{\frac{1}{n}}\right)^n \geq \left(1 + \dfrac{1}{n}\right)^n$, c’est-à-dire $\mathrm{e} \geq u_n$.

  **2.** Comme $\dfrac{1}{n + 1} < 1$, l’inégalité $(2)$ donne :

  $$
  \mathrm{e}^{\frac{1}{n + 1}} \leq \frac{1}{1 - \frac{1}{n + 1}} = \frac{1}{\frac{n}{n + 1}} = \frac{n + 1}{n} = 1 + \frac{1}{n}.
  $$

  Les deux membres sont positifs ; en les élevant à la puissance $n + 1$ : $\mathrm{e} \leq \left(1 + \dfrac{1}{n}\right)^{n+1} = v_n$.

  **3.** $v_5 = \left(\dfrac{6}{5}\right)^6 = \dfrac{46\,656}{15\,625} = 2,985984$. Donc $\mathrm{e} \leq v_5 < 3$.

  **4.** $v_n = \left(1 + \dfrac{1}{n}\right)^n \times \left(1 + \dfrac{1}{n}\right) = u_n + \dfrac{u_n}{n}$, donc $v_n - u_n = \dfrac{u_n}{n}$.

  Comme $u_n \leq \mathrm{e} \leq v_n$, on a $0 \leq \mathrm{e} - u_n \leq v_n - u_n = \dfrac{u_n}{n} \leq \dfrac{\mathrm{e}}{n} < \dfrac{3}{n}$.

  **5.** $\lim\limits_{n \to +\infty} \dfrac{3}{n} = 0$. D’après le théorème des gendarmes, $\mathrm{e} - u_n$ tend vers $0$, donc $\lim\limits_{n \to +\infty} u_n = \mathrm{e}$.

  **6.** Pour $n = 300$ : $0 \leq \mathrm{e} - u_{300} \leq \dfrac{3}{300} = 0,01$. Donc $u_{300}$ est une valeur approchée de $\mathrm{e}$ à $10^{-2}$ près, par défaut. De plus $u_{300} \leq \mathrm{e} \leq v_{300}$, d’où l’encadrement $2,713 < \mathrm{e} < 2,723$. En réalité, $\mathrm{e} \approx 2,718\,28$ : la suite $(u_n)$ converge lentement.
---
