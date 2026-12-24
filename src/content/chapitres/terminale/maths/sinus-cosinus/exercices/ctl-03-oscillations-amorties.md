---
titre: Des oscillations qui s’amortissent
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - sinus-cosinus
  - limites-fonctions
  - logarithme
ordre: 3

enonce: |
  On modélise les oscillations amorties d’un système par la fonction $f$ définie sur $\interfo{0}{+\infty}$ par $f(t) = \mathrm{e}^{-t}\sin t$.

  1. Montrer que, pour tout $t \geq 0$, $-\mathrm{e}^{-t} \leq f(t) \leq \mathrm{e}^{-t}$. En déduire la limite de $f$ en $+\infty$.
  2. Résoudre l’équation $f(t) = 0$ sur $\interfo{0}{+\infty}$.
  3. Montrer que $f'(t) = \mathrm{e}^{-t}(\cos t - \sin t)$.
  4. Résoudre $\cos t = \sin t$ sur $\interff{0}{2\pi}$, puis étudier le signe de $\cos t - \sin t$ sur cet intervalle à l’aide du cercle trigonométrique. Dresser le tableau de variations de $f$ sur $\interff{0}{2\pi}$, avec les valeurs exactes.
  5. Montrer que, pour tout $t \geq 0$, $f(t + 2\pi) = \mathrm{e}^{-2\pi} f(t)$.
  6. On admet que les maximums locaux de $f$ sont atteints aux instants $t_k = \dfrac{\pi}{4} + 2k\pi$ ($k \in \N$). On note $M_k = f(t_k)$. Montrer que $(M_k)$ est une suite géométrique dont on donnera la raison et le premier terme.
  7. On considère que les oscillations sont imperceptibles quand l’amplitude des maximums est inférieure à $10^{-6}$. Déterminer le plus petit entier $k$ tel que $M_k < 10^{-6}$.

indices:
  - |
    Question 1 : multiplie l’encadrement $-1 \leq \sin t \leq 1$ par $\mathrm{e}^{-t} > 0$, puis utilise le théorème des gendarmes. Question 3 : c’est un produit.
  - |
    Question 4 : sur le cercle, $\cos t > \sin t$ signifie que l’abscisse du point est plus grande que son ordonnée, c’est-à-dire que le point est sous la droite $y = x$. Les solutions de $\cos t = \sin t$ sur $\interff{0}{2\pi}$ sont $\dfrac{\pi}{4}$ et $\dfrac{5\pi}{4}$.
  - |
    Question 6 : utilise la question 5 avec $t = t_k$. Question 7 : résous $M_0\,\mathrm{e}^{-2k\pi} < 10^{-6}$ avec $\ln$.

