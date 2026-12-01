---
titre: Étude complète d’une fonction trigonométrique
type: controle
difficulte: Moyen
duree_estimee: 45
chapitres_mobilises:
  - sinus-cosinus
  - Second degré (Première)
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = 2\cos x - \cos(2x)$. On admet que, pour tout réel $x$ :

  $$
  \cos(2x) = 2\cos^2 x - 1 \qquad\text{et}\qquad \sin(2x) = 2\sin x\cos x.
  $$

  1. Montrer que $f$ est périodique de période $2\pi$ et paire. Sur quel intervalle suffit-il de l’étudier ?
  2. Montrer que $f'(x) = 2\sin x\,(2\cos x - 1)$.
  3. Dresser le tableau de variations de $f$ sur $\interff{0}{\pi}$, avec les valeurs exactes.
  4. Montrer que, pour tout réel $x$, $f(x) = -2\cos^2 x + 2\cos x + 1$.
  5. Résoudre l’équation $-2X^2 + 2X + 1 = 0$. En déduire que l’équation $f(x) = 0$ a une unique solution $\alpha$ dans $\interff{0}{\pi}$, que $\cos\alpha = \dfrac{1 - \sqrt{3}}{2}$, et donner un encadrement de $\alpha$ d’amplitude $10^{-2}$.
  6. En déduire le signe de $f(x)$ sur $\interff{-\pi}{\pi}$.
  7. Déterminer le maximum et le minimum de $f$ sur $\R$.

indices:
  - |
    La dérivée de $\cos(2x)$ est $-2\sin(2x)$. Remplace ensuite $\sin(2x)$ par $2\sin x\cos x$ et factorise par $2\sin x$.
  - |
    Sur $\interff{0}{\pi}$ : $\sin x \geq 0$, et $2\cos x - 1 > 0 \iff x < \dfrac{\pi}{3}$ (décroissance de $\cos$). Pour la question 5, pose $X = \cos x$ et garde seulement les racines comprises entre $-1$ et $1$.
  - |
    Pour la question 5, la fonction $\cos$ est continue et strictement décroissante de $1$ à $-1$ sur $\interff{0}{\pi}$ : elle prend une seule fois chaque valeur de $\interff{-1}{1}$.

