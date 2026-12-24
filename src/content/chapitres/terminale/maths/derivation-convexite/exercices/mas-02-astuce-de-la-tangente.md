---
titre: L’astuce de la tangente
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - derivation-convexite
  - Dérivation (Première)
ordre: 2
enonce: |
  **Partie A. L’inégalité de Jensen**

  Soit $f$ une fonction deux fois dérivable et convexe sur un intervalle $I$, $n \geq 2$ un entier et $x_1, x_2, \ldots, x_n$ des réels de $I$. On note $m = \dfrac{x_1 + x_2 + \cdots + x_n}{n}$ leur moyenne.

  1. Justifier que $m$ appartient à $I$.
  2. En écrivant que la courbe de $f$ est au-dessus de sa tangente au point d’abscisse $m$, montrer que :

     $$
     f(x_1) + \cdots + f(x_n) \geq n\,f(m).
     $$

  3. Quelle inégalité obtient-on si $f$ est concave sur $I$ ?

  **Partie B. Trois applications**

  4. Montrer que, pour tous réels $x_1, x_2, \ldots, x_n$ : $(x_1 + x_2 + \cdots + x_n)^2 \leq n\left(x_1^2 + x_2^2 + \cdots + x_n^2\right)$.
  5. Soit $a$, $b$, $c$ trois réels strictement positifs tels que $a + b + c = 1$. Montrer que :

     $$
     \begin{aligned}
     & \left(a + \frac{1}{a}\right)^2 + \left(b + \frac{1}{b}\right)^2 \\
     & + \left(c + \frac{1}{c}\right)^2 \geq \frac{100}{3}.
     \end{aligned}
     $$

     Pour quelles valeurs de $a$, $b$, $c$ a-t-on égalité ?
  6. Soit $a$, $b$, $c$ trois réels strictement positifs et $s = a + b + c$. En étudiant la fonction $f : x \mapsto \dfrac{x}{s - x}$ sur $\interoo{0}{s}$, démontrer l’inégalité de Nesbitt :

     $$
     \frac{a}{b + c} + \frac{b}{c + a} + \frac{c}{a + b} \geq \frac{3}{2}.
     $$

  **Partie C. Quand la fonction n’est pas convexe**

  Soit $a$, $b$, $c$ trois réels **positifs** tels que $a + b + c = 3$. On veut montrer que :

  $$
  \frac{1}{1 + a^2} + \frac{1}{1 + b^2} + \frac{1}{1 + c^2} \geq \frac{3}{2}.
  $$

  On pose $f(x) = \dfrac{1}{1 + x^2}$ pour tout réel $x$.

  7. Montrer que $f''(x) = \dfrac{6x^2 - 2}{(1 + x^2)^3}$. La fonction $f$ est-elle convexe sur $\interfo{0}{+\infty}$ ? Peut-on appliquer la partie A ?
  8. Déterminer une équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $1$, puis montrer que, pour tout réel $x$ :

     $$
     f(x) - \left(1 - \frac{x}{2}\right) = \frac{x(x - 1)^2}{2(1 + x^2)}.
     $$

  9. En déduire l’inégalité voulue, puis déterminer le cas d’égalité.
  10. En prenant $a = b = 2$, montrer que l’inégalité peut être fausse si l’on ne suppose plus $a$, $b$, $c$ positifs.
indices:
  - |
    Piste générale : en A, additionne les $n$ inégalités $f(x_i) \geq f(m) + f'(m)(x_i - m)$ ; les termes en $f'(m)$ se compensent, car la somme des écarts $x_i - m$ est nulle. En B, choisis à chaque fois la bonne fonction convexe, et vérifie le signe de sa dérivée seconde.
  - |
    Plus précis : en 5, prends $f(x) = x^2 + 2 + \dfrac{1}{x^2}$ sur $\interoo{0}{+\infty}$ et $m = \dfrac{1}{3}$. En 6, remarque que $b + c = s - a$, et écris $f(x) = -1 + \dfrac{s}{s - x}$ pour dériver facilement. En 9, la question 8 montre que $f(x) \geq 1 - \dfrac{x}{2}$ pour tout $x \geq 0$ : additionne pour $x = a$, $b$ et $c$.
