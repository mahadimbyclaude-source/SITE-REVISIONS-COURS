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
  > **1. Démarche.** On factorise par $x^3$ pour les limites, puis on étudie le signe de la dérivée.

  **Étape 1 : limites.** Pour $x \neq 0$, $f(x) = x^3\left(1 - \dfrac{3}{x^2} - \dfrac{3}{x^3}\right)$, et la parenthèse tend vers $1$. Donc :

  $$
  \begin{aligned}
  \lim_{x \to -\infty} f(x) &= -\infty \\
  \lim_{x \to +\infty} f(x) &= +\infty
  \end{aligned}
  $$

  **Étape 2 : dérivée.** $f$ est dérivable sur $\R$ et

  $$
  f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).
  $$

  Ce trinôme de racines $-1$ et $1$ est positif à l’extérieur des racines, négatif entre elles.

  **Étape 3 : extremums.**

  $$
  \begin{aligned}
  f(-1) &= -1 + 3 - 3 = -1 \\
  f(1) &= 1 - 3 - 3 = -5
  \end{aligned}
  $$

  **Conclusion.**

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

  > **2. Démarche.** Sur $\interof{-\infty}{1}$, on compare $f(x)$ à son maximum. Sur $\interfo{1}{+\infty}$, on applique le corollaire du théorème des valeurs intermédiaires.

  **Étape 1 : sur $\interof{-\infty}{1}$.** D’après le tableau, le maximum de $f$ est $f(-1) = -1$. Donc, pour tout $x \leq 1$, $f(x) \leq -1 < 0$ : l’équation n’a pas de solution.

  **Étape 2 : sur $\interfo{1}{+\infty}$.** $f$ est continue (polynôme) et strictement croissante, de $-5$ à $+\infty$. Comme $0 > -5$, l’équation $f(x) = 0$ y admet une unique solution $\alpha$.

  **Étape 3 : localisation.**

  $$
  \begin{aligned}
  f(2) &= 8 - 6 - 3 = -1 < 0 \\
  f(3) &= 27 - 9 - 3 = 15 > 0
  \end{aligned}
  $$

  **Conclusion.** L’équation $f(x) = 0$ admet une unique solution $\alpha$ dans $\R$, et $2 < \alpha < 3$.

  > **3. Démarche.** À chaque étape, on calcule $f(m)$ au milieu $m$ de l’intervalle. Comme $f$ est croissante sur $\interff{2}{3}$ : si $f(m) > 0$, la solution est à gauche de $m$ ; si $f(m) < 0$, elle est à droite.

  | Étape | Intervalle | Milieu $m$ | $f(m)$ | Nouvel intervalle |
  | --- | --- | --- | --- | --- |
  | 1 | $\interff{2}{3}$ | $2{,}5$ | $5{,}125 > 0$ | $\interff{2}{2{,}5}$ |
  | 2 | $\interff{2}{2{,}5}$ | $2{,}25$ | $\approx 1{,}641 > 0$ | $\interff{2}{2{,}25}$ |
  | 3 | $\interff{2}{2{,}25}$ | $2{,}125$ | $\approx 0{,}221 > 0$ | $\interff{2}{2{,}125}$ |
  | 4 | $\interff{2}{2{,}125}$ | $2{,}0625$ | $\approx -0{,}414 < 0$ | $\interff{2{,}0625}{2{,}125}$ |

  Exemple de calcul, à l’étape 1 : $f(2{,}5) = 15{,}625 - 7{,}5 - 3 = 5{,}125$.

  **Conclusion.** Après quatre étapes, $2{,}0625 \leq \alpha \leq 2{,}125$.

  > **4.a. Démarche.** On utilise la règle des signes : un produit est négatif quand ses deux facteurs sont de signes contraires.

  **Étape 1 : si le test est vrai.** $f(a) \times f(m) \leq 0$ signifie que $f$ change de signe entre $a$ et $m$ (ou s’annule). La solution est donc dans $\interff{a}{m}$, et on remplace `b` par `m`.

  **Étape 2 : si le test est faux.** $f(a)$ et $f(m)$ ont le même signe : la solution est dans $\interff{m}{b}$, et on remplace `a` par `m`.

  **Conclusion.** Le test sert à choisir la moitié d’intervalle qui contient $\alpha$.

  > **4.b. Démarche.** La variable `n` compte les tours de boucle. On cherche combien de fois il faut diviser l’amplitude $1$ par $2$ pour passer sous $0{,}001$.

  **Étape 1 : nombre d’étapes.** Après $n$ étapes, l’amplitude vaut $\dfrac{1}{2^n}$. La boucle s’arrête dès que

  $$
  \frac{1}{2^n} \leq \frac{1}{1\,000} \iff 2^n \geq 1\,000.
  $$

  Or $2^9 = 512$ et $2^{10} = 1\,024$ : il faut $10$ étapes.

  **Étape 2 : encadrement.** Les deux premières valeurs renvoyées encadrent $\alpha$ : $2{,}103515625 \leq \alpha \leq 2{,}1044921875$. On arrondit la borne de gauche par défaut et celle de droite par excès.

  **Conclusion.** La valeur $10$ est le nombre d’étapes, et $2{,}1035 < \alpha < 2{,}1045$, encadrement d’amplitude $10^{-3}$.

  **À retenir.** Quand un maximum local est négatif, la fonction reste négative sur tout l’intervalle : pas besoin du théorème des valeurs intermédiaires pour dire qu’il n’y a **pas** de solution.
---
