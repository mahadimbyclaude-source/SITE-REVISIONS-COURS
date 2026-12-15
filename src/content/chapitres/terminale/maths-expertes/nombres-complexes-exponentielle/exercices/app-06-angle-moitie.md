---
titre: Module et argument de 1 plus une exponentielle
type: application
notion: Formules de Moivre et d’Euler
difficulte: Moyen
ordre: 6

enonce: |
  Soit $\theta$ un réel de l’intervalle $\interoo{-\pi}{\pi}$.

  1. Montrer que $1 + \mathrm{e}^{\mathrm{i}\theta} = 2\cos\left(\dfrac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$.
  2. En déduire le module et un argument de $1 + \mathrm{e}^{\mathrm{i}\theta}$.
  3. Application : déterminer la forme exponentielle de $1 + \mathrm{e}^{\mathrm{i}\frac{2\pi}{3}}$, puis vérifier le résultat avec la forme algébrique.
  4. Montrer de même que $1 - \mathrm{e}^{\mathrm{i}\theta} = -2\mathrm{i}\sin\left(\dfrac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$, puis en déduire $\left|1 - \mathrm{e}^{\mathrm{i}\theta}\right|$.

indices:
  - |
    Factorise $1 + \mathrm{e}^{\mathrm{i}\theta}$ par $\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$ : il reste $\mathrm{e}^{-\mathrm{i}\frac{\theta}{2}} + \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$, que tu reconnais grâce à une formule d’Euler.
  - |
    Pour lire module et argument, il faut que le coefficient réel $2\cos\dfrac{\theta}{2}$ soit strictement positif : c’est le cas car $\dfrac{\theta}{2} \in \interoo{-\dfrac{\pi}{2}}{\dfrac{\pi}{2}}$.

correction: |
  > **1. Démarche.** On met en facteur l’exponentielle de l’angle moitié, de façon à faire apparaître deux exponentielles conjuguées, puis on applique la formule d’Euler du cosinus.

  $$
  1 + \mathrm{e}^{\mathrm{i}\theta} = \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\left(\mathrm{e}^{-\mathrm{i}\frac{\theta}{2}} + \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\right) = \mathrm{e}^{\mathrm{i}\frac{\theta}{2}} \times 2\cos\left(\frac{\theta}{2}\right).
  $$

  > **2. Démarche.** On vérifie que le coefficient est strictement positif : on a alors une forme exponentielle.

  Comme $\theta \in \interoo{-\pi}{\pi}$, $\dfrac{\theta}{2} \in \interoo{-\dfrac{\pi}{2}}{\dfrac{\pi}{2}}$, donc $\cos\dfrac{\theta}{2} > 0$. Ainsi $\left|1 + \mathrm{e}^{\mathrm{i}\theta}\right| = 2\cos\dfrac{\theta}{2}$ et $\arg\left(1 + \mathrm{e}^{\mathrm{i}\theta}\right) = \dfrac{\theta}{2}\;[2\pi]$.

  > **3. Démarche.** On applique avec $\theta = \dfrac{2\pi}{3}$, puis on contrôle par la forme algébrique.

  $1 + \mathrm{e}^{\mathrm{i}\frac{2\pi}{3}} = 2\cos\dfrac{\pi}{3}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} = 2 \times \dfrac{1}{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}} = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$.

  Vérification : $1 + \mathrm{e}^{\mathrm{i}\frac{2\pi}{3}} = 1 - \dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i} = \dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$, qui est bien $\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$.

  > **4. Démarche.** Même factorisation ; cette fois on reconnaît la formule d’Euler du sinus : $\mathrm{e}^{\mathrm{i}a} - \mathrm{e}^{-\mathrm{i}a} = 2\mathrm{i}\sin a$.

  $$
  1 - \mathrm{e}^{\mathrm{i}\theta} = \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\left(\mathrm{e}^{-\mathrm{i}\frac{\theta}{2}} - \mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\right) = \mathrm{e}^{\mathrm{i}\frac{\theta}{2}} \times \left(-2\mathrm{i}\sin\frac{\theta}{2}\right).
  $$

  En passant au module, avec $|-2\mathrm{i}| = 2$ et $\left|\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}\right| = 1$ : $\left|1 - \mathrm{e}^{\mathrm{i}\theta}\right| = 2\left|\sin\dfrac{\theta}{2}\right|$.

  Conclusion : pour $\theta \in \interoo{-\pi}{\pi}$, $1 + \mathrm{e}^{\mathrm{i}\theta}$ a pour module $2\cos\dfrac{\theta}{2}$ et pour argument $\dfrac{\theta}{2}$ ; $1 + \mathrm{e}^{\mathrm{i}\frac{2\pi}{3}} = \mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ ; et $\left|1 - \mathrm{e}^{\mathrm{i}\theta}\right| = 2\left|\sin\dfrac{\theta}{2}\right|$.

  **À retenir.** La technique de l’angle moitié — factoriser par $\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$ — transforme une somme d’exponentielles en un produit. Géométriquement, $\left|1 - \mathrm{e}^{\mathrm{i}\theta}\right|$ est la longueur d’une corde du cercle unité.
---
