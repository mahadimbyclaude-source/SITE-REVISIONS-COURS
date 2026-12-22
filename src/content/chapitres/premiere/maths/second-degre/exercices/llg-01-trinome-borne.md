---
titre: Un trinôme coincé entre −1 et 1
type: llg
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - second-degre
  - Valeur absolue (Seconde)
ordre: 1
enonce: |
  Soit $a$, $b$ et $c$ trois réels et $f(x) = ax^2 + bx + c$. On suppose que, pour tout $x \in \interff{-1}{1}$, $-1 \leq f(x) \leq 1$, c’est-à-dire $|f(x)| \leq 1$.

  On rappelle l’inégalité triangulaire : pour tous réels $u$ et $v$, $|u + v| \leq |u| + |v|$.

  1. Montrer que $|c| \leq 1$, $|b| \leq 1$ et $|a| \leq 2$.
  2. Déterminer toutes les fonctions $f$ qui vérifient l’hypothèse et pour lesquelles $a = 2$.
  3. Montrer que, pour tout $x \in \interff{-1}{1}$, $|2ax + b| \leq 4$.
  4. On pose $g(x) = cx^2 + bx + a$ : les coefficients de $f$, lus à l’envers. Montrer que, pour tout $x \in \interff{-1}{1}$, $|g(x)| \leq 2$. Peut-on remplacer $2$ par un nombre plus petit ?
indices:
  - |
    Piste générale : l’hypothèse donne une infinité d’inégalités, mais trois suffisent. Un trinôme est entièrement déterminé par ses valeurs en trois points : lesquels choisir ici ? Exprime alors tout le reste avec $f(-1)$, $f(0)$ et $f(1)$.
  - |
    Plus précis : $a = \dfrac{f(1) + f(-1)}{2} - f(0)$ et $b = \dfrac{f(1) - f(-1)}{2}$. Pour 3, une fonction affine sur $\interff{-1}{1}$ est comprise entre ses valeurs en $-1$ et en $1$.
  - |
    Encore plus précis : pour 4, écris $g(x) = c(x^2 - 1) + (a + c + bx)$, puis vérifie que $a + c + bx = \dfrac{1 + x}{2}\,f(1) + \dfrac{1 - x}{2}\,f(-1)$.
correction: |
  > **1. Démarche.** Trois valeurs de $f$ suffisent à retrouver $a$, $b$ et $c$. On choisit $-1$, $0$ et $1$, qui donnent les calculs les plus simples, et on résout le système.

  $$
  \begin{cases} a - b + c = f(-1) \\ c = f(0) \\ a + b + c = f(1) \end{cases}
  \iff
  \begin{cases} c = f(0) \\ a + b = f(1) - f(0) \\ a - b = f(-1) - f(0) \end{cases}
  $$

  En ajoutant puis en soustrayant les deux dernières équations :

  $$
  \begin{cases} a = \dfrac{f(1) + f(-1)}{2} - f(0) \\[2mm] b = \dfrac{f(1) - f(-1)}{2} \\[2mm] c = f(0) \end{cases}
  $$

  Or $|f(-1)|$, $|f(0)|$ et $|f(1)|$ sont inférieurs ou égaux à $1$. L’inégalité triangulaire donne :

  - $|c| = |f(0)| \leq 1$ ;
  - $|b| \leq \dfrac{|f(1)| + |f(-1)|}{2} \leq 1$ ;
  - $|a| \leq \dfrac{|f(1)| + |f(-1)|}{2} + |f(0)| \leq 2$.

  > **2. Démarche.** $a = 2$ est la plus grande valeur possible : toutes les inégalités utilisées doivent être des égalités, ce qui fixe les trois valeurs. On n’oublie pas de vérifier que la fonction trouvée convient.

  **Analyse.** Si $a = 2$, alors $f(1) + f(-1) - 2f(0) = 4$. Or $f(1) \leq 1$, $f(-1) \leq 1$ et $-2f(0) \leq 2$ : la somme ne peut valoir $4$ que si chaque terme atteint son maximum. Donc

  $$
  \begin{cases} f(1) = 1 \\ f(-1) = 1 \\ f(0) = -1 \end{cases}
  \qquad \text{d’où} \qquad
  \begin{cases} a = 2 \\ b = 0 \\ c = -1 \end{cases}
  $$

  **Synthèse.** Soit $f(x) = 2x^2 - 1$. Pour $x \in \interff{-1}{1}$, $0 \leq x^2 \leq 1$, donc $-1 \leq 2x^2 - 1 \leq 1$ : la fonction convient.

  La seule fonction possible est $f(x) = 2x^2 - 1$.

  > **3. Démarche.** $x \mapsto 2ax + b$ est affine, donc monotone : sur $\interff{-1}{1}$, elle reste entre ses valeurs aux deux extrémités. Il suffit de majorer ces deux valeurs.

  En $x = 1$, avec les expressions de la question 1 :

  $$
  \begin{aligned}
  2a + b &= f(1) + f(-1) - 2f(0) + \frac{f(1) - f(-1)}{2} \\
  &= \frac{3}{2}f(1) + \frac{1}{2}f(-1) - 2f(0),
  \end{aligned}
  $$

  donc $|2a + b| \leq \dfrac{3}{2} + \dfrac{1}{2} + 2 = 4$. En $x = -1$, on trouve de même

  $$
  -2a + b = -\frac{1}{2}f(1) - \frac{3}{2}f(-1) + 2f(0),
  $$

  donc $|-2a + b| \leq 4$. Pour tout $x \in \interff{-1}{1}$, $2ax + b$ est compris entre deux nombres de l’intervalle $\interff{-4}{4}$, donc $|2ax + b| \leq 4$.

  > **4. Démarche.** Majorer séparément $|cx^2|$, $|bx|$ et $|a|$ donnerait seulement $1 + 1 + 2 = 4$. Il faut regrouper les termes pour que les compensations jouent : on isole $c(x^2 - 1)$, facile à majorer, et le reste est affine.

  Soit $x \in \interff{-1}{1}$. On écrit $g(x) = c(x^2 - 1) + (a + c + bx)$.

  - Comme $-1 \leq x^2 - 1 \leq 0$ et $|c| \leq 1$, on a $|c(x^2 - 1)| \leq 1$.
  - D’après la question 1, $a + c = \dfrac{f(1) + f(-1)}{2}$ et $b = \dfrac{f(1) - f(-1)}{2}$, donc

  $$
  a + c + bx = \frac{1 + x}{2}\,f(1) + \frac{1 - x}{2}\,f(-1).
  $$

  Comme $1 + x \geq 0$ et $1 - x \geq 0$ :

  $$
  |a + c + bx| \leq \frac{1 + x}{2} + \frac{1 - x}{2} = 1.
  $$

  Finalement $|g(x)| \leq 1 + 1 = 2$.

  On ne peut pas faire mieux : pour $f(x) = 2x^2 - 1$, qui vérifie l’hypothèse, $g(x) = -x^2 + 2$ et $g(0) = 2$.

  **À retenir.** Un trinôme est déterminé par ses valeurs en trois points : quand l’hypothèse porte sur les valeurs de $f$, on exprime tout avec $f(-1)$, $f(0)$ et $f(1)$. Et pour montrer qu’une majoration est la meilleure possible, un seul exemple qui atteint l’égalité suffit.
---
