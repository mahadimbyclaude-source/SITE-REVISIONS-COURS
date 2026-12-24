---
titre: Une inégalité classique et ses applications
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - exponentielle
  - derivation
  - suites
ordre: 2

enonce: |
  Soit $g(x) = \mathrm{e}^{x} - x - 1$ définie sur $\R$.

  1. Calculer $g'(x)$ et étudier son signe. On rappelle que $\mathrm{e}^{x} > 1$ équivaut à $x > 0$.
  2. Dresser le tableau de variations de $g$ et en déduire que, pour tout réel $x$, $\mathrm{e}^{x} \geq x + 1$.
  3. Interpréter graphiquement ce résultat en utilisant la tangente à la courbe de $\exp$ en $0$.
  4. Soit $n$ un entier naturel non nul. En appliquant l’inégalité précédente avec $x = \dfrac{1}{n}$, montrer que $\left(1 + \dfrac{1}{n}\right)^{n} \leq \mathrm{e}$.
  5. Vérifier ce résultat pour $n = 1$ et $n = 2$.

indices:
  - |
    Piste générale : $g'(x) = \mathrm{e}^{x} - 1$. Son signe se déduit de la comparaison de $\mathrm{e}^{x}$ avec $\mathrm{e}^{0} = 1$.
  - |
    Plus précis : le minimum de $g$ est $g(0) = 0$. Pour la question 4, élève chaque membre de l’inégalité $1 + \dfrac{1}{n} \leq \mathrm{e}^{\frac{1}{n}}$ à la puissance $n$ : tout est positif, le sens ne change pas.
  - |
    Pour la question 3, la tangente à $\exp$ en $0$ a pour équation $y = x + 1$.

correction: |
  > **1. Démarche.** On dérive terme à terme, puis on étudie le signe de $g'(x)$ grâce au rappel de l’énoncé.

  $g$ est dérivable sur $\R$, comme somme de fonctions dérivables, et

  $$
  g'(x) = \mathrm{e}^{x} - 1.
  $$

  D’après le rappel, $\mathrm{e}^x > 1 \iff x > 0$, donc $g'(x) > 0 \iff x > 0$. De même, $g'(x) < 0 \iff x < 0$, et $g'(0) = \mathrm{e}^0 - 1 = 0$.

  **Conclusion.** $g'(x)$ est négatif sur $\interoo{-\infty}{0}$, nul en $0$ et positif sur $\interoo{0}{+\infty}$.

  > **2. Démarche.** Le tableau donne le minimum de $g$. Si ce minimum est $0$, alors $g(x) \geq 0$ pour tout $x$, ce qui est exactement l’inégalité cherchée.

  **Étape 1 : valeur en $0$.** $g(0) = \mathrm{e}^0 - 0 - 1 = 0$.

  **Étape 2 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  g'(x) & & - & 0 & + & \\
  \hline
   & & & & & \\
  g & & \searrow & & \nearrow & \\
   & & & 0 & & \\
  \hline
  \end{array}
  $$

  **Étape 3 : inégalité.** $g$ admet un minimum égal à $0$, atteint en $0$. Donc, pour tout réel $x$ :

  $$
  \begin{aligned}
  & g(x) \geq 0 \\
  \iff\ & \mathrm{e}^{x} - x - 1 \geq 0 \\
  \iff\ & \mathrm{e}^{x} \geq x + 1.
  \end{aligned}
  $$

  > **3. Démarche.** On cherche l’équation de la tangente à la courbe de $\exp$ en $0$ et on la compare au membre de droite $x + 1$.

  La dérivée de $\exp$ est $\exp$, donc $\exp'(0) = \mathrm{e}^0 = 1$, et $\exp(0) = 1$. La tangente au point d’abscisse $0$ a pour équation

  $$
  y = 1 \times (x - 0) + 1 = x + 1.
  $$

  **Conclusion.** L’inégalité $\mathrm{e}^x \geq x + 1$ signifie que la courbe de l’exponentielle est toujours **au-dessus de sa tangente** au point d’abscisse $0$. Elle ne la touche qu’en ce point.

  > **4. Démarche.** On remplace $x$ par $\dfrac{1}{n}$ dans l’inégalité, puis on élève les deux membres à la puissance $n$ pour faire apparaître $\mathrm{e}$.

  **Étape 1 : on applique l’inégalité.** Avec $x = \dfrac{1}{n}$ :

  $$
  1 + \frac{1}{n} \leq \mathrm{e}^{\frac{1}{n}}.
  $$

  **Étape 2 : on élève à la puissance $n$.** Les deux membres sont positifs, et la fonction $t \mapsto t^n$ est croissante sur $\interfo{0}{+\infty}$ : le sens de l’inégalité est conservé.

  $$
  \left(1 + \frac{1}{n}\right)^{n} \leq \left(\mathrm{e}^{\frac{1}{n}}\right)^{n}.
  $$

  **Étape 3 : on simplifie.** $\left(\mathrm{e}^{\frac{1}{n}}\right)^{n} = \mathrm{e}^{\frac{1}{n} \times n} = \mathrm{e}^1 = \mathrm{e}$.

  **Conclusion.** Pour tout entier $n \geq 1$, $\left(1 + \dfrac{1}{n}\right)^{n} \leq \mathrm{e}$.

  > **5. Démarche.** On calcule le membre de gauche et on le compare à $\mathrm{e} \approx 2{,}718$.

  - Pour $n = 1$ : $\left(1 + 1\right)^1 = 2 \leq \mathrm{e}$.
  - Pour $n = 2$ : $\left(1 + \dfrac{1}{2}\right)^2 = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4} = 2{,}25 \leq \mathrm{e}$.

  L’inégalité est bien vérifiée dans les deux cas.

  **À retenir.** Pour démontrer une inégalité $A(x) \geq B(x)$, on étudie la fonction différence $g = A - B$ et on montre que son minimum est positif ou nul. L’inégalité $\mathrm{e}^x \geq x + 1$ est un classique à connaître.
---
