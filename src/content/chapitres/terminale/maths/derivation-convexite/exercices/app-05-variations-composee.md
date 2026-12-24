---
titre: Étudier une fonction avec une exponentielle composée
type: application
notion: Dérivée d’une composée
difficulte: Moyen
ordre: 5

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x\,\mathrm{e}^{-\frac{x^2}{2}}$. On admet que $\lim\limits_{x \to +\infty} f(x) = 0$.

  1. Montrer que $f$ est impaire, c’est-à-dire que $f(-x) = -f(x)$ pour tout réel $x$. Que peut-on en déduire pour sa courbe ? Quelle est la limite de $f$ en $-\infty$ ?
  2. Montrer que, pour tout réel $x$, $f'(x) = (1 - x^2)\,\mathrm{e}^{-\frac{x^2}{2}}$.
  3. Dresser le tableau de variations de $f$ sur $\R$.
  4. En déduire que, pour tout réel $x$, $-\mathrm{e}^{-\frac{1}{2}} \leq f(x) \leq \mathrm{e}^{-\frac{1}{2}}$.
  5. Sachant que $\mathrm{e}^{-\frac{1}{2}} \approx 0,607$, déterminer le nombre de solutions de l’équation $f(x) = 0,5$.

indices:
  - |
    Question 2 : c’est un produit. La dérivée de $\mathrm{e}^{-\frac{x^2}{2}}$ est $-x\,\mathrm{e}^{-\frac{x^2}{2}}$, car la dérivée de $-\dfrac{x^2}{2}$ est $-x$.
  - |
    Question 3 : l’exponentielle est strictement positive, donc $f'(x)$ a le signe de $1 - x^2 = (1 - x)(1 + x)$.
  - |
    Question 5 : utilise le corollaire du théorème des valeurs intermédiaires sur chaque intervalle où $f$ est strictement monotone, sans oublier que $f(x) \leq 0$ pour $x \leq 0$.

correction: |
  > **1. Démarche.** On calcule $f(-x)$ en remplaçant **chaque** $x$ par $-x$, puis on compare avec $-f(x)$.

  **Étape 1 : parité.** $\R$ est symétrique par rapport à $0$, et $(-x)^2 = x^2$. Donc, pour tout réel $x$ :

  $$
  \begin{aligned}
  f(-x) &= -x\,\mathrm{e}^{-\frac{(-x)^2}{2}} \\
  &= -x\,\mathrm{e}^{-\frac{x^2}{2}} \\
  &= -f(x).
  \end{aligned}
  $$

  **Étape 2 : conséquences.** $f$ est impaire : sa courbe est symétrique par rapport à l’origine. Quand $x$ tend vers $-\infty$, $-x$ tend vers $+\infty$, donc $f(x) = -f(-x)$ tend vers $-0 = 0$.

  **Conclusion.** La courbe est symétrique par rapport à l’origine et $\lim\limits_{x \to -\infty} f(x) = 0$.

  > **2. Démarche.** On dérive un produit. L’exposant est $u(x) = -\dfrac{x^2}{2}$, de dérivée $-x$.

  **Étape 1 : dérivée de l’exponentielle.** Celle de $\mathrm{e}^{-\frac{x^2}{2}}$ est $-x\,\mathrm{e}^{-\frac{x^2}{2}}$.

  **Étape 2 : dérivée du produit.**

  $$
  \begin{aligned}
  f'(x) &= 1 \times \mathrm{e}^{-\frac{x^2}{2}} + x \times \left(-x\,\mathrm{e}^{-\frac{x^2}{2}}\right) \\
  &= \mathrm{e}^{-\frac{x^2}{2}} - x^2\,\mathrm{e}^{-\frac{x^2}{2}} \\
  &= (1 - x^2)\,\mathrm{e}^{-\frac{x^2}{2}}.
  \end{aligned}
  $$

  > **3. Démarche.** L’exponentielle est positive : $f'(x)$ a le signe du trinôme $1 - x^2$.

  **Étape 1 : signe.** $1 - x^2 = (1 - x)(1 + x)$ a pour racines $-1$ et $1$. Le coefficient de $x^2$ est négatif : il est positif **entre** les racines.

  **Étape 2 : extremums.**

  $$
  \begin{aligned}
  f(1) &= 1 \times \mathrm{e}^{-\frac{1}{2}} = \mathrm{e}^{-\frac{1}{2}} \\
  f(-1) &= -f(1) = -\mathrm{e}^{-\frac{1}{2}}
  \end{aligned}
  $$

  **Conclusion.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & 0 & - & \\
  \hline
   & 0 & & & & \mathrm{e}^{-\frac{1}{2}} & & \\
  f & & \searrow & & \nearrow & & \searrow & \\
   & & & -\mathrm{e}^{-\frac{1}{2}} & & & & 0 \\
  \hline
  \end{array}
  $$

  > **4. Démarche.** On lit le minimum et le maximum dans le tableau, en vérifiant aussi les limites.

  - Sur $\interof{-\infty}{-1}$, $f$ décroît de $0$ à $-\mathrm{e}^{-\frac{1}{2}}$.
  - Sur $\interff{-1}{1}$, elle croît de $-\mathrm{e}^{-\frac{1}{2}}$ à $\mathrm{e}^{-\frac{1}{2}}$.
  - Sur $\interfo{1}{+\infty}$, elle décroît de $\mathrm{e}^{-\frac{1}{2}}$ à $0$.

  Les valeurs restent donc toujours entre $-\mathrm{e}^{-\frac{1}{2}}$ et $\mathrm{e}^{-\frac{1}{2}}$.

  **Conclusion.** Pour tout réel $x$, $-\mathrm{e}^{-\frac{1}{2}} \leq f(x) \leq \mathrm{e}^{-\frac{1}{2}}$.

  > **5. Démarche.** On découpe $\R$ selon le signe et la monotonie de $f$, puis on applique le corollaire du théorème des valeurs intermédiaires.

  **Étape 1 : sur $\interof{-\infty}{0}$.** $x \leq 0$ et l’exponentielle est positive, donc $f(x) \leq 0 < 0{,}5$ : aucune solution.

  **Étape 2 : sur $\interff{0}{1}$.** $f$ est continue et strictement croissante, de $f(0) = 0$ à $f(1) \approx 0{,}607$. Comme $0 < 0{,}5 < 0{,}607$, il y a une unique solution.

  **Étape 3 : sur $\interfo{1}{+\infty}$.** $f$ est continue et strictement décroissante, de $0{,}607$ environ vers $0$. Il y a une unique solution. Elle est différente de la précédente, car $f(1) \neq 0{,}5$.

  **Conclusion.** L’équation $f(x) = 0{,}5$ a exactement deux solutions.

  **À retenir.** La parité permet d’économiser la moitié du travail : on étudie $f$ sur $\interfo{0}{+\infty}$, puis on complète par symétrie.
---
