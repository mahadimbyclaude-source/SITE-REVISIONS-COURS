---
titre: Le cosinus de 2π sur 5 et le pentagone régulier
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - nombres-complexes-algebrique
ordre: 2

enonce: |
  On pose $\omega = \mathrm{e}^{\mathrm{i}\frac{2\pi}{5}}$ et $c = \cos\dfrac{2\pi}{5}$.

  1. Justifier que $\omega^5 = 1$, puis que $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$.
  2. Montrer que $\omega^4 = \overline{\omega}$ et $\omega^3 = \overline{\omega^2}$.
  3. En prenant la partie réelle de l’égalité de la question 1, montrer que

     $$
     1 + 2\cos\frac{2\pi}{5} + 2\cos\frac{4\pi}{5} = 0.
     $$

  4. Exprimer $\cos\dfrac{4\pi}{5}$ en fonction de $c$, puis en déduire que $c$ est solution de l’équation $4x^2 + 2x - 1 = 0$.
  5. En déduire la valeur exacte de $c$, puis celle de $\cos\dfrac{4\pi}{5}$.
  6. Les points $P_k$ d’affixes $\omega^k$ ($k = 0, \dots, 4$) forment un pentagone régulier. Calculer la longueur $P_0P_1$ de son côté, sous la forme $\sqrt{2 - 2c}$, puis sous forme exacte.

indices:
  - |
    $\omega^5 = \mathrm{e}^{2\mathrm{i}\pi}$. La somme $1 + \omega + \cdots + \omega^4$ est celle des termes d’une suite géométrique de raison $\omega \neq 1$.
  - |
    $\omega^4 = \omega^5 \times \omega^{-1}$ et, pour un nombre de module $1$, l’inverse est le conjugué. Pour la question 4, utilise $\cos(2a) = 2\cos^2 a - 1$.
  - |
    $c > 0$ car $\dfrac{2\pi}{5} \in \interoo{0}{\dfrac{\pi}{2}}$ : cela permet de choisir la bonne racine. Pour la question 6, $\left|\omega - 1\right|^2 = (\omega - 1)\left(\overline{\omega} - 1\right)$.

