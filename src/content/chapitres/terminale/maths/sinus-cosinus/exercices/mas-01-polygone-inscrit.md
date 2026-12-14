---
titre: Le polygone inscrit de plus grand périmètre
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - sinus-cosinus
  - derivation-convexite
  - Trigonométrie (Première)
ordre: 1
enonce: |
  Parmi tous les polygones à $n$ sommets inscrits dans un cercle de rayon $1$, lequel a le plus grand périmètre ? Et la plus grande aire ? On donne la formule de duplication : pour tout réel $a$, $\cos(2a) = 1 - 2\sin^2 a$.

  **Partie A. Le sinus sous ses tangentes**

  1. Soit $a \in \interff{0}{\pi}$. Montrer que, pour tout $x \in \interff{0}{\pi}$ :

     $$
     \sin x \leq \sin a + (x - a)\cos a,
     $$

     avec égalité si et seulement si $x = a$. Interpréter graphiquement.
  2. Soit $n \geq 2$ un entier, $x_1, \ldots, x_n$ des réels de $\interff{0}{\pi}$ et $m = \dfrac{x_1 + \cdots + x_n}{n}$. Montrer que :

     $$
     \sin x_1 + \cdots + \sin x_n \leq n \sin m,
     $$

     avec égalité si et seulement si $x_1 = x_2 = \cdots = x_n = m$.

  **Partie B. Le périmètre**

  Soit $n \geq 3$. On place $n$ points $A_1, A_2, \ldots, A_n$ sur le cercle trigonométrique, dans cet ordre en tournant dans le sens direct. On note $\theta_k > 0$ la longueur de l’arc qui va de $A_k$ à $A_{k+1}$, avec la convention $A_{n+1} = A_1$ ; ainsi $\theta_1 + \theta_2 + \cdots + \theta_n = 2\pi$. Le polygone $A_1 A_2 \cdots A_n$ est **régulier** si tous ces arcs sont égaux. On admet que la longueur d’une corde ne dépend que de la longueur de l’arc qu’elle sous-tend.

  3. Soit $\theta \in \interoo{0}{2\pi}$, $A(1\,;\,0)$ et $B(\cos\theta\,;\,\sin\theta)$. Montrer que $AB = 2\sin\left(\dfrac{\theta}{2}\right)$. En déduire que $A_k A_{k+1} = 2\sin\left(\dfrac{\theta_k}{2}\right)$.
  4. Montrer que le périmètre $P$ du polygone vérifie $P \leq 2n\sin\left(\dfrac{\pi}{n}\right)$, avec égalité si et seulement si le polygone est régulier.
  5. Quel est le plus grand périmètre possible pour un triangle inscrit dans le cercle ? Pour un quadrilatère ? Donner les valeurs exactes et les polygones correspondants.

  **Partie C. L’aire**

  On suppose de plus que le centre $O$ du cercle est à l’intérieur du polygone (ou sur un côté). On admet que cela revient à dire que $\theta_k \leq \pi$ pour tout $k$.

  6. Montrer que l’aire du triangle $O A_k A_{k+1}$ vaut $\dfrac{1}{2}\sin\theta_k$. En déduire que l’aire $\mathcal{A}$ du polygone vérifie $\mathcal{A} \leq \dfrac{n}{2}\sin\left(\dfrac{2\pi}{n}\right)$, avec égalité si et seulement si le polygone est régulier.
  7. Calculer l’aire maximale pour $n = 3$, $n = 4$ et $n = 6$.

  **Partie D. Quand le nombre de sommets augmente**

  8. Montrer que la fonction $\varphi : x \mapsto \dfrac{\sin x}{x}$ est strictement décroissante sur $\interof{0}{\pi}$. En déduire que la suite $(p_n)_{n \geq 3}$ définie par $p_n = 2n\sin\left(\dfrac{\pi}{n}\right)$ est strictement croissante, et déterminer sa limite. Interpréter.
indices:
  - |
    Piste générale : en 1, étudie la différence entre la tangente et la courbe ; sa dérivée est $\cos a - \cos x$, dont le signe se lit sur les variations de $\cos$ sur $\interff{0}{\pi}$. En 2, applique la question 1 avec $a = m$, puis additionne : les termes en $\cos m$ disparaissent.
  - |
    Plus précis : en 3, calcule $AB^2 = (\cos\theta - 1)^2 + \sin^2\theta$, puis utilise la formule de duplication avec $a = \dfrac{\theta}{2}$. En 4, applique la question 2 aux réels $\dfrac{\theta_k}{2}$, dont la moyenne est $\dfrac{\pi}{n}$. En 8, étudie le signe du numérateur $x\cos x - \sin x$ de $\varphi'(x)$ en le dérivant, puis écris $p_n = 2\pi\,\varphi\left(\dfrac{\pi}{n}\right)$.
