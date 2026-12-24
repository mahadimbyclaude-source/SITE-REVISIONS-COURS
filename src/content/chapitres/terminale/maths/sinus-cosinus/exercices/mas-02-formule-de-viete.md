---
titre: La formule de Viète, un produit infini qui donne π
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - sinus-cosinus
  - suites
  - limites-fonctions
ordre: 2
enonce: |
  En 1593, François Viète publie la première formule exacte pour $\pi$ :

  $$
  \begin{aligned}
  \frac{2}{\pi} = {} & \frac{\sqrt{2}}{2} \times \frac{\sqrt{2 + \sqrt{2}}}{2} \\
  & \times \frac{\sqrt{2 + \sqrt{2 + \sqrt{2}}}}{2} \times \cdots
  \end{aligned}
  $$

  On se propose de la démontrer. On donne, pour tout réel $a$ : $\sin(2a) = 2\sin a\cos a$ et $\cos(2a) = 2\cos^2 a - 1$. Pour tout réel $x$ et tout entier $n \geq 1$, on pose :

  $$
  \begin{aligned}
  P_n(x) = {} & \cos\left(\frac{x}{2}\right) \times \cos\left(\frac{x}{4}\right) \\
  & \times \cdots \times \cos\left(\frac{x}{2^n}\right).
  \end{aligned}
  $$

  **Partie A. Une formule pour le produit**

  1. Montrer par récurrence que, pour tout entier $n \geq 1$ et tout réel $x$ : $2^n \sin\left(\dfrac{x}{2^n}\right) P_n(x) = \sin x$.
  2. Soit $x \in \interof{0}{\pi}$. Justifier que $\sin\left(\dfrac{x}{2^n}\right) > 0$, et en déduire une expression de $P_n(x)$ sans produit.
  3. Montrer que, pour tout $x \in \interof{0}{\pi}$, $\lim\limits_{n \to +\infty} P_n(x) = \dfrac{\sin x}{x}$. En déduire la limite de $P_n\left(\dfrac{\pi}{2}\right)$.

  **Partie B. Des racines carrées imbriquées**

  Pour tout entier $n \geq 1$, on pose $c_n = \cos\left(\dfrac{\pi}{2^{n+1}}\right)$, de sorte que $P_n\left(\dfrac{\pi}{2}\right) = c_1 c_2 \cdots c_n$.

  4. Montrer que $c_1 = \dfrac{\sqrt{2}}{2}$ et que, pour tout $n \geq 1$, $c_{n+1} = \sqrt{\dfrac{1 + c_n}{2}}$.
  5. En déduire les expressions de $c_2$ et $c_3$ à l’aide de racines carrées, et démontrer la formule de Viète (le produit infini désignant la limite des produits $c_1 c_2 \cdots c_n$).

  **Partie C. La vitesse de convergence**

  6. Montrer que, pour tout réel $t \geq 0$ : $\cos t \geq 1 - \dfrac{t^2}{2}$, puis $t - \dfrac{t^3}{6} \leq \sin t \leq t$.
  7. Soit $n \geq 1$ et $t = \dfrac{\pi}{2^{n+1}}$. Montrer que $P_n\left(\dfrac{\pi}{2}\right) = \dfrac{2t}{\pi\sin t}$, puis que :

     $$
     0 \leq P_n\left(\frac{\pi}{2}\right) - \frac{2}{\pi} \leq \frac{2}{\pi} \times \frac{\frac{t^2}{6}}{1 - \frac{t^2}{6}}.
     $$

  8. Montrer que $1 - \dfrac{t^2}{6} \geq \dfrac{5}{6}$, puis que $0 \leq P_n\left(\dfrac{\pi}{2}\right) - \dfrac{2}{\pi} \leq \dfrac{2\pi}{5 \times 4^{n+1}}$. Pour quelle valeur de $n$ cette majoration garantit-elle une erreur inférieure à $10^{-6}$ ? En déduire une valeur approchée de $\pi$.
