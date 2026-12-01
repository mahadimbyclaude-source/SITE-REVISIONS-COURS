---
titre: La somme des inverses des entiers
type: controle
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - logarithme
  - suites
ordre: 5

enonce: |
  Pour tout entier $n \geq 1$, on pose $H_n = 1 + \dfrac{1}{2} + \dfrac{1}{3} + \cdots + \dfrac{1}{n}$.

  **Partie A. Une inégalité.**

  1. Montrer que, pour tout réel $x > -1$, $\ln(1 + x) \leq x$.
  2. En déduire que, pour tout entier $k \geq 1$ :

     $$
     \frac{1}{k + 1} \leq \ln(k + 1) - \ln k \leq \frac{1}{k}.
     $$

  **Partie B. Encadrement de $H_n$.**

  3. En additionnant l’inégalité de droite pour $k$ allant de $1$ à $n$, montrer que $H_n \geq \ln(n + 1)$. En déduire la limite de la suite $(H_n)$.
  4. En additionnant l’inégalité de gauche pour $k$ allant de $1$ à $n - 1$, montrer que $H_n \leq 1 + \ln n$ pour tout $n \geq 2$.

  **Partie C. Une suite convergente.** On pose $d_n = H_n - \ln n$ pour tout $n \geq 1$.

  5. Montrer que la suite $(d_n)$ est décroissante.
  6. Montrer que $d_n \geq 0$ pour tout $n \geq 1$. En déduire que $(d_n)$ converge.

  **Partie D. Un seuil.**

  7. Justifier que si $H_n > 10$, alors $n > \mathrm{e}^9$. Justifier aussi que $H_n > 10$ dès que $n \geq 22\,026$.
  8. Écrire un programme Python qui affiche le plus petit entier $n$ tel que $H_n > 10$. On admet qu’il affiche $12\,367$ : est-ce cohérent avec la question 7 ?

indices:
  - |
    Question 1 : étudie $g(x) = x - \ln(1 + x)$ sur $\interoo{-1}{+\infty}$. Question 2 : applique l’inégalité avec $x = \dfrac{1}{k}$, puis avec $x = -\dfrac{1}{k + 1}$.
  - |
    Questions 3 et 4 : dans la somme des $\ln(k + 1) - \ln k$, les termes se simplifient deux à deux et il ne reste que le dernier et le premier.
  - |
    Question 5 : $d_{n+1} - d_n = \dfrac{1}{n + 1} - \big(\ln(n + 1) - \ln n\big)$. Question 6 : utilise la question 3 et la croissance de $\ln$. Une suite décroissante et minorée converge.

