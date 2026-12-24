---
titre: Calculer de grandes puissances
type: application
notion: Forme exponentielle
difficulte: Moyen
ordre: 3

enonce: |
  Écrire sous forme algébrique les nombres suivants.

  1. $A = (1 + \mathrm{i})^{20}$
  2. $B = \left(\sqrt{3} - \mathrm{i}\right)^{9}$
  3. $C = \left(\dfrac{1 + \mathrm{i}\sqrt{3}}{1 - \mathrm{i}}\right)^{12}$

indices:
  - |
    Écris chaque nombre entre parenthèses sous forme exponentielle, puis utilise $\left(r\,\mathrm{e}^{\mathrm{i}\theta}\right)^n = r^n\,\mathrm{e}^{\mathrm{i}n\theta}$.
  - |
    Réduis l’argument obtenu modulo $2\pi$ : par exemple $5\pi = \pi + 2 \times 2\pi$.

correction: |
  > **1. Démarche.** On met $1 + \mathrm{i}$ sous forme exponentielle, puis on élève à la puissance $20$.

  **Étape 1 : forme exponentielle.** $|1 + \mathrm{i}| = \sqrt{2}$ et $\arg(1 + \mathrm{i}) = \dfrac{\pi}{4}\;[2\pi]$, donc $1 + \mathrm{i} = \sqrt{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{4}}$.

  **Étape 2 : puissance $20$.**

  $$
  \begin{aligned}
  A &= \left(\sqrt{2}\right)^{20}\,\mathrm{e}^{\mathrm{i}\frac{20\pi}{4}} \\
  &= 2^{10}\,\mathrm{e}^{5\mathrm{i}\pi}.
  \end{aligned}
  $$

  **Étape 3 : réduction de l’argument.** $5\pi = \pi + 2 \times 2\pi$, donc $\mathrm{e}^{5\mathrm{i}\pi} = \mathrm{e}^{\mathrm{i}\pi} = -1$.

  **Conclusion.** $A = -2^{10} = -1\,024$.

  > **2. Démarche.** Même méthode avec $\sqrt{3} - \mathrm{i}$, de module $2$ et d’argument $-\dfrac{\pi}{6}$.

  **Étape 1 : forme exponentielle.** $\left|\sqrt{3} - \mathrm{i}\right| = \sqrt{3 + 1} = 2$. Avec $\cos\theta = \dfrac{\sqrt{3}}{2}$ et $\sin\theta = -\dfrac{1}{2}$, on obtient $\theta = -\dfrac{\pi}{6}$. Donc $\sqrt{3} - \mathrm{i} = 2\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{6}}$.

  **Étape 2 : puissance $9$.**

  $$
  \begin{aligned}
  B &= 2^9\,\mathrm{e}^{-\mathrm{i}\frac{9\pi}{6}} \\
  &= 512\,\mathrm{e}^{-\mathrm{i}\frac{3\pi}{2}}.
  \end{aligned}
  $$

  **Étape 3 : réduction de l’argument.** $-\dfrac{3\pi}{2} + 2\pi = \dfrac{\pi}{2}$, donc $\mathrm{e}^{-\mathrm{i}\frac{3\pi}{2}} = \mathrm{e}^{\mathrm{i}\frac{\pi}{2}} = \mathrm{i}$.

  **Conclusion.** $B = 512\mathrm{i}$.

  > **3. Démarche.** On écrit le quotient sous forme exponentielle (modules divisés, arguments soustraits), puis on élève à la puissance $12$.

  **Étape 1 : numérateur et dénominateur.** $1 + \mathrm{i}\sqrt{3} = 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ et $1 - \mathrm{i} = \sqrt{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}}$.

  **Étape 2 : quotient.**

  $$
  \begin{aligned}
  \frac{1 + \mathrm{i}\sqrt{3}}{1 - \mathrm{i}} &= \frac{2}{\sqrt{2}}\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{3} + \frac{\pi}{4}\right)} \\
  &= \sqrt{2}\,\mathrm{e}^{\mathrm{i}\frac{7\pi}{12}}.
  \end{aligned}
  $$

  **Étape 3 : puissance $12$.**

  $$
  \begin{aligned}
  C &= \left(\sqrt{2}\right)^{12}\,\mathrm{e}^{\mathrm{i}\left(12 \times \frac{7\pi}{12}\right)} \\
  &= 2^6\,\mathrm{e}^{7\mathrm{i}\pi} \\
  &= 64 \times (-1).
  \end{aligned}
  $$

  En effet, $7\pi = \pi + 3 \times 2\pi$.

  **Conclusion.** $C = -64$.

  **À retenir.** Pour une grande puissance, la forme algébrique est inutilisable : on passe en forme exponentielle, on multiplie l’argument par l’exposant et on le réduit modulo $2\pi$.
---
