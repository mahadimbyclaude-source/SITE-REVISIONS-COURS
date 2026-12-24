---
titre: Encadrer une racine carrée sans calculatrice
type: masochiste
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - derivation
ordre: 3
enonce: |
  Soit $f$ la fonction définie sur $\interfo{-1}{+\infty}$ par $f(x) = \sqrt{1 + x}$. Le but de l’exercice est de démontrer que, pour tout réel $x \geq 0$ :

  $$
  1 + \frac{x}{2} - \frac{x^2}{8} \leq \sqrt{1 + x} \leq 1 + \frac{x}{2},
  $$

  puis de s’en servir pour calculer des racines carrées à la main.

  1. Justifier que $f$ est dérivable sur $\interoo{-1}{+\infty}$ et calculer $f'(x)$. Déterminer une équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $0$.
  2. La majoration.
     1. Soit $g$ la fonction définie sur $\interfo{-1}{+\infty}$ par $g(x) = 1 + \dfrac{x}{2} - \sqrt{1 + x}$. Étudier les variations de $g$ et en déduire que $\sqrt{1 + x} \leq 1 + \dfrac{x}{2}$ pour tout $x \geq -1$. Interpréter graphiquement.
     2. Retrouver ce résultat sans dérivée, en comparant les carrés de $\sqrt{1 + x}$ et de $1 + \dfrac{x}{2}$.
  3. La minoration. Soit $h$ la fonction définie sur $\interfo{0}{+\infty}$ par $h(x) = \sqrt{1 + x} - 1 - \dfrac{x}{2} + \dfrac{x^2}{8}$.
     1. Montrer que, pour tout $x \geq 0$, $h'(x) = \dfrac{2 - (2 - x)\sqrt{1 + x}}{4\sqrt{1 + x}}$.
     2. Montrer que, pour tout $x \geq 0$, $(2 - x)\sqrt{1 + x} \leq 2$. On pourra distinguer les cas $x \geq 2$ et $0 \leq x < 2$, et vérifier que $(2 - x)^2(1 + x) = 4 - 3x^2 + x^3$.
     3. En déduire le sens de variation de $h$, puis que $h(x) \geq 0$ pour tout $x \geq 0$.
  4. Applications.
     1. Montrer que, pour tout $x \geq 0$, $0 \leq \left(1 + \dfrac{x}{2}\right) - \sqrt{1 + x} \leq \dfrac{x^2}{8}$. Que signifie cette inégalité si l’on remplace $\sqrt{1 + x}$ par $1 + \dfrac{x}{2}$ ?
     2. En remarquant que $101 = 100 \times 1{,}01$, donner un encadrement de $\sqrt{101}$ d’amplitude inférieure à $10^{-3}$.
     3. De même, en écrivant $26 = 25 \times 1{,}04$, encadrer $\sqrt{26}$.
     4. Que donne l’encadrement pour $x = 3$ ? Pourquoi est-il si peu précis ?
indices:
  - |
    Piste générale : $x \mapsto \sqrt{1 + x}$ est de la forme $x \mapsto g(ax + b)$ avec $g$ la fonction racine carrée, $a = 1$ et $b = 1$. Pour chaque inégalité, étudie une différence qui s’annule en $0$ et montre que $0$ est son minimum.
  - |
    Plus précis : pour 3.b, quand $0 \leq x < 2$, les deux membres sont positifs, et comparer deux nombres positifs revient à comparer leurs carrés. Pour 4.b, applique 4.a avec $x = 0{,}01$, puis multiplie par $\sqrt{100} = 10$.