indices:
  - |
    Piste générale : la formule $\sin(2a) = 2\sin a\cos a$, lue à l’envers, fait « absorber » un cosinus : $2\sin\left(\dfrac{x}{2^{n+1}}\right)\cos\left(\dfrac{x}{2^{n+1}}\right) = \sin\left(\dfrac{x}{2^n}\right)$. Pour la limite, fais apparaître $\dfrac{\sin h}{h}$ avec $h = \dfrac{x}{2^n}$.
  - |
    Plus précis : en 4, applique $\cos(2a) = 2\cos^2 a - 1$ avec $a = \dfrac{\pi}{2^{n+2}}$, et vérifie que $c_{n+1} > 0$. En 6, étudie $t \mapsto \cos t - 1 + \dfrac{t^2}{2}$, puis $t \mapsto \sin t - t + \dfrac{t^3}{6}$. En 7, écris $2^n = \dfrac{\pi}{2t}$ et minore $\sin t$ par $t\left(1 - \dfrac{t^2}{6}\right)$.
correction: |
  > **1. Démarche.** On passe du rang $n$ au rang $n + 1$ en multipliant par le nouveau cosinus : la formule $\sin(2a) = 2\sin a\cos a$ transforme $2\sin\left(\dfrac{x}{2^{n+1}}\right)\cos\left(\dfrac{x}{2^{n+1}}\right)$ en $\sin\left(\dfrac{x}{2^n}\right)$.

  **Initialisation.** Pour $n = 1$ : $2\sin\left(\dfrac{x}{2}\right)P_1(x) = 2\sin\left(\dfrac{x}{2}\right)\cos\left(\dfrac{x}{2}\right) = \sin x$, d’après la formule avec $a = \dfrac{x}{2}$.

  **Hérédité.** Supposons la formule vraie au rang $n$. Comme $P_{n+1}(x) = P_n(x)\cos\left(\dfrac{x}{2^{n+1}}\right)$, et avec $a = \dfrac{x}{2^{n+1}}$ :

  $$
  \begin{aligned}
  & 2^{n+1}\sin\left(\frac{x}{2^{n+1}}\right)P_{n+1}(x) \\
  =\ & 2^n \times 2\sin\left(\frac{x}{2^{n+1}}\right)\cos\left(\frac{x}{2^{n+1}}\right) \times P_n(x) \\
  =\ & 2^n\sin\left(\frac{x}{2^n}\right)P_n(x) \\
  =\ & \sin x.
  \end{aligned}
  $$

  **Conclusion.** La formule est vraie pour tout $n \geq 1$.

  > **2. Démarche.** L’angle $\dfrac{x}{2^n}$ est dans $\interoo{0}{\pi}$, où le sinus est strictement positif : on peut diviser par $2^n\sin\left(\dfrac{x}{2^n}\right)$.

  Pour $x \in \interof{0}{\pi}$ et $n \geq 1$, $0 < \dfrac{x}{2^n} \leq \dfrac{\pi}{2} < \pi$, donc $\sin\left(\dfrac{x}{2^n}\right) > 0$. D’après la question 1 :

  $$
  P_n(x) = \frac{\sin x}{2^n\sin\left(\frac{x}{2^n}\right)}.
  $$

  > **3. Démarche.** On fait apparaître le taux d’accroissement $\dfrac{\sin h}{h}$, dont la limite en $0$ est $1$ d’après le cours.

  **Étape 1 : limite du dénominateur.** Posons $h_n = \dfrac{x}{2^n}$. Alors $2^n\sin\left(\dfrac{x}{2^n}\right) = x \times \dfrac{\sin h_n}{h_n}$. Comme $x > 0$ est fixé et $2^n \to +\infty$, $h_n$ tend vers $0$ ; or $\lim\limits_{h \to 0}\dfrac{\sin h}{h} = 1$, donc par composition $\dfrac{\sin h_n}{h_n}$ tend vers $1$. Le dénominateur tend vers $x \neq 0$, et :

  $$
  \lim_{n \to +\infty} P_n(x) = \frac{\sin x}{x}.
  $$

  **Étape 2 : cas où $x = \dfrac{\pi}{2}$.** Pour $x = \dfrac{\pi}{2}$ : $\lim\limits_{n \to +\infty} P_n\left(\dfrac{\pi}{2}\right) = \dfrac{\sin\frac{\pi}{2}}{\frac{\pi}{2}} = \dfrac{2}{\pi}$.

  > **4. Démarche.** La formule $\cos(2a) = 2\cos^2 a - 1$ relie le cosinus d’un angle à celui de sa moitié ; on isole le carré, puis on prend la racine en vérifiant le signe.

  $c_1 = \cos\left(\dfrac{\pi}{4}\right) = \dfrac{\sqrt{2}}{2}$. Avec $a = \dfrac{\pi}{2^{n+2}}$, on a $2a = \dfrac{\pi}{2^{n+1}}$, donc :

  $$
  \begin{aligned}
  c_n &= \cos(2a) \\
  &= 2\cos^2 a - 1 \\
  &= 2c_{n+1}^2 - 1,
  \end{aligned}
  $$

  soit :

  $$
  c_{n+1}^2 = \frac{1 + c_n}{2}.
  $$

  Comme $a \in \interoo{0}{\frac{\pi}{2}}$, $c_{n+1} = \cos a > 0$, donc $c_{n+1} = \sqrt{\dfrac{1 + c_n}{2}}$.

  > **5. Démarche.** On applique deux fois la relation de récurrence, en mettant chaque fois $\dfrac{1}{4}$ en facteur sous la racine pour faire sortir un $\dfrac{1}{2}$.

  **Étape 1 : calcul de $c_2$ et de $c_3$.**

  $$
  \begin{aligned}
  c_2 &= \sqrt{\frac{1 + \frac{\sqrt{2}}{2}}{2}} \\
  &= \sqrt{\frac{2 + \sqrt{2}}{4}} \\
  &= \frac{\sqrt{2 + \sqrt{2}}}{2},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  c_3 &= \sqrt{\frac{1 + \frac{\sqrt{2 + \sqrt{2}}}{2}}{2}} \\
  &= \frac{\sqrt{2 + \sqrt{2 + \sqrt{2}}}}{2}.
  \end{aligned}
  $$

  **Étape 2 : passer au produit, puis à la limite.** On continue de la même façon : $c_n$ s’écrit avec $n$ racines carrées imbriquées, divisées par $2$. Le produit $c_1 c_2 \cdots c_n$ est donc le produit des $n$ premiers facteurs de la formule de Viète. Comme c’est $P_n\left(\dfrac{\pi}{2}\right)$, la question 3 montre qu’il tend vers $\dfrac{2}{\pi}$ : c’est la formule de Viète.

  *Vérification à la calculatrice :* $c_1 \approx 0{,}7071$, $c_1 c_2 \approx 0{,}6533$, $c_1 c_2 c_3 \approx 0{,}6407$, et $\dfrac{2}{\pi} \approx 0{,}6366$.

  > **6. Démarche.** On procède par étapes : de $\sin t \leq t$ (cours) on déduit la minoration du cosinus, puis de celle-ci la minoration du sinus, en étudiant chaque fois une différence nulle en $0$.

  **Étape 1 : minoration du cosinus.** On pose $f(t) = \cos t - 1 + \dfrac{t^2}{2}$ sur $\interfo{0}{+\infty}$ :

  $$
  f'(t) = -\sin t + t \geq 0,
  $$

  car $\sin t \leq t$ pour $t \geq 0$ (inégalité du cours). Donc $f$ est croissante et $f(t) \geq f(0) = 0$, c’est-à-dire $\cos t \geq 1 - \dfrac{t^2}{2}$.

  **Étape 2 : minoration du sinus.** On pose $g(t) = \sin t - t + \dfrac{t^3}{6}$ sur $\interfo{0}{+\infty}$ :

  $$
  \begin{aligned}
  g'(t) &= \cos t - 1 + \frac{t^2}{2} \\
  &= f(t) \geq 0.
  \end{aligned}
  $$

  Donc $g$ est croissante et $g(t) \geq g(0) = 0$, c’est-à-dire $\sin t \geq t - \dfrac{t^3}{6}$.

  **Conclusion.** Pour tout $t \geq 0$, $t - \dfrac{t^3}{6} \leq \sin t \leq t$.

  > **7. Démarche.** On exprime $2^n$ à l’aide de $t$ dans la formule de la question 2, puis on encadre $\sin t$ avec la question 6 et on passe aux inverses.

  **Étape 1 : exprimer $P_n\left(\dfrac{\pi}{2}\right)$ avec $t$.** D’après la question 2 avec $x = \dfrac{\pi}{2}$ : $P_n\left(\dfrac{\pi}{2}\right) = \dfrac{1}{2^n\sin t}$. Comme $2^{n+1} = \dfrac{\pi}{t}$, on a $2^n = \dfrac{\pi}{2t}$, donc $P_n\left(\dfrac{\pi}{2}\right) = \dfrac{2t}{\pi\sin t}$.

  **Étape 2 : encadrer $\sin t$, puis son inverse.** On a $0 < t \leq \dfrac{\pi}{4} < 1$, donc $1 - \dfrac{t^2}{6} > 0$. La question 6 donne $0 < t\left(1 - \dfrac{t^2}{6}\right) \leq \sin t \leq t$. En passant aux inverses :

  $$
  \frac{2t}{\pi t} \leq \frac{2t}{\pi\sin t} \leq \frac{2t}{\pi t\left(1 - \frac{t^2}{6}\right)},
  $$

  c’est-à-dire

  $$
  \frac{2}{\pi} \leq P_n\left(\frac{\pi}{2}\right) \leq \frac{2}{\pi} \times \frac{1}{1 - \frac{t^2}{6}}.
  $$

  **Étape 3 : retrancher $\dfrac{2}{\pi}$.** En retranchant $\dfrac{2}{\pi}$, et comme $\dfrac{1}{1 - \frac{t^2}{6}} - 1 = \dfrac{\frac{t^2}{6}}{1 - \frac{t^2}{6}}$, on obtient l’encadrement voulu.

  > **8. Démarche.** On minore le dénominateur pour obtenir une majoration simple, puis on cherche le plus petit $n$ qui rend cette majoration inférieure à $10^{-6}$.

  **Étape 1 : simplifier la majoration.** Comme $0 < t < 1$, $\dfrac{t^2}{6} < \dfrac{1}{6}$, donc $1 - \dfrac{t^2}{6} > \dfrac{5}{6}$, et l’inverse de ce nombre est inférieur à $\dfrac{6}{5}$. Avec $t = \dfrac{\pi}{2^{n+1}}$, on a $t^2 = \dfrac{\pi^2}{4^{n+1}}$ :

  $$
  \begin{aligned}
  P_n\left(\frac{\pi}{2}\right) - \frac{2}{\pi} &\leq \frac{2}{\pi} \times \frac{t^2}{6} \times \frac{6}{5} \\
  &= \frac{2t^2}{5\pi} \\
  &= \frac{2}{5\pi} \times \frac{\pi^2}{4^{n+1}} \\
  &= \frac{2\pi}{5 \times 4^{n+1}}.
  \end{aligned}
  $$

  **Étape 2 : choisir $n$.** Ce majorant décroît quand $n$ augmente.

  - Pour $n = 9$ : $\dfrac{2\pi}{5 \times 4^{10}} \approx 1{,}2 \times 10^{-6}$, ce qui ne suffit pas.
  - Pour $n = 10$ : $\dfrac{2\pi}{5 \times 4^{11}} \approx 3{,}0 \times 10^{-7} < 10^{-6}$.

  La majoration garantit donc une erreur inférieure à $10^{-6}$ dès $n = 10$.

  **Étape 3 : valeur approchée de $\pi$.** À la calculatrice, $P_{10}\left(\dfrac{\pi}{2}\right) \approx 0{,}6366200$, donc

  $$
  \pi \approx \frac{2}{P_{10}\left(\frac{\pi}{2}\right)} \approx 3{,}141591.
  $$

  **Conclusion.** On obtient $3{,}141591$, alors que $\pi \approx 3{,}141593$. Chaque nouveau facteur divise l’erreur par environ $4$ : on gagne à peu près six décimales tous les dix facteurs.

  **À retenir.** Un produit de cosinus d’angles divisés par $2$ se simplifie grâce à $\sin(2a) = 2\sin a\cos a$, utilisée « à l’envers » : c’est un produit télescopique. La limite $\dfrac{\sin h}{h} \to 1$ donne la valeur exacte, et les encadrements $t - \dfrac{t^3}{6} \leq \sin t \leq t$ mesurent la vitesse de convergence.
---
