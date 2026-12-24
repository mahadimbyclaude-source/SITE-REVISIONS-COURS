---
titre: Réflexions et rotations
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - calcul-matriciel
  - Trigonométrie (Première)
ordre: 3
enonce: |
  Le plan est muni d’un repère orthonormé d’origine $O$. On rappelle que la rotation de centre $O$ et d’angle $\theta$ a pour matrice $R_\theta = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$, et que $R_\theta R_{\theta'} = R_{\theta + \theta'}$.

  Pour tout réel $\alpha$, on pose
  $$
  S_\alpha = \begin{pmatrix} \cos(2\alpha) & \sin(2\alpha) \\ \sin(2\alpha) & -\cos(2\alpha) \end{pmatrix},
  $$
  et on note $D_\alpha$ la droite passant par $O$ et dirigée par le vecteur $\vec{u}(\cos\alpha\,;\,\sin\alpha)$.

  **Partie A. La symétrie d’axe D(α)**

  1. Vérifier que $S_0$ est la matrice de la symétrie d’axe $(Ox)$ vue en cours.
  2. Montrer que $S_\alpha\begin{pmatrix} \cos\alpha \\ \sin\alpha \end{pmatrix} = \begin{pmatrix} \cos\alpha \\ \sin\alpha \end{pmatrix}$ et $S_\alpha\begin{pmatrix} -\sin\alpha \\ \cos\alpha \end{pmatrix} = -\begin{pmatrix} -\sin\alpha \\ \cos\alpha \end{pmatrix}$.
  3. En déduire que $S_\alpha$ est la matrice de la symétrie orthogonale d’axe $D_\alpha$. On pourra décomposer le vecteur $\overrightarrow{OM}$ selon $\vec{u}$ et le vecteur $\vec{v}(-\sin\alpha\,;\,\cos\alpha)$.
  4. Calculer $S_\alpha^2$ et interpréter.

  **Partie B. Composer des symétries**

  5. Montrer que $S_\alpha S_\beta = R_{2(\alpha - \beta)}$. Interpréter : la composée de deux symétries d’axes passant par $O$ est une rotation.
  6. Montrer que $R_\theta S_\alpha = S_{\alpha + \frac{\theta}{2}}$ et $S_\alpha R_\theta = S_{\alpha - \frac{\theta}{2}}$.
  7. En déduire que $S_\alpha S_\beta S_\gamma$ est la matrice d’une symétrie, dont on précisera l’axe.

  **Partie C. Les symétries d’un carré**

  On considère le carré de sommets $A(1\,;\,0)$, $B(0\,;\,1)$, $C(-1\,;\,0)$, $D(0\,;\,-1)$, et l’ensemble $\mathcal{G}$ des huit matrices
  $$
  R_0,\ R_{\frac{\pi}{2}},\ R_\pi,\ R_{\frac{3\pi}{2}},\ S_0,\ S_{\frac{\pi}{4}},\ S_{\frac{\pi}{2}},\ S_{\frac{3\pi}{4}}.
  $$

  8. Écrire les quatre matrices $S$ de $\mathcal{G}$ avec leurs coefficients, et vérifier que chacune transforme le carré en lui-même (c’est-à-dire envoie l’ensemble $\{A, B, C, D\}$ sur lui-même).
  9. Montrer que le produit de deux matrices de $\mathcal{G}$ est encore dans $\mathcal{G}$. On pourra utiliser les formules des questions 5 et 6, en remarquant que $R_\theta$ ne dépend que de $\theta$ modulo $2\pi$ et $S_\alpha$ de $\alpha$ modulo $\pi$.
  10. Montrer que $S_0R_{\frac{\pi}{2}} \neq R_{\frac{\pi}{2}}S_0$. Interpréter géométriquement.
