---
titre: Le produit des diagonales d’un polygone régulier
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - nombres-complexes-algebrique
ordre: 2
enonce: |
  Soit $n \geq 2$ un entier et $\omega = \mathrm{e}^{\mathrm{i}\frac{2\pi}{n}}$. Les points $M_k$ d’affixes $\omega^k$, pour $k = 0, 1, \ldots, n - 1$, sont les sommets d’un polygone régulier à $n$ côtés inscrit dans le cercle de centre $O$ et de rayon $1$.

  On cherche le produit $M_0M_1 \times M_0M_2 \times \cdots \times M_0M_{n-1}$ des distances d’un sommet à tous les autres.

  **Partie A. Une factorisation**

  1. Montrer que les $n$ nombres $1, \omega, \omega^2, \ldots, \omega^{n-1}$ sont deux à deux distincts et sont tous solutions de $z^n = 1$.
  2. On admet que, puisque le polynôme $z^n - 1$, de degré $n$ et de coefficient dominant $1$, a les $n$ racines distinctes $1, \omega, \ldots, \omega^{n-1}$, on a pour tout complexe $z$ :
     $$
     z^n - 1 = (z - 1)(z - \omega)\left(z - \omega^2\right)\cdots\left(z - \omega^{n-1}\right).
     $$
     En déduire que, pour tout complexe $z$,
     $$
     1 + z + z^2 + \cdots + z^{n-1} = (z - \omega)\left(z - \omega^2\right)\cdots\left(z - \omega^{n-1}\right).
     $$
  3. En déduire que $M_0M_1 \times M_0M_2 \times \cdots \times M_0M_{n-1} = n$.
  4. Vérifier ce résultat pour le carré ($n = 4$) et pour l’hexagone régulier ($n = 6$), en calculant les distances.

  **Partie B. Un produit de sinus**

  5. Montrer que, pour tout entier $k$, $\left|1 - \omega^k\right| = 2\left|\sin\left(\dfrac{k\pi}{n}\right)\right|$.
  6. En déduire que
     $$
     \prod_{k=1}^{n-1} \sin\left(\frac{k\pi}{n}\right) = \sin\left(\frac{\pi}{n}\right)\sin\left(\frac{2\pi}{n}\right)\cdots\sin\left(\frac{(n-1)\pi}{n}\right) = \frac{n}{2^{n-1}}.
     $$
  7. En déduire la valeur exacte de $\sin\left(\dfrac{\pi}{7}\right)\sin\left(\dfrac{2\pi}{7}\right)\sin\left(\dfrac{3\pi}{7}\right)$.

  **Partie C. Un point quelconque du cercle**

  8. Soit $M$ un point du cercle, d’affixe $z = \mathrm{e}^{\mathrm{i}t}$. Montrer que le produit $MM_0 \times MM_1 \times \cdots \times MM_{n-1}$ des distances de $M$ aux $n$ sommets vaut $\left|\mathrm{e}^{\mathrm{i}nt} - 1\right|$. En déduire qu’il est toujours compris entre $0$ et $2$, et préciser pour quels points $M$ il vaut $2$.
