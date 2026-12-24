---
titre: Intégrale ou aire ?
type: application
notion: Intégrale et aire
difficulte: Moyen
ordre: 4

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^2 - 1$, et $\mathcal{C}_f$ sa courbe dans un repère orthonormé.

  1. Calculer $I = \displaystyle\int_0^2 f(x)\,\mathrm{d}x$.
  2. Étudier le signe de $f(x)$ sur $\interff{0}{2}$.
  3. Calculer l’aire $\mathcal{A}$ du domaine compris entre $\mathcal{C}_f$, l’axe des abscisses et les droites d’équations $x = 0$ et $x = 2$.
  4. Expliquer pourquoi $I \neq \mathcal{A}$, à l’aide d’un croquis.
  5. Sans aucun calcul de primitive, donner la valeur de $\displaystyle\int_{-1}^{1} x^3\,\mathrm{d}x$. Justifier.

indices:
  - |
    Une intégrale compte positivement les aires au-dessus de l’axe des abscisses et négativement celles qui sont en dessous. Pour l’aire, on découpe l’intervalle là où $f$ change de signe.
  - |
    $f(x) = (x - 1)(x + 1)$. Sur $\interff{0}{1}$, l’aire vaut $\displaystyle\int_0^1 -f(x)\,\mathrm{d}x$. Pour la question 5, la fonction cube est impaire : sa courbe est symétrique par rapport à l’origine.

correction: |
  > **1. Démarche.** On calcule l’intégrale avec une primitive, sans se préoccuper du signe : la définition $F(b) - F(a)$ s’applique à toute fonction continue.

  **Étape 1 : primitive.** Une primitive de $x^2 - 1$ est $\dfrac{x^3}{3} - x$.

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  I &= \left[\frac{x^3}{3} - x\right]_0^2 \\
  &= \left(\frac{8}{3} - 2\right) - 0 \\
  &= \frac{8}{3} - \frac{6}{3} = \frac{2}{3}.
  \end{aligned}
  $$

  **Conclusion.** $I = \dfrac{2}{3}$.

  > **2. Démarche.** On factorise pour étudier le signe.

  **Étape 1 : factorisation.** $f(x) = x^2 - 1 = (x - 1)(x + 1)$.

  **Étape 2 : signe.** Sur $\interff{0}{2}$, $x + 1 \geq 1 > 0$ : $f(x)$ a le signe de $x - 1$.

  **Conclusion.** $f(x) \leq 0$ sur $\interff{0}{1}$ et $f(x) \geq 0$ sur $\interff{1}{2}$.

  > **3. Démarche.** Une aire est toujours positive. Là où $f$ est négative, l’aire est l’intégrale de $-f$. On découpe donc en $1$ avec la relation de Chasles.

  **Étape 1 : aire sur $\interff{0}{1}$.** $f$ y est négative, on intègre $-f(x) = 1 - x^2$ :

  $$
  \begin{aligned}
  \int_0^1 \left(1 - x^2\right)\mathrm{d}x &= \left[x - \frac{x^3}{3}\right]_0^1 \\
  &= 1 - \frac{1}{3} = \frac{2}{3}.
  \end{aligned}
  $$

  **Étape 2 : aire sur $\interff{1}{2}$.** $f$ y est positive, on intègre $f$ :

  $$
  \begin{aligned}
  \int_1^2 f(x)\,\mathrm{d}x &= \left[\frac{x^3}{3} - x\right]_1^2 \\
  &= \left(\frac{8}{3} - 2\right) - \left(\frac{1}{3} - 1\right) \\
  &= \frac{2}{3} + \frac{2}{3} = \frac{4}{3}.
  \end{aligned}
  $$

  **Conclusion.** On additionne les deux aires : $\mathcal{A} = \dfrac{2}{3} + \dfrac{4}{3} = 2$ u.a.

  > **4. Démarche.** On compare les deux calculs morceau par morceau.

  **Étape 1 : ce que compte l’intégrale.** Sur $\interff{0}{1}$, la courbe est sous l’axe des abscisses : l’intégrale compte ce morceau **négativement**, pour $-\dfrac{2}{3}$. L’aire le compte positivement.

  **Étape 2 : comparaison.**

  $$
  \begin{aligned}
  I &= -\frac{2}{3} + \frac{4}{3} = \frac{2}{3} \\
  \mathcal{A} &= \frac{2}{3} + \frac{4}{3} = 2
  \end{aligned}
  $$

  **Conclusion.** $I \neq \mathcal{A}$, car l’intégrale est une aire « algébrique » : les parties situées sous l’axe se retranchent.

  > **5. Démarche.** On utilise une symétrie plutôt qu’un calcul : la fonction cube est impaire, donc les deux morceaux de domaine sont symétriques par rapport à l’origine.

  **Étape 1 : signe.** $x^3 \geq 0$ sur $\interff{0}{1}$ et $x^3 \leq 0$ sur $\interff{-1}{0}$.

  **Étape 2 : symétrie.** La fonction cube est impaire : sa courbe est symétrique par rapport à $O$. Les deux domaines entre la courbe et l’axe ont donc la même aire $a$.

  **Conclusion.** Le premier morceau compte négativement et le second positivement : $\displaystyle\int_{-1}^{1} x^3\,\mathrm{d}x = -a + a = 0$.

  *Vérification :* $\left[\dfrac{x^4}{4}\right]_{-1}^{1} = \dfrac{1}{4} - \dfrac{1}{4} = 0$.

  **À retenir.** Une intégrale n’est égale à une aire que si la fonction est positive (et $a \leq b$). Pour calculer une aire, on étudie d’abord le signe, puis on intègre $f$ là où elle est positive et $-f$ là où elle est négative.
---
