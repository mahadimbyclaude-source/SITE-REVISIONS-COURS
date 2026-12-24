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

  **Étape 1 : ce qui ne va pas.** Le coefficient $-2$ est négatif, alors qu’un module est positif.

  **Étape 2 : correction.** $-\cos\alpha = \cos(\alpha + \pi)$ et $-\sin\alpha = \sin(\alpha + \pi)$ :

  $$
  \begin{aligned}
  z_1 &= 2\left(-\cos\frac{\pi}{5} - \mathrm{i}\sin\frac{\pi}{5}\right) \\
  &= 2\left(\cos\frac{6\pi}{5} + \mathrm{i}\sin\frac{6\pi}{5}\right).
  \end{aligned}
  $$

  **Conclusion.** $z_1$ a pour module $2$ et pour argument $\dfrac{6\pi}{5}\;[2\pi]$.

  > **2. Démarche.** Le signe devant le sinus est $-$. On utilise la parité : $\cos\alpha = \cos(-\alpha)$ et $-\sin\alpha = \sin(-\alpha)$.

  **Étape 1 : ce qui ne va pas.** Il y a un signe $-$ devant $\mathrm{i}\sin\dfrac{\pi}{4}$, au lieu d’un signe $+$.

  **Étape 2 : correction.** $\cos\alpha = \cos(-\alpha)$ et $-\sin\alpha = \sin(-\alpha)$ :

  $$
  z_2 = 3\left(\cos\left(-\frac{\pi}{4}\right) + \mathrm{i}\sin\left(-\frac{\pi}{4}\right)\right).
  $$

  **Conclusion.** $z_2$ a pour module $3$ et pour argument $-\dfrac{\pi}{4}\;[2\pi]$.

  > **3. Démarche.** Le sinus est à la place du cosinus. On utilise les angles complémentaires.

  **Étape 1 : ce qui ne va pas.** Le sinus est à la place du cosinus, et inversement.

  **Étape 2 : correction.** Avec les angles complémentaires, $\sin\theta = \cos\left(\dfrac{\pi}{2} - \theta\right)$ et $\cos\theta = \sin\left(\dfrac{\pi}{2} - \theta\right)$ :

  $$
  z_3 = \cos\left(\frac{\pi}{2} - \theta\right) + \mathrm{i}\sin\left(\frac{\pi}{2} - \theta\right).
  $$

  **Conclusion.** $z_3$ a pour module $1$ et pour argument $\dfrac{\pi}{2} - \theta\;[2\pi]$.

  > **4. Démarche.** Les deux angles sont différents : il n’y a pas d’argument visible. On passe par la forme algébrique.

  **Étape 1 : ce qui ne va pas.** Les deux angles, $\dfrac{\pi}{3}$ et $\dfrac{\pi}{6}$, sont différents.

  **Étape 2 : forme algébrique.** $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$ :

  $$
  z_4 = 5\left(\frac{1}{2} + \frac{1}{2}\mathrm{i}\right) = \frac{5}{2}(1 + \mathrm{i}).
  $$

  **Étape 3 : forme trigonométrique.** $1 + \mathrm{i}$ a pour module $\sqrt{2}$ et pour argument $\dfrac{\pi}{4}$. Multiplier par $\dfrac{5}{2} > 0$ multiplie le module et ne change pas l’argument.

  **Conclusion.** $z_4 = \dfrac{5\sqrt{2}}{2}\left(\cos\dfrac{\pi}{4} + \mathrm{i}\sin\dfrac{\pi}{4}\right)$.

  **À retenir.** Avant de lire un module et un argument, on vérifie les trois conditions : coefficient strictement positif, même angle, signe $+$. Sinon, on corrige avec les formules des angles associés, ou on repasse par la forme algébrique.
---
