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

  $1 + \mathrm{i} = \sqrt{2}\,\mathrm{e}^{\mathrm{i}\frac{\pi}{4}}$, donc $A = \left(\sqrt{2}\right)^{20}\mathrm{e}^{\mathrm{i}\frac{20\pi}{4}} = 2^{10}\,\mathrm{e}^{5\mathrm{i}\pi}$. Comme $5\pi = \pi\;[2\pi]$, $\mathrm{e}^{5\mathrm{i}\pi} = -1$ et $A = -1024$.

  > **2. Démarche.** Même méthode avec $\sqrt{3} - \mathrm{i}$, de module $2$ et d’argument $-\dfrac{\pi}{6}$.

  $B = 2^9\,\mathrm{e}^{-\mathrm{i}\frac{9\pi}{6}} = 512\,\mathrm{e}^{-\mathrm{i}\frac{3\pi}{2}}$. Or $-\dfrac{3\pi}{2} = \dfrac{\pi}{2}\;[2\pi]$, donc $B = 512\,\mathrm{e}^{\mathrm{i}\frac{\pi}{2}} = 512\mathrm{i}$.

  > **3. Démarche.** On écrit le quotient sous forme exponentielle (modules divisés, arguments soustraits), puis on élève à la puissance $12$.

  $1 + \mathrm{i}\sqrt{3} = 2\,\mathrm{e}^{\mathrm{i}\frac{\pi}{3}}$ et $1 - \mathrm{i} = \sqrt{2}\,\mathrm{e}^{-\mathrm{i}\frac{\pi}{4}}$, donc

  $$
  \frac{1 + \mathrm{i}\sqrt{3}}{1 - \mathrm{i}} = \frac{2}{\sqrt{2}}\,\mathrm{e}^{\mathrm{i}\left(\frac{\pi}{3} + \frac{\pi}{4}\right)} = \sqrt{2}\,\mathrm{e}^{\mathrm{i}\frac{7\pi}{12}}.
  $$

  Ainsi $C = \left(\sqrt{2}\right)^{12}\mathrm{e}^{\mathrm{i}\frac{12 \times 7\pi}{12}} = 64\,\mathrm{e}^{7\mathrm{i}\pi} = 64 \times (-1) = -64$, car $7\pi = \pi\;[2\pi]$.

  Conclusion : $A = -1024$, $B = 512\mathrm{i}$ et $C = -64$.

  **À retenir.** Pour une grande puissance, la forme algébrique est inutilisable : on passe en forme exponentielle, on multiplie l’argument par l’exposant et on le réduit modulo $2\pi$.
---
