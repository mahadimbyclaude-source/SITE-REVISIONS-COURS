---
titre: L’exponentielle au-dessus de sa tangente
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - limites-fonctions
  - suites
  - Fonction exponentielle (Première)
ordre: 2

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \mathrm{e}^x - x - 1$.

  1. Déterminer la limite de $f$ en $-\infty$.
  2. Déterminer la limite de $f$ en $+\infty$.
  3. Étudier les variations de $f$ et dresser son tableau de variations. En déduire que, pour tout réel $x$, $\mathrm{e}^x \geq x + 1$.
  4. Montrer que $\lim\limits_{x \to -\infty} \big(f(x) - (-x - 1)\big) = 0$. Que peut-on en déduire pour la courbe de $f$ et la droite d’équation $y = -x - 1$ ? Préciser leur position relative.
  5. En utilisant la question 3, montrer que, pour tout entier $n \geq 1$, $\left(1 + \dfrac{1}{n}\right)^n \leq \mathrm{e}$.

indices:
  - |
    Question 1 : il n’y a pas d’indétermination. Question 2 : forme « $\infty - \infty$ » ; factorise par $x$ et utilise les croissances comparées.
  - |
    Question 3 : $f'(x) = \mathrm{e}^x - 1$ s’annule en $0$. Le minimum de $f$ donne l’inégalité.
  - |
    Question 5 : applique l’inégalité de la question 3 à $x = \dfrac{1}{n}$, puis élève les deux membres, positifs, à la puissance $n$.

correction: |
  > **1. Démarche.** On cherche la limite de chaque terme, sans oublier que $-x$ tend vers $+\infty$ quand $x$ tend vers $-\infty$.

  $\mathrm{e}^x$ tend vers $0$ et $-x - 1$ tend vers $+\infty$.

  **Conclusion.** Par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  > **2. Démarche.** Forme « $\infty - \infty$ ». L’exponentielle l’emporte sur $x$ : on factorise par $x$ pour faire apparaître $\dfrac{\mathrm{e}^x}{x}$.

  **Étape 1 : factorisation.** Pour $x > 0$ :

  $$
  f(x) = x\left(\frac{\mathrm{e}^x}{x} - 1 - \frac{1}{x}\right).
  $$

  **Étape 2 : limites.** Par croissances comparées, $\dfrac{\mathrm{e}^x}{x}$ tend vers $+\infty$, et $\dfrac{1}{x}$ tend vers $0$ : la parenthèse tend vers $+\infty$.

  **Conclusion.** Par produit, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  > **3. Démarche.** On dérive, on étudie le signe de $\mathrm{e}^x - 1$, puis on lit le minimum de $f$. L’inégalité demandée signifie simplement que $f$ est positive.

  **Étape 1 : dérivée et signe.** $f$ est dérivable sur $\R$ et $f'(x) = \mathrm{e}^x - 1$. L’exponentielle est strictement croissante et $\mathrm{e}^0 = 1$. Donc :

  - si $x < 0$, $\mathrm{e}^x < 1$ et $f'(x) < 0$ ;
  - si $x > 0$, $\mathrm{e}^x > 1$ et $f'(x) > 0$.

  **Étape 2 : tableau.** $f(0) = \mathrm{e}^0 - 0 - 1 = 0$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & +\infty & & & & +\infty \\
  f & & \searrow & & \nearrow & \\
   & & & 0 & & \\
  \hline
  \end{array}
  $$

  **Étape 3 : inégalité.** Le minimum de $f$ sur $\R$ est $0$. Donc $f(x) \geq 0$ pour tout réel $x$, c’est-à-dire $\mathrm{e}^x - x - 1 \geq 0$.

  **Conclusion.** Pour tout réel $x$, $\mathrm{e}^x \geq x + 1$.

  > **4. Démarche.** On simplifie la différence : elle est égale à $\mathrm{e}^x$, dont on connaît la limite et le signe.

  **Étape 1 : différence.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  f(x) - (-x - 1) &= \mathrm{e}^x - x - 1 + x + 1 \\
  &= \mathrm{e}^x.
  \end{aligned}
  $$

  **Étape 2 : limite.** $\lim\limits_{x \to -\infty} \mathrm{e}^x = 0$, donc la différence tend vers $0$.

  **Étape 3 : position.** $\mathrm{e}^x > 0$ pour tout réel $x$.

  **Conclusion.** La droite d’équation $y = -x - 1$ est asymptote à la courbe de $f$ en $-\infty$, et la courbe est toujours au-dessus de cette droite.

  > **5. Démarche.** On choisit $x$ pour faire apparaître $1 + \dfrac{1}{n}$ : on prend $x = \dfrac{1}{n}$. Puis on élève à la puissance $n$.

  **Étape 1 : on applique la question 3.** Soit $n \geq 1$. Avec $x = \dfrac{1}{n}$ :

  $$
  \mathrm{e}^{\frac{1}{n}} \geq 1 + \frac{1}{n} > 0.
  $$

  **Étape 2 : on élève à la puissance $n$.** Les deux membres sont positifs et la fonction $t \mapsto t^n$ est croissante sur $\interfo{0}{+\infty}$ :

  $$
  \left(\mathrm{e}^{\frac{1}{n}}\right)^n \geq \left(1 + \frac{1}{n}\right)^n.
  $$

  **Étape 3 : simplification.** $\left(\mathrm{e}^{\frac{1}{n}}\right)^n = \mathrm{e}^{\frac{1}{n} \times n} = \mathrm{e}^1 = \mathrm{e}$.

  **Conclusion.** Pour tout entier $n \geq 1$, $\left(1 + \dfrac{1}{n}\right)^n \leq \mathrm{e}$.

  **À retenir.** L’inégalité $\mathrm{e}^x \geq x + 1$ se démontre en étudiant la différence. Elle dit que la courbe de l’exponentielle est au-dessus de sa tangente en $0$, et elle sert très souvent.
---
