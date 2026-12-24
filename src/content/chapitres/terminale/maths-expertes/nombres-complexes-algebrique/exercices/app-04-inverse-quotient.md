---
titre: Inverses et quotients
type: application
notion: Inverse et quotient
difficulte: Moyen
ordre: 4

enonce: |
  Écrire sous forme algébrique les nombres complexes suivants.

  1. $Z_1 = \dfrac{1}{1 + 2\mathrm{i}}$
  2. $Z_2 = \dfrac{3 + \mathrm{i}}{1 - \mathrm{i}}$
  3. $Z_3 = \dfrac{2 - \mathrm{i}}{3 + 4\mathrm{i}}$
  4. $Z_4 = \left(\dfrac{1 + \mathrm{i}}{1 - \mathrm{i}}\right)^{2026}$

indices:
  - |
    Multiplie le numérateur et le dénominateur par le conjugué du dénominateur : le dénominateur devient un réel positif $a^2 + b^2$.
  - |
    Pour $Z_4$, commence par écrire $\dfrac{1 + \mathrm{i}}{1 - \mathrm{i}}$ sous forme algébrique : le résultat est très simple, et ses puissances se répètent de $4$ en $4$.

correction: |
  > **1. Démarche.** Le conjugué du dénominateur est $1 - 2\mathrm{i}$. On multiplie en haut et en bas par ce nombre.

  $$
  \begin{aligned}
  Z_1 &= \frac{1 \times (1 - 2\mathrm{i})}{(1 + 2\mathrm{i})(1 - 2\mathrm{i})} \\
  &= \frac{1 - 2\mathrm{i}}{1^2 + 2^2} \\
  &= \frac{1}{5} - \frac{2}{5}\mathrm{i}.
  \end{aligned}
  $$

  On a utilisé $z\,\overline{z} = a^2 + b^2$ au dénominateur.

  > **2. Démarche.** Même méthode avec le conjugué $1 + \mathrm{i}$, puis on développe le numérateur.

  $$
  \begin{aligned}
  Z_2 &= \frac{(3 + \mathrm{i})(1 + \mathrm{i})}{(1 - \mathrm{i})(1 + \mathrm{i})} \\
  &= \frac{3 + 3\mathrm{i} + \mathrm{i} + \mathrm{i}^2}{1^2 + 1^2} \\
  &= \frac{2 + 4\mathrm{i}}{2} \\
  &= 1 + 2\mathrm{i}.
  \end{aligned}
  $$

  > **3. Démarche.** On multiplie par $3 - 4\mathrm{i}$ ; le dénominateur vaut $3^2 + 4^2 = 25$.

  $$
  \begin{aligned}
  Z_3 &= \frac{(2 - \mathrm{i})(3 - 4\mathrm{i})}{(3 + 4\mathrm{i})(3 - 4\mathrm{i})} \\
  &= \frac{6 - 8\mathrm{i} - 3\mathrm{i} + 4\mathrm{i}^2}{3^2 + 4^2} \\
  &= \frac{2 - 11\mathrm{i}}{25} \\
  &= \frac{2}{25} - \frac{11}{25}\mathrm{i}.
  \end{aligned}
  $$

  > **4. Démarche.** Développer une puissance $2026$ est impossible : on simplifie d’abord le quotient, puis on utilise le cycle des puissances de $\mathrm{i}$.

  **Étape 1 : simplifier le quotient.**

  $$
  \begin{aligned}
  \frac{1 + \mathrm{i}}{1 - \mathrm{i}} &= \frac{(1 + \mathrm{i})^2}{(1 - \mathrm{i})(1 + \mathrm{i})} \\
  &= \frac{1 + 2\mathrm{i} - 1}{2} \\
  &= \mathrm{i}.
  \end{aligned}
  $$

  **Étape 2 : puissance.** Donc $Z_4 = \mathrm{i}^{2026}$. Comme $2026 = 4 \times 506 + 2$ et $\mathrm{i}^4 = 1$ :

  $$
  Z_4 = \left(\mathrm{i}^4\right)^{506} \times \mathrm{i}^2 = -1.
  $$

  **Conclusion.** $Z_4 = -1$.

  **À retenir.** Le conjugué du dénominateur transforme un quotient en un complexe divisé par un réel. Pensez à vérifier : par exemple, $(1 + 2\mathrm{i})(1 - \mathrm{i}) = 1 - \mathrm{i} + 2\mathrm{i} + 2 = 3 + \mathrm{i}$ confirme $Z_2$.
---