indices:
  - |
    Piste générale : utilise les formules $\cos(2\alpha) = \cos^2\alpha - \sin^2\alpha$, $\sin(2\alpha) = 2\sin\alpha\cos\alpha$, ainsi que $\cos(a - b) = \cos a\cos b + \sin a\sin b$ et $\sin(a - b) = \sin a\cos b - \cos a\sin b$. Une symétrie d’axe $D$ fixe les vecteurs de $D$ et change en leurs opposés les vecteurs orthogonaux à $D$.
  - |
    Plus précis : $\cos(2\alpha)\cos\alpha + \sin(2\alpha)\sin\alpha = \cos(2\alpha - \alpha)$. Pour la question 7, $S_\alpha S_\beta S_\gamma = R_{2(\alpha - \beta)}S_\gamma$. Pour la question 9, il y a quatre types de produits : $RR$, $RS$, $SR$ et $SS$.
correction: |
  > **1. Démarche.** On remplace $\alpha$ par $0$.

  $S_0 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ : c’est la matrice de la symétrie d’axe $(Ox)$.

  > **2. Démarche.** On calcule les produits et on reconnaît les formules de soustraction : $\cos(2\alpha)\cos\alpha + \sin(2\alpha)\sin\alpha = \cos(2\alpha - \alpha)$, etc.

  **Étape 1 : image du premier vecteur.**

  $$
  \begin{aligned}
  & S_\alpha\begin{pmatrix} \cos\alpha \\ \sin\alpha \end{pmatrix} \\
  =\ & \begin{pmatrix} \cos(2\alpha)\cos\alpha + \sin(2\alpha)\sin\alpha \\ \sin(2\alpha)\cos\alpha - \cos(2\alpha)\sin\alpha \end{pmatrix} \\
  =\ & \begin{pmatrix} \cos(2\alpha - \alpha) \\ \sin(2\alpha - \alpha) \end{pmatrix} \\
  =\ & \begin{pmatrix} \cos\alpha \\ \sin\alpha \end{pmatrix}.
  \end{aligned}
  $$

  **Étape 2 : image du second vecteur.**

  $$
  \begin{aligned}
  & S_\alpha\begin{pmatrix} -\sin\alpha \\ \cos\alpha \end{pmatrix} \\
  =\ & \begin{pmatrix} -\cos(2\alpha)\sin\alpha + \sin(2\alpha)\cos\alpha \\ -\sin(2\alpha)\sin\alpha - \cos(2\alpha)\cos\alpha \end{pmatrix} \\
  =\ & \begin{pmatrix} \sin\alpha \\ -\cos\alpha \end{pmatrix} \\
  =\ & -\begin{pmatrix} -\sin\alpha \\ \cos\alpha \end{pmatrix},
  \end{aligned}
  $$

  car $\sin(2\alpha)\cos\alpha - \cos(2\alpha)\sin\alpha = \sin\alpha$ et $\sin(2\alpha)\sin\alpha + \cos(2\alpha)\cos\alpha = \cos\alpha$.

  **Conclusion.** Le premier vecteur est inchangé par $S_\alpha$, le second est changé en son opposé.

  > **3. Démarche.** $(\vec{u}, \vec{v})$ est une base orthonormée ; on décompose $\overrightarrow{OM}$ et on utilise la linéarité du produit matriciel.

  **Étape 1 : une base orthonormée.** $\vec{u}$ et $\vec{v}$ sont unitaires, et orthogonaux :

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{v} &= -\cos\alpha\sin\alpha + \sin\alpha\cos\alpha \\
  &= 0.
  \end{aligned}
  $$

  Tout vecteur s’écrit donc $\overrightarrow{OM} = \lambda\vec{u} + \mu\vec{v}$.

  **Étape 2 : image de $M$.** On note $U$ et $V$ les matrices colonnes de $\vec{u}$ et $\vec{v}$. D’après la question 2, $S_\alpha U = U$ et $S_\alpha V = -V$ :

  $$
  \begin{aligned}
  S_\alpha(\lambda U + \mu V) &= \lambda S_\alpha U + \mu S_\alpha V \\
  &= \lambda U - \mu V.
  \end{aligned}
  $$

  L’image de $M$ est donc le point $M'$ tel que $\overrightarrow{OM'} = \lambda\vec{u} - \mu\vec{v}$.

  **Conclusion.** La composante selon $D_\alpha$ est conservée, et la composante orthogonale est changée en son opposé. La transformation est la symétrie orthogonale d’axe $D_\alpha$.

  > **4. Démarche.** Calcul direct, avec $\cos^2 + \sin^2 = 1$.

  $$
  \begin{aligned}
  S_\alpha^2 &= \begin{pmatrix} \cos^2(2\alpha) + \sin^2(2\alpha) & \cos(2\alpha)\sin(2\alpha) - \sin(2\alpha)\cos(2\alpha) \\ \sin(2\alpha)\cos(2\alpha) - \cos(2\alpha)\sin(2\alpha) & \sin^2(2\alpha) + \cos^2(2\alpha) \end{pmatrix} \\
  &= I_2.
  \end{aligned}
  $$

  Appliquer deux fois la même symétrie ramène chaque point à sa place.

  > **5. Démarche.** On calcule le produit et on reconnaît les formules de soustraction avec $a = 2\alpha$ et $b = 2\beta$.

  **Étape 1 : calculer le produit.** En notant $a = 2\alpha$ et $b = 2\beta$ :

  $$
  \begin{aligned}
  S_\alpha S_\beta &= \begin{pmatrix} \cos a\cos b + \sin a\sin b & \cos a\sin b - \sin a\cos b \\ \sin a\cos b - \cos a\sin b & \sin a\sin b + \cos a\cos b \end{pmatrix} \\
  &= \begin{pmatrix} \cos(a - b) & -\sin(a - b) \\ \sin(a - b) & \cos(a - b) \end{pmatrix} \\
  &= R_{2(\alpha - \beta)}.
  \end{aligned}
  $$

  **Étape 2 : interprétation.** La symétrie d’axe $D_\beta$ suivie de celle d’axe $D_\alpha$ est la rotation de centre $O$ et d’angle $2(\alpha - \beta)$ : le double de l’angle entre les deux axes.

  > **6. Démarche.** On utilise la question 5 et $S^2 = I_2$ : par exemple $S_{\alpha + \frac{\theta}{2}}S_\alpha = R_\theta$, que l’on multiplie à droite par $S_\alpha$.

  D’après la question 5, $S_{\alpha + \frac{\theta}{2}}S_\alpha = R_{2 \times \frac{\theta}{2}} = R_\theta$. En multipliant à droite par $S_\alpha$, et comme $S_\alpha^2 = I_2$ : $S_{\alpha + \frac{\theta}{2}} = R_\theta S_\alpha$.

  De même, $S_\alpha S_{\alpha - \frac{\theta}{2}} = R_\theta$ ; en multipliant à gauche par $S_\alpha$ : $S_{\alpha - \frac{\theta}{2}} = S_\alpha R_\theta$.

  > **7. Démarche.** On regroupe les deux premières symétries en une rotation (question 5), puis on applique la question 6.

  $S_\alpha S_\beta S_\gamma = R_{2(\alpha - \beta)}S_\gamma = S_{\gamma + \alpha - \beta}$. C’est la matrice de la symétrie d’axe $D_{\alpha - \beta + \gamma}$.

  > **8. Démarche.** On calcule les quatre matrices, puis l’image des quatre sommets.

  **Étape 1 : les quatre matrices.**

  $$
  S_0 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix},
  $$

  $$
  S_{\frac{\pi}{4}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix},
  $$

  $$
  S_{\frac{\pi}{2}} = \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix},
  $$

  $$
  S_{\frac{3\pi}{4}} = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}.
  $$

  **Étape 2 : effet sur les sommets.**

  - $S_0$ : $(x\,;\,y) \mapsto (x\,;\,-y)$ échange $B$ et $D$, fixe $A$ et $C$.
  - $S_{\frac{\pi}{4}}$ : $(x\,;\,y) \mapsto (y\,;\,x)$ échange $A$ et $B$, $C$ et $D$.
  - $S_{\frac{\pi}{2}}$ : $(x\,;\,y) \mapsto (-x\,;\,y)$ échange $A$ et $C$, fixe $B$ et $D$.
  - $S_{\frac{3\pi}{4}}$ : $(x\,;\,y) \mapsto (-y\,;\,-x)$ échange $A$ et $D$, $B$ et $C$.

  **Conclusion.** Chacune envoie l’ensemble des sommets sur lui-même, donc le carré sur lui-même.

  > **9. Démarche.** On écrit $\mathcal{G}$ comme l’ensemble des $R_{k\frac{\pi}{2}}$ et des $S_{k\frac{\pi}{4}}$ ($k$ entier), puis on traite les quatre types de produits.

  **Étape 1 : décrire $\mathcal{G}$.** $R_\theta$ ne dépend que de $\theta$ modulo $2\pi$, et $S_\alpha$ de $2\alpha$ modulo $2\pi$, c’est-à-dire de $\alpha$ modulo $\pi$. Donc $\mathcal{G}$ est l’ensemble des $R_{k\frac{\pi}{2}}$ et des $S_{k\frac{\pi}{4}}$, pour $k$ entier. Pour $k$, $l$ entiers :

  **Étape 2 : calculer tous les produits.**

  - $R_{k\frac{\pi}{2}}R_{l\frac{\pi}{2}} = R_{(k + l)\frac{\pi}{2}}$ ;
  - $R_{k\frac{\pi}{2}}S_{l\frac{\pi}{4}} = S_{l\frac{\pi}{4} + k\frac{\pi}{4}} = S_{(k + l)\frac{\pi}{4}}$ et $S_{l\frac{\pi}{4}}R_{k\frac{\pi}{2}} = S_{(l - k)\frac{\pi}{4}}$ (question 6) ;
  - $S_{k\frac{\pi}{4}}S_{l\frac{\pi}{4}} = R_{(k - l)\frac{\pi}{2}}$ (question 5).

  **Conclusion.** Tous ces produits sont dans $\mathcal{G}$ : ce sont les huit transformations qui laissent le carré globalement invariant.

  > **10. Démarche.** On calcule les deux produits avec $R_{\frac{\pi}{2}} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, ou on utilise la question 6.

  **Étape 1 : les deux produits.** D’après la question 6 :

  $$
  S_0R_{\frac{\pi}{2}} = S_{-\frac{\pi}{4}} = S_{\frac{3\pi}{4}} = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix},
  $$

  $$
  R_{\frac{\pi}{2}}S_0 = S_{\frac{\pi}{4}} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}.
  $$

  Ces matrices sont différentes.

  **Étape 2 : interprétation.** Dans un produit de matrices, la transformation écrite à droite est faite en premier.

  - $S_0R_{\frac{\pi}{2}}$ : quart de tour, puis symétrie d’axe $(Ox)$. Le point $A$ va en $B$, puis en $D$.
  - $R_{\frac{\pi}{2}}S_0$ : symétrie d’axe $(Ox)$, puis quart de tour. Le point $A$ reste en $A$, puis va en $B$.

  **Conclusion.** $S_0R_{\frac{\pi}{2}} \neq R_{\frac{\pi}{2}}S_0$ : l’ordre des deux transformations compte.

  **À retenir.** La matrice de la symétrie d’axe $D_\alpha$ est $S_\alpha$ ; la composée de deux symétries d’axes passant par $O$ est une rotation d’angle double de l’angle entre les axes : $S_\alpha S_\beta = R_{2(\alpha - \beta)}$. L’ordre des facteurs compte.
---
