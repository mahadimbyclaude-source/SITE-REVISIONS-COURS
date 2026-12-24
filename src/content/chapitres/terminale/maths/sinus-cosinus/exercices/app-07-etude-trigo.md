---
titre: Étude d’une fonction trigonométrique
type: application
notion: Étude de fonctions
difficulte: Moyen
ordre: 7

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = 2\sin x + \sin(2x)$. On admet que, pour tout réel $x$, $\cos(2x) = 2\cos^2 x - 1$.

  1. Montrer que $f$ est périodique de période $2\pi$ et impaire. Justifier qu’il suffit de l’étudier sur $\interff{0}{\pi}$.
  2. Montrer que, pour tout réel $x$, $f'(x) = 2(2\cos x - 1)(\cos x + 1)$.
  3. Dresser le tableau de variations de $f$ sur $\interff{0}{\pi}$.
  4. Quel est le maximum de $f$ sur $\R$ ? Pour quelles valeurs de $x$ est-il atteint ?

indices:
  - |
    Pour la parité, utilise $\sin(-x) = -\sin x$. La dérivée de $\sin(2x)$ est $2\cos(2x)$ ; remplace ensuite $\cos(2x)$ par $2\cos^2 x - 1$.
  - |
    Développe $(2\cos x - 1)(\cos x + 1)$ pour vérifier la factorisation. Sur $\interff{0}{\pi}$, $\cos x + 1 \geq 0$ et $2\cos x - 1 > 0 \iff x < \dfrac{\pi}{3}$.

correction: |
  > **1. Démarche.** On vérifie $f(x + 2\pi) = f(x)$ et $f(-x) = -f(x)$. La période permet de se limiter à $\interff{-\pi}{\pi}$, puis l’imparité à $\interff{0}{\pi}$.

  **Étape 1 : période.** Pour tout réel $x$ :

  $$
  \begin{aligned}
  f(x + 2\pi) &= 2\sin(x + 2\pi) + \sin(2x + 4\pi) \\
  &= 2\sin x + \sin(2x) \\
  &= f(x).
  \end{aligned}
  $$

  $f$ est périodique de période $2\pi$.

  **Étape 2 : parité.** Le sinus est impair :

  $$
  \begin{aligned}
  f(-x) &= 2\sin(-x) + \sin(-2x) \\
  &= -2\sin x - \sin(2x) \\
  &= -f(x).
  \end{aligned}
  $$

  $f$ est impaire.

  **Conclusion.** La période permet de se limiter à $\interff{-\pi}{\pi}$. L’imparité permet de se limiter à $\interff{0}{\pi}$ : la courbe sur $\interff{-\pi}{0}$ s’obtient par symétrie par rapport à l’origine.

  > **2. Démarche.** On dérive, puis on remplace $\cos(2x)$ par la formule admise pour n’avoir plus que $\cos x$ : on obtient un trinôme en $\cos x$, que l’on factorise.

  **Étape 1 : dérivée.** La dérivée de $\sin(2x)$ est $2\cos(2x)$. On remplace ensuite $\cos(2x)$ par $2\cos^2 x - 1$ :

  $$
  \begin{aligned}
  f'(x) &= 2\cos x + 2\cos(2x) \\
  &= 2\cos x + 2\left(2\cos^2 x - 1\right) \\
  &= 2\left(2\cos^2 x + \cos x - 1\right).
  \end{aligned}
  $$

  **Étape 2 : développement de l’expression donnée.**

  $$
  \begin{aligned}
  &\ (2\cos x - 1)(\cos x + 1) \\
  =&\ 2\cos^2 x + 2\cos x - \cos x - 1 \\
  =&\ 2\cos^2 x + \cos x - 1.
  \end{aligned}
  $$

  **Conclusion.** Pour tout réel $x$, $f'(x) = 2(2\cos x - 1)(\cos x + 1)$.

  > **3. Démarche.** On étudie le signe de chaque facteur sur $\interff{0}{\pi}$, puis on calcule les valeurs exactes de $f$ aux points remarquables.

  **Étape 1 : signe de chaque facteur sur $\interff{0}{\pi}$.**

  - $\cos x \geq -1$, donc $\cos x + 1 \geq 0$, avec égalité seulement en $\pi$.
  - $\cos$ est strictement décroissante sur $\interff{0}{\pi}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ : $2\cos x - 1 > 0$ sur $\interfo{0}{\frac{\pi}{3}}$ et $2\cos x - 1 < 0$ sur $\interof{\frac{\pi}{3}}{\pi}$.

  $f'(x)$ a donc le signe de $2\cos x - 1$.

  **Étape 2 : valeurs.** $f(0) = 0$, $f(\pi) = 0$ et :

  $$
  \begin{aligned}
  f\left(\frac{\pi}{3}\right) &= 2\sin\frac{\pi}{3} + \sin\frac{2\pi}{3} \\
  &= 2 \times \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} \\
  &= \frac{3\sqrt{3}}{2}.
  \end{aligned}
  $$

  **Conclusion.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \frac{\pi}{3} & & \pi \\
  \hline
  f'(x) & & + & 0 & - & 0 \\
  \hline
   & & & \frac{3\sqrt{3}}{2} & & \\
  f & & \nearrow & & \searrow & \\
   & 0 & & & & 0 \\
  \hline
  \end{array}
  $$

  > **4. Démarche.** Sur $\interff{0}{\pi}$, le maximum se lit dans le tableau. Sur $\interff{-\pi}{0}$, $f$ prend des valeurs négatives ou nulles (par imparité). On conclut avec la périodicité.

  **Étape 1 : sur $\interff{0}{\pi}$.** D’après le tableau, le maximum est $\dfrac{3\sqrt{3}}{2}$, atteint en $\dfrac{\pi}{3}$, et $f(x) \geq 0$.

  **Étape 2 : sur $\interff{-\pi}{0}$.** $f$ est impaire, donc $f(x) = -f(-x) \leq 0$ : le maximum n’est pas atteint sur cet intervalle.

  **Étape 3 : sur $\R$.** $f$ est périodique de période $2\pi$ : elle reprend les mêmes valeurs sur chaque période.

  **Conclusion.** Le maximum de $f$ sur $\R$ est $\dfrac{3\sqrt{3}}{2} \approx 2{,}6$, atteint pour $x = \dfrac{\pi}{3} + 2k\pi$, avec $k \in \Z$.

  **À retenir.** Pour étudier une fonction trigonométrique, on réduit l’intervalle avec la période et la parité, puis on factorise la dérivée. Une dérivée qui ne contient que $\cos x$ (ou que $\sin x$) se traite comme un trinôme en $\cos x$.
---
