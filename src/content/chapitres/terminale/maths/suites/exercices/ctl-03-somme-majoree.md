---
titre: Une somme croissante et majorée
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - suites
ordre: 3

enonce: |
  Pour tout entier $n \geq 1$, on pose :

  $$
  S_n = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \cdots + \frac{1}{n^2}.
  $$

  1. Calculer $S_1$, $S_2$ et $S_3$.
  2. Montrer que la suite $(S_n)$ est strictement croissante.
  3. Comparer la suite à une suite plus simple.
     1. Montrer que, pour tout entier $n \geq 1$, $\dfrac{1}{(n+1)^2} \leq \dfrac{1}{n} - \dfrac{1}{n+1}$.
     2. En déduire par récurrence que, pour tout entier $n \geq 1$, $S_n \leq 2 - \dfrac{1}{n}$.
  4. Montrer que la suite $(S_n)$ converge, et donner un encadrement de sa limite $\ell$.
  5. On considère la fonction Python suivante.

  ```python
  def somme(n):
      s = 0
      for k in range(1, n + 1):
          s = s + 1 / k**2
      return s
  ```

  Que renvoie `somme(n)` ? L’appel `somme(1000)` renvoie environ $1,6439$ : qu’en déduit-on pour $\ell$ ?

indices:
  - |
    Question 2 : $S_{n+1}$ s’obtient en ajoutant un seul terme à $S_n$, donc $S_{n+1} - S_n = \dfrac{1}{(n+1)^2}$.
  - |
    Question 3.a : réduis $\dfrac{1}{n} - \dfrac{1}{n+1}$ au même dénominateur, puis compare $n(n+1)$ et $(n+1)^2$.
  - |
    Question 3.b : dans l’hérédité, écris $S_{n+1} = S_n + \dfrac{1}{(n+1)^2}$, puis utilise l’hypothèse de récurrence et la question 3.a.
  - |
    Question 4 : une suite croissante qui converge est majorée par sa limite, et le passage à la limite conserve les inégalités larges.

correction: |
  **1.** $S_1 = 1$, $S_2 = 1 + \dfrac{1}{4} = \dfrac{5}{4}$ et $S_3 = \dfrac{5}{4} + \dfrac{1}{9} = \dfrac{45 + 4}{36} = \dfrac{49}{36}$.

  **2.** Pour tout $n \geq 1$, $S_{n+1}$ s’obtient en ajoutant le terme $\dfrac{1}{(n+1)^2}$ à $S_n$, donc :

  $$
  S_{n+1} - S_n = \frac{1}{(n+1)^2} > 0.
  $$

  La suite $(S_n)$ est strictement croissante.

  **3.a.** Pour tout entier $n \geq 1$ :

  $$
  \frac{1}{n} - \frac{1}{n+1} = \frac{(n + 1) - n}{n(n+1)} = \frac{1}{n(n+1)}.
  $$

  Or $0 < n(n+1) \leq (n+1)^2$, car $n \leq n + 1$ et $n + 1 > 0$. La fonction inverse étant décroissante sur $\interoo{0}{+\infty}$, on obtient $\dfrac{1}{(n+1)^2} \leq \dfrac{1}{n(n+1)} = \dfrac{1}{n} - \dfrac{1}{n+1}$.

  **3.b.** Pour tout entier $n \geq 1$, on note $P(n)$ : $S_n \leq 2 - \dfrac{1}{n}$.

  **Initialisation.** $S_1 = 1$ et $2 - \dfrac{1}{1} = 1$ : $P(1)$ est vraie.

  **Hérédité.** Soit $n \geq 1$ tel que $S_n \leq 2 - \dfrac{1}{n}$. Avec l’hypothèse de récurrence puis la question 3.a :

  $$
  S_{n+1} = S_n + \frac{1}{(n+1)^2} \leq 2 - \frac{1}{n} + \frac{1}{n} - \frac{1}{n+1} = 2 - \frac{1}{n+1}.
  $$

  Donc $P(n+1)$ est vraie.

  **Conclusion.** Pour tout entier $n \geq 1$, $S_n \leq 2 - \dfrac{1}{n}$.

  **4.** Pour tout $n \geq 1$, $S_n \leq 2 - \dfrac{1}{n} \leq 2$ : la suite $(S_n)$ est majorée par $2$. Elle est aussi croissante, donc d’après le théorème de convergence monotone, elle converge vers un réel $\ell$.

  - Par passage à la limite dans $S_n \leq 2$, on obtient $\ell \leq 2$.
  - Une suite croissante qui converge est majorée par sa limite, donc $S_n \leq \ell$ pour tout $n$. En particulier, $\ell \geq S_3 = \dfrac{49}{36} \approx 1,36$.

  Ainsi, $\dfrac{49}{36} \leq \ell \leq 2$.

  **5.** La boucle ajoute les termes $\dfrac{1}{k^2}$ pour $k$ allant de $1$ à $n$ : la fonction renvoie $S_n$.

  On a donc $S_{1000} \approx 1,6439$. Comme $S_n \leq \ell$ pour tout $n$, on améliore la minoration : $\ell \geq S_{1000}$, donc $1,64 \leq \ell \leq 2$. On peut démontrer que $\ell = \dfrac{\pi^2}{6} \approx 1,6449$, mais ce résultat dépasse le programme.
---
