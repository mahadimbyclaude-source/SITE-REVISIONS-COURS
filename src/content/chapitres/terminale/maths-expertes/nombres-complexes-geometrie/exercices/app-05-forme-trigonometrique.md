---
titre: Passer d’une forme à l’autre
type: application
notion: Argument et forme trigonométrique
difficulte: Facile
ordre: 5

enonce: |
  1. Écrire sous forme trigonométrique les nombres $z_1 = -2 + 2\mathrm{i}$, $z_2 = \sqrt{3} - \mathrm{i}$ et $z_3 = -4\mathrm{i}$.
  2. Écrire sous forme algébrique les nombres $w_1 = 3\left(\cos\dfrac{2\pi}{3} + \mathrm{i}\sin\dfrac{2\pi}{3}\right)$ et $w_2 = \sqrt{2}\left(\cos\dfrac{\pi}{4} + \mathrm{i}\sin\dfrac{\pi}{4}\right)$.

indices:
  - |
    Forme trigonométrique : calcule le module $r$, puis l’angle $\theta$ tel que $\cos\theta = \dfrac{a}{r}$ et $\sin\theta = \dfrac{b}{r}$.
  - |
    Forme algébrique : remplace le cosinus et le sinus par leurs valeurs exactes, puis développe.

correction: |
  > **1. Démarche.** Module, puis cosinus et sinus de l’argument, puis écriture $r(\cos\theta + \mathrm{i}\sin\theta)$.

  **Pour $z_1 = -2 + 2\mathrm{i}$.** $r = \sqrt{4 + 4} = 2\sqrt{2}$, $\cos\theta = \dfrac{-2}{2\sqrt{2}} = -\dfrac{\sqrt{2}}{2}$ et $\sin\theta = \dfrac{2}{2\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc $\theta = \dfrac{3\pi}{4}$ :

  $$
  z_1 = 2\sqrt{2}\left(\cos\frac{3\pi}{4} + \mathrm{i}\sin\frac{3\pi}{4}\right).
  $$

  **Pour $z_2 = \sqrt{3} - \mathrm{i}$.** $r = \sqrt{3 + 1} = 2$, $\cos\theta = \dfrac{\sqrt{3}}{2}$ et $\sin\theta = -\dfrac{1}{2}$, donc $\theta = -\dfrac{\pi}{6}$ :

  $$
  z_2 = 2\left(\cos\left(-\frac{\pi}{6}\right) + \mathrm{i}\sin\left(-\frac{\pi}{6}\right)\right).
  $$

  **Pour $z_3 = -4\mathrm{i}$.** $r = 4$, et le point est sur le demi-axe imaginaire négatif, donc $\theta = -\dfrac{\pi}{2}$ :

  $$
  z_3 = 4\left(\cos\left(-\frac{\pi}{2}\right) + \mathrm{i}\sin\left(-\frac{\pi}{2}\right)\right).
  $$

  > **2. Démarche.** On remplace par les valeurs remarquables : $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$, $\sin\dfrac{2\pi}{3} = \dfrac{\sqrt{3}}{2}$, $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.

  **Pour $w_1$.** $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$ et $\sin\dfrac{2\pi}{3} = \dfrac{\sqrt{3}}{2}$ :

  $$
  \begin{aligned}
  w_1 &= 3\left(-\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}\right) \\
  &= -\frac{3}{2} + \frac{3\sqrt{3}}{2}\mathrm{i}.
  \end{aligned}
  $$

  **Pour $w_2$.** $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$ :

  $$
  \begin{aligned}
  w_2 &= \sqrt{2}\left(\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2}\mathrm{i}\right) \\
  &= 1 + \mathrm{i}.
  \end{aligned}
  $$

  **À retenir.** Forme algébrique et forme trigonométrique sont reliées par $a = r\cos\theta$, $b = r\sin\theta$ et $r = \sqrt{a^2 + b^2}$. La forme algébrique est adaptée aux sommes, la forme trigonométrique aux produits et aux puissances.
---
