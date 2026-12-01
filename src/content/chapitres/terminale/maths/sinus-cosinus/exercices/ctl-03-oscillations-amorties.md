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

  Pour $t \geq 0$, $-1 \leq \sin t \leq 1$. En multipliant par $\mathrm{e}^{-t} > 0$ : $-\mathrm{e}^{-t} \leq f(t) \leq \mathrm{e}^{-t}$.

  Comme $\lim\limits_{t \to +\infty} \mathrm{e}^{-t} = 0$, le théorème des gendarmes donne $\lim\limits_{t \to +\infty} f(t) = 0$ : les oscillations s’amortissent.

  > **2. Démarche.** Un produit est nul si l’un des facteurs est nul ; l’exponentielle ne s’annule jamais.

  $f(t) = 0 \iff \sin t = 0 \iff t = k\pi$ avec $k \in \N$ (car $t \geq 0$).

  > **3. Démarche.** On dérive le produit $uv$ avec $u(t) = \mathrm{e}^{-t}$ et $v(t) = \sin t$, puis on factorise par $\mathrm{e}^{-t}$.

  $$
  f'(t) = -\mathrm{e}^{-t}\sin t + \mathrm{e}^{-t}\cos t = \mathrm{e}^{-t}(\cos t - \sin t).
  $$

  > **4. Démarche.** Comme $\mathrm{e}^{-t} > 0$, $f'(t)$ a le signe de $\cos t - \sin t$. On compare abscisse et ordonnée du point du cercle : la droite $y = x$ coupe le cercle aux points d’angles $\dfrac{\pi}{4}$ et $\dfrac{5\pi}{4}$.

  Sur $\interff{0}{2\pi}$, $\cos t = \sin t$ pour $t = \dfrac{\pi}{4}$ et $t = \dfrac{5\pi}{4}$ (points où abscisse et ordonnée sont égales). Le point du cercle est sous la droite $y = x$, donc $\cos t > \sin t$, pour $t \in \interfo{0}{\frac{\pi}{4}}$ et $t \in \interof{\frac{5\pi}{4}}{2\pi}$ ; il est au-dessus, donc $\cos t < \sin t$, pour $t \in \interoo{\frac{\pi}{4}}{\frac{5\pi}{4}}$.

  Valeurs : $f(0) = f(2\pi) = 0$, $f\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}\mathrm{e}^{-\frac{\pi}{4}} \approx 0,322$ et $f\left(\dfrac{5\pi}{4}\right) = -\dfrac{\sqrt{2}}{2}\mathrm{e}^{-\frac{5\pi}{4}} \approx -0,014$.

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

  $f(t + 2\pi) = \mathrm{e}^{-t - 2\pi}\sin(t + 2\pi) = \mathrm{e}^{-2\pi}\,\mathrm{e}^{-t}\sin t = \mathrm{e}^{-2\pi} f(t)$.

  > **6. Démarche.** Passer de $t_k$ à $t_{k+1}$, c’est ajouter $2\pi$ : la question 5 donne directement la relation entre $M_{k+1}$ et $M_k$.

  $t_{k+1} = t_k + 2\pi$, donc $M_{k+1} = f(t_k + 2\pi) = \mathrm{e}^{-2\pi} f(t_k) = \mathrm{e}^{-2\pi} M_k$. La suite $(M_k)$ est géométrique de raison $\mathrm{e}^{-2\pi} \approx 0,0019$ et de premier terme $M_0 = f\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}\mathrm{e}^{-\frac{\pi}{4}}$.

  > **7. Démarche.** On écrit $M_k = M_0\,\mathrm{e}^{-2k\pi}$, on isole l’exponentielle, puis on applique $\ln$, qui est croissante. On divise ensuite par $-2\pi < 0$ en changeant le sens.

  $$
  M_0\,\mathrm{e}^{-2k\pi} < 10^{-6} \iff -2k\pi < \ln\left(\frac{10^{-6}}{M_0}\right) \iff k > \frac{\ln M_0 - \ln\left(10^{-6}\right)}{2\pi}.
  $$

  Avec $\ln M_0 = \ln\dfrac{\sqrt{2}}{2} - \dfrac{\pi}{4} \approx -1,132$ et $\ln\left(10^{-6}\right) \approx -13,816$, on obtient $k > \dfrac{12,684}{2\pi} \approx 2,02$. Le plus petit entier est $k = 3$ : à partir du quatrième maximum (vers $t \approx 19,6$), les oscillations sont imperceptibles.

  **À retenir.** Une fonction de la forme $\mathrm{e}^{-t}\sin t$ oscille entre les courbes de $\mathrm{e}^{-t}$ et de $-\mathrm{e}^{-t}$, et tend vers $0$ par le théorème des gendarmes. Ses maximums successifs forment une suite géométrique ; un seuil sur une suite géométrique se calcule avec $\ln$.
---