indices:
  - |
    Piste générale : $\omega^k = \mathrm{e}^{\mathrm{i}\frac{2k\pi}{n}}$, et deux tels nombres sont égaux si et seulement si leurs arguments diffèrent d’un multiple de $2\pi$. Pour la question 2, $z^n - 1 = (z - 1)\left(1 + z + \cdots + z^{n-1}\right)$ : simplifie par $z - 1$ lorsque $z \neq 1$, puis traite $z = 1$.
  - |
    Plus précis : prends $z = 1$ dans la factorisation de la question 2, puis le module. Pour la question 5, utilise $\mathrm{e}^{\mathrm{i}\theta} - 1 = 2\mathrm{i}\sin\left(\frac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$. Pour la question 7, $\sin\left(\frac{6\pi}{7}\right) = \sin\left(\frac{\pi}{7}\right)$, etc.
correction: |
  > **1. Démarche.** On écrit $\omega^k = \mathrm{e}^{\mathrm{i}\frac{2k\pi}{n}}$ : les arguments $\dfrac{2k\pi}{n}$ sont dans $[0\,;\,2\pi[$ et distincts. Puis $\left(\omega^k\right)^n = \mathrm{e}^{2\mathrm{i}k\pi} = 1$.

  **Étape 1 : les nombres sont distincts.** Pour $0 \leq k \leq n - 1$, $\omega^k = \mathrm{e}^{\mathrm{i}\frac{2k\pi}{n}}$ a pour module $1$ et pour argument $\dfrac{2k\pi}{n}$. Ces $n$ arguments sont deux à deux distincts et tous dans $[0\,;\,2\pi[$. Deux nombres de module $1$ qui ont des arguments distincts dans cet intervalle sont distincts.

  **Étape 2 : ce sont des racines $n$-ièmes de l’unité.**

  $$
  \begin{aligned}
  \left(\omega^k\right)^n &= \mathrm{e}^{\mathrm{i}\frac{2k\pi}{n} \times n} \\
  &= \mathrm{e}^{\mathrm{i}2k\pi} \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** Les nombres $1$, $\omega$, …, $\omega^{n-1}$ sont $n$ solutions distinctes de l’équation $z^n = 1$.

  > **2. Démarche.** On factorise $z^n - 1$ par $z - 1$ de deux façons et on simplifie pour $z \neq 1$ ; pour $z = 1$, on utilise qu’un polynôme non nul de degré au plus $n - 1$ a au plus $n - 1$ racines.

  **Étape 1 : deux factorisations de $z^n - 1$.** Pour tout complexe $z$, on a d’une part $z^n - 1 = (z - 1)\left(1 + z + \cdots + z^{n-1}\right)$ (cours). D’autre part, la factorisation admise donne $z^n - 1 = (z - 1)(z - \omega)\cdots\left(z - \omega^{n-1}\right)$. Donc

  $$
  \begin{aligned}
  & (z - 1)\left(1 + z + \cdots + z^{n-1}\right) \\
  =\ & (z - 1)(z - \omega)\cdots\left(z - \omega^{n-1}\right).
  \end{aligned}
  $$

  **Étape 2 : cas $z \neq 1$.** On simplifie par $z - 1 \neq 0$ :

  $$
  1 + z + \cdots + z^{n-1} = (z - \omega)\cdots\left(z - \omega^{n-1}\right).
  $$

  **Étape 3 : cas $z = 1$.** On note $Q(z)$ le membre de gauche et $R(z)$ le membre de droite. $Q - R$ est un polynôme de degré au plus $n - 1$, qui s’annule pour tous les $z \neq 1$ : il a une infinité de racines. Or un polynôme non nul de degré au plus $n - 1$ a au plus $n - 1$ racines. Donc $Q - R$ est le polynôme nul, et l’égalité est vraie aussi pour $z = 1$.

  **Conclusion.** Pour tout complexe $z$, $1 + z + \cdots + z^{n-1} = (z - \omega)\cdots\left(z - \omega^{n-1}\right)$.

  > **3. Démarche.** On prend $z = 1$ dans la factorisation de la question 2, puis on passe au module : $\left|1 - \omega^k\right|$ est la distance $M_0M_k$.

  Pour $z = 1$ : $n = (1 - \omega)\left(1 - \omega^2\right)\cdots\left(1 - \omega^{n-1}\right)$. En prenant le module, et comme le module d’un produit est le produit des modules :

  $$
  \begin{aligned}
  n &= |1 - \omega| \times \left|1 - \omega^2\right| \times \cdots \times \left|1 - \omega^{n-1}\right| \\
  &= M_0M_1 \times M_0M_2 \times \cdots \times M_0M_{n-1},
  \end{aligned}
  $$

  car $M_0$ a pour affixe $1$ et $\left|1 - \omega^k\right| = M_0M_k$.

  > **4. Démarche.** On calcule les distances dans chaque polygone.

  Pour le carré ($\omega = \mathrm{i}$) : $M_0M_1 = |1 - \mathrm{i}| = \sqrt{2}$, $M_0M_2 = |1 - (-1)| = 2$, $M_0M_3 = |1 + \mathrm{i}| = \sqrt{2}$. Produit : $\sqrt{2} \times 2 \times \sqrt{2} = 4$.

  Pour l’hexagone, le côté vaut $1$ (le rayon), les « petites » diagonales $\sqrt{3}$ et la grande diagonale $2$ : $M_0M_1 = M_0M_5 = 1$, $M_0M_2 = M_0M_4 = \sqrt{3}$, $M_0M_3 = 2$. Produit : $1 \times \sqrt{3} \times 2 \times \sqrt{3} \times 1 = 6$.

  > **5. Démarche.** Technique de l’angle moitié : $\mathrm{e}^{\mathrm{i}\theta} - 1 = 2\mathrm{i}\sin\left(\frac{\theta}{2}\right)\mathrm{e}^{\mathrm{i}\frac{\theta}{2}}$, avec $\theta = \dfrac{2k\pi}{n}$.

  **Étape 1 : factoriser par l’angle moitié.**

  $$
  \begin{aligned}
  \omega^k - 1 &= \mathrm{e}^{\mathrm{i}\frac{2k\pi}{n}} - 1 \\
  &= \mathrm{e}^{\mathrm{i}\frac{k\pi}{n}}\left(\mathrm{e}^{\mathrm{i}\frac{k\pi}{n}} - \mathrm{e}^{-\mathrm{i}\frac{k\pi}{n}}\right) \\
  &= 2\mathrm{i}\sin\left(\frac{k\pi}{n}\right)\mathrm{e}^{\mathrm{i}\frac{k\pi}{n}}.
  \end{aligned}
  $$

  **Étape 2 : prendre le module.** Comme $|2\mathrm{i}| = 2$ et $\left|\mathrm{e}^{\mathrm{i}\frac{k\pi}{n}}\right| = 1$ : $\left|1 - \omega^k\right| = 2\left|\sin\left(\dfrac{k\pi}{n}\right)\right|$.

  > **6. Démarche.** On remplace chaque distance de la question 3 ; les sinus sont positifs car $\dfrac{k\pi}{n} \in \left]0\,;\,\pi\right[$.

  Pour $1 \leq k \leq n - 1$, $\dfrac{k\pi}{n} \in \left]0\,;\,\pi\right[$, donc $\sin\left(\dfrac{k\pi}{n}\right) > 0$. La question 3 donne

  $$
  \begin{aligned}
  n &= \prod_{k=1}^{n-1} 2\sin\left(\frac{k\pi}{n}\right) \\
  &= 2^{n-1}\prod_{k=1}^{n-1} \sin\left(\frac{k\pi}{n}\right),
  \end{aligned}
  $$

  d’où

  $$
  \begin{aligned}
  & \prod_{k=1}^{n-1} \sin\left(\frac{k\pi}{n}\right) \\
  =\ & \frac{n}{2^{n-1}}.
  \end{aligned}
  $$

  > **7. Démarche.** Pour $n = 7$, les six sinus sont égaux deux à deux, car $\sin(\pi - a) = \sin a$.

  **Étape 1 : formule pour $n = 7$.**

  $$
  \prod_{k=1}^{6} \sin\left(\frac{k\pi}{7}\right) = \frac{7}{2^6} = \frac{7}{64}.
  $$

  **Étape 2 : les sinus sont égaux deux à deux.** On utilise $\sin(\pi - a) = \sin a$ :

  - $\sin\dfrac{6\pi}{7} = \sin\dfrac{\pi}{7}$ ;
  - $\sin\dfrac{5\pi}{7} = \sin\dfrac{2\pi}{7}$ ;
  - $\sin\dfrac{4\pi}{7} = \sin\dfrac{3\pi}{7}$.

  **Étape 3 : conclure.** On note $P = \sin\dfrac{\pi}{7}\sin\dfrac{2\pi}{7}\sin\dfrac{3\pi}{7}$. Le produit des six sinus est $P^2$, donc $P^2 = \dfrac{7}{64}$. Ces sinus sont strictement positifs, donc $P > 0$.

  **Conclusion.**

  $$
  \begin{aligned}
  & \sin\left(\frac{\pi}{7}\right)\sin\left(\frac{2\pi}{7}\right)\sin\left(\frac{3\pi}{7}\right) \\
  =\ & \frac{\sqrt{7}}{8} \approx 0{,}331.
  \end{aligned}
  $$

  > **8. Démarche.** On prend $z = \mathrm{e}^{\mathrm{i}t}$ dans la factorisation admise de la question 2, et on passe au module ; puis on calcule $\left|\mathrm{e}^{\mathrm{i}\theta} - 1\right|$ avec l’angle moitié.

  **Étape 1 : le produit des distances.** On prend $z = \mathrm{e}^{\mathrm{i}t}$ dans la factorisation admise de la question 2, puis on passe au module :

  $$
  \begin{aligned}
  \left|z^n - 1\right| &= \prod_{k=0}^{n-1}\left|z - \omega^k\right| \\
  &= MM_0 \times MM_1 \times \cdots \times MM_{n-1}.
  \end{aligned}
  $$

  Comme $z^n = \mathrm{e}^{\mathrm{i}nt}$, ce produit vaut $\left|\mathrm{e}^{\mathrm{i}nt} - 1\right|$.

  **Étape 2 : avec l’angle moitié.** On met $\mathrm{e}^{\mathrm{i}\frac{nt}{2}}$ en facteur :

  $$
  \begin{aligned}
  \left|\mathrm{e}^{\mathrm{i}nt} - 1\right| &= \left|\mathrm{e}^{\mathrm{i}\frac{nt}{2}}\right| \times \left|\mathrm{e}^{\mathrm{i}\frac{nt}{2}} - \mathrm{e}^{-\mathrm{i}\frac{nt}{2}}\right| \\
  &= 1 \times \left|2\mathrm{i}\sin\left(\frac{nt}{2}\right)\right| \\
  &= 2\left|\sin\left(\frac{nt}{2}\right)\right|.
  \end{aligned}
  $$

  Ce nombre est compris entre $0$ et $2$.

  **Étape 3 : quand vaut-il $2$ ?** Avec $m$ entier :

  $$
  \begin{aligned}
  & \sin\left(\frac{nt}{2}\right) = \pm 1 \\
  \iff\ & \frac{nt}{2} = \frac{\pi}{2} + m\pi \\
  \iff\ & t = \frac{\pi}{n} + \frac{2m\pi}{n}.
  \end{aligned}
  $$

  Les sommets correspondent à $t = \dfrac{2m\pi}{n}$ : les points trouvés sont donc à mi-chemin entre deux sommets consécutifs.

  **Conclusion.** Le produit des distances est au plus $2$. Il vaut $2$ aux **milieux des arcs** qui joignent deux sommets consécutifs, c’est-à-dire aux sommets du polygone régulier « tourné » d’un demi-pas. Il vaut $0$ exactement aux sommets.

  **À retenir.** Les racines $n$-ièmes de l’unité donnent la factorisation $z^n - 1 = \displaystyle\prod_{k=0}^{n-1}\left(z - \omega^k\right)$. En prenant des modules, une factorisation de polynôme devient un produit de distances.
---
