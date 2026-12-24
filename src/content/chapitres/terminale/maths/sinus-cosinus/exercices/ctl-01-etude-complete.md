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

  **Étape 1 : période.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  f(x + 2\pi) &= 2\cos(x + 2\pi) - \cos(2x + 4\pi) \\
  &= 2\cos x - \cos(2x) \\
  &= f(x).
  \end{aligned}
  $$

  **Étape 2 : parité.** Le cosinus est pair : $f(-x) = 2\cos(-x) - \cos(-2x) = 2\cos x - \cos(2x) = f(x)$.

  **Conclusion.** $f$ est périodique de période $2\pi$ et paire : il suffit de l’étudier sur $\interff{0}{\pi}$. On complète par symétrie par rapport à l’axe des ordonnées, puis par translations.

  > **2. Démarche.** On dérive terme à terme ; la formule de $\sin(2x)$ permet de faire apparaître un facteur commun $2\sin x$.

  La dérivée de $\cos(2x)$ est $-2\sin(2x)$, et $\sin(2x) = 2\sin x\cos x$ :

  $$
  \begin{aligned}
  f'(x) &= -2\sin x + 2\sin(2x) \\
  &= -2\sin x + 4\sin x\cos x \\
  &= 2\sin x\,(2\cos x - 1).
  \end{aligned}
  $$

  > **3. Démarche.** On étudie le signe des deux facteurs sur $\interff{0}{\pi}$ : $\sin x$ est positif, et le signe de $2\cos x - 1$ se lit avec la décroissance de $\cos$. On calcule ensuite les valeurs exactes.

  **Étape 1 : signe des facteurs sur $\interff{0}{\pi}$.**

  - $\sin x \geq 0$, nul seulement en $0$ et en $\pi$.
  - $\cos$ est strictement décroissante et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ : $2\cos x - 1 > 0$ si $x < \dfrac{\pi}{3}$ et $2\cos x - 1 < 0$ si $x > \dfrac{\pi}{3}$.

  **Étape 2 : valeurs.**

  $$
  \begin{aligned}
  f(0) &= 2 \times 1 - 1 \\
  &= 1 \\
  f\left(\frac{\pi}{3}\right) &= 2 \times \frac{1}{2} - \cos\frac{2\pi}{3} \\
  &= 1 + \frac{1}{2} \\
  &= \frac{3}{2} \\
  f(\pi) &= 2 \times (-1) - \cos(2\pi) \\
  &= -3
  \end{aligned}
  $$

  **Conclusion.**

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

  $$
  \begin{aligned}
  f(x) &= 2\cos x - \cos(2x) \\
  &= 2\cos x - \left(2\cos^2 x - 1\right) \\
  &= -2\cos^2 x + 2\cos x + 1.
  \end{aligned}
  $$

  > **5. Démarche.** L’équation $f(x) = 0$ est un trinôme en $\cos x$. On le résout en posant $X = \cos x$, on garde la racine comprise entre $-1$ et $1$, puis on utilise la stricte décroissance de $\cos$ sur $\interff{0}{\pi}$ pour compter les solutions.

  **Étape 1 : équation du second degré.** On multiplie par $-1$ : $2X^2 - 2X - 1 = 0$. Son discriminant est $\Delta = (-2)^2 - 4 \times 2 \times (-1) = 12$, et $\sqrt{12} = 2\sqrt{3}$ :

  $$
  \begin{aligned}
  X_1 &= \frac{2 - 2\sqrt{3}}{4} = \frac{1 - \sqrt{3}}{2} \approx -0{,}366 \\
  X_2 &= \frac{2 + 2\sqrt{3}}{4} = \frac{1 + \sqrt{3}}{2} \approx 1{,}366
  \end{aligned}
  $$

  **Étape 2 : retour à $x$.** D’après la question 4, avec $X = \cos x$, $f(x) = 0 \iff \cos x = X_1 \ \text{ou}\ \cos x = X_2$. Comme $\cos x \leq 1$, l’équation $\cos x = X_2$ n’a pas de solution.

  **Étape 3 : existence et unicité de $\alpha$.** $\cos$ est continue et strictement décroissante sur $\interff{0}{\pi}$, de $1$ à $-1$, et $-1 < X_1 < 1$. D’après le corollaire du théorème des valeurs intermédiaires, l’équation $\cos x = X_1$ a une unique solution $\alpha$ dans $\interff{0}{\pi}$.

  **Étape 4 : encadrement.** À la calculatrice (en radians), $\cos(1{,}94) \approx -0{,}361 > X_1$ et $\cos(1{,}95) \approx -0{,}370 < X_1$. $\cos$ est décroissante, donc $1{,}94 < \alpha < 1{,}95$.

  **Conclusion.** L’équation $f(x) = 0$ a une unique solution $\alpha$ dans $\interff{0}{\pi}$, avec $\cos\alpha = \dfrac{1 - \sqrt{3}}{2}$ et $1{,}94 < \alpha < 1{,}95$.

  > **6. Démarche.** Sur $\interff{0}{\pi}$, le signe se lit sur le tableau et grâce à $\alpha$. Sur $\interff{-\pi}{0}$, on utilise la parité.

  **Étape 1 : sur $\interff{0}{\pi}$.** $f \geq 1$ sur $\interff{0}{\frac{\pi}{3}}$. Puis $f$ est strictement décroissante sur $\interff{\frac{\pi}{3}}{\pi}$ et s’annule en $\alpha$. Donc $f(x) > 0$ sur $\interfo{0}{\alpha}$ et $f(x) < 0$ sur $\interof{\alpha}{\pi}$.

  **Étape 2 : sur $\interff{-\pi}{0}$.** $f$ est paire : $f(x)$ a le même signe que $f(-x)$.

  **Conclusion.** Sur $\interff{-\pi}{\pi}$ :

  - $f(x) > 0$ sur $\interoo{-\alpha}{\alpha}$ ;
  - $f(x) = 0$ pour $x = -\alpha$ et $x = \alpha$ ;
  - $f(x) < 0$ sur $\interfo{-\pi}{-\alpha}$ et sur $\interof{\alpha}{\pi}$.

  > **7. Démarche.** Les extremums sur $\interff{0}{\pi}$ se lisent dans le tableau ; par parité et périodicité, ce sont aussi ceux de $f$ sur $\R$.

  **Étape 1 : sur $\interff{0}{\pi}$.** D’après le tableau, le maximum est $\dfrac{3}{2}$ (en $\dfrac{\pi}{3}$) et le minimum est $-3$ (en $\pi$).

  **Étape 2 : sur $\R$.** $f$ est paire et périodique : elle prend les mêmes valeurs partout ailleurs.

  **Conclusion.** Le maximum de $f$ sur $\R$ est $\dfrac{3}{2}$, atteint en $\dfrac{\pi}{3} + 2k\pi$ et en $-\dfrac{\pi}{3} + 2k\pi$. Son minimum est $-3$, atteint en $\pi + 2k\pi$ (avec $k \in \Z$).

  **À retenir.** Une fonction trigonométrique s’étudie sur un intervalle réduit grâce à la période et à la parité. Quand une expression ne contient que $\cos x$, on la traite comme un trinôme en $X = \cos x$, en rejetant les racines hors de $\interff{-1}{1}$.
---
