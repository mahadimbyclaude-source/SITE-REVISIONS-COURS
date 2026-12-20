---
titre: Le téléski
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - mouvement-et-forces
  - Trigonométrie (spé maths)
ordre: 2
enonce: |
  Une skieuse de masse $m = 80$ kg (équipement compris) est tirée par la perche d’un téléski. Elle monte une piste rectiligne inclinée d’un angle $\alpha = 20°$ par rapport à l’horizontale, à la vitesse constante $v = 2,5$ m·s⁻¹. La perche fait un angle $\beta = 30°$ avec la pente. La neige exerce sur les skis :

  - une force $\vec{R}_N$ perpendiculaire à la pente ;
  - une force de frottement $\vec{f}$ parallèle à la pente, opposée au mouvement, de valeur $f = 30$ N.

  Donnée : $g = 9,8$ N·kg⁻¹.

  **Partie A. Les forces**

  1. Faire l’inventaire des forces qui s’exercent sur la skieuse et les représenter sur un schéma, sans souci d’échelle.
  2. Que peut-on dire de la somme de ces forces ? Justifier.
  3. On choisit un axe parallèle à la pente, orienté vers le haut, et un axe perpendiculaire à la pente. Montrer que la « composante » du poids le long de la pente vaut $-m\,g\,\sin\alpha$, et celle perpendiculaire à la pente $-m\,g\,\cos\alpha$.
  4. En écrivant que la somme des composantes des forces est nulle selon chacun des deux axes, calculer la valeur $T$ de la force exercée par la perche, puis la valeur $R_N$.

  **Partie B. Variantes**

  5. La perche est maintenant parallèle à la pente ($\beta = 0$). La force exercée par la perche est-elle plus grande ou plus petite ? Et la force $\vec{R}_N$ ? Pourquoi les perches sont-elles pourtant inclinées ?
  6. La skieuse lâche la perche. Les forces se compensent-elles encore ? Déterminer le sens de $\Delta\vec{v}$, puis la valeur de $\dfrac{\Delta v}{\Delta t}$ en supposant le frottement inchangé.
  7. En admettant que cette valeur reste constante, combien de temps la skieuse met-elle pour s’arrêter ? Quelle distance parcourt-elle avant de s’arrêter, sachant que, pour un ralentissement régulier, elle vaut $\dfrac{v^2}{2\,a}$, où $a$ est la valeur de $\dfrac{\Delta v}{\Delta t}$ ? Que se passe-t-il ensuite ?
indices:
  - |
    Piste générale : la vitesse est constante en valeur et en direction : principe d’inertie. Pour projeter une force, on utilise le triangle rectangle formé par la force et ses deux composantes : l’angle entre le poids et la perpendiculaire à la pente vaut $\alpha$.
  - |
    Plus précis : le long de la pente : $T\cos\beta - m\,g\,\sin\alpha - f = 0$ ; perpendiculairement : $R_N + T\sin\beta - m\,g\,\cos\alpha = 0$. On trouve $T \approx 344$ N. Après le lâcher : $m\,\dfrac{\Delta v}{\Delta t} = m\,g\,\sin\alpha + f$, vers le bas de la pente.
