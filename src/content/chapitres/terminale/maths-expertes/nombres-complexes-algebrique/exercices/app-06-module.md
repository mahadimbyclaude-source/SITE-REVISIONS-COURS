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

  $|3 + 4\mathrm{i}| = \sqrt{9 + 16} = 5$ ; $|5 - 12\mathrm{i}| = \sqrt{25 + 144} = \sqrt{169} = 13$ ; $|-7| = \sqrt{49} = 7$ ; $|2\mathrm{i}| = \sqrt{0 + 4} = 2$.

  > **2. Démarche.** Première façon : forme algébrique du produit, puis module. Seconde façon : $|z z'| = |z|\,|z'|$.

  $(1 + \mathrm{i})(2 - 3\mathrm{i}) = 2 - 3\mathrm{i} + 2\mathrm{i} - 3\mathrm{i}^2 = 5 - \mathrm{i}$, dont le module est $\sqrt{25 + 1} = \sqrt{26}$.

  Avec la propriété : $|1 + \mathrm{i}| \times |2 - 3\mathrm{i}| = \sqrt{2} \times \sqrt{13} = \sqrt{26}$. Les deux méthodes donnent bien $\sqrt{26}$.

  > **3. Démarche.** Le module d’un quotient est le quotient des modules, celui d’une puissance est la puissance du module.

  $\left|\dfrac{1}{3 - 4\mathrm{i}}\right| = \dfrac{1}{|3 - 4\mathrm{i}|} = \dfrac{1}{5}$.

  $\left|(1 + 2\mathrm{i})^4\right| = |1 + 2\mathrm{i}|^4 = \left(\sqrt{5}\right)^4 = 25$.

  > **4. Démarche.** L’égalité $z\,\overline{z} = |z|^2$ permet de « diviser » par $z$ sans calcul : il suffit de diviser par le réel $|z|^2$.

  Comme $|z| = 3$, $z \neq 0$ et $z\,\overline{z} = 9$. En divisant par $9z$, on obtient $\dfrac{1}{z} = \dfrac{\overline{z}}{9}$.

  Conclusion : si $|z| = 3$, alors $\dfrac{1}{z} = \dfrac{1}{9}\overline{z}$.

  **À retenir.** Le module se calcule facilement sur les produits, quotients et puissances, sans développer. La relation $z\,\overline{z} = |z|^2$ relie module et conjugué ; en particulier, si $|z| = 1$, alors $\dfrac{1}{z} = \overline{z}$.
---
