---
titre: Encadrer un logarithme
type: application
notion: Étude de fonctions
difficulte: Moyen
ordre: 10

enonce: |
  1. Soit $g$ la fonction définie sur $\interoo{0}{+\infty}$ par $g(x) = x - 1 - \ln x$. Étudier les variations de $g$ et en déduire que, pour tout $x > 0$, $\ln x \leq x - 1$.
  2. En appliquant cette inégalité à $\dfrac{1}{x}$, montrer que, pour tout $x > 0$, $\ln x \geq 1 - \dfrac{1}{x}$.
  3. En déduire un encadrement de $\ln 1,1$, puis le comparer à la valeur donnée par la calculatrice.
  4. Montrer que, pour tout entier $n \geq 1$ :

     $$
     \frac{1}{n + 1} \leq \ln(n + 1) - \ln n \leq \frac{1}{n}.
     $$

indices:
  - |
    $g'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$. Le minimum de $g$ donne l’inégalité. Pour la question 2, $\ln\left(\dfrac{1}{x}\right) = -\ln x$.
  - |
    Pour la question 4, applique les deux inégalités avec $x = \dfrac{n + 1}{n} = 1 + \dfrac{1}{n}$, et remarque que $\ln\left(\dfrac{n + 1}{n}\right) = \ln(n + 1) - \ln n$.

correction: |
  > **1. Démarche.** Pour montrer qu’une expression est positive, on étudie la fonction différence $g$ et on cherche son minimum : si le minimum est positif ou nul, toutes les valeurs le sont.

  **Étape 1 : dérivée.** Pour tout $x > 0$ :

  $$
  g'(x) = 1 - \frac{1}{x} = \frac{x - 1}{x}.
  $$

  **Étape 2 : variations.** Comme $x > 0$, $g'(x)$ a le signe de $x - 1$ : $g$ est décroissante sur $\interof{0}{1}$ et croissante sur $\interfo{1}{+\infty}$.

  **Étape 3 : minimum.** $g(1) = 1 - 1 - \ln 1 = 0$.

  **Conclusion.** Pour tout $x > 0$, $g(x) \geq 0$, c’est-à-dire $x - 1 - \ln x \geq 0$, donc $\ln x \leq x - 1$.

  > **2. Démarche.** L’inégalité est vraie pour **tout** réel strictement positif : on peut l’utiliser avec $\dfrac{1}{x}$ à la place de $x$, puis simplifier avec $\ln\left(\dfrac{1}{x}\right) = -\ln x$.

  **Étape 1 : remplacement.** Pour $x > 0$, $\dfrac{1}{x} > 0$ : on peut appliquer l’inégalité.

  $$
  \ln\left(\frac{1}{x}\right) \leq \frac{1}{x} - 1.
  $$

  **Étape 2 : simplification.** $\ln\left(\dfrac{1}{x}\right) = -\ln x$, donc $-\ln x \leq \dfrac{1}{x} - 1$.

  **Étape 3 : multiplication par $-1$.** Le sens change : $\ln x \geq -\dfrac{1}{x} + 1$.

  **Conclusion.** Pour tout $x > 0$, $\ln x \geq 1 - \dfrac{1}{x}$.

  > **3. Démarche.** On a maintenant deux inégalités, une de chaque côté : on les applique avec $x = 1{,}1$.

  **Étape 1 : encadrement.** On prend $x = 1{,}1$ :

  $$
  1 - \frac{1}{1{,}1} \leq \ln 1{,}1 \leq 1{,}1 - 1.
  $$

  **Étape 2 : calcul des bornes.** $1 - \dfrac{1}{1{,}1} = 1 - \dfrac{10}{11} = \dfrac{1}{11} \approx 0{,}0909$, et $1{,}1 - 1 = 0{,}1$.

  **Conclusion.** $\dfrac{1}{11} \leq \ln 1{,}1 \leq 0{,}1$, donc $0{,}0909 \leq \ln 1{,}1 \leq 0{,}1$. La calculatrice donne $\ln 1{,}1 \approx 0{,}0953$ : c’est bien dans l’encadrement.

  > **4. Démarche.** On reconnaît $\ln(n + 1) - \ln n = \ln\left(\dfrac{n + 1}{n}\right)$. On applique donc les deux inégalités avec $x = \dfrac{n + 1}{n}$, et on simplifie chaque membre.

  **Étape 1 : choix de $x$.** Soit $n \geq 1$. On pose $x = \dfrac{n + 1}{n} > 0$, donc $\ln x = \ln(n + 1) - \ln n$.

  **Étape 2 : majoration.** Avec $\ln x \leq x - 1$ :

  $$
  \ln x \leq \frac{n + 1}{n} - 1 = \frac{n + 1 - n}{n} = \frac{1}{n}.
  $$

  **Étape 3 : minoration.** Avec $\ln x \geq 1 - \dfrac{1}{x}$ :

  $$
  \begin{aligned}
  \ln x \geq 1 - \frac{n}{n + 1} &= \frac{n + 1 - n}{n + 1} \\
  &= \frac{1}{n + 1}.
  \end{aligned}
  $$

  **Conclusion.** Pour tout entier $n \geq 1$, $\dfrac{1}{n + 1} \leq \ln(n + 1) - \ln n \leq \dfrac{1}{n}$.

  **À retenir.** Pour démontrer une inégalité entre deux fonctions, on étudie leur différence et on cherche son minimum. Une inégalité vraie pour tout $x > 0$ peut être réutilisée avec n’importe quelle expression strictement positive à la place de $x$ : c’est une source d’encadrements.
---
