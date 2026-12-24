---
titre: Écrire sous forme exponentielle
type: application
notion: Forme exponentielle
difficulte: Facile
ordre: 1

enonce: |
  1. Écrire sous forme exponentielle les nombres $-3$, $\;2\mathrm{i}$, $\;1 - \mathrm{i}$, $\;-\sqrt{3} + \mathrm{i}$ et $\;-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$.
  2. Écrire sous forme algébrique les nombres $2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{6}}$ et $4\,\mathrm{e}^{-\mathrm{i}\frac{3\pi}{4}}$.

indices:
  - |
    La forme exponentielle $r\,\mathrm{e}^{\mathrm{i}\theta}$ demande le module $r$ et un argument $\theta$, exactement comme la forme trigonométrique.
  - |
    Dans l’autre sens, $r\,\mathrm{e}^{\mathrm{i}\theta} = r\cos\theta + \mathrm{i}\,r\sin\theta$.

correction: |
  > **1. Démarche.** Pour chaque nombre, on calcule le module $r$, puis on cherche $\theta$ tel que $\cos\theta = \dfrac{a}{r}$ et $\sin\theta = \dfrac{b}{r}$.

  On note $\theta$ un argument :

  | Nombre | Module $r$ | $\cos\theta$ | $\sin\theta$ | Forme exponentielle |
  | --- | --- | --- | --- | --- |
  | $-3$ | $3$ | $-1$ | $0$ | $3\,\mathrm{e}^{\mathrm{i}\pi}$ |
  | $2\mathrm{i}$ | $2$ | $0$ | $1$ | $2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$ |
  | $1 - \mathrm{i}$ | $\sqrt{2}$ | $\dfrac{\sqrt{2}}{2}$ | $-\dfrac{\sqrt{2}}{2}$ | $\sqrt{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}}$ |
  | $-\sqrt{3} + \mathrm{i}$ | $2$ | $-\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ | $2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}}$ |
  | $-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$ | $1$ | $-\dfrac{1}{2}$ | $-\dfrac{\sqrt{3}}{2}$ | $\mathrm{e}^{-\mathrm{i}\frac{2\pi}{3}}$ |

  *Détail d’un calcul :* pour $-\sqrt{3} + \mathrm{i}$, $r = \sqrt{3 + 1} = 2$. On cherche $\theta$ tel que $\cos\theta = -\dfrac{\sqrt{3}}{2}$ et $\sin\theta = \dfrac{1}{2}$ : $\theta = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ convient.

  > **2. Démarche.** On remplace $\mathrm{e}^{\mathrm{i}\theta}$ par $\cos\theta + \mathrm{i}\sin\theta$ et on utilise les valeurs remarquables.

  **Premier nombre.**

  $$
  \begin{aligned}
  2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{6}} &= 2\left(\cos\frac{\pi}{6} + \mathrm{i}\sin\frac{\pi}{6}\right) \\
  &= 2\left(\frac{\sqrt{3}}{2} + \frac{1}{2}\mathrm{i}\right) \\
  &= \sqrt{3} + \mathrm{i}.
  \end{aligned}
  $$

  **Second nombre.**

  $$
  \begin{aligned}
  4\,\mathrm{e}^{-\mathrm{i}\frac{3\pi}{4}} &= 4\left(\cos\left(-\frac{3\pi}{4}\right) + \mathrm{i}\sin\left(-\frac{3\pi}{4}\right)\right) \\
  &= 4\left(-\frac{\sqrt{2}}{2} - \frac{\sqrt{2}}{2}\mathrm{i}\right) \\
  &= -2\sqrt{2} - 2\sqrt{2}\,\mathrm{i}.
  \end{aligned}
  $$

  **À retenir.** La forme exponentielle est une écriture compacte de la forme trigonométrique : $r\,\mathrm{e}^{\mathrm{i}\theta} = r(\cos\theta + \mathrm{i}\sin\theta)$. Le coefficient $r$ doit être strictement positif.
---
