---
titre: Mini-épreuve — tout le programme
type: controle
difficulte: Difficile
duree_estimee: 25
chapitres_mobilises:
  - automatismes
  - derivation
  - suites
  - probabilites-conditionnelles
  - produit-scalaire
  - trigonometrie
  - exponentielle
ordre: 4

enonce: |
  Sans calculatrice, répondre à chaque question. On vise un maximum de réponses justes en $25$ minutes.

  1. Calculer $25\ \%$ de $2{,}4$.
  2. Calculer $\dfrac{1}{3} + \dfrac{1}{6}$.
  3. Calculer $(-2)^3 + 3^2$.
  4. Simplifier $\sqrt{45} - \sqrt{20}$.
  5. Développer et réduire $(x + 3)^2 - x^2$.
  6. Résoudre $2x^2 - 8 = 0$.
  7. Soit $f(x) = x^3 - 3x$. Calculer $f'(x)$.
  8. Dresser le tableau de variations de $f$ sur $\R$ en donnant les extremums locaux.
  9. Une suite géométrique a pour premier terme $u_0 = 64$ et pour raison $\dfrac{1}{2}$. Calculer $u_6$.
  10. On a $P(A) = 0{,}5$ et $P(A \cap B) = 0{,}2$. Calculer $P_A(B)$.
  11. Dans un repère orthonormé, les vecteurs $\vec{u}(2\,;\,-1)$ et $\vec{v}(1\,;\,2)$ sont-ils orthogonaux ?
  12. Calculer $\cos\dfrac{\pi}{3} + \sin\dfrac{\pi}{6}$.
  13. Dériver $h(x) = \mathrm{e}^{3x}$.

indices:
  - |
    Piste générale : traite d’abord les questions les plus rapides (1 à 6) pour sécuriser des points, puis passe aux questions de cours.
  - |
    Plus précis : pour la 8, factorise $f'(x) = 3(x - 1)(x + 1)$ et utilise le signe d’un trinôme de coefficient dominant positif.

correction: |
  > **1. Démarche.** $25\ \% = \dfrac{1}{4}$ : prendre $25\ \%$ d’un nombre, c’est le diviser par $4$.

  $$
  2{,}4 \div 4 = 0{,}6.
  $$

  > **2. Démarche.** On réduit au même dénominateur, ici $6$.

  $$
  \frac{1}{3} + \frac{1}{6} = \frac{2}{6} + \frac{1}{6} = \frac{3}{6} = \frac{1}{2}.
  $$

  > **3. Démarche.** On calcule d’abord les puissances. Le cube d’un nombre négatif est négatif.

  $(-2)^3 = (-2) \times (-2) \times (-2) = -8$ et $3^2 = 9$. Donc

  $$
  (-2)^3 + 3^2 = -8 + 9 = 1.
  $$

  > **4. Démarche.** On simplifie chaque racine pour faire apparaître la même, $\sqrt{5}$.

  $\sqrt{45} = \sqrt{9 \times 5} = 3\sqrt{5}$ et $\sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}$. Donc

  $$
  \sqrt{45} - \sqrt{20} = 3\sqrt{5} - 2\sqrt{5} = \sqrt{5}.
  $$

  > **5. Démarche.** On développe le carré avec $(a + b)^2 = a^2 + 2ab + b^2$, puis on réduit.

  $$
  \begin{aligned}
  (x + 3)^2 - x^2 &= x^2 + 6x + 9 - x^2 \\
  &= 6x + 9.
  \end{aligned}
  $$

  > **6. Démarche.** Il n’y a pas de terme en $x$ : on isole $x^2$, sans calculer de discriminant. Une équation $x^2 = k$, avec $k > 0$, a deux solutions.

  $$
  \begin{aligned}
  & 2x^2 - 8 = 0 \\
  \iff\ & 2x^2 = 8 \\
  \iff\ & x^2 = 4 \\
  \iff\ & x = -2 \ \text{ ou } \ x = 2.
  \end{aligned}
  $$

  Donc $S = \{-2\,;\,2\}$.

  > **7. Démarche.** On dérive terme à terme : $(x^3)' = 3x^2$ et $(3x)' = 3$.

  $f$ est une fonction polynôme, dérivable sur $\R$, et $f'(x) = 3x^2 - 3$.

  > **8. Démarche.** On factorise $f'(x)$ pour trouver son signe, puis on en déduit les variations de $f$.

  **Étape 1 : signe de $f'$.** $f'(x) = 3(x^2 - 1) = 3(x - 1)(x + 1)$. C’est un trinôme de racines $-1$ et $1$, de coefficient dominant $3 > 0$ : il est positif à l’extérieur des racines et négatif entre elles.

  **Étape 2 : valeurs aux racines.** $f(-1) = (-1)^3 - 3 \times (-1) = -1 + 3 = 2$ et $f(1) = 1 - 3 = -2$.

  **Étape 3 : tableau de variations.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -1 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 2 & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & -2 & & \\
  \hline
  \end{array}
  $$

  $f$ admet un maximum local égal à $2$ en $x = -1$ et un minimum local égal à $-2$ en $x = 1$.

  > **9. Démarche.** Pour une suite géométrique, $u_n = u_0 \times q^n$. On reconnaît ensuite que $64 = 2^6$.

  $$
  u_6 = 64 \times \left(\frac{1}{2}\right)^6 = 2^6 \times \frac{1}{2^6} = 1.
  $$

  > **10. Démarche.** On applique la définition de la probabilité conditionnelle : on divise par la probabilité de l’événement qui est supposé réalisé, ici $A$.

  $$
  \begin{aligned}
  P_A(B) &= \frac{P(A \cap B)}{P(A)} \\
  &= \frac{0{,}2}{0{,}5} \\
  &= \frac{2}{5} \\
  &= 0{,}4.
  \end{aligned}
  $$

  > **11. Démarche.** Dans un repère orthonormé, deux vecteurs sont orthogonaux si et seulement si leur produit scalaire $xx' + yy'$ est nul.

  $$
  \begin{aligned}
  \vec{u} \cdot \vec{v} &= 2 \times 1 + (-1) \times 2 \\
  &= 2 - 2 \\
  &= 0.
  \end{aligned}
  $$

  Le produit scalaire est nul : **oui**, $\vec{u}$ et $\vec{v}$ sont orthogonaux.

  > **12. Démarche.** Ce sont des valeurs remarquables à connaître par cœur.

  $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$, donc

  $$
  \cos\frac{\pi}{3} + \sin\frac{\pi}{6} = \frac{1}{2} + \frac{1}{2} = 1.
  $$

  > **13. Démarche.** On utilise $\left(\mathrm{e}^{ax}\right)' = a\,\mathrm{e}^{ax}$, avec $a = 3$.

  $$
  h'(x) = 3\,\mathrm{e}^{3x}.
  $$

  **À retenir.** Dans une épreuve d’automatismes, on commence par les questions que l’on sait faire tout de suite et on revient ensuite sur les autres. Une question comme la 8 demande plus de temps : mieux vaut la garder pour la fin.
---
