---
titre: Des écritures qui ne sont pas des formes trigonométriques
type: application
notion: Argument et forme trigonométrique
difficulte: Moyen
ordre: 6

enonce: |
  Les écritures suivantes ne sont pas des formes trigonométriques. Pour chacune, expliquer pourquoi, puis donner une forme trigonométrique du nombre.

  1. $z_1 = -2\left(\cos\dfrac{\pi}{5} + \mathrm{i}\sin\dfrac{\pi}{5}\right)$
  2. $z_2 = 3\left(\cos\dfrac{\pi}{4} - \mathrm{i}\sin\dfrac{\pi}{4}\right)$
  3. $z_3 = \sin\theta + \mathrm{i}\cos\theta$, où $\theta$ est un réel.
  4. $z_4 = 5\left(\cos\dfrac{\pi}{3} + \mathrm{i}\sin\dfrac{\pi}{6}\right)$

indices:
  - |
    Une forme trigonométrique est $r(\cos\alpha + \mathrm{i}\sin\alpha)$ avec $r > 0$, le **même** angle dans le cosinus et le sinus, et un signe $+$.
  - |
    Utilise $\cos(\alpha + \pi) = -\cos\alpha$, $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$, $\cos\left(\dfrac{\pi}{2} - \alpha\right) = \sin\alpha$ et $\sin\left(\dfrac{\pi}{2} - \alpha\right) = \cos\alpha$.

correction: |
  > **1. Démarche.** Le coefficient $-2$ est négatif. On fait « entrer » le signe moins dans la parenthèse avec $-\cos\alpha = \cos(\alpha + \pi)$ et $-\sin\alpha = \sin(\alpha + \pi)$.

  $z_1 = 2\left(-\cos\dfrac{\pi}{5} - \mathrm{i}\sin\dfrac{\pi}{5}\right) = 2\left(\cos\dfrac{6\pi}{5} + \mathrm{i}\sin\dfrac{6\pi}{5}\right)$, avec $2 > 0$ : c’est une forme trigonométrique, et $\arg z_1 = \dfrac{6\pi}{5}\;[2\pi]$.

  > **2. Démarche.** Le signe devant le sinus est $-$. On utilise la parité : $\cos\alpha = \cos(-\alpha)$ et $-\sin\alpha = \sin(-\alpha)$.

  $z_2 = 3\left(\cos\left(-\dfrac{\pi}{4}\right) + \mathrm{i}\sin\left(-\dfrac{\pi}{4}\right)\right)$ : module $3$, argument $-\dfrac{\pi}{4}$.

  > **3. Démarche.** Le sinus est à la place du cosinus. On utilise les angles complémentaires.

  $\sin\theta = \cos\left(\dfrac{\pi}{2} - \theta\right)$ et $\cos\theta = \sin\left(\dfrac{\pi}{2} - \theta\right)$, donc

  $$
  z_3 = \cos\left(\frac{\pi}{2} - \theta\right) + \mathrm{i}\sin\left(\frac{\pi}{2} - \theta\right).
  $$

  C’est une forme trigonométrique de module $1$ et d’argument $\dfrac{\pi}{2} - \theta$.

  > **4. Démarche.** Les deux angles sont différents : il n’y a pas d’argument visible. On passe par la forme algébrique.

  $z_4 = 5\left(\dfrac{1}{2} + \dfrac{1}{2}\mathrm{i}\right) = \dfrac{5}{2} + \dfrac{5}{2}\mathrm{i} = \dfrac{5}{2}(1 + \mathrm{i})$.

  Son module est $\dfrac{5}{2}\sqrt{2} = \dfrac{5\sqrt{2}}{2}$ et son argument celui de $1 + \mathrm{i}$, soit $\dfrac{\pi}{4}$ : $z_4 = \dfrac{5\sqrt{2}}{2}\left(\cos\dfrac{\pi}{4} + \mathrm{i}\sin\dfrac{\pi}{4}\right)$.

  Conclusion : $\arg z_1 = \dfrac{6\pi}{5}$, $\arg z_2 = -\dfrac{\pi}{4}$, $\arg z_3 = \dfrac{\pi}{2} - \theta$ et $\arg z_4 = \dfrac{\pi}{4}$, à $2\pi$ près ; les modules sont $2$, $3$, $1$ et $\dfrac{5\sqrt{2}}{2}$.

  **À retenir.** Avant de lire un module et un argument, on vérifie les trois conditions : coefficient strictement positif, même angle, signe $+$. Sinon, on corrige avec les formules des angles associés, ou on repasse par la forme algébrique.
---
