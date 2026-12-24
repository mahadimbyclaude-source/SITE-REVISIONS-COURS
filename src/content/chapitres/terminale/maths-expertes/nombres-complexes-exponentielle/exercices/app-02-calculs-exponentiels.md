---
titre: Calculer en forme exponentielle
type: application
notion: Forme exponentielle
difficulte: Facile
ordre: 2

enonce: |
  On pose $z_1 = 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ et $z_2 = 3\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}}$.

  Écrire sous forme exponentielle les nombres suivants.

  1. $z_1 z_2$ et $\dfrac{z_1}{z_2}$
  2. $z_1^{\,3}$ (puis donner sa forme algébrique) et $\dfrac{1}{z_1}$
  3. $\overline{z_2}$ et $-z_2$
  4. $\mathrm{i}\,z_1$

indices:
  - |
    Les modules se multiplient, les exposants s’ajoutent : $r\,\mathrm{e}^{\mathrm{i}\theta} \times r'\,\mathrm{e}^{\mathrm{i}\theta'} = rr'\,\mathrm{e}^{\mathrm{i}(\theta + \theta')}$.
  - |
    $-1 = \mathrm{e}^{\mathrm{i}\pi}$ et $\mathrm{i} = \mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$ : multiplier par $-1$ ou par $\mathrm{i}$ revient à ajouter $\pi$ ou $\dfrac{\pi}{2}$ à l’argument.

correction: |
  > **1. Démarche.** On applique les règles de calcul des exponentielles, comme pour des puissances.

  **Produit.** On multiplie les modules et on ajoute les arguments :

  $$
  \begin{aligned}
  z_1 z_2 &= 2 \times 3\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{3} - \frac{\pi}{4}\right)} \\
  &= 6\,\mathrm{e}^{\mathrm{i}\frac{\pi}{12}}.
  \end{aligned}
  $$

  **Quotient.** On divise les modules et on soustrait les arguments :

  $$
  \begin{aligned}
  \frac{z_1}{z_2} &= \frac{2}{3}\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{3} + \frac{\pi}{4}\right)} \\
  &= \frac{2}{3}\,\mathrm{e}^{\mathrm{i}\frac{7\pi}{12}}.
  \end{aligned}
  $$

  > **2. Démarche.** La puissance multiplie l’exposant ; l’inverse change son signe et inverse le module.

  **Cube.** On élève le module au cube et on multiplie l’argument par $3$ :

  $$
  \begin{aligned}
  z_1^{\,3} &= 2^3\,\mathrm{e}^{\mathrm{i}\left(3 \times \frac{\pi}{3}\right)} \\
  &= 8\,\mathrm{e}^{\mathrm{i}\pi} \\
  &= -8.
  \end{aligned}
  $$

  **Inverse.** On inverse le module et on change le signe de l’argument :

  $$
  \frac{1}{z_1} = \frac{1}{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{3}}.
  $$

  > **3. Démarche.** Le conjugué change le signe de l’argument ; l’opposé ajoute $\pi$, car $-1 = \mathrm{e}^{\mathrm{i}\pi}$.

  **Conjugué.** On change le signe de l’argument : $\overline{z_2} = 3\,\mathrm{e}^{\mathrm{i}\frac{\pi}{4}}$.

  **Opposé.** On écrit $-1 = \mathrm{e}^{\mathrm{i}\pi}$ :

  $$
  \begin{aligned}
  -z_2 &= \mathrm{e}^{\mathrm{i}\pi} \times 3\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}} \\
  &= 3\,\mathrm{e}^{\mathrm{i}\left(\pi - \frac{\pi}{4}\right)} \\
  &= 3\,\mathrm{e}^{\mathrm{i}\frac{3\pi}{4}}.
  \end{aligned}
  $$

  *Attention :* $-3\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}}$ n’est pas une forme exponentielle, car $-3 < 0$.

  > **4. Démarche.** On écrit $\mathrm{i}$ sous forme exponentielle.

  $\mathrm{i}$ a pour module $1$ et pour argument $\dfrac{\pi}{2}$ :

  $$
  \begin{aligned}
  \mathrm{i}\,z_1 &= \mathrm{e}^{\mathrm{i}\frac{\pi}{2}} \times 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} \\
  &= 2\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{2} + \frac{\pi}{3}\right)} \\
  &= 2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}}.
  \end{aligned}
  $$

  **À retenir.** En forme exponentielle, les produits, quotients, puissances, conjugués et opposés se calculent de tête : on travaille sur les modules d’un côté et sur les arguments de l’autre.
---
