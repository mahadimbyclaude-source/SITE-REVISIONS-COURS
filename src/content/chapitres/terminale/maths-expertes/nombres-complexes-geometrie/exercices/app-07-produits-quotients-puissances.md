---
titre: Module et argument d’un produit, d’un quotient, d’une puissance
type: application
notion: Propriétés de l’argument
difficulte: Moyen
ordre: 7

enonce: |
  On pose $z_1 = 1 + \mathrm{i}$ et $z_2 = 1 - \mathrm{i}\sqrt{3}$.

  1. Déterminer le module et un argument de $z_1$ et de $z_2$.
  2. En déduire le module et un argument de $z_1 z_2$ et de $\dfrac{z_1}{z_2}$.
  3. Déterminer le module et un argument de $z_2^{\,6}$. En déduire que $z_2^{\,6}$ est un réel et donner sa valeur.
  4. Déterminer le module et un argument de $\overline{z_1}\,z_2$.

indices:
  - |
    Les modules se multiplient et se divisent, les arguments s’ajoutent et se soustraient : $\arg(z z') = \arg z + \arg z'$ et $\arg\left(\dfrac{z}{z'}\right) = \arg z - \arg z'$.
  - |
    $\arg\left(z^n\right) = n\arg z$ et $\arg\left(\overline{z}\right) = -\arg z$. Un argument multiple de $2\pi$ correspond à un réel strictement positif.

correction: |
  > **1. Démarche.** Module, puis cosinus et sinus de l’argument.

  $|z_1| = \sqrt{2}$ et $\arg z_1 = \dfrac{\pi}{4}$. $|z_2| = \sqrt{1 + 3} = 2$, $\cos\theta = \dfrac{1}{2}$ et $\sin\theta = -\dfrac{\sqrt{3}}{2}$, donc $\arg z_2 = -\dfrac{\pi}{3}$.

  > **2. Démarche.** On applique les règles sur le produit et le quotient, sans revenir à la forme algébrique.

  $|z_1 z_2| = \sqrt{2} \times 2 = 2\sqrt{2}$ et $\arg(z_1 z_2) = \dfrac{\pi}{4} - \dfrac{\pi}{3} = -\dfrac{\pi}{12}\;[2\pi]$.

  $\left|\dfrac{z_1}{z_2}\right| = \dfrac{\sqrt{2}}{2}$ et $\arg\left(\dfrac{z_1}{z_2}\right) = \dfrac{\pi}{4} - \left(-\dfrac{\pi}{3}\right) = \dfrac{7\pi}{12}\;[2\pi]$.

  > **3. Démarche.** Puissance : le module est élevé à la puissance $6$ et l’argument multiplié par $6$.

  $\left|z_2^{\,6}\right| = 2^6 = 64$ et $\arg\left(z_2^{\,6}\right) = 6 \times \left(-\dfrac{\pi}{3}\right) = -2\pi = 0\;[2\pi]$.

  Un nombre de module $64$ et d’argument $0$ est le réel $64$ : $z_2^{\,6} = 64$.

  > **4. Démarche.** Le conjugué a le même module et un argument opposé, puis on applique la règle du produit.

  $\left|\overline{z_1}\,z_2\right| = \sqrt{2} \times 2 = 2\sqrt{2}$ et $\arg\left(\overline{z_1}\,z_2\right) = -\dfrac{\pi}{4} - \dfrac{\pi}{3} = -\dfrac{7\pi}{12}\;[2\pi]$.

  Conclusion : $z_1 z_2$ a pour module $2\sqrt{2}$ et argument $-\dfrac{\pi}{12}$, $\dfrac{z_1}{z_2}$ a pour module $\dfrac{\sqrt{2}}{2}$ et argument $\dfrac{7\pi}{12}$, $z_2^{\,6} = 64$, et $\overline{z_1}\,z_2$ a pour module $2\sqrt{2}$ et argument $-\dfrac{7\pi}{12}$.

  **À retenir.** Pour les produits, quotients et puissances, la forme trigonométrique est beaucoup plus rapide que la forme algébrique : les modules se multiplient et les arguments s’ajoutent.
---