correction: |
  > **1. Démarche.** On dérive une fonction de la forme $x \mapsto g(ax + b)$ : sa dérivée est $x \mapsto a\, g'(ax + b)$.

  La fonction racine carrée est dérivable sur $\interoo{0}{+\infty}$, et $1 + x > 0$ pour $x > -1$ : $f$ est dérivable sur $\interoo{-1}{+\infty}$ et

  $$
  f'(x) = 1 \times \frac{1}{2\sqrt{1 + x}} = \frac{1}{2\sqrt{1 + x}}.
  $$

  Avec $f(0) = 1$ et $f'(0) = \dfrac{1}{2}$, la tangente $T$ a pour équation $y = \dfrac{1}{2}(x - 0) + 1$, soit $y = 1 + \dfrac{x}{2}$.

  > **2.a. Démarche.** On étudie le signe de $g'(x)$ en comparant $\sqrt{1 + x}$ à $1$, puis on lit le minimum de $g$ dans le tableau de variations.

  **Étape 1 : dérivée.** Pour $x > -1$ :

  $$
  \begin{aligned}
  g'(x) &= \frac{1}{2} - \frac{1}{2\sqrt{1 + x}} \\
  &= \frac{\sqrt{1 + x} - 1}{2\sqrt{1 + x}}.
  \end{aligned}
  $$

  **Étape 2 : signe.** Le dénominateur est strictement positif, donc $g'(x)$ a le signe de $\sqrt{1 + x} - 1$. Comme la fonction racine carrée est croissante :

  $$
  \begin{aligned}
  \sqrt{1 + x} \geq 1 &\iff 1 + x \geq 1 \\
  &\iff x \geq 0.
  \end{aligned}
  $$

  Donc $g'(x) < 0$ sur $\interoo{-1}{0}$ et $g'(x) > 0$ sur $\interoo{0}{+\infty}$.

  **Étape 3 : minimum.** Sur $\interoo{-1}{+\infty}$, $g$ est décroissante puis croissante : son minimum est

  $$
  g(0) = 1 + 0 - \sqrt{1} = 0.
  $$

  Il reste la valeur $x = -1$ : $g(-1) = 1 - \dfrac{1}{2} - 0 = \dfrac{1}{2} \geq 0$.

  **Conclusion.** Pour tout $x \geq -1$, $g(x) \geq 0$, c’est-à-dire $\sqrt{1 + x} \leq 1 + \dfrac{x}{2}$. Graphiquement, la courbe de $f$ est **en dessous de sa tangente** $T$ en $0$.

  > **2.b. Démarche.** Deux nombres positifs sont rangés dans le même ordre que leurs carrés.

  Pour $x \geq -1$, $1 + \dfrac{x}{2} \geq \dfrac{1}{2} > 0$ et $\sqrt{1 + x} \geq 0$. Or

  $$
  \begin{aligned}
  \left(1 + \frac{x}{2}\right)^2 &= 1 + x + \frac{x^2}{4} \geq 1 + x \\
  &= \left(\sqrt{1 + x}\right)^2.
  \end{aligned}
  $$

  Les deux nombres étant positifs, on en déduit $1 + \dfrac{x}{2} \geq \sqrt{1 + x}$.

  > **3.a. Démarche.** On dérive terme à terme, puis on réduit au même dénominateur $4\sqrt{1 + x}$.

  $$
  \begin{aligned}
  h'(x) &= \frac{1}{2\sqrt{1 + x}} - \frac{1}{2} + \frac{x}{4} \\
  &= \frac{2 - 2\sqrt{1 + x} + x\sqrt{1 + x}}{4\sqrt{1 + x}} \\
  &= \frac{2 - (2 - x)\sqrt{1 + x}}{4\sqrt{1 + x}}.
  \end{aligned}
  $$

  > **3.b. Démarche.** Quand $2 - x$ est négatif, l’inégalité est évidente. Sinon, les deux membres sont positifs et on compare leurs carrés.

  **Étape 1 : distinguer deux cas.**

  - Si $x \geq 2$ : $2 - x \leq 0$, donc $(2 - x)\sqrt{1 + x} \leq 0 \leq 2$.
  - Si $0 \leq x < 2$ : les deux membres sont positifs. On développe :

  $$
  \begin{aligned}
  (2 - x)^2(1 + x) &= (4 - 4x + x^2)(1 + x) \\
  &= 4 + 4x - 4x - 4x^2 + x^2 + x^3 \\
  &= 4 - 3x^2 + x^3.
  \end{aligned}
  $$

  **Étape 2 : comparer les carrés.** On obtient $(2 - x)^2(1 + x) - 4 = x^3 - 3x^2 = x^2(x - 3)$, qui est négatif car $x^2 \geq 0$ et $x - 3 < 0$. Ainsi $\left((2 - x)\sqrt{1 + x}\right)^2 \leq 2^2$, et comme les deux nombres sont positifs, $(2 - x)\sqrt{1 + x} \leq 2$.

  > **3.c. Démarche.** Le numérateur de $h'(x)$ est positif d’après 3.b, et le dénominateur aussi.

  Pour tout $x \geq 0$, $h'(x) \geq 0$ : $h$ est croissante sur $\interfo{0}{+\infty}$. Comme $h(0) = 1 - 1 - 0 + 0 = 0$, on a $h(x) \geq h(0) = 0$, c’est-à-dire $\sqrt{1 + x} \geq 1 + \dfrac{x}{2} - \dfrac{x^2}{8}$.

  > **4.a. Démarche.** On réécrit les deux inégalités démontrées en isolant l’écart $\left(1 + \dfrac{x}{2}\right) - \sqrt{1 + x}$.

  La question 2 donne $\left(1 + \dfrac{x}{2}\right) - \sqrt{1 + x} \geq 0$, et la question 3 donne $\left(1 + \dfrac{x}{2}\right) - \sqrt{1 + x} \leq \dfrac{x^2}{8}$.

  Si l’on remplace $\sqrt{1 + x}$ par $1 + \dfrac{x}{2}$ (la valeur donnée par la tangente), on fait une erreur par excès d’au plus $\dfrac{x^2}{8}$. Plus $x$ est proche de $0$, plus cette erreur est petite.

  > **4.b. Démarche.** On applique l’encadrement avec $x = 0{,}01$, puis on multiplie par $10$ car $\sqrt{101} = \sqrt{100} \times \sqrt{1{,}01}$.

  Avec $x = 0{,}01$ : $\dfrac{x}{2} = 0{,}005$ et $\dfrac{x^2}{8} = \dfrac{0{,}0001}{8} = 0{,}0000125$. Donc

  $$
  1{,}0049875 \leq \sqrt{1{,}01} \leq 1{,}005
  $$

  puis

  $$
  10{,}049875 \leq \sqrt{101} \leq 10{,}05.
  $$

  L’amplitude est $0{,}000125 < 10^{-3}$. (La calculatrice donne $\sqrt{101} \approx 10{,}0498756$.)

  > **4.c. Démarche.** Même méthode avec $x = 0{,}04$ et un facteur $\sqrt{25} = 5$.

  $\dfrac{x}{2} = 0{,}02$ et $\dfrac{x^2}{8} = \dfrac{0{,}0016}{8} = 0{,}0002$. Donc $1{,}0198 \leq \sqrt{1{,}04} \leq 1{,}02$, puis

  $$
  5{,}099 \leq \sqrt{26} \leq 5{,}1.
  $$

  > **4.d. Démarche.** On calcule les deux bornes pour $x = 3$ et on compare avec $\sqrt{4} = 2$.

  Pour $x = 3$ : $1 + \dfrac{3}{2} - \dfrac{9}{8} = 1{,}375$ et $1 + \dfrac{3}{2} = 2{,}5$. On obtient $1{,}375 \leq 2 \leq 2{,}5$ : c’est vrai, mais très imprécis. L’erreur maximale $\dfrac{x^2}{8} = \dfrac{9}{8}$ est grande, car $x = 3$ est loin de $0$ : la tangente n’approche bien la courbe qu’au voisinage du point de contact.

  **À retenir.** Pour démontrer une inégalité $A(x) \leq B(x)$, on étudie les variations de la différence $B(x) - A(x)$ et on montre que son minimum est positif. Quand le signe de la dérivée n’est pas évident, on peut s’y ramener en **comparant les carrés** de quantités positives, ce qui donne une inégalité entre polynômes.
---
