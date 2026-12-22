---
titre: Une inégalité qui contrôle tout
type: llg
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - primitives-equations-differentielles
  - continuite
  - sinus-cosinus
ordre: 1
enonce: |
  Toutes les fonctions de l’exercice sont définies et dérivables sur $\interfo{0}{+\infty}$, sauf indication contraire.

  1. Soit $a$ un réel et $f$ une fonction telle que $f'(x) \leq a\,f(x)$ pour tout $x \geq 0$. Montrer que $f(x) \leq f(0)\,\mathrm{e}^{ax}$ pour tout $x \geq 0$.
  2. Soit $k > 0$ et $g$ une fonction telle que $g(0) = 0$ et $|g'(x)| \leq k\,|g(x)|$ pour tout $x \geq 0$. Montrer que $g$ est la fonction nulle.

  On s’intéresse maintenant à l’équation différentielle $(E)$ : $y' = \cos y$, d’inconnue une fonction $y$. On ne cherche pas à la résoudre.

  3. Montrer que $|\cos u - \cos v| \leq |u - v|$ pour tous réels $u$ et $v$. En déduire que deux solutions de $(E)$ qui prennent la même valeur en $0$ sont égales.
  4. Soit $y$ une solution de $(E)$ telle que $y(0) = 0$. On admet que, si une solution de $(E)$ prend la valeur $\dfrac{\pi}{2}$ ou $-\dfrac{\pi}{2}$ en un réel, alors elle est constante. Montrer que $y$ est strictement croissante, puis déterminer sa limite en $+\infty$.
  5. Vérifier que la fonction nulle et la fonction $x \mapsto x^2$ sont deux solutions de l’équation $y' = 2\sqrt{y}$ qui prennent la même valeur en $0$. Où le raisonnement de la question 3 échoue-t-il ?
indices:
  - |
    Piste générale : si $f' = af$, la fonction $x \mapsto f(x)\,\mathrm{e}^{-ax}$ est constante. Que devient-elle si on remplace l’égalité par une inégalité ? Pour 2, le signe de $g$ n’est pas connu : quelle fonction, liée à $g$, est toujours positive et facile à dériver ?
  - |
    Plus précis : pour 2, pose $h = g^2$ et montre que $h' \leq 2kh$. Pour 3, étudie les variations de $t \mapsto t + \cos t$ et de $t \mapsto t - \cos t$. Pour 4, le résultat admis et la continuité empêchent $y$ de sortir de l’intervalle $\interoo{-\dfrac{\pi}{2}}{\dfrac{\pi}{2}}$.
