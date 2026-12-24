---
titre: Calculer des modules
type: application
notion: Module
difficulte: Facile
ordre: 6

enonce: |
  1. Calculer $|3 + 4\mathrm{i}|$, $|5 - 12\mathrm{i}|$, $|-7|$ et $|2\mathrm{i}|$.
  2. Calculer $|(1 + \mathrm{i})(2 - 3\mathrm{i})|$ de deux façons : en développant le produit, puis avec une propriété du module.
  3. Sans calculer la forme algébrique, déterminer $\left|\dfrac{1}{3 - 4\mathrm{i}}\right|$ et $\left|(1 + 2\mathrm{i})^4\right|$.
  4. Soit $z$ un nombre complexe tel que $|z| = 3$. Exprimer $\dfrac{1}{z}$ en fonction de $\overline{z}$.

indices:
  - |
    $|a + \mathrm{i}b| = \sqrt{a^2 + b^2}$. Pour un produit, un quotient ou une puissance, le module se calcule facteur par facteur.
  - |
    Pour la question 4, pars de l’égalité $z\,\overline{z} = |z|^2$.

correction: |
  > **1. Démarche.** On applique la définition $|a + \mathrm{i}b| = \sqrt{a^2 + b^2}$, en n’oubliant pas que la partie imaginaire peut être négative ou nulle.

  $$
  \begin{aligned}
  |3 + 4\mathrm{i}| &= \sqrt{3^2 + 4^2} \\
  &= \sqrt{25} \\
  &= 5 \\
  |5 - 12\mathrm{i}| &= \sqrt{5^2 + (-12)^2} \\
  &= \sqrt{169} \\
  &= 13 \\
  |-7| &= \sqrt{(-7)^2 + 0^2} \\
  &= 7 \\
  |2\mathrm{i}| &= \sqrt{0^2 + 2^2} \\
  &= 2
  \end{aligned}
  $$

  > **2. Démarche.** Première façon : forme algébrique du produit, puis module. Seconde façon : $|z z'| = |z|\,|z'|$.

  **Première façon : on développe.**

  $$
  \begin{aligned}
  (1 + \mathrm{i})(2 - 3\mathrm{i}) &= 2 - 3\mathrm{i} + 2\mathrm{i} - 3\mathrm{i}^2 \\
  &= 5 - \mathrm{i}.
  \end{aligned}
  $$

  Le module est $\sqrt{5^2 + (-1)^2} = \sqrt{26}$.

  **Seconde façon : le module d’un produit est le produit des modules.**

  $$
  \begin{aligned}
  |1 + \mathrm{i}| \times |2 - 3\mathrm{i}| &= \sqrt{2} \times \sqrt{13} \\
  &= \sqrt{26}.
  \end{aligned}
  $$

  **Conclusion.** Les deux méthodes donnent $\sqrt{26}$.

  > **3. Démarche.** Le module d’un quotient est le quotient des modules, celui d’une puissance est la puissance du module.

  **Inverse.** $|3 - 4\mathrm{i}| = \sqrt{9 + 16} = 5$, donc :

  $$
  \left|\frac{1}{3 - 4\mathrm{i}}\right| = \frac{1}{|3 - 4\mathrm{i}|} = \frac{1}{5}.
  $$

  **Puissance.** $|1 + 2\mathrm{i}| = \sqrt{1 + 4} = \sqrt{5}$, donc :

  $$
  \begin{aligned}
  \left|(1 + 2\mathrm{i})^4\right| &= |1 + 2\mathrm{i}|^4 \\
  &= \left(\sqrt{5}\right)^4 \\
  &= 25.
  \end{aligned}
  $$

  > **4. Démarche.** L’égalité $z\,\overline{z} = |z|^2$ permet de « diviser » par $z$ sans calcul : il suffit de diviser par le réel $|z|^2$.

  **Étape 1 : produit par le conjugué.** $z\,\overline{z} = |z|^2 = 3^2 = 9$.

  **Étape 2 : isoler $\dfrac{1}{z}$.** $|z| = 3 \neq 0$, donc $z \neq 0$. On divise l’égalité $z\,\overline{z} = 9$ par $9z$ : $\dfrac{\overline{z}}{9} = \dfrac{1}{z}$.

  **Conclusion.** Si $|z| = 3$, alors $\dfrac{1}{z} = \dfrac{1}{9}\overline{z}$.

  **À retenir.** Le module se calcule facilement sur les produits, quotients et puissances, sans développer. La relation $z\,\overline{z} = |z|^2$ relie module et conjugué ; en particulier, si $|z| = 1$, alors $\dfrac{1}{z} = \overline{z}$.
---