correction: |
  > **1. Démarche.** Une moyenne est comprise entre le plus petit et le plus grand des nombres, et un intervalle contient tous les réels situés entre deux de ses points.

  Notons $p$ le plus petit des $x_i$ et $q$ le plus grand. Chaque $x_i$ vérifie $p \leq x_i \leq q$ ; en additionnant ces $n$ encadrements, $n\,p \leq x_1 + \cdots + x_n \leq n\,q$, soit $p \leq m \leq q$. Comme $p$ et $q$ sont dans l’intervalle $I$, le réel $m$ aussi.

  > **2. Démarche.** On écrit l’inégalité de la tangente en $m$ pour chaque $x_i$, puis on additionne : la somme des écarts $x_i - m$ est nulle.

  $f$ est convexe sur $I$ et $m \in I$ : sa courbe est au-dessus de sa tangente au point d’abscisse $m$. Pour tout $i$ :

  $$
  f(x_i) \geq f(m) + f'(m)(x_i - m).
  $$

  En additionnant ces $n$ inégalités :

  $$
  \begin{aligned}
  & f(x_1) + \cdots + f(x_n) \\
  \geq\ & n\,f(m) + f'(m)\big[(x_1 + \cdots + x_n) - n\,m\big] \\
  =\ & n\,f(m),
  \end{aligned}
  $$

  car $x_1 + \cdots + x_n = n\,m$ par définition de la moyenne.

  > **3. Démarche.** Une fonction concave a sa courbe en dessous de ses tangentes : l’inégalité change de sens.

  Si $f$ est concave sur $I$ : $f(x_1) + \cdots + f(x_n) \leq n\,f(m)$. On peut aussi appliquer la question 2 à $-f$, qui est convexe.

  > **4. Démarche.** On applique la question 2 à la fonction carré, convexe sur $\R$, puis on multiplie par $n$.

  Avec $f(x) = x^2$, on a $f''(x) = 2 \geq 0$ : $f$ est convexe sur $I = \R$. La question 2 donne :

  $$
  \begin{aligned}
  & x_1^2 + \cdots + x_n^2 \\
  \geq\ & n\left(\frac{x_1 + \cdots + x_n}{n}\right)^2 \\
  =\ & \frac{(x_1 + \cdots + x_n)^2}{n}.
  \end{aligned}
  $$

  En multipliant par $n > 0$, on obtient l’inégalité voulue.

  > **5. Démarche.** La somme $a + b + c$ est fixée, donc la moyenne est connue : $m = \dfrac{1}{3}$. On applique la question 2 à $x \mapsto \left(x + \dfrac{1}{x}\right)^2$, après avoir vérifié sa convexité.

  **Étape 1 : convexité.** Soit $f(x) = \left(x + \dfrac{1}{x}\right)^2 = x^2 + 2 + \dfrac{1}{x^2}$ sur $\interoo{0}{+\infty}$. On dérive deux fois :

  $$
  f'(x) = 2x - \frac{2}{x^3}
  $$

  et

  $$
  f''(x) = 2 + \frac{6}{x^4} > 0.
  $$

  $f$ est donc convexe sur $\interoo{0}{+\infty}$.

  **Étape 2 : valeur en la moyenne.** La moyenne de $a$, $b$ et $c$ est $m = \dfrac{1}{3}$, et

  $$
  \begin{aligned}
  f\left(\frac{1}{3}\right) &= \left(\frac{1}{3} + 3\right)^2 \\
  &= \left(\frac{10}{3}\right)^2 \\
  &= \frac{100}{9}.
  \end{aligned}
  $$

  **Étape 3 : inégalité.** D’après la question 2 :

  $$
  f(a) + f(b) + f(c) \geq 3 \times \frac{100}{9} = \frac{100}{3}.
  $$

  **Étape 4 : cas d’égalité.** Pour $a = b = c = \dfrac{1}{3}$, la somme vaut $3 \times \dfrac{100}{9} = \dfrac{100}{3}$ : il y a égalité. Montrons que c’est le seul cas. On note $h$ l’écart entre la courbe et la tangente au point d’abscisse $m$ :

  $$
  h(x) = f(x) - f(m) - f'(m)(x - m),
  $$

  $$
  h'(x) = f'(x) - f'(m).
  $$

  Comme $f'' > 0$, $f'$ est strictement croissante : $h'(x) < 0$ pour $x < m$ et $h'(x) > 0$ pour $x > m$. Donc $h(x) > h(m) = 0$ dès que $x \neq m$. Si la somme est égale à $\dfrac{100}{3}$, alors $h(a) + h(b) + h(c) = 0$, avec trois termes positifs : ils sont tous nuls, donc $a = b = c = m$.

  **Conclusion.** Le minimum est $\dfrac{100}{3}$, atteint seulement pour $a = b = c = \dfrac{1}{3}$.

  > **6. Démarche.** Les dénominateurs s’écrivent $s - a$, $s - b$ et $s - c$ : la somme vaut $f(a) + f(b) + f(c)$, et la moyenne de $a$, $b$, $c$ est $\dfrac{s}{3}$.

  **Étape 1 : faire apparaître la fonction $f$.** Comme $b + c = s - a$, $c + a = s - b$ et $a + b = s - c$, la somme vaut $f(a) + f(b) + f(c)$, avec $a$, $b$, $c$ dans $\interoo{0}{s}$ (chacun est strictement positif et strictement inférieur à $s$).

  **Étape 2 : $f$ est convexe.** On écrit $f(x) = \dfrac{x - s + s}{s - x} = -1 + \dfrac{s}{s - x}$. Avec la dérivée de $\dfrac{1}{u}$ :

  $$
  f'(x) = \frac{s}{(s - x)^2}
  $$

  et

  $$
  f''(x) = \frac{2s}{(s - x)^3} > 0 \ \text{ sur } \interoo{0}{s}.
  $$

  La dérivée seconde est positive, donc $f$ est convexe sur $\interoo{0}{s}$.

  **Étape 3 : utiliser la question 2.** La moyenne de $a$, $b$, $c$ est $m = \dfrac{s}{3}$, et $s - m = \dfrac{2s}{3}$, donc $f(m) = \dfrac{s}{3} \times \dfrac{3}{2s} = \dfrac{1}{2}$. D’après la question 2 :

  $$
  \begin{aligned}
  & \frac{a}{b + c} + \frac{b}{c + a} + \frac{c}{a + b} \\
  =\ & f(a) + f(b) + f(c) \geq 3 \times \frac{1}{2} \\
  =\ & \frac{3}{2}.
  \end{aligned}
  $$

  **Conclusion.** La somme est toujours supérieure ou égale à $\dfrac{3}{2}$.

  > **7. Démarche.** On dérive deux fois $f = (1 + x^2)^{-1}$ avec la formule de $u^n$, puis on étudie le signe de $6x^2 - 2$.

  **Étape 1 : dérivée première.** On écrit $f(x) = (1 + x^2)^{-1}$ :

  $$
  f'(x) = -2x\,(1 + x^2)^{-2}.
  $$

  **Étape 2 : dérivée seconde.** C’est un produit, et la dérivée de $(1 + x^2)^{-2}$ est $-4x\,(1 + x^2)^{-3}$ :

  $$
  \begin{aligned}
  f''(x) &= -2\,(1 + x^2)^{-2} + 8x^2\,(1 + x^2)^{-3} \\
  &= \frac{-2(1 + x^2) + 8x^2}{(1 + x^2)^3} \\
  &= \frac{6x^2 - 2}{(1 + x^2)^3}.
  \end{aligned}
  $$

  **Étape 3 : signe.** Le dénominateur est strictement positif. Pour $x \geq 0$ :

  $$
  \begin{aligned}
  6x^2 - 2 < 0 &\iff x^2 < \frac{1}{3} \\
  &\iff x < \frac{1}{\sqrt{3}}.
  \end{aligned}
  $$

  **Conclusion.** $f$ est concave sur $\interff{0}{\frac{1}{\sqrt{3}}}$ et convexe sur $\interfo{\frac{1}{\sqrt{3}}}{+\infty}$. Elle n’est donc pas convexe sur $\interfo{0}{+\infty}$. On ne peut pas appliquer la partie A, car $a$, $b$ ou $c$ peut être inférieur à $\dfrac{1}{\sqrt{3}} \approx 0{,}58$.

  > **8. Démarche.** On calcule la tangente en $1$, puis on réduit la différence au même dénominateur et on factorise le numérateur, qui s’annule forcément deux fois en $1$.

  $f(1) = \dfrac{1}{2}$ et $f'(1) = -\dfrac{2}{4} = -\dfrac{1}{2}$. La tangente $T$ a pour équation $y = -\dfrac{1}{2}(x - 1) + \dfrac{1}{2}$, soit $y = 1 - \dfrac{x}{2}$. Pour tout réel $x$ :

  $$
  \begin{aligned}
  f(x) - \left(1 - \frac{x}{2}\right) &= \frac{2 - (2 - x)(1 + x^2)}{2(1 + x^2)} \\
  &= \frac{x^3 - 2x^2 + x}{2(1 + x^2)} \\
  &= \frac{x(x - 1)^2}{2(1 + x^2)}.
  \end{aligned}
  $$

  > **9. Démarche.** Même si $f$ n’est pas convexe, sa courbe est au-dessus de la tangente $T$ pour tout $x \geq 0$ : c’est tout ce dont la démonstration de la partie A avait besoin.

  **Étape 1 : la courbe est au-dessus de la tangente.** Pour $x \geq 0$, $x(x - 1)^2 \geq 0$ et $2(1 + x^2) > 0$. D’après la question 8, $f(x) \geq 1 - \dfrac{x}{2}$.

  **Étape 2 : additionner.** On applique cette inégalité à $a$, $b$ et $c$, qui sont positifs, puis on utilise $a + b + c = 3$ :

  $$
  \begin{aligned}
  f(a) + f(b) + f(c) &\geq 3 - \frac{a + b + c}{2} \\
  &= 3 - \frac{3}{2} \\
  &= \frac{3}{2}.
  \end{aligned}
  $$

  **Étape 3 : cas d’égalité.** Il y a égalité si et seulement si les trois inégalités sont des égalités, c’est-à-dire si $a$, $b$ et $c$ vérifient $x(x - 1)^2 = 0$, soit $x = 0$ ou $x = 1$. Si l’un d’eux valait $0$, la somme $a + b + c$ serait au plus égale à $2$, et non à $3$. Ils valent donc tous $1$.

  **Conclusion.** $f(a) + f(b) + f(c) \geq \dfrac{3}{2}$, avec égalité seulement pour $a = b = c = 1$.

  > **10. Démarche.** D’après la question 8, la courbe passe sous la tangente pour $x < 0$ : il faut une valeur négative pour mettre l’inégalité en défaut.

  Avec $a = b = 2$, la condition $a + b + c = 3$ impose $c = -1$. Alors :

  $$
  \frac{1}{5} + \frac{1}{5} + \frac{1}{2} = \frac{9}{10} < \frac{3}{2}.
  $$

  L’inégalité est fausse : pour $x = -1$, $x(x - 1)^2 = -4 < 0$, et $f(-1)$ est sous la tangente.

  **À retenir.** Pour minorer une somme $f(x_1) + \cdots + f(x_n)$ quand la somme $x_1 + \cdots + x_n$ est fixée, on remplace chaque $f(x_i)$ par l’ordonnée sur la **tangente au point moyen** : les termes en $f'(m)$ disparaissent dans la somme. La convexité garantit que la courbe est au-dessus de cette tangente, mais elle n’est pas indispensable : il suffit de vérifier que $f(x)$ est au-dessus de la tangente pour toutes les valeurs possibles de $x$, souvent en factorisant par $(x - m)^2$.
---