correction: |
  **Partie A.**

  > **1. Démarche.** Pour comparer deux fonctions, on étudie leur différence $g$ et on cherche son minimum.

  Soit $g(x) = x - \ln(1 + x)$ sur $\interoo{-1}{+\infty}$. On a :

  $$
  g'(x) = 1 - \frac{1}{1 + x} = \frac{x}{1 + x}.
  $$

  Comme $1 + x > 0$, $g'(x)$ a le signe de $x$ : $g$ est décroissante sur $\interof{-1}{0}$ et croissante sur $\interfo{0}{+\infty}$. Son minimum est $g(0) = 0$, donc $g(x) \geq 0$, c’est-à-dire $\ln(1 + x) \leq x$, pour tout $x > -1$.

  > **2. Démarche.** L’inégalité de la question 1 sert deux fois, avec deux valeurs bien choisies de $x$ qui font apparaître $\ln(k + 1) - \ln k$.

  Avec $x = \dfrac{1}{k} > -1$ : $\ln\left(1 + \dfrac{1}{k}\right) = \ln\left(\dfrac{k + 1}{k}\right) = \ln(k + 1) - \ln k \leq \dfrac{1}{k}$.

  Avec $x = -\dfrac{1}{k + 1}$, qui est bien strictement supérieur à $-1$ :

  $$
  \ln\left(1 - \frac{1}{k + 1}\right) = \ln\left(\frac{k}{k + 1}\right) = \ln k - \ln(k + 1) \leq -\frac{1}{k + 1}.
  $$

  En multipliant par $-1$ : $\ln(k + 1) - \ln k \geq \dfrac{1}{k + 1}$. On a bien l’encadrement demandé.

  **Partie B.**

  > **3. Démarche.** On additionne $n$ inégalités. À gauche, les logarithmes se compensent en cascade (somme « télescopique ») ; à droite, on reconnaît $H_n$. On conclut par comparaison.

  Pour $k = 1$, $2$, …, $n$ : $\ln(k + 1) - \ln k \leq \dfrac{1}{k}$. En additionnant :

  $$
  (\ln 2 - \ln 1) + (\ln 3 - \ln 2) + \cdots + \big(\ln(n + 1) - \ln n\big) \leq 1 + \frac{1}{2} + \cdots + \frac{1}{n}.
  $$

  À gauche, il ne reste que $\ln(n + 1) - \ln 1 = \ln(n + 1)$. Donc $H_n \geq \ln(n + 1)$.

  Comme $\lim\limits_{n \to +\infty} \ln(n + 1) = +\infty$, le théorème de comparaison donne $\lim\limits_{n \to +\infty} H_n = +\infty$.

  > **4. Démarche.** Même technique avec l’autre inégalité, mais en s’arrêtant à $k = n - 1$, pour faire apparaître $H_n - 1 = \dfrac{1}{2} + \cdots + \dfrac{1}{n}$.

  Pour $n \geq 2$ et $k = 1$, …, $n - 1$ : $\dfrac{1}{k + 1} \leq \ln(k + 1) - \ln k$. En additionnant :

  $$
  \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n} \leq \ln n - \ln 1 = \ln n.
  $$

  Le membre de gauche vaut $H_n - 1$, donc $H_n \leq 1 + \ln n$.

  **Partie C.**

  > **5. Démarche.** Pour le sens de variation, on calcule $d_{n+1} - d_n$ et on reconnaît une expression encadrée à la partie A.

  $$
  d_{n+1} - d_n = H_{n+1} - H_n - \big(\ln(n + 1) - \ln n\big) = \frac{1}{n + 1} - \big(\ln(n + 1) - \ln n\big).
  $$

  D’après la question 2, $\ln(n + 1) - \ln n \geq \dfrac{1}{n + 1}$, donc $d_{n+1} - d_n \leq 0$ : la suite $(d_n)$ est décroissante.

  > **6. Démarche.** On minore $d_n$ grâce à la question 3, puis on applique le théorème de convergence monotone.

  D’après la question 3, $d_n = H_n - \ln n \geq \ln(n + 1) - \ln n$. Comme $n + 1 > n$ et que $\ln$ est croissante, $\ln(n + 1) - \ln n > 0$, donc $d_n \geq 0$.

  La suite $(d_n)$ est décroissante et minorée par $0$ : elle converge. (Sa limite, notée $\gamma \approx 0,577$, s’appelle la constante d’Euler.)

  **Partie D.**

  > **7. Démarche.** On utilise les deux encadrements de la partie B : la majoration donne une condition nécessaire, la minoration une condition suffisante.

  Si $H_n > 10$, alors $1 + \ln n \geq H_n > 10$, donc $\ln n > 9$ et $n > \mathrm{e}^9 \approx 8103,1$.

  Si $n \geq 22\,026$, alors $n + 1 \geq 22\,027 > \mathrm{e}^{10} \approx 22\,026,5$, donc $H_n \geq \ln(n + 1) > 10$.

  > **8. Démarche.** On ne connaît pas le nombre de termes à ajouter : on utilise une boucle `while`, qui ajoute $\dfrac{1}{n}$ tant que la somme ne dépasse pas $10$.

  ```python
  n = 0
  h = 0
  while h <= 10:
      n = n + 1
      h = h + 1 / n
  print(n)
  ```

  La valeur $12\,367$ est bien comprise entre $8104$ et $22\,026$, ce qui est cohérent avec la question 7. On peut même l’estimer avec la partie C : $H_n \approx \ln n + 0,577$, et $\ln n + 0,577 = 10$ donne $n \approx \mathrm{e}^{9,423} \approx 12\,370$.

  **À retenir.** Une somme de différences $\ln(k + 1) - \ln k$ se simplifie en cascade : c’est une somme télescopique. Encadrer chaque terme puis additionner permet d’encadrer une somme qu’on ne sait pas calculer, et d’en déduire sa limite.
---
