---
titre: L’exponentielle contre les puissances, qui gagne et à partir de quand ?
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - limites-fonctions
  - Dérivation (Première)
  - Fonction exponentielle (Première)
ordre: 3
enonce: |
  D’après le cours, $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^n} = +\infty$ pour tout entier $n \geq 1$ : l’exponentielle finit par dépasser n’importe quelle puissance. Mais à partir de quand ? Et est-elle toujours devant ? On rappelle que $\mathrm{e}^t \geq 1 + t$ pour tout réel $t$.

  **Partie A. Un seuil explicite**

  1. Montrer que, pour tout réel $t \geq 0$, $\mathrm{e}^t > \dfrac{t^2}{2}$.
  2. Soit $n \geq 1$ un entier et $x > 0$.
     1. Justifier que $\mathrm{e}^x = \left(\mathrm{e}^{\frac{x}{n}}\right)^n$, puis montrer que $\mathrm{e}^x > x^n \times \left(\dfrac{x}{2n^2}\right)^n$.
     2. En déduire que $\mathrm{e}^x > x^n$ dès que $x \geq 2n^2$.
     3. Retrouver ainsi que $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^n} = +\infty$.

  **Partie B. L’exponentielle n’est pas toujours devant**

  Pour tout entier $n \geq 1$, on note $g_n$ la fonction définie sur $\interoo{0}{+\infty}$ par $g_n(x) = \dfrac{\mathrm{e}^x}{x^n}$.

  3. Montrer que $g_n'(x) = \dfrac{\mathrm{e}^x (x - n)}{x^{n+1}}$. Dresser le tableau de variations de $g_n$, avec ses limites en $0$ et en $+\infty$, et montrer que son minimum vaut $\left(\dfrac{\mathrm{e}}{n}\right)^n$.
  4. Déterminer tous les entiers $n \geq 1$ tels que $\mathrm{e}^x > x^n$ pour **tout** réel $x > 0$.
  5. Dans cette question, $n = 10$.
     1. À la calculatrice, comparer à $1$ les nombres $g_{10}(1)$, $g_{10}(2)$, $g_{10}(35)$ et $g_{10}(36)$.
     2. En déduire que $\mathrm{e}^x < x^{10}$ pour tout $x \in \interff{2}{35}$, et que $\mathrm{e}^x > x^{10}$ pour tout $x \geq 36$.
     3. Comparer avec le seuil obtenu à la question 2.b. Quel est l’intérêt de chacune des deux méthodes ?

  **Partie C. Une suite qui monte avant de redescendre**

  6. Pour tout entier $n \geq 1$, on pose $u_n = n^{10}\,\mathrm{e}^{-n}$.
     1. Déterminer la limite de la suite $(u_n)$.
     2. Montrer que $\dfrac{u_{n+1}}{u_n} = \dfrac{1}{\mathrm{e}}\left(1 + \dfrac{1}{n}\right)^{10}$.
     3. Calculer $\left(\dfrac{10}{9}\right)^{10}$ et $\left(\dfrac{11}{10}\right)^{10}$. En déduire que la suite $(u_n)$ est croissante jusqu’au rang $10$, puis décroissante. Quel est son plus grand terme ?
indices:
  - |
    Piste générale : pour 1, étudie $h(t) = \mathrm{e}^t - \dfrac{t^2}{2}$ et utilise $\mathrm{e}^t \geq 1 + t > t$. Pour 2.a, applique la question 1 au réel $t = \dfrac{x}{n}$, puis élève à la puissance $n$ (les deux membres sont positifs). Pour 4, $\mathrm{e}^x > x^n$ équivaut à $g_n(x) > 1$.
  - |
    Plus précis : pour 3, dérive le quotient puis simplifie par $x^{n-1}$. Pour 5.b, découpe $\interff{2}{35}$ en $\interff{2}{10}$, où $g_{10}$ décroît, et $\interff{10}{35}$, où elle croît. Pour 6.c, la suite $\left(1 + \dfrac{1}{n}\right)^{10}$ est décroissante : il suffit de la comparer à $\mathrm{e}$ pour $n = 9$ et $n = 10$.
