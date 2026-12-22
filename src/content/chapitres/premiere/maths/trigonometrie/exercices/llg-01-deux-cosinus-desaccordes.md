---
titre: Deux cosinus qui ne se recalent jamais
type: llg
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - trigonometrie
  - derivation
  - Nombres irrationnels (Seconde)
ordre: 1
enonce: |
  On rappelle que $\sqrt{2}$ est irrationnel, et on admet que $\cos(2x) = 2\cos^2 x - 1$ pour tout réel $x$. Une fonction $f$ définie sur $\R$ est dite **périodique** s’il existe un réel $T > 0$ tel que $f(x + T) = f(x)$ pour tout réel $x$.

  1. Déterminer le maximum et le minimum sur $\R$ de la fonction $f : x \mapsto \cos x + \cos(2x)$.
  2. Soit $g$ la fonction définie sur $\R$ par $g(x) = \cos x + \cos(\sqrt{2}\,x)$. Résoudre l’équation $g(x) = 2$. En déduire que $g$ n’est pas périodique.
  3. La fonction $g$ prend-elle la valeur $-2$ ?
  4. Soit $\alpha$ un réel strictement positif. Montrer que la fonction $h : x \mapsto \cos x + \cos(\alpha x)$ est périodique si et seulement si $\alpha$ est rationnel.
  5. La fonction $k : x \mapsto \sin x + \sin(\sqrt{2}\,x)$ est-elle périodique ?
indices:
  - |
    Piste générale : une somme de deux cosinus ne vaut $2$ que dans une situation très particulière. Traduis-la par deux égalités, puis cherche ce qu’elles imposent à $\sqrt{2}$.
  - |
    Plus précis : pour 3, $\cos x = -1$ équivaut à $x = (2p + 1)\pi$ avec $p$ entier : écris la même chose pour $\sqrt{2}\,x$, puis divise une égalité par l’autre. Pour 5, l’astuce de la question 2 ne marche pas directement avec $\sin$ : regarde la dérivée de $k$.
