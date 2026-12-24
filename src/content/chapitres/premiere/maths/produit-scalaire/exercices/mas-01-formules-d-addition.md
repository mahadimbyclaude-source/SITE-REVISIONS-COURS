---
titre: Les formules d’addition par le produit scalaire
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - produit-scalaire
  - trigonometrie
ordre: 1
enonce: |
  Dans un repère orthonormé $(O \,;\, \vec{i}, \vec{j})$, soit $a$ et $b$ deux réels. On note $A$ et $B$ les points du cercle trigonométrique associés à $a$ et à $b$, et

  $$
  \vec{u} = \overrightarrow{OA}(\cos a \,;\, \sin a), \qquad \vec{v} = \overrightarrow{OB}(\cos b \,;\, \sin b).
  $$

  On admet que $b - a$ est une mesure de l’angle $(\vec{u} \,;\, \vec{v})$.

  1. La formule de base.
     1. Calculer $\|\vec{u}\|$ et $\|\vec{v}\|$.
     2. Calculer $\vec{u} \cdot \vec{v}$ de deux façons : avec les coordonnées, puis avec l’angle. En déduire que, pour tous réels $a$ et $b$ :
        $$
        \cos(a - b) = \cos a \cos b + \sin a \sin b.
        $$
  2. Les autres formules.
     1. En remplaçant $b$ par $-b$, montrer que $\cos(a + b) = \cos a \cos b - \sin a \sin b$.
     2. En utilisant $\sin x = \cos\left(\dfrac{\pi}{2} - x\right)$ et $\cos x = \sin\left(\dfrac{\pi}{2} - x\right)$, montrer que $\sin(a + b) = \sin a \cos b + \cos a \sin b$.
     3. En déduire que $\cos(2a) = 2\cos^2 a - 1 = 1 - 2\sin^2 a$ et que $\sin(2a) = 2\sin a \cos a$.
  3. Applications.
     1. En écrivant $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$, calculer les valeurs exactes de $\cos\dfrac{\pi}{12}$ et $\sin\dfrac{\pi}{12}$. Vérifier que la somme de leurs carrés vaut $1$.
     2. Montrer que, pour tout réel $x$, $\cos x + \sqrt{3}\sin x = 2\cos\left(x - \dfrac{\pi}{3}\right)$.
     3. En déduire les solutions dans $\interof{-\pi}{\pi}$ de l’équation $\cos x + \sqrt{3}\sin x = \sqrt{2}$, ainsi que la valeur maximale de $\cos x + \sqrt{3}\sin x$ et les réels de $\interof{-\pi}{\pi}$ où elle est atteinte.
     4. Résoudre dans $\interfo{0}{2\pi}$ l’équation $\cos(2x) = \cos x$.
indices:
  - |
    Piste générale : les points $A$ et $B$ sont sur le cercle trigonométrique, donc $\|\vec{u}\| = \|\vec{v}\| = 1$. Le produit scalaire vaut $xx' + yy'$ avec les coordonnées, et $\|\vec{u}\| \times \|\vec{v}\| \times \cos\theta$ avec l’angle. Le cosinus est pair : $\cos(b - a) = \cos(a - b)$.
  - |
    Plus précis : pour 2.b, écris $\sin(a + b) = \cos\left(\left(\dfrac{\pi}{2} - a\right) - b\right)$ et applique 1.b. Pour 3.b, $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$. Pour 3.d, remplace $\cos(2x)$ par $2\cos^2 x - 1$ : on obtient un trinôme en $\cos x$.
