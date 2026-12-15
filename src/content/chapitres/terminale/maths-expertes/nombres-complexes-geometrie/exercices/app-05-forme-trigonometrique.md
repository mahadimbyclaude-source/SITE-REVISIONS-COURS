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

  - $z_1 = -2 + 2\mathrm{i}$ : $r = \sqrt{8} = 2\sqrt{2}$, $\cos\theta = -\dfrac{\sqrt{2}}{2}$, $\sin\theta = \dfrac{\sqrt{2}}{2}$, donc $\theta = \dfrac{3\pi}{4}$ et $z_1 = 2\sqrt{2}\left(\cos\dfrac{3\pi}{4} + \mathrm{i}\sin\dfrac{3\pi}{4}\right)$.
  - $z_2 = \sqrt{3} - \mathrm{i}$ : $r = 2$, $\cos\theta = \dfrac{\sqrt{3}}{2}$, $\sin\theta = -\dfrac{1}{2}$, donc $\theta = -\dfrac{\pi}{6}$ et $z_2 = 2\left(\cos\left(-\dfrac{\pi}{6}\right) + \mathrm{i}\sin\left(-\dfrac{\pi}{6}\right)\right)$.
  - $z_3 = -4\mathrm{i}$ : $r = 4$ et le point est sur le demi-axe imaginaire négatif, donc $\theta = -\dfrac{\pi}{2}$ et $z_3 = 4\left(\cos\left(-\dfrac{\pi}{2}\right) + \mathrm{i}\sin\left(-\dfrac{\pi}{2}\right)\right)$.

  > **2. Démarche.** On remplace par les valeurs remarquables : $\cos\dfrac{2\pi}{3} = -\dfrac{1}{2}$, $\sin\dfrac{2\pi}{3} = \dfrac{\sqrt{3}}{2}$, $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.

  $w_1 = 3\left(-\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}\right) = -\dfrac{3}{2} + \dfrac{3\sqrt{3}}{2}\mathrm{i}$.

  $w_2 = \sqrt{2}\left(\dfrac{\sqrt{2}}{2} + \dfrac{\sqrt{2}}{2}\mathrm{i}\right) = 1 + \mathrm{i}$.

  Conclusion : $z_1 = 2\sqrt{2}\left(\cos\dfrac{3\pi}{4} + \mathrm{i}\sin\dfrac{3\pi}{4}\right)$, $z_2 = 2\left(\cos\left(-\dfrac{\pi}{6}\right) + \mathrm{i}\sin\left(-\dfrac{\pi}{6}\right)\right)$, $z_3 = 4\left(\cos\left(-\dfrac{\pi}{2}\right) + \mathrm{i}\sin\left(-\dfrac{\pi}{2}\right)\right)$, $w_1 = -\dfrac{3}{2} + \dfrac{3\sqrt{3}}{2}\mathrm{i}$ et $w_2 = 1 + \mathrm{i}$.

  **À retenir.** Forme algébrique et forme trigonométrique sont reliées par $a = r\cos\theta$, $b = r\sin\theta$ et $r = \sqrt{a^2 + b^2}$. La forme algébrique est adaptée aux sommes, la forme trigonométrique aux produits et aux puissances.
---