correction: |
  > **1. Démarche.** Puissance d’une exponentielle, puis somme géométrique.

  **Étape 1 : puissance $5$.** $\omega^5 = \mathrm{e}^{\mathrm{i}\frac{10\pi}{5}} = \mathrm{e}^{2\mathrm{i}\pi} = 1$.

  **Étape 2 : somme géométrique.** $\omega \neq 1$, car $\dfrac{2\pi}{5}$ n’est pas un multiple de $2\pi$ :

  $$
  \begin{aligned}
  1 + \omega + \omega^2 + \omega^3 + \omega^4 &= \frac{1 - \omega^5}{1 - \omega} \\
  &= \frac{1 - 1}{1 - \omega} \\
  &= 0.
  \end{aligned}
  $$

  > **2. Démarche.** On utilise $\omega^5 = 1$ pour transformer les grandes puissances en puissances négatives, puis $\mathrm{e}^{-\mathrm{i}\theta} = \overline{\mathrm{e}^{\mathrm{i}\theta}}$.

  **Première égalité.** $\dfrac{8\pi}{5} = 2\pi - \dfrac{2\pi}{5}$ :

  $$
  \begin{aligned}
  \omega^4 &= \mathrm{e}^{\mathrm{i}\frac{8\pi}{5}} \\
  &= \mathrm{e}^{-\mathrm{i}\frac{2\pi}{5}} \\
  &= \overline{\omega}.
  \end{aligned}
  $$

  **Seconde égalité.** $\dfrac{6\pi}{5} = 2\pi - \dfrac{4\pi}{5}$ :

  $$
  \begin{aligned}
  \omega^3 &= \mathrm{e}^{\mathrm{i}\frac{6\pi}{5}} \\
  &= \mathrm{e}^{-\mathrm{i}\frac{4\pi}{5}} \\
  &= \overline{\omega^2}.
  \end{aligned}
  $$

  > **3. Démarche.** On regroupe les termes conjugués : $z + \overline{z} = 2\operatorname{Re}(z)$.

  On remplace $\omega^4$ et $\omega^3$ dans l’égalité de la question 1, puis on regroupe les conjugués avec $z + \overline{z} = 2\operatorname{Re}(z)$ :

  $$
  \begin{aligned}
  0 &= 1 + \left(\omega + \overline{\omega}\right) + \left(\omega^2 + \overline{\omega^2}\right) \\
  &= 1 + 2\operatorname{Re}(\omega) + 2\operatorname{Re}\left(\omega^2\right) \\
  &= 1 + 2\cos\frac{2\pi}{5} + 2\cos\frac{4\pi}{5}.
  \end{aligned}
  $$

  > **4. Démarche.** $\dfrac{4\pi}{5}$ est le double de $\dfrac{2\pi}{5}$ : on applique la formule de l’angle double, obtenue par Moivre.

  **Étape 1 : angle double.** $\cos(2x) = 2\cos^2 x - 1$, avec $x = \dfrac{2\pi}{5}$ :

  $$
  \cos\frac{4\pi}{5} = 2c^2 - 1.
  $$

  **Étape 2 : on remplace dans l’égalité de la question 3.**

  $$
  \begin{aligned}
  & 1 + 2c + 2\left(2c^2 - 1\right) = 0 \\
  \iff\ & 1 + 2c + 4c^2 - 2 = 0 \\
  \iff\ & 4c^2 + 2c - 1 = 0.
  \end{aligned}
  $$

  **Conclusion.** $c$ est solution de l’équation $4x^2 + 2x - 1 = 0$.

  > **5. Démarche.** On résout l’équation du second degré, puis on choisit la racine compatible avec le signe de $c$.

  **Étape 1 : racines.** $\Delta = 2^2 - 4 \times 4 \times (-1) = 20$ et $\sqrt{20} = 2\sqrt{5}$ :

  $$
  \begin{aligned}
  x_1 &= \frac{-2 - 2\sqrt{5}}{8} = \frac{-1 - \sqrt{5}}{4} < 0 \\
  x_2 &= \frac{-2 + 2\sqrt{5}}{8} = \frac{-1 + \sqrt{5}}{4} > 0
  \end{aligned}
  $$

  **Étape 2 : choix de la racine.** $0 < \dfrac{2\pi}{5} < \dfrac{\pi}{2}$, donc $c > 0$ :

  $$
  c = \cos\frac{2\pi}{5} = \frac{\sqrt{5} - 1}{4} \approx 0{,}309.
  $$

  **Étape 3 : second cosinus.** D’après la question 3, $\cos\dfrac{4\pi}{5} = -\dfrac{1}{2} - c$ :

  $$
  \begin{aligned}
  \cos\frac{4\pi}{5} &= -\frac{2}{4} - \frac{\sqrt{5} - 1}{4} \\
  &= -\frac{1 + \sqrt{5}}{4} \\
  &\approx -0{,}809.
  \end{aligned}
  $$

  *Remarque :* c’est l’autre racine de l’équation.

  > **6. Démarche.** On calcule le carré du module avec le conjugué, en utilisant $\omega\,\overline{\omega} = 1$ et $\omega + \overline{\omega} = 2c$.

  **Étape 1 : carré de la longueur.** On utilise $|z|^2 = z\,\overline{z}$, puis $\omega\,\overline{\omega} = |\omega|^2 = 1$ et $\omega + \overline{\omega} = 2c$ :

  $$
  \begin{aligned}
  P_0P_1^{\,2} &= |\omega - 1|^2 \\
  &= (\omega - 1)\left(\overline{\omega} - 1\right) \\
  &= \omega\,\overline{\omega} - \omega - \overline{\omega} + 1 \\
  &= 2 - 2c.
  \end{aligned}
  $$

  Donc $P_0P_1 = \sqrt{2 - 2c}$.

  **Étape 2 : valeur exacte.** $2c = \dfrac{\sqrt{5} - 1}{2}$ :

  $$
  \begin{aligned}
  P_0P_1 &= \sqrt{2 - \frac{\sqrt{5} - 1}{2}} \\
  &= \sqrt{\frac{4 - \sqrt{5} + 1}{2}} \\
  &= \sqrt{\frac{5 - \sqrt{5}}{2}}.
  \end{aligned}
  $$

  **Conclusion.** Le côté du pentagone régulier inscrit dans le cercle unité mesure $\sqrt{\dfrac{5 - \sqrt{5}}{2}} \approx 1{,}176$.

  **À retenir.** La somme nulle des racines $n$-ièmes de l’unité, combinée aux conjugués ($\omega^{n-k} = \overline{\omega^k}$), donne des relations entre cosinus. C’est ainsi qu’on obtient des valeurs exactes comme $\cos\dfrac{2\pi}{5}$, inaccessibles par les angles remarquables.
---