correction: |
  > **1. Démarche.** Avec la formule admise, $f(x)$ devient un trinôme en $\cos x$. On pose $c = \cos x$, qui parcourt tout l’intervalle $\interff{-1}{1}$.

  $f(x) = 2c^2 + c - 1$ avec $c = \cos x \in \interff{-1}{1}$. Le trinôme $2c^2 + c - 1$ a son minimum en $c = -\dfrac{1}{4}$, qui appartient à $\interff{-1}{1}$. Ce minimum vaut

  $$
  2 \times \frac{1}{16} - \frac{1}{4} - 1 = -\frac{9}{8}.
  $$

  Il est atteint, car il existe un réel $x$ tel que $\cos x = -\dfrac{1}{4}$. Le maximum sur $\interff{-1}{1}$ est atteint à une extrémité : le trinôme vaut $0$ pour $c = -1$ et $2$ pour $c = 1$.

  Donc $f$ a pour maximum $2$ et pour minimum $-\dfrac{9}{8}$.

  > **2. Démarche.** Chaque cosinus vaut au plus $1$ : la somme ne vaut $2$ que si les deux valent $1$ en même temps. On traduit par un système.

  $$
  g(x) = 2 \iff \begin{cases} \cos x = 1 \\ \cos(\sqrt{2}\,x) = 1 \end{cases}
  \iff \begin{cases} x = 2p\pi \\ \sqrt{2}\,x = 2q\pi \end{cases}
  \quad \text{avec } p \text{ et } q \text{ entiers relatifs.}
  $$

  En remplaçant $x$ dans la deuxième ligne, $2\sqrt{2}\,p\pi = 2q\pi$, donc $\sqrt{2}\,p = q$. Si $p \neq 0$, alors $\sqrt{2} = \dfrac{q}{p}$ serait rationnel : c’est faux. Donc $p = 0$ et $x = 0$. Réciproquement, $g(0) = 1 + 1 = 2$.

  L’unique solution de $g(x) = 2$ est $x = 0$.

  Si $g$ était périodique, il existerait $T > 0$ tel que $g(T) = g(0 + T) = g(0) = 2$. Alors $T$ serait une solution non nulle de l’équation, ce qui est impossible. Donc $g$ n’est pas périodique.

  > **3. Démarche.** Même raisonnement avec $-1$, mais cette fois il n’y a même pas la solution $x = 0$ : on obtient une contradiction complète.

  Supposons que $g(x) = -2$. Comme un cosinus vaut au moins $-1$ :

  $$
  \begin{cases} \cos x = -1 \\ \cos(\sqrt{2}\,x) = -1 \end{cases}
  \quad \text{donc} \quad
  \begin{cases} x = (2p + 1)\pi \\ \sqrt{2}\,x = (2q + 1)\pi \end{cases}
  \quad \text{avec } p \text{ et } q \text{ entiers.}
  $$

  Le nombre $2p + 1$ n’est pas nul, car il est impair. En divisant la seconde ligne par la première, $\sqrt{2} = \dfrac{2q + 1}{2p + 1}$ : $\sqrt{2}$ serait rationnel, ce qui est faux. La fonction $g$ ne prend jamais la valeur $-2$ : pour tout réel $x$, $g(x) > -2$.

  > **4. Démarche.** C’est une équivalence : on démontre les deux sens. Le sens direct reprend la question 2 ; pour la réciproque, on construit une période.

  **Si $h$ est périodique,** il existe $T > 0$ tel que $h(T) = h(0) = 2$. Comme à la question 2, il existe des entiers $p$ et $q$ tels que

  $$
  \begin{cases} T = 2p\pi \\ \alpha T = 2q\pi \end{cases}
  $$

  Comme $T > 0$, $p \neq 0$, donc $\alpha = \dfrac{2q\pi}{2p\pi} = \dfrac{q}{p}$ est rationnel.

  **Si $\alpha$ est rationnel,** on écrit $\alpha = \dfrac{q}{p}$ avec $p$ et $q$ entiers strictement positifs, et on pose $T = 2p\pi > 0$. Pour tout réel $x$ :

  $$
  h(x + T) = \cos(x + 2p\pi) + \cos(\alpha x + 2q\pi) = \cos x + \cos(\alpha x) = h(x),
  $$

  car $\alpha T = \dfrac{q}{p} \times 2p\pi = 2q\pi$. Donc $h$ est périodique.

  > **5. Démarche.** $k(0) = 0$, une valeur prise bien souvent : l’argument de la question 2 ne s’applique pas à $k$. Mais la dérivée transforme les sinus en cosinus, et la dérivée d’une fonction périodique est périodique.

  La fonction $k$ est dérivable sur $\R$ et $k'(x) = \cos x + \sqrt{2}\cos(\sqrt{2}\,x)$.

  Supposons que $k$ soit périodique : il existe $T > 0$ tel que $k(x + T) = k(x)$ pour tout réel $x$. En dérivant les deux membres, $k'(x + T) = k'(x)$ pour tout réel $x$. En particulier, pour $x = 0$ :

  $$
  \cos T + \sqrt{2}\cos(\sqrt{2}\,T) = 1 + \sqrt{2}.
  $$

  Or $\cos T \leq 1$ et $\sqrt{2}\cos(\sqrt{2}\,T) \leq \sqrt{2}$. L’égalité impose $\cos T = 1$ et $\cos(\sqrt{2}\,T) = 1$, donc $g(T) = 2$ et, d’après la question 2, $T = 0$. C’est une contradiction, car $T > 0$.

  La fonction $k$ n’est pas périodique.

  **À retenir.** Une somme atteint son maximum possible seulement si chaque terme atteint le sien : une seule équation en donne alors deux. Et la somme de deux fonctions périodiques n’est pas toujours périodique : il faut que leurs périodes aient un multiple commun.
---
