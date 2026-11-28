---
titre: Résoudre une équation de degré 3 par dichotomie
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - continuite
  - limites-fonctions
  - Dérivation (Première)
ordre: 2

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 3x - 3$.

  1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$, puis dresser son tableau de variations.
  2. Montrer que l’équation $f(x) = 0$ n’a pas de solution dans $\interof{-\infty}{1}$, puis qu’elle admet une unique solution $\alpha$ dans $\R$. Vérifier que $2 < \alpha < 3$.
  3. Appliquer quatre étapes de la méthode de dichotomie à partir de l’intervalle $\interff{2}{3}$, en présentant les calculs dans un tableau.
  4. On considère le programme Python suivant.

     ```python
     def f(x):
         return x**3 - 3*x - 3

     def dichotomie(a, b, p):
         n = 0
         while b - a > p:
             m = (a + b) / 2
             if f(a) * f(m) <= 0:
                 b = m
             else:
                 a = m
             n = n + 1
         return a, b, n
     ```

     1. Expliquer le rôle du test `f(a) * f(m) <= 0`.
     2. L’appel `dichotomie(2, 3, 0.001)` renvoie `(2.103515625, 2.1044921875, 10)`. Expliquer la valeur $10$ sans faire tourner le programme, puis donner un encadrement de $\alpha$ d’amplitude $10^{-3}$.

indices:
  - |
    $f'(x) = 3(x - 1)(x + 1)$. Calcule $f(-1)$ et $f(1)$ : que vaut le maximum de $f$ sur $\interof{-\infty}{1}$ ?
  - |
    Question 3 : à chaque étape, calcule $m$ et $f(m)$. Comme $f(2) < 0$, si $f(m) > 0$, la solution est dans $\interff{2}{m}$.
  - |
    Question 4.b : après $n$ étapes, l’amplitude vaut $\dfrac{1}{2^n}$. Cherche le premier $n$ tel que $\dfrac{1}{2^n} \leq 0,001$.

correction: |
  **1.** Un polynôme a la même limite que son terme de plus haut degré : $\lim\limits_{x \to -\infty} f(x) = -\infty$ et $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  $f$ est dérivable sur $\R$ et $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, positif à l’extérieur des racines $-1$ et $1$. De plus $f(-1) = -1 + 3 - 3 = -1$ et $f(1) = 1 - 3 - 3 = -5$.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & -1 & & & & +\infty \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & -\infty & & & & -5 & & \\
  \hline
  \end{array}
  $$

  **2.** D’après le tableau, sur $\interof{-\infty}{1}$, le maximum de $f$ est $f(-1) = -1$. Donc $f(x) \leq -1 < 0$ pour tout $x \leq 1$ : l’équation $f(x) = 0$ n’a pas de solution dans $\interof{-\infty}{1}$.

  Sur $\interfo{1}{+\infty}$, $f$ est continue et strictement croissante, de $-5$ à $+\infty$. Comme $0 \in \interfo{-5}{+\infty}$, d’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 0$ y admet une unique solution $\alpha$. C’est donc l’unique solution dans $\R$.

  $f(2) = 8 - 6 - 3 = -1 < 0$ et $f(3) = 27 - 9 - 3 = 15 > 0$, donc $2 < \alpha < 3$.

  **3.** On part de $\interff{2}{3}$, avec $f(2) = -1 < 0$.

  | Étape | Intervalle | Milieu $m$ | $f(m)$ | Nouvel intervalle |
  | --- | --- | --- | --- | --- |
  | 1 | $\interff{2}{3}$ | $2,5$ | $5,125 > 0$ | $\interff{2}{2,5}$ |
  | 2 | $\interff{2}{2,5}$ | $2,25$ | $\approx 1,641 > 0$ | $\interff{2}{2,25}$ |
  | 3 | $\interff{2}{2,25}$ | $2,125$ | $\approx 0,221 > 0$ | $\interff{2}{2,125}$ |
  | 4 | $\interff{2}{2,125}$ | $2,0625$ | $\approx -0,414 < 0$ | $\interff{2,0625}{2,125}$ |

  Après quatre étapes : $2,0625 \leq \alpha \leq 2,125$.

  **4.a.** Le produit $f(a) \times f(m)$ est négatif ou nul quand $f(a)$ et $f(m)$ sont de signes contraires (ou que l’un est nul). Dans ce cas, $f$ change de signe entre $a$ et $m$, donc $\alpha \in \interff{a}{m}$ et on remplace $b$ par $m$. Sinon, $\alpha \in \interff{m}{b}$ et on remplace $a$ par $m$.

  **4.b.** La variable `n` compte les étapes. Au départ, $b - a = 1$, et chaque étape divise l’amplitude par $2$ : après $n$ étapes, elle vaut $\dfrac{1}{2^n}$. La boucle s’arrête dès que $\dfrac{1}{2^n} \leq 0,001$, c’est-à-dire $2^n \geq 1000$. Comme $2^9 = 512 < 1000$ et $2^{10} = 1024 \geq 1000$, il faut $10$ étapes.

  On en déduit $2,1035 < \alpha < 2,1045$, un encadrement d’amplitude $10^{-3}$.
---
