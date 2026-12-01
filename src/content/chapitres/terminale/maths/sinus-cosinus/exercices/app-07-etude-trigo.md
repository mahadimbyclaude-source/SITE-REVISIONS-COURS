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

  $f(x + 2\pi) = 2\sin(x + 2\pi) + \sin(2x + 4\pi) = 2\sin x + \sin(2x) = f(x)$ : $f$ est $2\pi$-périodique.

  $f(-x) = 2\sin(-x) + \sin(-2x) = -2\sin x - \sin(2x) = -f(x)$ : $f$ est impaire.

  Il suffit d’étudier $f$ sur $\interff{-\pi}{\pi}$ (une période), et même sur $\interff{0}{\pi}$ : la courbe sur $\interff{-\pi}{0}$ s’obtient par symétrie par rapport à l’origine.

  > **2. Démarche.** On dérive, puis on remplace $\cos(2x)$ par la formule admise pour n’avoir plus que $\cos x$ : on obtient un trinôme en $\cos x$, que l’on factorise.

  $$
  f'(x) = 2\cos x + 2\cos(2x) = 2\cos x + 2\left(2\cos^2 x - 1\right) = 2\left(2\cos^2 x + \cos x - 1\right).
  $$

  Or $(2\cos x - 1)(\cos x + 1) = 2\cos^2 x + 2\cos x - \cos x - 1 = 2\cos^2 x + \cos x - 1$. Donc $f'(x) = 2(2\cos x - 1)(\cos x + 1)$.

  > **3. Démarche.** On étudie le signe de chaque facteur sur $\interff{0}{\pi}$, puis on calcule les valeurs exactes de $f$ aux points remarquables.

  - $\cos x + 1 \geq 0$, avec égalité seulement en $\pi$.
  - $\cos$ est strictement décroissante sur $\interff{0}{\pi}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, donc $2\cos x - 1 > 0$ sur $\interfo{0}{\frac{\pi}{3}}$ et $< 0$ sur $\interof{\frac{\pi}{3}}{\pi}$.

  Valeurs : $f(0) = 0$, $f(\pi) = 0$ et $f\left(\dfrac{\pi}{3}\right) = 2 \times \dfrac{\sqrt{3}}{2} + \sin\dfrac{2\pi}{3} = \sqrt{3} + \dfrac{\sqrt{3}}{2} = \dfrac{3\sqrt{3}}{2}$.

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

  Sur $\interff{0}{\pi}$, le maximum vaut $\dfrac{3\sqrt{3}}{2} \approx 2,6$. Sur $\interff{-\pi}{0}$, $f(x) = -f(-x) \leq 0$. Le maximum de $f$ sur $\interff{-\pi}{\pi}$, donc sur $\R$ par périodicité, est $\dfrac{3\sqrt{3}}{2}$, atteint pour $x = \dfrac{\pi}{3} + 2k\pi$ avec $k \in \Z$.

  **À retenir.** Pour étudier une fonction trigonométrique, on réduit l’intervalle avec la période et la parité, puis on factorise la dérivée. Une dérivée qui ne contient que $\cos x$ (ou que $\sin x$) se traite comme un trinôme en $\cos x$.
---
