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

  **Étape 1 : remplacement dans l’équation.** $p'(x) = -\alpha\sin x + \beta\cos x$, donc :

  $$
  p'(x) + p(x) = (\alpha + \beta)\cos x + (\beta - \alpha)\sin x.
  $$

  **Étape 2 : identification.** Pour obtenir $\cos x$, il suffit que le coefficient de $\cos x$ soit $1$ et que celui de $\sin x$ soit $0$ :

  $$
  \begin{aligned}
  & \begin{cases} \alpha + \beta = 1 \\ \beta - \alpha = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 2\beta = 1 \\ \alpha = \beta \end{cases} \\[6pt]
  \iff\ & \begin{cases} \alpha = \dfrac{1}{2} \\[4pt] \beta = \dfrac{1}{2} \end{cases}
  \end{aligned}
  $$

  On a additionné les deux équations ($L_1 \leftarrow L_1 + L_2$).

  **Conclusion.** La fonction $p(x) = \dfrac{\cos x + \sin x}{2}$ est une solution particulière de $(E)$.

  > **2. Démarche.** On écrit $(E)$ sous la forme $y' = ay + f$ pour lire $a$, puis on applique le théorème : solution particulière + $C\mathrm{e}^{ax}$.

  **Étape 1 : équation sans second membre.** $(E)$ s’écrit $y' = -y + \cos x$, donc $a = -1$. Les solutions de $y' = -y$ sont $x \mapsto C\mathrm{e}^{-x}$, avec $C \in \R$.

  **Conclusion.** En ajoutant la solution particulière $p$, on obtient toutes les solutions de $(E)$ : les fonctions $x \mapsto \dfrac{\cos x + \sin x}{2} + C\mathrm{e}^{-x}$, avec $C \in \R$.

  > **3. Démarche.** On applique la condition initiale à la solution générale.

  **Étape 1 : condition initiale.** $\cos 0 = 1$, $\sin 0 = 0$ et $\mathrm{e}^0 = 1$ :

  $$
  \begin{aligned}
  f(0) = 0 &\iff \frac{1 + 0}{2} + C = 0 \\
  &\iff C = -\frac{1}{2}.
  \end{aligned}
  $$

  **Conclusion.** $f(x) = \dfrac{\cos x + \sin x - \mathrm{e}^{-x}}{2}$.

  > **4. Démarche.** La différence $f - p$ est le terme exponentiel : sa limite est connue.

  **Étape 1 : différence.** $f(x) - p(x) = -\dfrac{1}{2}\mathrm{e}^{-x}$.

  **Étape 2 : limite.** $\mathrm{e}^{-x}$ tend vers $0$ quand $x$ tend vers $+\infty$, donc $f(x) - p(x)$ aussi.

  **Conclusion.** Au bout d’un certain temps, la solution $f$ se comporte comme la fonction périodique $p$. En physique, $-\dfrac{1}{2}\mathrm{e}^{-x}$ est le **régime transitoire**, et $p$ le **régime permanent**.

  > **5. Démarche.** On n’a pas de formule d’addition : on obtient la majoration avec une identité remarquable, puis on cherche une valeur de $x$ pour laquelle l’égalité a lieu.

  **Étape 1 : $2\sin x\cos x \leq 1$.** Un carré est positif, donc $(\cos x - \sin x)^2 \geq 0$. On développe :

  $$
  \cos^2 x - 2\sin x\cos x + \sin^2 x \geq 0.
  $$

  Comme $\cos^2 x + \sin^2 x = 1$, on obtient $1 - 2\sin x\cos x \geq 0$, donc $2\sin x\cos x \leq 1$.

  **Étape 2 : $(\cos x + \sin x)^2 \leq 2$.**

  $$
  \begin{aligned}
  (\cos x + \sin x)^2 &= \cos^2 x + \sin^2 x + 2\sin x\cos x \\
  &= 1 + 2\sin x\cos x \\
  &\leq 2.
  \end{aligned}
  $$

  **Étape 3 : majoration de $p$.** On en déduit $\cos x + \sin x \leq \sqrt{2}$, donc $p(x) \leq \dfrac{\sqrt{2}}{2}$ pour tout réel $x$.

  **Étape 4 : valeur atteinte.** Pour $x = \dfrac{\pi}{4}$ :

  $$
  p\left(\frac{\pi}{4}\right) = \frac{1}{2}\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}\right) = \frac{\sqrt{2}}{2}.
  $$

  **Conclusion.** Le maximum de $p$ sur $\R$ est $\dfrac{\sqrt{2}}{2}$, atteint par exemple en $\dfrac{\pi}{4}$.

  > **6. Démarche.** On montre d’abord que $p$ est $2\pi$-périodique. Pour une autre solution, on suppose qu’elle est périodique et on montre que la constante $C$ est forcément nulle.

  **Étape 1 : $p$ convient.** $\cos$ et $\sin$ sont périodiques de période $2\pi$, donc $p$ aussi.

  **Étape 2 : une autre solution périodique ?** Soit $y = p + C\mathrm{e}^{-x}$ une solution de période $2\pi$. Alors $C\mathrm{e}^{-x} = y(x) - p(x)$ est aussi de période $2\pi$. Pour tout réel $x$ :

  $$
  \begin{aligned}
  & C\mathrm{e}^{-(x + 2\pi)} = C\mathrm{e}^{-x} \\
  \iff\ & C\mathrm{e}^{-x}\,\mathrm{e}^{-2\pi} - C\mathrm{e}^{-x} = 0 \\
  \iff\ & C\mathrm{e}^{-x}\left(\mathrm{e}^{-2\pi} - 1\right) = 0.
  \end{aligned}
  $$

  **Étape 3 : valeur de $C$.** $\mathrm{e}^{-x} \neq 0$ et $\mathrm{e}^{-2\pi} \neq 1$, donc $C = 0$, c’est-à-dire $y = p$.

  **Conclusion.** $p$ est la seule solution de $(E)$ qui soit périodique de période $2\pi$.

  **À retenir.** Quand le second membre est un cosinus ou un sinus, on cherche une solution particulière de la forme $\alpha\cos x + \beta\sin x$, et on identifie les coefficients de $\cos x$ et de $\sin x$. Avec $a < 0$, toutes les solutions finissent par se comporter comme cette solution particulière.
---