correction: |
  > **1. Démarche.** $\sin t$ n’a pas de limite en $+\infty$, mais il est borné. On encadre $f(t)$ par deux fonctions qui tendent vers $0$, puis on applique le théorème des gendarmes.

  **Étape 1 : encadrement.** Pour tout $t \geq 0$, $-1 \leq \sin t \leq 1$. On multiplie par $\mathrm{e}^{-t} > 0$ :

  $$
  -\mathrm{e}^{-t} \leq f(t) \leq \mathrm{e}^{-t}.
  $$

  **Étape 2 : limite.** Quand $t$ tend vers $+\infty$, $\mathrm{e}^{-t}$ et $-\mathrm{e}^{-t}$ tendent vers $0$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{t \to +\infty} f(t) = 0$ : les oscillations s’amortissent.

  > **2. Démarche.** Un produit est nul si l’un des facteurs est nul ; l’exponentielle ne s’annule jamais.

  $\mathrm{e}^{-t} \neq 0$ pour tout $t$, donc :

  $$
  \begin{aligned}
  & f(t) = 0 \\
  \iff\ & \sin t = 0 \\
  \iff\ & t = k\pi, \qquad k \in \Z.
  \end{aligned}
  $$

  **Conclusion.** Sur $\interfo{0}{+\infty}$, les solutions sont les nombres $k\pi$ avec $k \in \N$.

  > **3. Démarche.** On dérive le produit $uv$ avec $u(t) = \mathrm{e}^{-t}$ et $v(t) = \sin t$, puis on factorise par $\mathrm{e}^{-t}$.

  Avec $u(t) = \mathrm{e}^{-t}$, $u'(t) = -\mathrm{e}^{-t}$, $v(t) = \sin t$ et $v'(t) = \cos t$ :

  $$
  \begin{aligned}
  f'(t) &= -\mathrm{e}^{-t}\sin t + \mathrm{e}^{-t}\cos t \\
  &= \mathrm{e}^{-t}(\cos t - \sin t).
  \end{aligned}
  $$

  > **4. Démarche.** Comme $\mathrm{e}^{-t} > 0$, $f'(t)$ a le signe de $\cos t - \sin t$. On compare abscisse et ordonnée du point du cercle : la droite $y = x$ coupe le cercle aux points d’angles $\dfrac{\pi}{4}$ et $\dfrac{5\pi}{4}$.

  **Étape 1 : équation $\cos t = \sin t$.** On cherche les points du cercle dont l’abscisse et l’ordonnée sont égales : ce sont ceux de la droite d’équation $y = x$. Sur $\interff{0}{2\pi}$, les solutions sont $\dfrac{\pi}{4}$ et $\dfrac{5\pi}{4}$.

  **Étape 2 : signe de $\cos t - \sin t$.**

  - Le point est sous la droite, donc $\cos t > \sin t$, si $t \in \interfo{0}{\frac{\pi}{4}}$ ou $t \in \interof{\frac{5\pi}{4}}{2\pi}$.
  - Le point est au-dessus de la droite, donc $\cos t < \sin t$, si $t \in \interoo{\frac{\pi}{4}}{\frac{5\pi}{4}}$.

  Comme $\mathrm{e}^{-t} > 0$, $f'(t)$ a le même signe.

  **Étape 3 : valeurs.** $f(0) = f(2\pi) = 0$, et :

  $$
  \begin{aligned}
  f\left(\frac{\pi}{4}\right) &= \frac{\sqrt{2}}{2}\mathrm{e}^{-\frac{\pi}{4}} \approx 0{,}322 \\
  f\left(\frac{5\pi}{4}\right) &= -\frac{\sqrt{2}}{2}\mathrm{e}^{-\frac{5\pi}{4}} \approx -0{,}014
  \end{aligned}
  $$

  **Conclusion.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  t & 0 & & \frac{\pi}{4} & & \frac{5\pi}{4} & & 2\pi \\
  \hline
  f'(t) & & + & 0 & - & 0 & + & \\
  \hline
   & & & \frac{\sqrt{2}}{2}\mathrm{e}^{-\frac{\pi}{4}} & & & & 0 \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & 0 & & & & -\frac{\sqrt{2}}{2}\mathrm{e}^{-\frac{5\pi}{4}} & & \\[4pt]
  \hline
  \end{array}
  $$

  > **5. Démarche.** On utilise la périodicité du sinus et la relation $\mathrm{e}^{a + b} = \mathrm{e}^a\,\mathrm{e}^b$.

  Le sinus est périodique de période $2\pi$, et $\mathrm{e}^{-t - 2\pi} = \mathrm{e}^{-t} \times \mathrm{e}^{-2\pi}$ :

  $$
  \begin{aligned}
  f(t + 2\pi) &= \mathrm{e}^{-(t + 2\pi)}\sin(t + 2\pi) \\
  &= \mathrm{e}^{-2\pi} \times \mathrm{e}^{-t}\sin t \\
  &= \mathrm{e}^{-2\pi}f(t).
  \end{aligned}
  $$

  *Interprétation :* à chaque période, l’amplitude est multipliée par $\mathrm{e}^{-2\pi} \approx 0{,}0019$.

  > **6. Démarche.** Passer de $t_k$ à $t_{k+1}$, c’est ajouter $2\pi$ : la question 5 donne directement la relation entre $M_{k+1}$ et $M_k$.

  **Étape 1 : passage de $t_k$ à $t_{k+1}$.** $t_{k+1} = \dfrac{\pi}{4} + 2(k + 1)\pi = t_k + 2\pi$.

  **Étape 2 : relation de récurrence.** D’après la question 5 :

  $$
  \begin{aligned}
  M_{k+1} &= f(t_k + 2\pi) \\
  &= \mathrm{e}^{-2\pi}f(t_k) \\
  &= \mathrm{e}^{-2\pi}M_k.
  \end{aligned}
  $$

  **Conclusion.** $(M_k)$ est une suite géométrique de raison $\mathrm{e}^{-2\pi} \approx 0{,}0019$ et de premier terme $M_0 = f\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}\mathrm{e}^{-\frac{\pi}{4}}$.

  > **7. Démarche.** On écrit $M_k = M_0\,\mathrm{e}^{-2k\pi}$, on isole l’exponentielle, puis on applique $\ln$, qui est croissante. On divise ensuite par $-2\pi < 0$ en changeant le sens.

  **Étape 1 : expression de $M_k$.** $M_k = M_0 \times \left(\mathrm{e}^{-2\pi}\right)^k = M_0\,\mathrm{e}^{-2k\pi}$.

  **Étape 2 : inéquation.** $M_0 > 0$ et $\ln$ est strictement croissante :

  $$
  \begin{aligned}
  & M_0\,\mathrm{e}^{-2k\pi} < 10^{-6} \\
  \iff\ & \ln M_0 - 2k\pi < \ln\left(10^{-6}\right) \\
  \iff\ & -2k\pi < \ln\left(10^{-6}\right) - \ln M_0 \\
  \iff\ & k > \frac{\ln M_0 - \ln\left(10^{-6}\right)}{2\pi}.
  \end{aligned}
  $$

  On a divisé par $-2\pi < 0$ : le sens change.

  **Étape 3 : valeur approchée.** $\ln M_0 = \ln\dfrac{\sqrt{2}}{2} - \dfrac{\pi}{4} \approx -1{,}132$ et $\ln\left(10^{-6}\right) \approx -13{,}816$, donc :

  $$
  k > \frac{-1{,}132 + 13{,}816}{2\pi} \approx 2{,}02.
  $$

  **Conclusion.** Le plus petit entier est $k = 3$ : à partir du quatrième maximum (vers $t \approx 19{,}6$), les oscillations sont imperceptibles.

  **À retenir.** Une fonction de la forme $\mathrm{e}^{-t}\sin t$ oscille entre les courbes de $\mathrm{e}^{-t}$ et de $-\mathrm{e}^{-t}$, et tend vers $0$ par le théorème des gendarmes. Ses maximums successifs forment une suite géométrique ; un seuil sur une suite géométrique se calcule avec $\ln$.
---