correction: |
  > **1. Démarche.** On liste les actions de contact (neige, perche) et l’action à distance (Terre).

  - Le poids $\vec{P}$, vertical, vers le bas, de valeur $m\,g = 80 \times 9,8 = 784$ N ;
  - la force $\vec{T}$ exercée par la perche, dirigée le long de la perche, vers le haut de la pente ;
  - la force $\vec{R}_N$, perpendiculaire à la pente, vers le haut ;
  - le frottement $\vec{f}$, parallèle à la pente, vers le bas (opposé au mouvement).

  > **2. Démarche.** Principe d’inertie.

  Le mouvement est rectiligne et uniforme : d’après le principe d’inertie, les forces se compensent, $\vec{P} + \vec{T} + \vec{R}_N + \vec{f} = \vec{0}$.

  > **3. Démarche.** L’angle entre la verticale et la perpendiculaire à la pente est égal à l’angle $\alpha$ entre l’horizontale et la pente ; on décompose le poids dans un triangle rectangle.

  Le poids, vertical, fait l’angle $\alpha$ avec la perpendiculaire à la pente. Dans le triangle rectangle dont $\vec{P}$ est l’hypoténuse, le côté adjacent à $\alpha$ (perpendiculaire à la pente) mesure $m\,g\,\cos\alpha$ et le côté opposé (parallèle à la pente) $m\,g\,\sin\alpha$. Les deux composantes sont orientées vers le bas de la pente et vers la neige : $-m\,g\,\sin\alpha$ et $-m\,g\,\cos\alpha$.

  > **4. Démarche.** On décompose de même la force de la perche (angle $\beta$ avec la pente), puis on écrit les deux équations.

  La perche a une composante $T\cos\beta$ le long de la pente (vers le haut) et $T\sin\beta$ perpendiculairement (elle soulève un peu la skieuse).

  En projetant le long de la pente et perpendiculairement, on obtient un système d’inconnues $T$ et $R_N$ ; la première équation donne $T$, que l’on reporte dans la seconde :

  $$
  \begin{cases} T\cos\beta - m\,g\,\sin\alpha - f = 0 \\ R_N + T\sin\beta - m\,g\,\cos\alpha = 0 \end{cases}
  \iff
  \begin{cases} T = \dfrac{m\,g\,\sin\alpha + f}{\cos\beta} \\[4pt] R_N = m\,g\,\cos\alpha - T\sin\beta \end{cases}
  $$

  Le long de la pente :

  $$
  T = \frac{m\,g\,\sin\alpha + f}{\cos\beta} = \frac{784 \times \sin 20° + 30}{\cos 30°} \approx \frac{268 + 30}{0,866} \approx 3,4 \times 10^{2}\ \text{N}.
  $$

  Perpendiculairement : $R_N = 784 \times \cos 20° - 344 \times \sin 30° \approx 737 - 172 \approx 5,6 \times 10^{2}$ N.

  > **5. Démarche.** On refait le calcul avec $\beta = 0$ : $\cos\beta = 1$ et $\sin\beta = 0$.

  Avec $\beta = 0$ : $T = 268 + 30 = 298$ N, plus petite (toute la force sert à faire avancer), et $R_N = 737$ N, plus grande (la perche ne soulève plus la skieuse). Le frottement dépend en réalité de $R_N$ : une perche inclinée, en allégeant l’appui sur la neige, réduit le frottement. Surtout, la perche est accrochée à un câble situé au-dessus de la piste : elle ne peut pas être parallèle à la pente.

  > **6. Démarche.** On fait le bilan sans $\vec{T}$ ; perpendiculairement, les forces se compensent toujours (pas de mouvement dans cette direction) ; le long de la pente, il reste le poids et le frottement.

  Sans la perche, il reste, le long de la pente, $-m\,g\,\sin\alpha - f$, vers le bas : les forces ne se compensent plus. $\sum\vec{F}$ est dirigée vers le bas de la pente, donc $\Delta\vec{v}$ aussi : la skieuse ralentit. Avec $\sum\vec{F} \approx m\,\dfrac{\Delta\vec{v}}{\Delta t}$ :

  $$
  \frac{\Delta v}{\Delta t} = \frac{m\,g\,\sin\alpha + f}{m} = \frac{268 + 30}{80} \approx 3,7\ \text{m·s}^{-2}.
  $$

  > **7. Démarche.** La vitesse diminue de $3,7$ m·s⁻¹ chaque seconde ; puis on applique la formule donnée.

  Durée : $\dfrac{2,5}{3,73} \approx 0,67$ s ; distance : $\dfrac{2,5^2}{2 \times 3,73} \approx 0,84$ m. Ensuite, la skieuse repart vers le bas : le poids l’entraîne, le frottement change de sens (il s’oppose toujours au mouvement), et elle descend en accélérant, mais moins vite ($\dfrac{268 - 30}{80} \approx 3,0$ m·s⁻²).

  **À retenir.** Pour un objet en mouvement rectiligne uniforme, la somme des forces est nulle ; en décomposant chaque force selon deux axes bien choisis (parallèle et perpendiculaire à la pente), on obtient deux équations qui donnent deux forces inconnues. Si l’équilibre est rompu, $\Delta\vec{v}$ prend le sens de la somme des forces.
---
