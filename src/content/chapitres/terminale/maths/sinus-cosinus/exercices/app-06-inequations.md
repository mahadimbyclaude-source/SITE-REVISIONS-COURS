---
titre: Résoudre des inéquations trigonométriques
type: application
notion: Équations et inéquations
difficulte: Moyen
ordre: 6

enonce: |
  1. Résoudre dans $\interof{-\pi}{\pi}$ l’inéquation $\sin x < -\dfrac{1}{2}$.
  2. Résoudre dans $\interff{-\pi}{\pi}$ l’inéquation $2\cos x + \sqrt{3} \leq 0$.
  3. Étudier le signe de $g(x) = \sin x\,(2\cos x - 1)$ sur $\interff{0}{\pi}$.

indices:
  - |
    Résous d’abord l’équation associée, puis repère sur le cercle trigonométrique l’arc qui convient : on lit l’**ordonnée** pour un sinus et l’**abscisse** pour un cosinus.
  - |
    Pour la question 3, fais un tableau de signes : $\sin x \geq 0$ sur $\interff{0}{\pi}$, et $2\cos x - 1$ s’annule en $\dfrac{\pi}{3}$.

correction: |
  > **1. Démarche.** On résout l’équation $\sin x = -\dfrac{1}{2}$ pour trouver les bornes, puis on cherche sur le cercle les points dont l’ordonnée est strictement inférieure à $-\dfrac{1}{2}$.

  $\sin\left(-\dfrac{\pi}{6}\right) = -\dfrac{1}{2}$, et l’autre solution dans $\interof{-\pi}{\pi}$ est $\pi - \left(-\dfrac{\pi}{6}\right) - 2\pi = -\dfrac{5\pi}{6}$.

  Les points d’ordonnée inférieure à $-\dfrac{1}{2}$ forment l’arc du bas, entre $-\dfrac{5\pi}{6}$ et $-\dfrac{\pi}{6}$. Les bornes sont exclues car l’inégalité est stricte : l’ensemble des solutions est $\interoo{-\frac{5\pi}{6}}{-\frac{\pi}{6}}$.

  > **2. Démarche.** On isole $\cos x$, on résout l’équation associée, puis on cherche les points d’abscisse inférieure ou égale à la valeur trouvée : ils sont du côté de $-1$, c’est-à-dire près de $\pm\pi$.

  $2\cos x + \sqrt{3} \leq 0 \iff \cos x \leq -\dfrac{\sqrt{3}}{2}$. Dans $\interff{-\pi}{\pi}$, $\cos x = -\dfrac{\sqrt{3}}{2} \iff x = -\dfrac{5\pi}{6}$ ou $x = \dfrac{5\pi}{6}$.

  Les points d’abscisse inférieure ou égale à $-\dfrac{\sqrt{3}}{2}$ forment l’arc de gauche, qui contient le point d’angle $\pi$ (ou $-\pi$). L’ensemble des solutions est :

  $$
  \interff{-\pi}{-\frac{5\pi}{6}} \cup \interff{\frac{5\pi}{6}}{\pi}.
  $$

  > **3. Démarche.** C’est un produit : on étudie le signe de chaque facteur sur $\interff{0}{\pi}$, puis on applique la règle des signes. Le signe de $2\cos x - 1$ se lit grâce à la décroissance de $\cos$ sur $\interff{0}{\pi}$.

  - Sur $\interff{0}{\pi}$, $\sin x \geq 0$, et $\sin x = 0$ seulement en $0$ et en $\pi$.
  - $\cos$ est strictement décroissante sur $\interff{0}{\pi}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ : donc $2\cos x - 1 > 0$ sur $\interfo{0}{\frac{\pi}{3}}$ et $2\cos x - 1 < 0$ sur $\interof{\frac{\pi}{3}}{\pi}$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \frac{\pi}{3} & & \pi \\
  \hline
  \sin x & 0 & + & & + & 0 \\
  \hline
  2\cos x - 1 & & + & 0 & - & \\
  \hline
  g(x) & 0 & + & 0 & - & 0 \\
  \hline
  \end{array}
  $$

  **À retenir.** Pour une inéquation trigonométrique, on résout l’équation associée, puis on lit l’arc solution sur le cercle : abscisse pour $\cos$, ordonnée pour $\sin$. Sur $\interff{0}{\pi}$, on peut aussi utiliser la décroissance de $\cos$ pour comparer $\cos x$ à une valeur.
---