correction: |
  > **1. Démarche.** On vérifie la période et la parité avec les propriétés de $\cos$. La période réduit l’étude à $\interff{-\pi}{\pi}$, la parité à $\interff{0}{\pi}$.

  $f(x + 2\pi) = 2\cos(x + 2\pi) - \cos(2x + 4\pi) = 2\cos x - \cos(2x) = f(x)$, et $f(-x) = 2\cos(-x) - \cos(-2x) = f(x)$. La fonction $f$ est $2\pi$-périodique et paire : il suffit de l’étudier sur $\interff{0}{\pi}$, puis de compléter par symétrie par rapport à l’axe des ordonnées et par translations.

  > **2. Démarche.** On dérive terme à terme ; la formule de $\sin(2x)$ permet de faire apparaître un facteur commun $2\sin x$.

  $$
  f'(x) = -2\sin x + 2\sin(2x) = -2\sin x + 4\sin x\cos x = 2\sin x\,(2\cos x - 1).
  $$

  > **3. Démarche.** On étudie le signe des deux facteurs sur $\interff{0}{\pi}$ : $\sin x$ est positif, et le signe de $2\cos x - 1$ se lit avec la décroissance de $\cos$. On calcule ensuite les valeurs exactes.

  Sur $\interff{0}{\pi}$, $\sin x \geq 0$ (nul en $0$ et $\pi$). Comme $\cos$ est strictement décroissante sur $\interff{0}{\pi}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, on a $2\cos x - 1 > 0$ pour $x < \dfrac{\pi}{3}$ et $< 0$ pour $x > \dfrac{\pi}{3}$.

  Valeurs : $f(0) = 2 - 1 = 1$, $f\left(\dfrac{\pi}{3}\right) = 2 \times \dfrac{1}{2} - \cos\dfrac{2\pi}{3} = 1 + \dfrac{1}{2} = \dfrac{3}{2}$, $f(\pi) = -2 - \cos(2\pi) = -3$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \frac{\pi}{3} & & \pi \\
  \hline
  f'(x) & 0 & + & 0 & - & 0 \\
  \hline
   & & & \frac{3}{2} & & \\
  f & & \nearrow & & \searrow & \\
   & 1 & & & & -3 \\
  \hline
  \end{array}
  $$

  > **4. Démarche.** On remplace $\cos(2x)$ par la formule admise pour n’avoir plus que $\cos x$.

  $f(x) = 2\cos x - \left(2\cos^2 x - 1\right) = -2\cos^2 x + 2\cos x + 1$.

  > **5. Démarche.** L’équation $f(x) = 0$ est un trinôme en $\cos x$. On le résout en posant $X = \cos x$, on garde la racine comprise entre $-1$ et $1$, puis on utilise la stricte décroissance de $\cos$ sur $\interff{0}{\pi}$ pour compter les solutions.

  $-2X^2 + 2X + 1 = 0 \iff 2X^2 - 2X - 1 = 0$. Le discriminant vaut $\Delta = 4 + 8 = 12$, d’où :

  $$
  X_1 = \frac{2 - 2\sqrt{3}}{4} = \frac{1 - \sqrt{3}}{2} \approx -0,366
  \qquad\text{et}\qquad
  X_2 = \frac{1 + \sqrt{3}}{2} \approx 1,366.
  $$

  Comme $\cos x \leq 1$, l’équation $\cos x = X_2$ n’a pas de solution. Il reste $\cos x = \dfrac{1 - \sqrt{3}}{2}$, avec $-1 < \dfrac{1 - \sqrt{3}}{2} < 1$. Sur $\interff{0}{\pi}$, $\cos$ est continue et strictement décroissante de $1$ à $-1$ : d’après le corollaire du théorème des valeurs intermédiaires, cette équation a une unique solution $\alpha$. Comme $\cos\alpha < 0$, on a $\alpha \in \interoo{\frac{\pi}{2}}{\pi}$.

  À la calculatrice, $\cos(1,94) \approx -0,361 > \cos\alpha$ et $\cos(1,95) \approx -0,370 < \cos\alpha$, donc $1,94 < \alpha < 1,95$. C’est cohérent avec le tableau : $f$ décroît de $\dfrac{3}{2}$ à $-3$ sur $\interff{\frac{\pi}{3}}{\pi}$.

  > **6. Démarche.** Sur $\interff{0}{\pi}$, le signe se lit sur le tableau et grâce à $\alpha$. Sur $\interff{-\pi}{0}$, on utilise la parité.

  Sur $\interff{0}{\pi}$ : $f(x) > 0$ sur $\interfo{0}{\alpha}$ (car $f \geq 1$ sur $\interff{0}{\frac{\pi}{3}}$, puis $f$ décroît jusqu’à s’annuler en $\alpha$) et $f(x) < 0$ sur $\interof{\alpha}{\pi}$. Par parité, sur $\interff{-\pi}{\pi}$ :

  - $f(x) > 0$ sur $\interoo{-\alpha}{\alpha}$ ;
  - $f(x) = 0$ pour $x = -\alpha$ et $x = \alpha$ ;
  - $f(x) < 0$ sur $\interfo{-\pi}{-\alpha}$ et sur $\interof{\alpha}{\pi}$.

  > **7. Démarche.** Les extremums sur $\interff{0}{\pi}$ se lisent dans le tableau ; par parité et périodicité, ce sont aussi ceux de $f$ sur $\R$.

  Le maximum de $f$ sur $\R$ vaut $\dfrac{3}{2}$, atteint en $\pm\dfrac{\pi}{3} + 2k\pi$. Le minimum vaut $-3$, atteint en $\pi + 2k\pi$ ($k \in \Z$).

  **À retenir.** Une fonction trigonométrique s’étudie sur un intervalle réduit grâce à la période et à la parité. Quand une expression ne contient que $\cos x$, on la traite comme un trinôme en $X = \cos x$, en rejetant les racines hors de $\interff{-1}{1}$.
---
