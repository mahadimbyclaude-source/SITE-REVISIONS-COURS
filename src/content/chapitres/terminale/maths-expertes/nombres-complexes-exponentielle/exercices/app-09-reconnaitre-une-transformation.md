---
titre: Reconnaître une transformation
type: application
notion: Transformations du plan
difficulte: Moyen
ordre: 9

enonce: |
  Dans chaque cas, on associe au point $M(z)$ le point $M'(z')$. Reconnaître la transformation et donner ses éléments caractéristiques.

  1. $z' = z + 2 - \mathrm{i}$
  2. $z' = -2z + 3$
  3. $z' = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}z$
  4. $z' = \mathrm{i}z + 1 + \mathrm{i}$

indices:
  - |
    $z' = z + b$ : translation. Sinon, cherche le point fixe $\omega$ tel que $\omega = a\omega + b$, puis écris $z' - \omega = a(z - \omega)$.
  - |
    Si $a$ est réel, c’est une homothétie de rapport $a$ ; si $a = \mathrm{e}^{\mathrm{i}\theta}$, c’est une rotation d’angle $\theta$.

correction: |
  > **1. Démarche.** L’écriture est de la forme $z' = z + b$ : on ajoute toujours le même nombre.

  C’est la translation de vecteur $\vec{w}$ d’affixe $2 - \mathrm{i}$.

  > **2. Démarche.** Le coefficient $-2$ est un réel différent de $1$ : on cherche le point fixe, puis on fait apparaître $z' - \omega = -2(z - \omega)$.

  $\omega = -2\omega + 3 \iff 3\omega = 3 \iff \omega = 1$. Alors $z' - 1 = -2z + 2 = -2(z - 1)$.

  C’est l’homothétie de centre le point d’affixe $1$ et de rapport $-2$.

  > **3. Démarche.** L’écriture est $z' = \mathrm{e}^{\mathrm{i}\theta}(z - 0)$ : rotation de centre $O$.

  C’est la rotation de centre $O$ et d’angle $\dfrac{\pi}{3}$.

  > **4. Démarche.** Le coefficient $\mathrm{i}$ a pour module $1$ et pour argument $\dfrac{\pi}{2}$ : c’est une rotation dont on cherche le centre.

  $\omega = \mathrm{i}\omega + 1 + \mathrm{i} \iff \omega(1 - \mathrm{i}) = 1 + \mathrm{i} \iff \omega = \dfrac{1 + \mathrm{i}}{1 - \mathrm{i}} = \dfrac{(1 + \mathrm{i})^2}{2} = \mathrm{i}$.

  Alors $z' - \mathrm{i} = \mathrm{i}z + 1 = \mathrm{i}(z - \mathrm{i})$, car $\mathrm{i} \times (-\mathrm{i}) = 1$. C’est la rotation de centre le point d’affixe $\mathrm{i}$ et d’angle $\dfrac{\pi}{2}$.

  Conclusion : on a successivement une translation de vecteur d’affixe $2 - \mathrm{i}$, l’homothétie de centre $1$ et de rapport $-2$, la rotation de centre $O$ et d’angle $\dfrac{\pi}{3}$, et la rotation de centre $\mathrm{i}$ et d’angle $\dfrac{\pi}{2}$.

  **À retenir.** Pour $z' = az + b$ avec $a \neq 1$, le point fixe $\omega = \dfrac{b}{1 - a}$ est le centre ; le coefficient $a$ donne la nature : réel pour une homothétie, de module $1$ pour une rotation.
---
