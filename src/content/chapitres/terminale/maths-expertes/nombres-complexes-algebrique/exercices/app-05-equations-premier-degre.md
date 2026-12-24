---
titre: Équations du premier degré dans ℂ
type: application
notion: Équations
difficulte: Moyen
ordre: 5

enonce: |
  Résoudre dans $\C$ les équations suivantes, en donnant les solutions sous forme algébrique.

  1. $(2 + \mathrm{i})z = 3 - \mathrm{i}$
  2. $z + 2\overline{z} = 6 - 3\mathrm{i}$
  3. $2z + \mathrm{i}\,\overline{z} = 1 + 4\mathrm{i}$

indices:
  - |
    La première équation ne contient que $z$ : on isole $z$ en divisant, comme dans $\R$. Les deux autres contiennent $z$ et $\overline{z}$ : on pose $z = x + \mathrm{i}y$ avec $x$ et $y$ réels.
  - |
    Après avoir posé $z = x + \mathrm{i}y$, regroupe tout sous la forme $A + \mathrm{i}B$ et identifie parties réelles et parties imaginaires : tu obtiens un système de deux équations à deux inconnues réelles.

correction: |
  > **1. Démarche.** Comme $2 + \mathrm{i} \neq 0$, on divise par $2 + \mathrm{i}$, puis on met le quotient sous forme algébrique avec le conjugué du dénominateur.

  **Étape 1 : isoler $z$.** $2 + \mathrm{i} \neq 0$, donc $z = \dfrac{3 - \mathrm{i}}{2 + \mathrm{i}}$.

  **Étape 2 : forme algébrique.** On multiplie par $2 - \mathrm{i}$, conjugué du dénominateur :

  $$
  \begin{aligned}
  z &= \frac{(3 - \mathrm{i})(2 - \mathrm{i})}{2^2 + 1^2} \\
  &= \frac{6 - 3\mathrm{i} - 2\mathrm{i} + \mathrm{i}^2}{5} \\
  &= \frac{5 - 5\mathrm{i}}{5} \\
  &= 1 - \mathrm{i}.
  \end{aligned}
  $$

  **Conclusion.** L’équation a une seule solution : $1 - \mathrm{i}$.

  > **2. Démarche.** On ne peut pas « factoriser » $z$ et $\overline{z}$ ensemble. On pose $z = x + \mathrm{i}y$, donc $\overline{z} = x - \mathrm{i}y$, et on utilise l’unicité de la forme algébrique.

  **Étape 1 : poser $z = x + \mathrm{i}y$.** $x$ et $y$ sont réels, et $\overline{z} = x - \mathrm{i}y$ :

  $$
  \begin{aligned}
  z + 2\overline{z} &= x + \mathrm{i}y + 2x - 2\mathrm{i}y \\
  &= 3x - \mathrm{i}y.
  \end{aligned}
  $$

  **Étape 2 : identifier.** L’équation s’écrit $3x - \mathrm{i}y = 6 - 3\mathrm{i}$. Deux complexes sont égaux si et seulement si leurs parties réelles sont égales et leurs parties imaginaires aussi :

  $$
  \begin{cases} 3x = 6 \\ -y = -3 \end{cases}
  \iff
  \begin{cases} x = 2 \\ y = 3 \end{cases}
  $$

  **Conclusion.** L’équation a une seule solution : $2 + 3\mathrm{i}$.

  *Vérification :* $2 + 3\mathrm{i} + 2(2 - 3\mathrm{i}) = 6 - 3\mathrm{i}$.

  > **3. Démarche.** Même méthode ; il faut développer $\mathrm{i}\,\overline{z}$ avec soin.

  **Étape 1 : poser $z = x + \mathrm{i}y$.**

  $$
  \begin{aligned}
  2z + \mathrm{i}\,\overline{z} &= 2x + 2\mathrm{i}y + \mathrm{i}(x - \mathrm{i}y) \\
  &= 2x + 2\mathrm{i}y + \mathrm{i}x + y \\
  &= (2x + y) + \mathrm{i}(x + 2y).
  \end{aligned}
  $$

  On a utilisé $-\mathrm{i}^2y = y$.

  **Étape 2 : identifier avec $1 + 4\mathrm{i}$.** On remplace ensuite la seconde équation par $2L_2 - L_1$ :

  $$
  \begin{aligned}
  & \begin{cases} 2x + y = 1 \\ x + 2y = 4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 2x + y = 1 \\ 3y = 7 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = -\dfrac{2}{3} \\[4pt] y = \dfrac{7}{3} \end{cases}
  \end{aligned}
  $$

  La seconde équation donne $y = \dfrac{7}{3}$, puis la première donne $x = \dfrac{1 - y}{2} = -\dfrac{2}{3}$.

  **Conclusion.** L’équation a une seule solution : $-\dfrac{2}{3} + \dfrac{7}{3}\mathrm{i}$.

  *Vérification :* $2z = -\dfrac{4}{3} + \dfrac{14}{3}\mathrm{i}$ et $\mathrm{i}\,\overline{z} = \mathrm{i}\left(-\dfrac{2}{3} - \dfrac{7}{3}\mathrm{i}\right) = \dfrac{7}{3} - \dfrac{2}{3}\mathrm{i}$. La somme est bien $1 + 4\mathrm{i}$.

  **À retenir.** Une équation qui ne contient que $z$ se résout comme dans $\R$. Dès que $\overline{z}$ apparaît, on pose $z = x + \mathrm{i}y$ et on identifie parties réelles et imaginaires : une équation complexe donne deux équations réelles.
---
