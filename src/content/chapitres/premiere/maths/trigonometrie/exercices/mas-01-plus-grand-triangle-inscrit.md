---
titre: Le plus grand triangle inscrit dans un cercle
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - trigonometrie
  - derivation
  - variations-courbes
ordre: 1
enonce: |
  Dans un repère orthonormé, on considère le cercle trigonométrique $\mathcal{C}$, de centre $O$ et de rayon $1$, et le point $A(-1 \,;\, 0)$. Pour tout réel $x$ de $\interff{0}{\pi}$, on note $B$ et $C$ les points de coordonnées

  $$
  B(\cos x \,;\, \sin x) \qquad\text{et}\qquad C(\cos x \,;\, -\sin x).
  $$

  Les points $A$, $B$ et $C$ sont sur le cercle $\mathcal{C}$, et le triangle $ABC$ est isocèle en $A$. On note $\mathcal{A}(x)$ son aire.

  1. Montrer que $\mathcal{A}(x) = \sin x\,(1 + \cos x)$.
  2. Montrer que, pour tout réel $x$, $\mathcal{A}'(x) = 2\cos^2 x + \cos x - 1$, puis que $\mathcal{A}'(x) = (2\cos x - 1)(\cos x + 1)$.
  3. Étudier le signe de $\mathcal{A}'(x)$ sur $\interff{0}{\pi}$ et dresser le tableau de variations de $\mathcal{A}$.
  4. Quelle est l’aire maximale ? Montrer que le triangle d’aire maximale est équilatéral.
  5. Le triangle rectangle.
     1. Calculer $\mathcal{A}\left(\dfrac{\pi}{2}\right)$. Quelle est alors la nature du triangle $ABC$ ? Justifier sans calcul de longueurs.
     2. Montrer que l’équation $\mathcal{A}(x) = 1$ a exactement deux solutions dans $\interff{0}{\pi}$. À l’aide de la calculatrice, donner un encadrement d’amplitude $10^{-2}$ de celle qui n’est pas $\dfrac{\pi}{2}$.
     3. En déduire l’ensemble des réels $x$ de $\interff{0}{\pi}$ pour lesquels l’aire du triangle est au moins égale à $1$.
indices:
  - |
    Piste générale : le côté $[BC]$ est vertical, de longueur $2\sin x$ (car $\sin x \geq 0$ sur $\interff{0}{\pi}$). La hauteur issue de $A$ est la distance horizontale entre $A$ et la droite $(BC)$. Pour dériver $\sin x \cos x$, utilise la formule du produit, puis remplace $\sin^2 x$ par $1 - \cos^2 x$.
  - |
    Plus précis : sur $\interff{0}{\pi}$, $\cos x > \dfrac{1}{2}$ équivaut à $0 \leq x < \dfrac{\pi}{3}$ (le cosinus y est strictement décroissant). Pour 5.b, applique la propriété des fonctions strictement monotones sur chacun des deux intervalles du tableau de variations.
