---
titre: Valeurs exactes du cosinus et du sinus de π sur 12
type: application
notion: Propriétés de l’argument
difficulte: Moyen
ordre: 8

enonce: |
  On pose $z_1 = \sqrt{3} + \mathrm{i}$, $z_2 = 1 + \mathrm{i}$ et $Z = \dfrac{z_1}{z_2}$.

  1. Déterminer le module et un argument de $z_1$ et de $z_2$, puis de $Z$.
  2. Écrire $Z$ sous forme algébrique.
  3. En déduire les valeurs exactes de $\cos\dfrac{\pi}{12}$ et de $\sin\dfrac{\pi}{12}$.

indices:
  - |
    $\arg Z = \arg z_1 - \arg z_2$. Pour la forme algébrique, multiplie en haut et en bas par le conjugué de $z_2$.
  - |
    Tu connais $Z$ sous deux formes : $Z = r(\cos\theta + \mathrm{i}\sin\theta) = a + \mathrm{i}b$. Identifie les parties réelles et les parties imaginaires, puis utilise la parité : $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$.

correction: |
  > **1. Démarche.** On détermine les formes trigonométriques, puis on applique la règle du quotient.

  $|z_1| = 2$ et $\arg z_1 = \dfrac{\pi}{6}$ ; $|z_2| = \sqrt{2}$ et $\arg z_2 = \dfrac{\pi}{4}$. Donc $|Z| = \dfrac{2}{\sqrt{2}} = \sqrt{2}$ et $\arg Z = \dfrac{\pi}{6} - \dfrac{\pi}{4} = -\dfrac{\pi}{12}\;[2\pi]$.

  > **2. Démarche.** On multiplie par le conjugué du dénominateur, $1 - \mathrm{i}$.

  $$
  Z = \frac{\left(\sqrt{3} + \mathrm{i}\right)(1 - \mathrm{i})}{2} = \frac{\sqrt{3} - \sqrt{3}\,\mathrm{i} + \mathrm{i} + 1}{2} = \frac{\sqrt{3} + 1}{2} + \frac{1 - \sqrt{3}}{2}\,\mathrm{i}.
  $$

  > **3. Démarche.** On écrit $Z = \sqrt{2}\left(\cos\left(-\dfrac{\pi}{12}\right) + \mathrm{i}\sin\left(-\dfrac{\pi}{12}\right)\right)$ et on identifie avec la forme algébrique.

  Parties réelles : $\sqrt{2}\cos\left(-\dfrac{\pi}{12}\right) = \dfrac{\sqrt{3} + 1}{2}$, donc

  $$
  \cos\frac{\pi}{12} = \cos\left(-\frac{\pi}{12}\right) = \frac{\sqrt{3} + 1}{2\sqrt{2}} = \frac{\sqrt{6} + \sqrt{2}}{4}.
  $$

  Parties imaginaires : $\sqrt{2}\sin\left(-\dfrac{\pi}{12}\right) = \dfrac{1 - \sqrt{3}}{2}$, donc

  $$
  \sin\frac{\pi}{12} = -\sin\left(-\frac{\pi}{12}\right) = \frac{\sqrt{3} - 1}{2\sqrt{2}} = \frac{\sqrt{6} - \sqrt{2}}{4}.
  $$

  On a multiplié en haut et en bas par $\sqrt{2}$ pour la dernière écriture. Contrôle numérique : $\dfrac{\sqrt{6} + \sqrt{2}}{4} \approx 0,966$ et $\cos 15° \approx 0,966$.

  Conclusion : $\cos\dfrac{\pi}{12} = \dfrac{\sqrt{6} + \sqrt{2}}{4}$ et $\sin\dfrac{\pi}{12} = \dfrac{\sqrt{6} - \sqrt{2}}{4}$.

  **À retenir.** Calculer un même nombre sous forme algébrique et sous forme trigonométrique, puis identifier, permet d’obtenir des valeurs exactes de cosinus et de sinus d’angles « non remarquables » comme $\dfrac{\pi}{12}$, $\dfrac{5\pi}{12}$ ou $\dfrac{7\pi}{12}$.
---
