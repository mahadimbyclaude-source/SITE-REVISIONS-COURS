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

  $z_1 z_2 = 6\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{3} - \frac{\pi}{4}\right)} = 6\,\mathrm{e}^{\mathrm{i}\frac{\pi}{12}}$ et $\dfrac{z_1}{z_2} = \dfrac{2}{3}\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{3} + \frac{\pi}{4}\right)} = \dfrac{2}{3}\,\mathrm{e}^{\mathrm{i}\frac{7\pi}{12}}$.

  > **2. Démarche.** La puissance multiplie l’exposant ; l’inverse change son signe et inverse le module.

  $z_1^{\,3} = 2^3\,\mathrm{e}^{\mathrm{i}\frac{3\pi}{3}} = 8\,\mathrm{e}^{\mathrm{i}\pi} = -8$.

  $\dfrac{1}{z_1} = \dfrac{1}{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{3}}$.

  > **3. Démarche.** Le conjugué change le signe de l’argument ; l’opposé ajoute $\pi$, car $-1 = \mathrm{e}^{\mathrm{i}\pi}$.

  $\overline{z_2} = 3\,\mathrm{e}^{\mathrm{i}\frac{\pi}{4}}$ et $-z_2 = \mathrm{e}^{\mathrm{i}\pi} \times 3\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}} = 3\,\mathrm{e}^{\mathrm{i}\frac{3\pi}{4}}$.

  > **4. Démarche.** On écrit $\mathrm{i}$ sous forme exponentielle.

  $\mathrm{i}\,z_1 = \mathrm{e}^{\mathrm{i}\frac{\pi}{2}} \times 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} = 2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}}$.

  Conclusion : $z_1 z_2 = 6\,\mathrm{e}^{\mathrm{i}\frac{\pi}{12}}$, $\dfrac{z_1}{z_2} = \dfrac{2}{3}\,\mathrm{e}^{\mathrm{i}\frac{7\pi}{12}}$, $z_1^{\,3} = 8\,\mathrm{e}^{\mathrm{i}\pi} = -8$, $\dfrac{1}{z_1} = \dfrac{1}{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{3}}$, $\overline{z_2} = 3\,\mathrm{e}^{\mathrm{i}\frac{\pi}{4}}$, $-z_2 = 3\,\mathrm{e}^{\mathrm{i}\frac{3\pi}{4}}$ et $\mathrm{i}\,z_1 = 2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}}$.

  **À retenir.** En forme exponentielle, les produits, quotients, puissances, conjugués et opposés se calculent de tête : on travaille sur les modules d’un côté et sur les arguments de l’autre.
---