correction: |
  > **1. Démarche.** On prend $[BC]$ comme base : il est vertical, donc sa longueur est l’écart entre les ordonnées. La hauteur issue de $A$ est l’écart entre les abscisses de $A$ et de la droite $(BC)$.

  Sur $\interff{0}{\pi}$, $\sin x \geq 0$, donc $BC = \sin x - (-\sin x) = 2\sin x$. La droite $(BC)$ est la droite verticale d’équation $X = \cos x$, et $\cos x \geq -1$ : la hauteur issue de $A$ vaut $\cos x - (-1) = 1 + \cos x$.

  $$
  \begin{aligned}
  \mathcal{A}(x) &= \frac{1}{2} \times 2\sin x \times (1 + \cos x) \\
  &= \sin x\,(1 + \cos x).
  \end{aligned}
  $$

  > **2. Démarche.** On développe $\mathcal{A}(x) = \sin x + \sin x\cos x$, on dérive le produit, puis on utilise $\sin^2 x = 1 - \cos^2 x$ pour n’avoir que des cosinus.

  $$
  \begin{aligned}
  \mathcal{A}'(x) &= \cos x + \bigl(\cos x \times \cos x + \sin x \times (-\sin x)\bigr) \\
  &= \cos x + \cos^2 x - \sin^2 x.
  \end{aligned}
  $$

  Avec $\sin^2 x = 1 - \cos^2 x$ : $\mathcal{A}'(x) = \cos x + \cos^2 x - 1 + \cos^2 x = 2\cos^2 x + \cos x - 1$.

  En développant : $(2\cos x - 1)(\cos x + 1) = 2\cos^2 x + 2\cos x - \cos x - 1 = 2\cos^2 x + \cos x - 1$.

  > **3. Démarche.** On étudie le signe de chaque facteur sur $\interff{0}{\pi}$, en utilisant la décroissance du cosinus sur cet intervalle.

  **Étape 1 : signe de chaque facteur de $\mathcal{A}'(x)$.**

  - $\cos x + 1 \geq 0$, et ne s’annule qu’en $x = \pi$.
  - Le cosinus est strictement décroissant sur $\interff{0}{\pi}$ et $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ : $2\cos x - 1 > 0$ sur $\interfo{0}{\frac{\pi}{3}}$ et $2\cos x - 1 < 0$ sur $\interof{\frac{\pi}{3}}{\pi}$.

  **Étape 2 : tableau de variations.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \dfrac{\pi}{3} & & \pi \\
  \hline
  \mathcal{A}'(x) & & + & 0 & - & 0 \\
  \hline
   & & & \dfrac{3\sqrt{3}}{4} & & \\
  \mathcal{A} & & \nearrow & & \searrow & \\
   & 0 & & & & 0 \\
  \hline
  \end{array}
  $$

  avec $\mathcal{A}(0) = 0 \times 2 = 0$, $\mathcal{A}(\pi) = 0 \times 0 = 0$ et $\mathcal{A}\left(\dfrac{\pi}{3}\right) = \dfrac{\sqrt{3}}{2} \times \dfrac{3}{2} = \dfrac{3\sqrt{3}}{4}$.

  **Conclusion.** $\mathcal{A}$ est croissante sur $\interff{0}{\frac{\pi}{3}}$, puis décroissante sur $\interff{\frac{\pi}{3}}{\pi}$. Son maximum est $\dfrac{3\sqrt{3}}{4}$, atteint en $\dfrac{\pi}{3}$.

  > **4. Démarche.** On lit le maximum dans le tableau, puis on calcule les trois côtés du triangle pour $x = \dfrac{\pi}{3}$.

  **Étape 1 : aire maximale.** L’aire maximale est $\dfrac{3\sqrt{3}}{4} \approx 1{,}30$, atteinte pour $x = \dfrac{\pi}{3}$. Alors $B\left(\dfrac{1}{2} \,;\, \dfrac{\sqrt{3}}{2}\right)$ et $C\left(\dfrac{1}{2} \,;\, -\dfrac{\sqrt{3}}{2}\right)$ :

  **Étape 2 : longueurs des côtés.** $BC = \sqrt{3}$, et

  $$
  \begin{aligned}
  AB^2 = AC^2 &= \left(\frac{1}{2} + 1\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2 \\
  &= \frac{9}{4} + \frac{3}{4} \\
  &= 3.
  \end{aligned}
  $$

  **Conclusion.** Les trois côtés mesurent $\sqrt{3}$ : parmi ces triangles inscrits, le plus grand est **équilatéral**.

  > **5.a. Démarche.** On remplace $x$ par $\dfrac{\pi}{2}$. Pour la nature du triangle, on remarque que $[BC]$ est alors un diamètre du cercle.

  **Étape 1 : aire.** On remplace $x$ par $\dfrac{\pi}{2}$ :

  $$
  \begin{aligned}
  \mathcal{A}\left(\frac{\pi}{2}\right) &= \sin\frac{\pi}{2} \times \left(1 + \cos\frac{\pi}{2}\right) \\
  &= 1 \times (1 + 0) \\
  &= 1.
  \end{aligned}
  $$

  **Étape 2 : nature du triangle.** Pour $x = \dfrac{\pi}{2}$, on a $B(0 \,;\, 1)$ et $C(0 \,;\, -1)$ : $[BC]$ est un diamètre de $\mathcal{C}$, et $A$ est sur ce cercle. Un triangle inscrit dans un cercle et dont un côté est un diamètre est rectangle : $ABC$ est **rectangle en $A$**. De plus $AB = AC$, par symétrie par rapport à l’axe des abscisses.

  **Conclusion.** L’aire vaut $1$, et le triangle $ABC$ est rectangle isocèle en $A$.

  > **5.b. Démarche.** On utilise le tableau de variations : sur chaque intervalle où $\mathcal{A}$ est strictement monotone, on regarde si $1$ est entre les valeurs aux bornes.

  **Étape 1 : compter les solutions.**

  - Sur $\interff{0}{\frac{\pi}{3}}$, $\mathcal{A}$ est strictement croissante de $0$ à $\dfrac{3\sqrt{3}}{4} \approx 1{,}30$, et $0 < 1 < \dfrac{3\sqrt{3}}{4}$ : une unique solution $\alpha$.
  - Sur $\interff{\frac{\pi}{3}}{\pi}$, $\mathcal{A}$ est strictement décroissante de $\dfrac{3\sqrt{3}}{4}$ à $0$ : une unique solution, qui est $\dfrac{\pi}{2}$ d’après 5.a.

  **Étape 2 : encadrer $\alpha$.** L’équation a donc exactement deux solutions. La calculatrice donne $\mathcal{A}(0{,}57) \approx 0{,}994 < 1$ et $\mathcal{A}(0{,}58) \approx 1{,}006 > 1$ ; comme $\mathcal{A}$ est croissante sur $\interff{0}{\frac{\pi}{3}}$, on a $0{,}57 < \alpha < 0{,}58$.

  **Conclusion.** Les solutions sont $\alpha$, avec $0{,}57 < \alpha < 0{,}58$, et $\dfrac{\pi}{2}$.

  > **5.c. Démarche.** On lit l’inéquation $\mathcal{A}(x) \geq 1$ sur le tableau de variations, entre les deux solutions trouvées.

  $\mathcal{A}$ est croissante sur $\interff{0}{\frac{\pi}{3}}$ et vaut $1$ en $\alpha$, puis décroissante sur $\interff{\frac{\pi}{3}}{\pi}$ et vaut $1$ en $\dfrac{\pi}{2}$. Donc $\mathcal{A}(x) \geq 1$ si et seulement si $x \in \interff{\alpha}{\frac{\pi}{2}}$.

  **À retenir.** Pour étudier une fonction trigonométrique, on factorise la dérivée en utilisant $\cos^2 x + \sin^2 x = 1$ : ici on obtient un **trinôme en $\cos x$**. Le signe de chaque facteur se lit ensuite sur le cercle trigonométrique ou grâce aux variations du cosinus sur $\interff{0}{\pi}$.
---
