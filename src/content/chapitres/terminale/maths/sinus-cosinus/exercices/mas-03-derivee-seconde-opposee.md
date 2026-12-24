---
titre: Quand la dérivée seconde est l’opposée de la fonction
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - sinus-cosinus
  - derivation-convexite
  - Trigonométrie (Première)
ordre: 3
enonce: |
  Dans tout l’exercice, les fonctions considérées sont deux fois dérivables sur $\R$. On s’intéresse aux fonctions $f$ telles que $f''(x) = -f(x)$ pour tout réel $x$ ; on écrit simplement $f'' = -f$. Les fonctions $\cos$ et $\sin$ en sont des exemples. On n’utilise **pas** les formules d’addition : on va les retrouver.

  **Partie A. Toutes les solutions**

  1. Soit $g$ une fonction telle que $g'' = -g$, $g(0) = 0$ et $g'(0) = 0$. On pose $E(x) = g(x)^2 + g'(x)^2$. Montrer que $E$ est constante, puis que $g$ est la fonction nulle.
  2. Soit $f$ une fonction telle que $f'' = -f$. Montrer que, pour tout réel $x$ : $f(x) = f(0)\cos x + f'(0)\sin x$.
  3. Réciproquement, vérifier que, pour tous réels $A$ et $B$, la fonction $x \mapsto A\cos x + B\sin x$ vérifie $f'' = -f$.

  **Partie B. Les formules d’addition retrouvées**

  4. Soit $a$ un réel fixé, et $f$ la fonction définie sur $\R$ par $f(x) = \sin(x + a)$. Montrer que $f'' = -f$ et en déduire que, pour tout réel $x$ :

     $$
     \sin(x + a) = \sin a\cos x + \cos a\sin x.
     $$

  5. Montrer de même que $\cos(x + a) = \cos a\cos x - \sin a\sin x$ pour tous réels $x$ et $a$. En déduire des expressions de $\sin(2x)$ et de $\cos(2x)$.

  **Partie C. Les oscillations**

  Soit $\omega > 0$ un réel.

  6. Montrer qu’une fonction $f$ vérifie $f'' = -\omega^2 f$ si et seulement s’il existe des réels $A$ et $B$ tels que $f(x) = A\cos(\omega x) + B\sin(\omega x)$ pour tout réel $x$. Pour le sens direct, on pourra étudier $g : x \mapsto f\left(\dfrac{x}{\omega}\right)$.
  7. Soit $A$ et $B$ deux réels non tous les deux nuls, et $R = \sqrt{A^2 + B^2}$. Justifier qu’il existe un réel $\varphi$ tel que $\cos\varphi = \dfrac{A}{R}$ et $\sin\varphi = \dfrac{B}{R}$, puis que $A\cos(\omega x) + B\sin(\omega x) = R\cos(\omega x - \varphi)$ pour tout réel $x$.
  8. Une masse de $0{,}5$ kg, accrochée à un ressort de raideur $50$ N/m, oscille sans frottement. Sa position $x(t)$ (en mètres, $t$ en secondes) vérifie $x''(t) = -100\,x(t)$. À l’instant $t = 0$, on a $x(0) = 0{,}03$ et $x'(0) = 0{,}4$. Déterminer $x(t)$, puis l’amplitude et la période des oscillations, la vitesse maximale de la masse, et le premier instant $t > 0$ où elle passe par la position d’équilibre $x = 0$ (au millième de seconde).

  **Partie D. Deux conditions aux bords**

  9. Existe-t-il une fonction $f$ telle que $f'' = -f$, $f(0) = 0$ et $f\left(\dfrac{\pi}{2}\right) = 3$ ? Telle que $f'' = -f$, $f(0) = 0$ et $f(\pi) = 1$ ? Combien y a-t-il de fonctions telles que $f'' = -f$, $f(0) = 0$ et $f(\pi) = 0$ ?