correction: |
  > **1. Démarche.** On étudie l’écart $g(x)$ entre la tangente et la courbe. Sa dérivée $\cos a - \cos x$ change de signe en $a$, car $\cos$ est strictement décroissante sur $\interff{0}{\pi}$.

  Soit $g(x) = \sin a + (x - a)\cos a - \sin x$ sur $\interff{0}{\pi}$. On a $g'(x) = \cos a - \cos x$.

  La fonction $\cos$ est strictement décroissante sur $\interff{0}{\pi}$. Si $x < a$, $\cos x > \cos a$, donc $g'(x) < 0$ ; si $x > a$, $g'(x) > 0$. Ainsi $g$ est strictement décroissante sur $\interff{0}{a}$ et strictement croissante sur $\interff{a}{\pi}$, et $g(a) = 0$. Donc $g(x) > 0$ pour $x \neq a$, et $g(a) = 0$ : c’est l’inégalité voulue, avec égalité seulement en $a$.

  Graphiquement, $y = \sin a + (x - a)\cos a$ est la tangente à la courbe de $\sin$ au point d’abscisse $a$ : sur $\interff{0}{\pi}$, où $\sin$ est concave, la courbe est sous chacune de ses tangentes, et ne les touche qu’au point de contact.

  > **2. Démarche.** On applique la question 1 avec $a = m$ à chaque $x_i$ et on additionne : la somme des écarts $x_i - m$ est nulle.

  La moyenne $m$ est comprise entre le plus petit et le plus grand des $x_i$, donc $m \in \interff{0}{\pi}$. D’après la question 1, pour tout $i$, $\sin x_i \leq \sin m + (x_i - m)\cos m$. En additionnant :

  $$
  \begin{aligned}
  \sin x_1 + \cdots + \sin x_n &\leq n\sin m + \cos m\,\big[(x_1 + \cdots + x_n) - n\,m\big] \\
  &= n\sin m.
  \end{aligned}
  $$

  L’égalité a lieu si et seulement si chacune des $n$ inégalités est une égalité, c’est-à-dire si $x_i = m$ pour tout $i$.

  > **3. Démarche.** On calcule la distance avec les coordonnées, on simplifie avec $\cos^2\theta + \sin^2\theta = 1$, puis la formule de duplication fait apparaître un carré.

  $$
  \begin{aligned}
  AB^2 &= (\cos\theta - 1)^2 + \sin^2\theta \\
  &= \cos^2\theta - 2\cos\theta + 1 + \sin^2\theta = 2 - 2\cos\theta.
  \end{aligned}
  $$

  Avec $a = \dfrac{\theta}{2}$, la formule donne $\cos\theta = 1 - 2\sin^2\left(\dfrac{\theta}{2}\right)$, donc $AB^2 = 4\sin^2\left(\dfrac{\theta}{2}\right)$. Comme $\dfrac{\theta}{2} \in \interoo{0}{\pi}$, $\sin\left(\dfrac{\theta}{2}\right) > 0$, et $AB = 2\sin\left(\dfrac{\theta}{2}\right)$.

  La corde $[A_k A_{k+1}]$ sous-tend un arc de longueur $\theta_k$, comme la corde $[AB]$ quand $\theta = \theta_k$ : elles ont la même longueur, $A_k A_{k+1} = 2\sin\left(\dfrac{\theta_k}{2}\right)$.

  > **4. Démarche.** Le périmètre est une somme de sinus d’angles $\dfrac{\theta_k}{2}$ dont la somme est fixée ($\pi$) : c’est exactement la situation de la question 2.

  $$
  P = 2\left[\sin\left(\frac{\theta_1}{2}\right) + \cdots + \sin\left(\frac{\theta_n}{2}\right)\right].
  $$

  Les réels $\dfrac{\theta_k}{2}$ sont dans $\interoo{0}{\pi}$ et leur moyenne vaut $\dfrac{1}{n} \times \dfrac{2\pi}{2} = \dfrac{\pi}{n}$. D’après la question 2, la somme entre crochets est au plus $n\sin\left(\dfrac{\pi}{n}\right)$, donc $P \leq 2n\sin\left(\dfrac{\pi}{n}\right)$.

  Il y a égalité si et seulement si tous les $\dfrac{\theta_k}{2}$ valent $\dfrac{\pi}{n}$, c’est-à-dire si tous les arcs valent $\dfrac{2\pi}{n}$ : le polygone est régulier.

  > **5. Démarche.** On applique la question 4 avec $n = 3$ et $n = 4$, et on reconnaît les polygones réguliers correspondants.

  Pour $n = 3$ : $P \leq 6\sin\left(\dfrac{\pi}{3}\right) = 6 \times \dfrac{\sqrt{3}}{2} = 3\sqrt{3} \approx 5{,}196$, atteint pour le triangle **équilatéral**.

  Pour $n = 4$ : $P \leq 8\sin\left(\dfrac{\pi}{4}\right) = 8 \times \dfrac{\sqrt{2}}{2} = 4\sqrt{2} \approx 5{,}657$, atteint pour le **carré**.

  > **6. Démarche.** Par rotation, on se ramène à $A(1\,;\,0)$ et $B(\cos\theta\,;\,\sin\theta)$ : la base $[OA]$ est horizontale, et la hauteur est l’ordonnée de $B$. Puis on applique la question 2 aux $\theta_k$.

  Dans le triangle $OAB$ avec $A(1\,;\,0)$ et $B(\cos\theta\,;\,\sin\theta)$, $\theta \in \interof{0}{\pi}$, la base $OA$ vaut $1$ et la hauteur issue de $B$ vaut $\sin\theta \geq 0$ : l’aire est $\dfrac{1}{2}\sin\theta$. Le triangle $O A_k A_{k+1}$ se déduit de celui-ci, avec $\theta = \theta_k$, par une rotation de centre $O$, qui conserve les aires : son aire vaut $\dfrac{1}{2}\sin\theta_k$.

  Comme $O$ est à l’intérieur du polygone, les $n$ triangles $O A_k A_{k+1}$ le découpent sans se chevaucher :

  $$
  \mathcal{A} = \frac{1}{2}\left(\sin\theta_1 + \cdots + \sin\theta_n\right).
  $$

  Les $\theta_k$ sont dans $\interof{0}{\pi}$, de moyenne $\dfrac{2\pi}{n}$, qui est dans $\interof{0}{\pi}$. D’après la question 2, $\mathcal{A} \leq \dfrac{n}{2}\sin\left(\dfrac{2\pi}{n}\right)$, avec égalité si et seulement si tous les $\theta_k$ valent $\dfrac{2\pi}{n}$ : le polygone est régulier.

  > **7. Démarche.** On remplace $n$ dans la formule et on utilise les valeurs remarquables.

  - $n = 3$ : $\dfrac{3}{2}\sin\left(\dfrac{2\pi}{3}\right) = \dfrac{3}{2} \times \dfrac{\sqrt{3}}{2} = \dfrac{3\sqrt{3}}{4} \approx 1{,}299$ (triangle équilatéral).
  - $n = 4$ : $2\sin\left(\dfrac{\pi}{2}\right) = 2$ (carré de côté $\sqrt{2}$).
  - $n = 6$ : $3\sin\left(\dfrac{\pi}{3}\right) = \dfrac{3\sqrt{3}}{2} \approx 2{,}598$ (hexagone régulier, formé de six triangles équilatéraux de côté $1$).

  > **8. Démarche.** On dérive le quotient $\varphi$ ; le signe de son numérateur s’obtient en le dérivant à son tour. Ensuite, on écrit $p_n$ à l’aide de $\varphi$ pour lire ses variations, et on utilise la limite de $\dfrac{\sin x}{x}$ en $0$.

  $\varphi'(x) = \dfrac{x\cos x - \sin x}{x^2}$. Soit $k(x) = x\cos x - \sin x$ sur $\interff{0}{\pi}$ : $k'(x) = \cos x - x\sin x - \cos x = -x\sin x$, strictement négatif sur $\interoo{0}{\pi}$. Donc $k$ est strictement décroissante sur $\interff{0}{\pi}$ et $k(0) = 0$ : $k(x) < 0$ pour $x \in \interof{0}{\pi}$. Ainsi $\varphi'(x) < 0$ sur $\interof{0}{\pi}$, et $\varphi$ est strictement décroissante sur $\interof{0}{\pi}$.

  On a $p_n = 2n\sin\left(\dfrac{\pi}{n}\right) = 2\pi \times \dfrac{\sin\frac{\pi}{n}}{\frac{\pi}{n}} = 2\pi\,\varphi\left(\dfrac{\pi}{n}\right)$. Si $n < n + 1$, alors $\dfrac{\pi}{n + 1} < \dfrac{\pi}{n}$, deux réels de $\interof{0}{\pi}$, donc $\varphi\left(\dfrac{\pi}{n + 1}\right) > \varphi\left(\dfrac{\pi}{n}\right)$ : $p_{n+1} > p_n$.

  Quand $n$ tend vers $+\infty$, $\dfrac{\pi}{n}$ tend vers $0$ et $\varphi(x)$ tend vers $1$ quand $x$ tend vers $0$ (limite du cours). Par composition, $\lim\limits_{n \to +\infty} p_n = 2\pi$.

  Interprétation : ajouter un sommet permet toujours d’augmenter le périmètre maximal, et les polygones réguliers inscrits « remplissent » le cercle, dont ils approchent la circonférence $2\pi$. De même, l’aire maximale $\dfrac{n}{2}\sin\left(\dfrac{2\pi}{n}\right) = \pi\,\varphi\left(\dfrac{2\pi}{n}\right)$ croît et tend vers l’aire du disque, $\pi$.

  **À retenir.** Pour maximiser une somme $\sin x_1 + \cdots + \sin x_n$ dont la somme des $x_i$ est fixée, on utilise la tangente au point moyen : sur un intervalle où la fonction est concave, la courbe est sous ses tangentes, et l’égalité impose que tous les $x_i$ soient égaux. C’est pourquoi, en géométrie, l’optimum est si souvent la figure **régulière**.
---
