---
titre: Une équation différentielle avec un cosinus
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - primitives-equations-differentielles
  - sinus-cosinus
ordre: 2

enonce: |
  On considère l’équation différentielle $(E) : y' + y = \cos x$.

  1. Déterminer les réels $\alpha$ et $\beta$ tels que la fonction $p(x) = \alpha\cos x + \beta\sin x$ soit solution de $(E)$.
  2. En déduire toutes les solutions de $(E)$ sur $\R$.
  3. Déterminer la solution $f$ de $(E)$ telle que $f(0) = 0$.
  4. Montrer que $\lim\limits_{x \to +\infty} \big(f(x) - p(x)\big) = 0$. Interpréter.
  5. Montrer que, pour tout réel $x$, $2\sin x\cos x \leq 1$, puis que $(\cos x + \sin x)^2 \leq 2$. En déduire le maximum de $p$ sur $\R$, et une valeur où il est atteint.
  6. Montrer que $p$ est la seule solution de $(E)$ qui soit périodique de période $2\pi$.

indices:
  - |
    Calcule $p' + p$, regroupe les termes en $\cos x$ et en $\sin x$, puis identifie avec $\cos x$ : le coefficient de $\cos x$ doit valoir $1$ et celui de $\sin x$ doit valoir $0$.
  - |
    $(E)$ s’écrit $y' = -y + \cos x$ : les solutions sont $p + C\mathrm{e}^{-x}$. Pour la question 5, développe $(\cos x - \sin x)^2 \geq 0$.
  - |
    Question 6 : si $p + C\mathrm{e}^{-x}$ est $2\pi$-périodique, alors $C\mathrm{e}^{-x}$ l’est aussi. Écris l’égalité en $x$ et en $x + 2\pi$.

correction: |
  > **1. Démarche.** On cherche une solution particulière de la même forme que le second membre (une combinaison de $\cos$ et de $\sin$). On remplace dans l’équation, on regroupe, et on identifie les coefficients.

  $p'(x) = -\alpha\sin x + \beta\cos x$, donc :

  $$
  p'(x) + p(x) = (\alpha + \beta)\cos x + (\beta - \alpha)\sin x.
  $$

  Pour que ce soit égal à $\cos x$ pour tout $x$, il suffit que les coefficients de $\cos x$ et de $\sin x$ valent $1$ et $0$. On additionne les deux équations ($L_1 \leftarrow L_1 + L_2$) :

  $$
  \begin{cases} \alpha + \beta = 1 \\ \beta - \alpha = 0 \end{cases}
  \iff
  \begin{cases} 2\beta = 1 \\ \alpha = \beta \end{cases}
  \iff
  \begin{cases} \alpha = \dfrac{1}{2} \\[4pt] \beta = \dfrac{1}{2} \end{cases}
  $$

  Ainsi $p(x) = \dfrac{\cos x + \sin x}{2}$.

  > **2. Démarche.** On écrit $(E)$ sous la forme $y' = ay + f$ pour lire $a$, puis on applique le théorème : solution particulière + $C\mathrm{e}^{ax}$.

  $(E)$ s’écrit $y' = -y + \cos x$, avec $a = -1$. Ses solutions sont les fonctions $x \mapsto \dfrac{\cos x + \sin x}{2} + C\mathrm{e}^{-x}$, $C \in \R$.

  > **3. Démarche.** On applique la condition initiale à la solution générale.

  $f(0) = \dfrac{1 + 0}{2} + C = 0$ donne $C = -\dfrac{1}{2}$. Donc $f(x) = \dfrac{\cos x + \sin x - \mathrm{e}^{-x}}{2}$.

  > **4. Démarche.** La différence $f - p$ est le terme exponentiel : sa limite est connue.

  $f(x) - p(x) = -\dfrac{1}{2}\mathrm{e}^{-x}$, qui tend vers $0$ en $+\infty$. Au bout d’un certain temps, la solution $f$ se comporte comme la fonction périodique $p$ : en physique, $-\dfrac{1}{2}\mathrm{e}^{-x}$ est le **régime transitoire**, et $p$ le **régime permanent**.

  > **5. Démarche.** On n’a pas de formule d’addition : on obtient la majoration avec une identité remarquable, puis on cherche une valeur de $x$ pour laquelle l’égalité a lieu.

  Pour tout réel $x$, $(\cos x - \sin x)^2 \geq 0$, soit $\cos^2 x - 2\sin x\cos x + \sin^2 x \geq 0$, d’où $2\sin x\cos x \leq 1$. Alors :

  $$
  (\cos x + \sin x)^2 = \cos^2 x + \sin^2 x + 2\sin x\cos x = 1 + 2\sin x\cos x \leq 2.
  $$

  Donc $\cos x + \sin x \leq \sqrt{2}$, et $p(x) \leq \dfrac{\sqrt{2}}{2}$. Pour $x = \dfrac{\pi}{4}$, $p\left(\dfrac{\pi}{4}\right) = \dfrac{1}{2}\left(\dfrac{\sqrt{2}}{2} + \dfrac{\sqrt{2}}{2}\right) = \dfrac{\sqrt{2}}{2}$ : le maximum de $p$ vaut $\dfrac{\sqrt{2}}{2}$, atteint en $\dfrac{\pi}{4}$.

  > **6. Démarche.** On montre d’abord que $p$ est $2\pi$-périodique. Pour une autre solution, on suppose qu’elle est périodique et on montre que la constante $C$ est forcément nulle.

  $p$ est $2\pi$-périodique, comme $\cos$ et $\sin$. Soit $y = p + C\mathrm{e}^{-x}$ une solution $2\pi$-périodique. Alors $C\mathrm{e}^{-x} = y(x) - p(x)$ est aussi $2\pi$-périodique : pour tout $x$, $C\mathrm{e}^{-x - 2\pi} = C\mathrm{e}^{-x}$, soit $C\mathrm{e}^{-x}\left(\mathrm{e}^{-2\pi} - 1\right) = 0$. Comme $\mathrm{e}^{-x} \neq 0$ et $\mathrm{e}^{-2\pi} \neq 1$, on obtient $C = 0$, c’est-à-dire $y = p$.

  **À retenir.** Quand le second membre est un cosinus ou un sinus, on cherche une solution particulière de la forme $\alpha\cos x + \beta\sin x$, et on identifie les coefficients de $\cos x$ et de $\sin x$. Avec $a < 0$, toutes les solutions finissent par se comporter comme cette solution particulière.
---