correction: |
  > **1.a. Démarche.** On calcule la norme avec les coordonnées et la relation $\cos^2 + \sin^2 = 1$.

  Le repère est orthonormé, $\vec{u}$ a pour coordonnées $(\cos a\,;\,\sin a)$, et $\cos^2 a + \sin^2 a = 1$ :

  $$
  \begin{aligned}
  \|\vec{u}\| &= \sqrt{\cos^2 a + \sin^2 a} \\
  &= \sqrt{1} \\
  &= 1.
  \end{aligned}
  $$

  Le même calcul avec $b$ donne $\|\vec{v}\| = 1$.

  > **1.b. Démarche.** Le même nombre $\vec{u} \cdot \vec{v}$ est calculé de deux manières ; on égale les deux résultats.

  **Étape 1 : avec les coordonnées.** Dans un repère orthonormé :

  $$
  \vec{u} \cdot \vec{v} = \cos a \cos b + \sin a \sin b.
  $$

  **Étape 2 : avec l’angle.** L’angle entre $\vec{u}$ et $\vec{v}$ est $b - a$, et les deux normes valent $1$ :

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{v} &= \|\vec{u}\| \times \|\vec{v}\| \times \cos(b - a) \\
  &= \cos(b - a) \\
  &= \cos(a - b),
  \end{aligned}
  $$

  car le cosinus est une fonction paire.

  **Conclusion.** Les deux expressions sont égales : $\cos(a - b) = \cos a \cos b + \sin a \sin b$.

  > **2.a. Démarche.** La formule de 1.b est vraie pour tous réels : on l’applique avec $-b$ au lieu de $b$, et on utilise $\cos(-b) = \cos b$, $\sin(-b) = -\sin b$.

  $$
  \begin{aligned}
  \cos(a + b) &= \cos\bigl(a - (-b)\bigr) \\
  &= \cos a \cos(-b) + \sin a \sin(-b) \\
  &= \cos a \cos b - \sin a \sin b.
  \end{aligned}
  $$

  > **2.b. Démarche.** On transforme le sinus en cosinus, on applique 1.b, puis on retransforme.

  $$
  \begin{aligned}
  \sin(a + b) &= \cos\left(\frac{\pi}{2} - a - b\right) \\
  &= \cos\left(\left(\frac{\pi}{2} - a\right) - b\right) \\
  &= \cos\left(\frac{\pi}{2} - a\right)\cos b + \sin\left(\frac{\pi}{2} - a\right)\sin b.
  \end{aligned}
  $$

  Or $\cos\left(\dfrac{\pi}{2} - a\right) = \sin a$ et $\sin\left(\dfrac{\pi}{2} - a\right) = \cos a$, donc $\sin(a + b) = \sin a \cos b + \cos a \sin b$.

  > **2.c. Démarche.** On prend $b = a$ dans les formules d’addition, puis on utilise $\cos^2 a + \sin^2 a = 1$ pour obtenir les deux autres écritures.

  $\cos(2a) = \cos^2 a - \sin^2 a$. En remplaçant $\sin^2 a$ par $1 - \cos^2 a$ : $\cos(2a) = 2\cos^2 a - 1$. En remplaçant $\cos^2 a$ par $1 - \sin^2 a$ : $\cos(2a) = 1 - 2\sin^2 a$.

  $\sin(2a) = \sin a \cos a + \cos a \sin a = 2\sin a \cos a$.

  > **3.a. Démarche.** On applique les formules de $\cos(a - b)$ et de $\sin(a - b)$ avec des valeurs remarquables. Pour $\sin(a - b)$, on remplace $b$ par $-b$ dans 2.b.

  **Étape 1 : choisir les angles.** $\sin(a - b) = \sin a \cos b - \cos a \sin b$. Avec $a = \dfrac{\pi}{3}$ et $b = \dfrac{\pi}{4}$ :

  $$
  \begin{aligned}
  \cos\frac{\pi}{12} &= \frac{1}{2} \times \frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2} \times \frac{\sqrt{2}}{2} \\
  &= \frac{\sqrt{2} + \sqrt{6}}{4},
  \end{aligned}
  $$

  $$
  \begin{aligned}
  \sin\frac{\pi}{12} &= \frac{\sqrt{3}}{2} \times \frac{\sqrt{2}}{2} - \frac{1}{2} \times \frac{\sqrt{2}}{2} \\
  &= \frac{\sqrt{6} - \sqrt{2}}{4}.
  \end{aligned}
  $$

  **Étape 2 : vérifier que $\cos^2 + \sin^2 = 1$.** Vérification : $\left(\sqrt{6} + \sqrt{2}\right)^2 = 8 + 2\sqrt{12}$ et $\left(\sqrt{6} - \sqrt{2}\right)^2 = 8 - 2\sqrt{12}$, donc la somme des carrés vaut $\dfrac{16}{16} = 1$.

  > **3.b. Démarche.** On développe $2\cos\left(x - \dfrac{\pi}{3}\right)$ avec la formule de 1.b.

  $$
  \begin{aligned}
  2\cos\left(x - \frac{\pi}{3}\right) &= 2\left(\cos x \times \frac{1}{2} + \sin x \times \frac{\sqrt{3}}{2}\right) \\
  &= \cos x + \sqrt{3}\sin x.
  \end{aligned}
  $$

  > **3.c. Démarche.** Grâce à 3.b, l’équation devient $\cos X = \dfrac{\sqrt{2}}{2}$ avec $X = x - \dfrac{\pi}{3}$ : on la résout avec les valeurs remarquables, puis on revient à $x$.

  **Étape 1 : résolution dans $\R$.** On sait que $\cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$. Donc $\cos\left(x - \dfrac{\pi}{3}\right) = \dfrac{\sqrt{2}}{2}$ équivaut à l’une des deux égalités suivantes, avec $k$ entier :

  - $x - \dfrac{\pi}{3} = \dfrac{\pi}{4} + 2k\pi$, c’est-à-dire $x = \dfrac{\pi}{3} + \dfrac{\pi}{4} + 2k\pi = \dfrac{7\pi}{12} + 2k\pi$ ;
  - $x - \dfrac{\pi}{3} = -\dfrac{\pi}{4} + 2k\pi$, c’est-à-dire $x = \dfrac{\pi}{3} - \dfrac{\pi}{4} + 2k\pi = \dfrac{\pi}{12} + 2k\pi$.

  **Étape 2 : solutions dans $\interof{-\pi}{\pi}$.** Seul $k = 0$ convient : les solutions sont $\dfrac{\pi}{12}$ et $\dfrac{7\pi}{12}$.

  **Étape 3 : valeur maximale.** D’après 3.b, $\cos x + \sqrt{3}\sin x = 2\cos\left(x - \dfrac{\pi}{3}\right)$. Un cosinus est au plus égal à $1$, donc $\cos x + \sqrt{3}\sin x \leq 2$, avec égalité si et seulement si $x - \dfrac{\pi}{3} = 2k\pi$.

  **Conclusion.** La valeur maximale est $2$. Dans $\interof{-\pi}{\pi}$, elle est atteinte seulement pour $x = \dfrac{\pi}{3}$.

  > **3.d. Démarche.** On remplace $\cos(2x)$ par $2\cos^2 x - 1$ ; on obtient un trinôme en $X = \cos x$, que l’on factorise.

  $$
  \begin{aligned}
  & \cos(2x) = \cos x \\
  \iff\ & 2\cos^2 x - \cos x - 1 = 0 \\
  \iff\ & (2\cos x + 1)(\cos x - 1) = 0.
  \end{aligned}
  $$

  - $\cos x = 1$ donne $x = 0$ dans $\interfo{0}{2\pi}$.
  - $\cos x = -\dfrac{1}{2}$ donne $x = \dfrac{2\pi}{3}$ ou $x = \dfrac{4\pi}{3}$.

  L’ensemble des solutions est $\left\{0 \,;\, \dfrac{2\pi}{3} \,;\, \dfrac{4\pi}{3}\right\}$.

  **À retenir.** Calculer un même produit scalaire **de deux façons** (coordonnées et angle) fournit une égalité : c’est ainsi qu’on obtient $\cos(a - b) = \cos a \cos b + \sin a \sin b$, dont découlent toutes les autres formules. Pour une expression $\alpha\cos x + \beta\sin x$, on cherche à l’écrire $R\cos(x - \varphi)$ : l’équation se ramène alors à une équation du cours.
---
