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

  $$
  I = \left[\frac{x^3}{3} - x\right]_0^2 = \frac{8}{3} - 2 = \frac{2}{3}.
  $$

  > **2. Démarche.** On factorise pour étudier le signe.

  $f(x) = (x - 1)(x + 1)$, et $x + 1 > 0$ sur $\interff{0}{2}$ : $f(x)$ a le signe de $x - 1$. Donc $f \leq 0$ sur $\interff{0}{1}$ et $f \geq 0$ sur $\interff{1}{2}$.

  > **3. Démarche.** Une aire est toujours positive. Là où $f$ est négative, l’aire est l’intégrale de $-f$. On découpe donc en $1$ avec la relation de Chasles.

  $$
  \int_0^1 -f(x)\,\mathrm{d}x = \int_0^1 \left(1 - x^2\right)\mathrm{d}x = \left[x - \frac{x^3}{3}\right]_0^1 = \frac{2}{3}
  $$

  $$
  \int_1^2 f(x)\,\mathrm{d}x = \left[\frac{x^3}{3} - x\right]_1^2 = \frac{2}{3} - \left(-\frac{2}{3}\right) = \frac{4}{3}
  $$

  Donc $\mathcal{A} = \dfrac{2}{3} + \dfrac{4}{3} = 2$ u.a.

  > **4. Démarche.** On compare les deux calculs morceau par morceau.

  Sur $\interff{0}{1}$, la courbe est sous l’axe : l’intégrale compte ce morceau **négativement**, $-\dfrac{2}{3}$, alors que l’aire le compte positivement. Ainsi $I = -\dfrac{2}{3} + \dfrac{4}{3} = \dfrac{2}{3}$, tandis que $\mathcal{A} = \dfrac{2}{3} + \dfrac{4}{3} = 2$. L’intégrale est une aire « algébrique » : les parties sous l’axe se retranchent.

  > **5. Démarche.** On utilise une symétrie plutôt qu’un calcul : la fonction cube est impaire, donc les deux morceaux de domaine sont symétriques par rapport à l’origine.

  Sur $\interff{0}{1}$, $x^3 \geq 0$ ; sur $\interff{-1}{0}$, $x^3 \leq 0$. Les deux domaines entre la courbe et l’axe sont symétriques par rapport à $O$, donc de même aire $a$. L’intégrale vaut $a - a = 0$.

  *Vérification* : $\left[\dfrac{x^4}{4}\right]_{-1}^{1} = \dfrac{1}{4} - \dfrac{1}{4} = 0$.

  **À retenir.** Une intégrale n’est égale à une aire que si la fonction est positive (et $a \leq b$). Pour calculer une aire, on étudie d’abord le signe, puis on intègre $f$ là où elle est positive et $-f$ là où elle est négative.
---
