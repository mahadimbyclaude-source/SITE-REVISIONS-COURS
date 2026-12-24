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

  **Pour $z_1 = 1 + \mathrm{i}$.** $|z_1| = \sqrt{1 + 1} = \sqrt{2}$, et $\cos\theta = \sin\theta = \dfrac{\sqrt{2}}{2}$, donc $\arg z_1 = \dfrac{\pi}{4}\;[2\pi]$.

  **Pour $z_2 = 1 - \mathrm{i}\sqrt{3}$.** $|z_2| = \sqrt{1 + 3} = 2$, $\cos\theta = \dfrac{1}{2}$ et $\sin\theta = -\dfrac{\sqrt{3}}{2}$, donc $\arg z_2 = -\dfrac{\pi}{3}\;[2\pi]$.

  > **2. Démarche.** On applique les règles sur le produit et le quotient, sans revenir à la forme algébrique.

  **Produit.** Les modules se multiplient et les arguments s’ajoutent :

  $$
  \begin{aligned}
  |z_1 z_2| &= \sqrt{2} \times 2 = 2\sqrt{2} \\
  \arg(z_1 z_2) &= \frac{\pi}{4} - \frac{\pi}{3} = -\frac{\pi}{12}\;[2\pi]
  \end{aligned}
  $$

  **Quotient.** Les modules se divisent et les arguments se soustraient :

  $$
  \begin{aligned}
  \left|\frac{z_1}{z_2}\right| &= \frac{\sqrt{2}}{2} \\
  \arg\left(\frac{z_1}{z_2}\right) &= \frac{\pi}{4} + \frac{\pi}{3} = \frac{7\pi}{12}\;[2\pi]
  \end{aligned}
  $$

  > **3. Démarche.** Puissance : le module est élevé à la puissance $6$ et l’argument multiplié par $6$.

  **Étape 1 : module et argument.**

  $$
  \begin{aligned}
  \left|z_2^{\,6}\right| &= |z_2|^6 \\
  &= 2^6 \\
  &= 64 \\
  \arg\left(z_2^{\,6}\right) &= 6 \times \left(-\frac{\pi}{3}\right) \\
  &= -2\pi \\
  &= 0\;[2\pi]
  \end{aligned}
  $$

  **Étape 2 : interprétation.** Un nombre d’argument $0$ est un réel strictement positif, égal à son module.

  **Conclusion.** $z_2^{\,6} = 64$.

  > **4. Démarche.** Le conjugué a le même module et un argument opposé, puis on applique la règle du produit.

  **Étape 1 : conjugué.** $\left|\overline{z_1}\right| = |z_1| = \sqrt{2}$ et $\arg\left(\overline{z_1}\right) = -\arg z_1 = -\dfrac{\pi}{4}\;[2\pi]$.

  **Étape 2 : produit.**

  $$
  \begin{aligned}
  \left|\overline{z_1}\,z_2\right| &= \sqrt{2} \times 2 = 2\sqrt{2} \\
  \arg\left(\overline{z_1}\,z_2\right) &= -\frac{\pi}{4} - \frac{\pi}{3} = -\frac{7\pi}{12}\;[2\pi]
  \end{aligned}
  $$

  **À retenir.** Pour les produits, quotients et puissances, la forme trigonométrique est beaucoup plus rapide que la forme algébrique : les modules se multiplient et les arguments s’ajoutent.
---