correction: |
  > **1. Démarche.** On reprend la démonstration du cours pour $y' = ay$ : on multiplie par $\mathrm{e}^{-ax}$. L’inégalité remplace l’égalité, et « constante » devient « décroissante ».

  Soit $\varphi(x) = f(x)\,\mathrm{e}^{-ax}$. Cette fonction est dérivable et

  $$
  \varphi'(x) = f'(x)\,\mathrm{e}^{-ax} - a\,f(x)\,\mathrm{e}^{-ax} = \bigl(f'(x) - a\,f(x)\bigr)\mathrm{e}^{-ax} \leq 0.
  $$

  Donc $\varphi$ est décroissante sur $\interfo{0}{+\infty}$ : pour tout $x \geq 0$, $\varphi(x) \leq \varphi(0) = f(0)$. En multipliant par $\mathrm{e}^{ax} > 0$, on obtient $f(x) \leq f(0)\,\mathrm{e}^{ax}$.

  > **2. Démarche.** On élimine les valeurs absolues en étudiant $g^2$, toujours positif, qui s’annule en même temps que $g$.

  Soit $h = g^2$. Alors $h' = 2gg'$ et, pour tout $x \geq 0$ :

  $$
  h'(x) \leq 2\,|g(x)| \times |g'(x)| \leq 2k\,|g(x)|^2 = 2k\,h(x).
  $$

  D’après la question 1 avec $a = 2k$, $h(x) \leq h(0)\,\mathrm{e}^{2kx} = 0$, car $h(0) = g(0)^2 = 0$. Or $h(x) \geq 0$ : donc $h(x) = 0$ et $g(x) = 0$ pour tout $x \geq 0$.

  > **3. Démarche.** L’inégalité se démontre avec les variations de deux fonctions. Elle permet ensuite d’appliquer la question 2 à la différence des deux solutions.

  **L’inégalité.** Les fonctions $t \mapsto t + \cos t$ et $t \mapsto t - \cos t$ ont pour dérivées $1 - \sin t \geq 0$ et $1 + \sin t \geq 0$ : elles sont croissantes sur $\R$. Soit $u \geq v$ (l’inégalité ne change pas si on échange $u$ et $v$). Alors

  $$
  \begin{cases} u + \cos u \geq v + \cos v \\ u - \cos u \geq v - \cos v \end{cases}
  \iff
  \begin{cases} \cos u - \cos v \geq -(u - v) \\ \cos u - \cos v \leq u - v \end{cases}
  $$

  c’est-à-dire $|\cos u - \cos v| \leq u - v = |u - v|$.

  **L’unicité.** Soit $y_1$ et $y_2$ deux solutions de $(E)$ telles que $y_1(0) = y_2(0)$, et $g = y_1 - y_2$. Alors $g(0) = 0$ et, pour tout $x \geq 0$ :

  $$
  |g'(x)| = |\cos y_1(x) - \cos y_2(x)| \leq |y_1(x) - y_2(x)| = |g(x)|.
  $$

  D’après la question 2 avec $k = 1$, $g$ est la fonction nulle : $y_1 = y_2$.

  > **4. Démarche.** On montre que $y$ reste entre $-\dfrac{\pi}{2}$ et $\dfrac{\pi}{2}$, ce qui donne le signe de $y'$. La monotonie donne une limite, et l’équation elle-même permet de l’identifier.

  **Encadrement.** La fonction $y$ n’est pas constante, car $y'(0) = \cos 0 = 1$. D’après le résultat admis, elle ne prend donc jamais les valeurs $\dfrac{\pi}{2}$ et $-\dfrac{\pi}{2}$. Elle est continue et $y(0) = 0$. S’il existait $x > 0$ tel que $y(x) > \dfrac{\pi}{2}$, le théorème des valeurs intermédiaires donnerait un réel entre $0$ et $x$ où $y$ vaut $\dfrac{\pi}{2}$ : c’est exclu. De même, $y$ ne descend pas sous $-\dfrac{\pi}{2}$. Donc, pour tout $x \geq 0$ :

  $$
  -\frac{\pi}{2} < y(x) < \frac{\pi}{2}.
  $$

  **Variations.** Pour tout $x \geq 0$, $y'(x) = \cos y(x) > 0$ : $y$ est strictement croissante sur $\interfo{0}{+\infty}$.

  **Limite.** La suite $\bigl(y(n)\bigr)$ est croissante et majorée par $\dfrac{\pi}{2}$ : elle converge vers un réel $\ell$. Comme $y(0) = 0$ et $y(1) > 0$, on a $0 < \ell \leq \dfrac{\pi}{2}$. De plus, $y$ étant croissante, $y(x) \leq \ell$ pour tout $x \geq 0$ (car $y(x) \leq y(n) \leq \ell$ dès que $n \geq x$).

  Supposons $\ell < \dfrac{\pi}{2}$. Pour tout $x \geq 0$, $0 \leq y(x) \leq \ell$ et le cosinus est décroissant sur $\interff{0}{\dfrac{\pi}{2}}$, donc $y'(x) = \cos y(x) \geq \cos\ell > 0$. La fonction $x \mapsto y(x) - x\cos\ell$ est alors croissante, donc $y(x) \geq x\cos\ell$ pour tout $x \geq 0$. Comme $\cos\ell > 0$, $y$ tendrait vers $+\infty$ : c’est impossible, car $y$ est majorée.

  Donc $\ell = \dfrac{\pi}{2}$. Pour tout $x \geq n$, $y(n) \leq y(x) < \dfrac{\pi}{2}$, et $y(n)$ est aussi proche de $\dfrac{\pi}{2}$ que l’on veut : $\lim\limits_{x \to +\infty} y(x) = \dfrac{\pi}{2}$.

  On connaît donc les variations et la limite de $y$ sans avoir résolu l’équation.

  > **5. Démarche.** On vérifie les deux solutions, puis on cherche l’inégalité du type « $|g'| \leq k|g|$ » qui était la clé de l’unicité.

  - La fonction nulle a pour dérivée $0 = 2\sqrt{0}$ : elle est solution.
  - Pour $y(x) = x^2$ avec $x \geq 0$, $y'(x) = 2x$ et $2\sqrt{y(x)} = 2\sqrt{x^2} = 2x$ : elle est solution.

  Les deux valent $0$ en $0$, et elles sont différentes.

  Pour appliquer la question 2, il faudrait un réel $k$ tel que $|2\sqrt{u} - 2\sqrt{v}| \leq k\,|u - v|$ pour tous $u \geq 0$ et $v \geq 0$. Avec $v = 0$ et $u > 0$, cela donne $2\sqrt{u} \leq ku$, soit $k \geq \dfrac{2}{\sqrt{u}}$. Or $\dfrac{2}{\sqrt{u}}$ tend vers $+\infty$ quand $u$ tend vers $0$ : aucun réel $k$ ne convient. La fonction racine carrée varie trop vite près de $0$, et l’unicité est perdue.

  **À retenir.** La méthode de résolution de $y' = ay$ fonctionne aussi pour des inégalités : $f' \leq af$ donne $f(x) \leq f(0)\,\mathrm{e}^{ax}$. Pour montrer que deux fonctions sont égales, on étudie leur différence et on montre qu’elle est nulle. On peut ainsi décrire une solution sans jamais la calculer.
---