correction: |
  > **1. Démarche.** On étudie la différence $h(t) = \mathrm{e}^t - \dfrac{t^2}{2}$ sur $\interfo{0}{+\infty}$.

  $h$ est dérivable et $h'(t) = \mathrm{e}^t - t$. Comme $\mathrm{e}^t \geq 1 + t > t$, $h'(t) > 0$ : $h$ est strictement croissante sur $\interfo{0}{+\infty}$. Comme $h(0) = 1 > 0$, on a $h(t) > 0$, c’est-à-dire $\mathrm{e}^t > \dfrac{t^2}{2}$, pour tout $t \geq 0$.

  > **2.a. Démarche.** On écrit $\mathrm{e}^x$ comme une puissance $n$-ième, puis on applique la question 1 à $\dfrac{x}{n}$.

  $\left(\mathrm{e}^{\frac{x}{n}}\right)^n = \mathrm{e}^{n \times \frac{x}{n}} = \mathrm{e}^x$. Avec $t = \dfrac{x}{n} > 0$ : $\mathrm{e}^{\frac{x}{n}} > \dfrac{x^2}{2n^2} > 0$. La fonction $y \mapsto y^n$ est strictement croissante sur $\interfo{0}{+\infty}$, donc :

  $$
  \mathrm{e}^x > \left(\frac{x^2}{2n^2}\right)^n = x^n \times \left(\frac{x}{2n^2}\right)^n.
  $$

  > **2.b. Démarche.** Il suffit que le second facteur soit au moins égal à $1$.

  Si $x \geq 2n^2$, alors $\dfrac{x}{2n^2} \geq 1$, donc $\left(\dfrac{x}{2n^2}\right)^n \geq 1$ et $\mathrm{e}^x > x^n$.

  > **2.c. Démarche.** On divise par $x^n$ et on applique le théorème de comparaison.

  Pour $x > 0$, $\dfrac{\mathrm{e}^x}{x^n} > \left(\dfrac{x}{2n^2}\right)^n$. Quand $x$ tend vers $+\infty$, $\dfrac{x}{2n^2}$ tend vers $+\infty$, donc sa puissance $n$-ième aussi. Par comparaison, $\lim\limits_{x \to +\infty} \dfrac{\mathrm{e}^x}{x^n} = +\infty$.

  > **3. Démarche.** On dérive le quotient, on factorise, puis on étudie le signe ; les limites viennent du cours.

  **Étape 1 : dérivée.**

  $$
  \begin{aligned}
  g_n'(x) &= \frac{\mathrm{e}^x \times x^n - \mathrm{e}^x \times n x^{n-1}}{x^{2n}} \\
  &= \frac{\mathrm{e}^x x^{n-1}(x - n)}{x^{2n}} \\
  &= \frac{\mathrm{e}^x (x - n)}{x^{n+1}}.
  \end{aligned}
  $$

  **Étape 2 : variations.** Comme $\mathrm{e}^x > 0$ et $x^{n+1} > 0$, $g_n'(x)$ a le signe de $x - n$ : $g_n$ est décroissante sur $\interof{0}{n}$ et croissante sur $\interfo{n}{+\infty}$.

  **Étape 3 : limites et minimum.** En $0$, $\mathrm{e}^x$ tend vers $1$ et $x^n$ tend vers $0$ en restant positif, donc $\lim\limits_{x \to 0} g_n(x) = +\infty$. En $+\infty$, la limite vaut $+\infty$ (question 2.c). Le minimum est $g_n(n) = \dfrac{\mathrm{e}^n}{n^n} = \left(\dfrac{\mathrm{e}}{n}\right)^n$.

  **Conclusion.** $g_n$ est décroissante puis croissante, et son minimum est $\left(\dfrac{\mathrm{e}}{n}\right)^n$, atteint en $n$.

  > **4. Démarche.** $\mathrm{e}^x > x^n$ pour tout $x > 0$ signifie que $g_n(x) > 1$ partout, donc que le minimum de $g_n$ est strictement supérieur à $1$.

  $\left(\dfrac{\mathrm{e}}{n}\right)^n > 1 \iff \dfrac{\mathrm{e}}{n} > 1 \iff n < \mathrm{e}$, car la fonction $y \mapsto y^n$ est strictement croissante sur $\interfo{0}{+\infty}$ et vaut $1$ en $1$. Comme $2 < \mathrm{e} < 3$, les entiers cherchés sont $n = 1$ et $n = 2$.

  Pour $n \geq 3$, en revanche, $\mathrm{e}^n < n^n$ : par exemple $\mathrm{e}^3 \approx 20{,}1 < 3^3 = 27$.

  > **5.a. Démarche.** Calculs à la calculatrice.

  $g_{10}(1) = \mathrm{e} \approx 2{,}72 > 1$ ; $g_{10}(2) = \dfrac{\mathrm{e}^2}{1024} \approx 0{,}0072 < 1$ ; $g_{10}(35) \approx 0{,}575 < 1$ ; $g_{10}(36) \approx 1{,}18 > 1$.

  > **5.b. Démarche.** On utilise le sens de variation de $g_{10}$ sur chaque intervalle.

  **Étape 1 : comparer $g_{10}(x)$ à $1$ sur chaque intervalle.**

  - Sur $\interff{2}{10}$, $g_{10}$ est décroissante : $g_{10}(x) \leq g_{10}(2) < 1$.
  - Sur $\interff{10}{35}$, $g_{10}$ est croissante : $g_{10}(x) \leq g_{10}(35) < 1$.
  - Sur $\interfo{36}{+\infty}$, $g_{10}$ est croissante : $g_{10}(x) \geq g_{10}(36) > 1$.

  **Conclusion.** Comme $g_{10}(x) < 1 \iff \mathrm{e}^x < x^{10}$ pour $x > 0$, on obtient les deux résultats. Les courbes se croisent donc entre $1$ et $2$, puis à nouveau entre $35$ et $36$ (vers $35{,}8$).

  > **5.c. Démarche.** On compare les deux seuils et la façon dont ils ont été obtenus.

  La question 2.b donne $\mathrm{e}^x > x^{10}$ pour $x \geq 2 \times 10^2 = 200$, alors que le vrai seuil est environ $35{,}8$ : ce seuil est très grossier. Mais il est démontré pour **tout** entier $n$, sans calculatrice. L’étude de $g_{10}$ donne le seuil précis, mais seulement pour $n = 10$ et avec des valeurs numériques.

  > **6.a. Démarche.** On écrit $u_n = f(n)$ avec une fonction dont on connaît la limite par croissances comparées.

  $u_n = \dfrac{n^{10}}{\mathrm{e}^n} = \dfrac{1}{g_{10}(n)}$. Comme $\lim\limits_{x \to +\infty} g_{10}(x) = +\infty$, $\lim\limits_{x \to +\infty} \dfrac{1}{g_{10}(x)} = 0$, donc $\lim\limits_{n \to +\infty} u_n = 0$.

  > **6.b. Démarche.** On simplifie le quotient.

  $$
  \begin{aligned}
  \frac{u_{n+1}}{u_n} &= \frac{(n + 1)^{10}\,\mathrm{e}^{-(n+1)}}{n^{10}\,\mathrm{e}^{-n}} \\
  &= \left(\frac{n + 1}{n}\right)^{10} \mathrm{e}^{-1} \\
  &= \frac{1}{\mathrm{e}}\left(1 + \frac{1}{n}\right)^{10}.
  \end{aligned}
  $$

  > **6.c. Démarche.** Le quotient est supérieur à $1$ exactement quand $\left(1 + \dfrac{1}{n}\right)^{10} > \mathrm{e}$ ; cette quantité diminue quand $n$ augmente.

  **Étape 1 : deux valeurs à la calculatrice.** $\left(\dfrac{10}{9}\right)^{10} \approx 2{,}868 > \mathrm{e}$ et $\left(\dfrac{11}{10}\right)^{10} \approx 2{,}594 < \mathrm{e}$.

  **Étape 2 : comparer à $\mathrm{e}$.** La suite $\left(1 + \dfrac{1}{n}\right)^{10}$ est décroissante : $1 + \dfrac{1}{n}$ décroît en restant positif, et $y \mapsto y^{10}$ est croissante sur $\interfo{0}{+\infty}$.

  - Pour $n \leq 9$ : $\left(1 + \dfrac{1}{n}\right)^{10} \geq \left(\dfrac{10}{9}\right)^{10} > \mathrm{e}$, donc $u_{n+1} > u_n$.
  - Pour $n \geq 10$ : $\left(1 + \dfrac{1}{n}\right)^{10} \leq \left(\dfrac{11}{10}\right)^{10} < \mathrm{e}$, donc $u_{n+1} < u_n$.

  **Conclusion.** $u_1 < u_2 < \cdots < u_{10}$ puis $u_{10} > u_{11} > \cdots$ : le plus grand terme est $u_{10} = 10^{10}\,\mathrm{e}^{-10} \approx 454\,000$. La suite monte jusqu’à près d’un demi-million avant de tendre vers $0$.

  **À retenir.** « L’exponentielle l’emporte sur les puissances » est un résultat **à l’infini** : pour des valeurs modérées, $x^n$ peut dépasser largement $\mathrm{e}^x$ ($x^{10} > \mathrm{e}^x$ sur tout l’intervalle $\interff{2}{35}$). Une limite dit ce qui se passe à partir d’un certain moment, sans dire lequel ; pour obtenir un seuil explicite, il faut une inégalité, comme $\mathrm{e}^t > \dfrac{t^2}{2}$.
---
