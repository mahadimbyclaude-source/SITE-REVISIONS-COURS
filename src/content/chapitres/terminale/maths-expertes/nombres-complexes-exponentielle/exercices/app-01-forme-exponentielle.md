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

  - $-3$ : module $3$, argument $\pi$, donc $-3 = 3\,\mathrm{e}^{\mathrm{i}\pi}$.
  - $2\mathrm{i}$ : module $2$, argument $\dfrac{\pi}{2}$, donc $2\mathrm{i} = 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$.
  - $1 - \mathrm{i}$ : module $\sqrt{2}$, $\cos\theta = \dfrac{\sqrt{2}}{2}$ et $\sin\theta = -\dfrac{\sqrt{2}}{2}$, donc $1 - \mathrm{i} = \sqrt{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}}$.
  - $-\sqrt{3} + \mathrm{i}$ : module $2$, $\cos\theta = -\dfrac{\sqrt{3}}{2}$ et $\sin\theta = \dfrac{1}{2}$, donc $-\sqrt{3} + \mathrm{i} = 2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}}$.
  - $-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}$ : module $1$, $\cos\theta = -\dfrac{1}{2}$ et $\sin\theta = -\dfrac{\sqrt{3}}{2}$, donc ce nombre vaut $\mathrm{e}^{-\mathrm{i}\frac{2\pi}{3}}$.

  > **2. Démarche.** On remplace $\mathrm{e}^{\mathrm{i}\theta}$ par $\cos\theta + \mathrm{i}\sin\theta$ et on utilise les valeurs remarquables.

  $2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{6}} = 2\left(\dfrac{\sqrt{3}}{2} + \dfrac{1}{2}\mathrm{i}\right) = \sqrt{3} + \mathrm{i}$.

  $4\,\mathrm{e}^{-\mathrm{i}\frac{3\pi}{4}} = 4\left(-\dfrac{\sqrt{2}}{2} - \dfrac{\sqrt{2}}{2}\mathrm{i}\right) = -2\sqrt{2} - 2\sqrt{2}\,\mathrm{i}$.

  Conclusion : $-3 = 3\,\mathrm{e}^{\mathrm{i}\pi}$, $2\mathrm{i} = 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}}$, $1 - \mathrm{i} = \sqrt{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}}$, $-\sqrt{3} + \mathrm{i} = 2\,\mathrm{e}^{\mathrm{i}\frac{5\pi}{6}}$, $-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i} = \mathrm{e}^{-\mathrm{i}\frac{2\pi}{3}}$ ; et $2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{6}} = \sqrt{3} + \mathrm{i}$, $4\,\mathrm{e}^{-\mathrm{i}\frac{3\pi}{4}} = -2\sqrt{2} - 2\sqrt{2}\,\mathrm{i}$.

  **À retenir.** La forme exponentielle est une écriture compacte de la forme trigonométrique : $r\,\mathrm{e}^{\mathrm{i}\theta} = r(\cos\theta + \mathrm{i}\sin\theta)$. Le coefficient $r$ doit être strictement positif.
---