indices:
  - |
    Piste générale : en 1, dérive $E$ et remplace $g''$ par $-g$. En 2, applique la question 1 à la différence $g = f - f(0)\cos - f'(0)\sin$, qui vérifie les mêmes hypothèses. Toute la suite consiste à reconnaître une fonction qui vérifie $f'' = -f$ et à calculer $f(0)$ et $f'(0)$.
  - |
    Plus précis : en 1, une somme de deux carrés est nulle seulement si les deux carrés le sont. En 5, prends $f(x) = \cos(x + a)$, puis $a = x$. En 6, $g''(x) = \dfrac{1}{\omega^2}f''\left(\dfrac{x}{\omega}\right)$. En 7, le point de coordonnées $\left(\dfrac{A}{R}\,;\,\dfrac{B}{R}\right)$ est sur le cercle trigonométrique, et $\cos(\omega x - \varphi)$ se développe avec la question 5.
correction: |
  > **1. Démarche.** $E$ ressemble à une énergie : on montre qu’elle se conserve en la dérivant. Elle est nulle en $0$, donc partout ; et une somme de carrés nulle force chaque carré à être nul.

  Avec la formule $(u^2)' = 2u'u$ :

  $$
  \begin{aligned}
  E'(x) &= 2g'(x)g(x) + 2g''(x)g'(x) \\
  &= 2g'(x)\big(g(x) + g''(x)\big) \\
  &= 0,
  \end{aligned}
  $$

  car $g'' = -g$. La dérivée de $E$ est nulle sur $\R$, donc $E$ est constante, égale à $E(0) = g(0)^2 + g'(0)^2 = 0$.

  Pour tout réel $x$, $g(x)^2 + g'(x)^2 = 0$ avec deux carrés positifs : donc $g(x)^2 = 0$, et $g(x) = 0$. La fonction $g$ est nulle.

  > **2. Démarche.** La fonction $f(0)\cos + f'(0)\sin$ vérifie la même équation et a les mêmes valeurs de $f$ et $f'$ en $0$ : la différence relève de la question 1.

  Soit $g(x) = f(x) - f(0)\cos x - f'(0)\sin x$. Alors $g'(x) = f'(x) + f(0)\sin x - f'(0)\cos x$ et :

  $$
  \begin{aligned}
  g''(x) &= f''(x) + f(0)\cos x + f'(0)\sin x \\
  &= -f(x) + f(0)\cos x + f'(0)\sin x \\
  &= -g(x).
  \end{aligned}
  $$

  De plus $g(0) = f(0) - f(0) = 0$ et $g'(0) = f'(0) - f'(0) = 0$. D’après la question 1, $g$ est nulle : $f(x) = f(0)\cos x + f'(0)\sin x$ pour tout réel $x$.

  > **3. Démarche.** On dérive deux fois.

  Si $f(x) = A\cos x + B\sin x$, alors $f'(x) = -A\sin x + B\cos x$ et $f''(x) = -A\cos x - B\sin x = -f(x)$.

  Conclusion de la partie A : les fonctions telles que $f'' = -f$ sont exactement les fonctions $x \mapsto A\cos x + B\sin x$, et une telle fonction est entièrement déterminée par $f(0)$ et $f'(0)$.

  > **4. Démarche.** On vérifie que $x \mapsto \sin(x + a)$ est solution, puis on applique la question 2 : il suffit de calculer $f(0)$ et $f'(0)$.

  Avec la dérivée de $\sin(u)$, où $u(x) = x + a$ : $f'(x) = \cos(x + a)$ et $f''(x) = -\sin(x + a) = -f(x)$. Comme $f(0) = \sin a$ et $f'(0) = \cos a$, la question 2 donne, pour tout réel $x$ :

  $$
  \sin(x + a) = \sin a\cos x + \cos a\sin x.
  $$

  > **5. Démarche.** Même méthode avec $x \mapsto \cos(x + a)$ ; puis on prend $a = x$.

  Soit $h(x) = \cos(x + a)$ : $h'(x) = -\sin(x + a)$ et $h''(x) = -\cos(x + a) = -h(x)$. Comme $h(0) = \cos a$ et $h'(0) = -\sin a$, la question 2 donne $\cos(x + a) = \cos a\cos x - \sin a\sin x$.

  Avec $a = x$ dans les deux formules : $\sin(2x) = 2\sin x\cos x$ et $\cos(2x) = \cos^2 x - \sin^2 x$.

  > **6. Démarche.** Le sens réciproque est un calcul de dérivées. Pour le sens direct, le changement de variable $g(x) = f\left(\dfrac{x}{\omega}\right)$ « ralentit » $f$ et ramène l’équation à $g'' = -g$.

  **Sens réciproque.** Si $f(x) = A\cos(\omega x) + B\sin(\omega x)$, alors $f'(x) = -A\omega\sin(\omega x) + B\omega\cos(\omega x)$ et $f''(x) = -A\omega^2\cos(\omega x) - B\omega^2\sin(\omega x) = -\omega^2 f(x)$.

  **Sens direct.** Supposons $f'' = -\omega^2 f$ et posons $g(x) = f\left(\dfrac{x}{\omega}\right)$. Avec la dérivée de $x \mapsto v(ax + b)$ :

  $$
  \begin{aligned}
  g'(x) &= \frac{1}{\omega}f'\left(\frac{x}{\omega}\right), \\
  g''(x) &= \frac{1}{\omega^2}f''\left(\frac{x}{\omega}\right) \\
  &= \frac{1}{\omega^2} \times \left(-\omega^2 f\left(\frac{x}{\omega}\right)\right) \\
  &= -g(x).
  \end{aligned}
  $$

  D’après la partie A, il existe des réels $A$ et $B$ tels que $g(x) = A\cos x + B\sin x$ pour tout $x$. Pour tout réel $y$, $f(y) = g(\omega y) = A\cos(\omega y) + B\sin(\omega y)$.

  > **7. Démarche.** Le point $\left(\dfrac{A}{R}\,;\,\dfrac{B}{R}\right)$ est sur le cercle trigonométrique, donc associé à un réel $\varphi$. Ensuite, on développe $\cos(\omega x - \varphi)$ avec la question 5.

  **Étape 1 : choisir $\varphi$.** On a $\left(\dfrac{A}{R}\right)^2 + \left(\dfrac{B}{R}\right)^2 = \dfrac{A^2 + B^2}{R^2} = 1$ : le point de coordonnées $\left(\dfrac{A}{R}\,;\,\dfrac{B}{R}\right)$ est sur le cercle trigonométrique. Tout point de ce cercle est associé à un réel $\varphi$, dont il a pour coordonnées $(\cos\varphi\,;\,\sin\varphi)$.

  **Étape 2 : développer.** D’après la question 5, avec $a = -\varphi$, et par parité de $\cos$ et imparité de $\sin$ :

  $$
  \begin{aligned}
  R\cos(\omega x - \varphi) &= R\big(\cos\varphi\cos(\omega x) + \sin\varphi\sin(\omega x)\big) \\
  &= A\cos(\omega x) + B\sin(\omega x).
  \end{aligned}
  $$

  > **8. Démarche.** On applique la question 6 avec $\omega = 10$, on trouve $A$ et $B$ avec les conditions initiales, puis on met $x(t)$ sous la forme de la question 7 pour lire l’amplitude et les instants où $x(t) = 0$.

  **Étape 1 : forme de la solution.** On a $\omega^2 = 100$, donc $\omega = 10$. D’après la question 6 :

  $$
  x(t) = A\cos(10t) + B\sin(10t),
  $$

  $$
  x'(t) = -10A\sin(10t) + 10B\cos(10t).
  $$

  **Étape 2 : conditions initiales.**

  $$
  \begin{aligned}
  & \begin{cases} x(0) = 0{,}03 \\ x'(0) = 0{,}4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} A = 0{,}03 \\ 10B = 0{,}4 \end{cases} \\[6pt]
  \iff\ & \begin{cases} A = 0{,}03 \\ B = 0{,}04 \end{cases}
  \end{aligned}
  $$

  Donc $x(t) = 0{,}03\cos(10t) + 0{,}04\sin(10t)$.

  **Étape 3 : amplitude.**

  $$
  \begin{aligned}
  R &= \sqrt{0{,}03^2 + 0{,}04^2} \\
  &= \sqrt{0{,}0025} \\
  &= 0{,}05.
  \end{aligned}
  $$

  La masse oscille entre $-5$ cm et $5$ cm. D’après la question 7, $x(t) = 0{,}05\cos(10t - \varphi)$, avec $\cos\varphi = \dfrac{0{,}03}{0{,}05} = 0{,}6$ et $\sin\varphi = \dfrac{0{,}04}{0{,}05} = 0{,}8$. On peut prendre $\varphi \in \interoo{0}{\frac{\pi}{2}}$, et la calculatrice donne $\varphi \approx 0{,}927$.

  **Étape 4 : période.** $T = \dfrac{2\pi}{10} = \dfrac{\pi}{5} \approx 0{,}628$ s.

  **Étape 5 : vitesse maximale.** On dérive la nouvelle expression : $x'(t) = -0{,}5\sin(10t - \varphi)$. Sa valeur absolue est au plus $0{,}5$, atteinte quand $\sin(10t - \varphi) = \pm 1$. La vitesse maximale est $0{,}5$ m/s.

  **Étape 6 : premier passage à l’équilibre.** Avec $k \in \Z$ :

  $$
  \begin{aligned}
  x(t) = 0 &\iff \cos(10t - \varphi) = 0 \\
  &\iff 10t - \varphi = \frac{\pi}{2} + k\pi \\
  &\iff t = \frac{\varphi + \frac{\pi}{2} + k\pi}{10}.
  \end{aligned}
  $$

  Pour $k = -1$, $\varphi - \dfrac{\pi}{2} < 0$ donne $t < 0$. Le premier instant positif correspond donc à $k = 0$ :

  $$
  t = \frac{\varphi + \frac{\pi}{2}}{10} \approx 0{,}250 \text{ s}.
  $$

  **Conclusion.** L’amplitude est $5$ cm, la période environ $0{,}628$ s, la vitesse maximale $0{,}5$ m/s, et la masse passe pour la première fois par sa position d’équilibre après environ $0{,}25$ s.

  > **9. Démarche.** D’après la partie A, $f(x) = A\cos x + B\sin x$. La condition $f(0) = 0$ donne $A = 0$ ; on regarde ensuite ce que la seconde condition impose à $B$.

  **Étape 1 : forme des solutions.** Si $f'' = -f$ et $f(0) = 0$, alors $f(x) = B\sin x$ pour un réel $B$.

  **Étape 2 : les trois conditions.**

  - $f\left(\dfrac{\pi}{2}\right) = B = 3$ : il existe une unique fonction, $x \mapsto 3\sin x$.
  - $f(\pi) = B\sin\pi = 0$ pour tout $B$ : la condition $f(\pi) = 1$ est impossible, il n’existe **aucune** fonction.
  - La condition $f(\pi) = 0$ est vérifiée pour tout $B$ : il y a une **infinité** de fonctions, les $x \mapsto B\sin x$.

  **Conclusion.** Alors que les conditions $f(0)$ et $f'(0)$ déterminent toujours une unique solution, deux conditions en deux points différents peuvent donner une, zéro ou une infinité de solutions. C’est ce qui se passe pour une corde vibrante fixée à ses deux extrémités : seules certaines fréquences sont possibles.

  **À retenir.** Pour montrer qu’une fonction est nulle, on peut construire une quantité positive (ici $g^2 + g'^2$) dont la dérivée est nulle et qui vaut $0$ au départ. Ce principe d’unicité est très puissant : deux fonctions qui vérifient $f'' = -f$ avec les mêmes $f(0)$ et $f'(0)$ sont égales, ce qui suffit à démontrer les formules d’addition.
---
