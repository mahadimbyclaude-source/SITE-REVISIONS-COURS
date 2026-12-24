---
titre: Combien de solutions pour une équation de degré 3 ?
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - variations-courbes
  - derivation
  - second-degre
ordre: 1
enonce: |
  Pour une équation du second degré, le signe du discriminant donne le nombre de solutions. Le but de l’exercice est de trouver un critère du même genre pour les équations de degré $3$ de la forme

  $$
  (E) : \quad x^3 + px + q = 0,
  $$

  où $p$ et $q$ sont deux réels. On admettra, comme dans le cours, qu’une fonction polynôme de degré $3$ de coefficient dominant positif prend des valeurs aussi négatives qu’on veut quand $x$ tend vers $-\infty$, et aussi grandes qu’on veut quand $x$ tend vers $+\infty$.

  **Partie A. Un exemple**

  Soit $f$ la fonction définie sur $\R$ par $f(x) = x^3 - 12x$.

  1. Dresser le tableau de variations de $f$, avec ses extremums locaux.
  2. Déterminer, selon les valeurs du réel $k$, le nombre de solutions de l’équation $f(x) = k$.
  3. Résoudre l’équation $x^3 - 12x - 16 = 0$, en remarquant que $4$ est solution. Le résultat est-il cohérent avec la question 2 ?

  **Partie B. Le cas général**

  On note $g$ la fonction définie sur $\R$ par $g(x) = x^3 + px$, de sorte que $(E)$ s’écrit $g(x) = -q$.

  4. On suppose $p \geq 0$. Montrer que $(E)$ a exactement une solution.
  5. On suppose $p < 0$ et on pose $s = \sqrt{-\dfrac{p}{3}}$, de sorte que $s > 0$ et $p = -3s^2$.
     1. Montrer que $g'(x) = 3(x - s)(x + s)$, puis que $g(-s) = 2s^3$ et $g(s) = -2s^3$. Dresser le tableau de variations de $g$.
     2. Montrer que $(E)$ a trois solutions si et seulement si $|q| < 2s^3$, deux solutions si $|q| = 2s^3$, et une seule si $|q| > 2s^3$.
     3. Montrer que $|q| < 2s^3$ équivaut à $4p^3 + 27q^2 < 0$.
  6. En déduire que, dans tous les cas, $(E)$ a trois solutions si et seulement si $4p^3 + 27q^2 < 0$. Retrouver le résultat de la question 2.
  7. Applications. Sans les résoudre d’abord, donner le nombre de solutions de chaque équation, puis les déterminer (on cherchera une solution « évidente » parmi les petits entiers).
     1. $x^3 - 6x + 4 = 0$.
     2. $x^3 - 3x + 2 = 0$.
     3. $x^3 + x + 1 = 0$ (on donnera seulement un encadrement d’amplitude $10^{-2}$ de la solution).
indices:
  - |
    Piste générale : $(E)$ a autant de solutions que la droite horizontale d’ordonnée $-q$ a de points communs avec la courbe de $g$. Utilise la méthode du cours : sur chaque intervalle où $g$ est strictement monotone, regarde si $-q$ est entre les valeurs aux bornes.
  - |
    Plus précis : $|q| < 2s^3$ équivaut à $q^2 < 4s^6$ (deux nombres positifs sont rangés comme leurs carrés), et $s^6 = \left(s^2\right)^3 = \left(-\dfrac{p}{3}\right)^3$. Pour factoriser une fonction polynôme dont on connaît une racine $r$, cherche $a$, $b$, $c$ tels que $x^3 + px + q = (x - r)(ax^2 + bx + c)$.
correction: |
  > **1. Démarche.** On dérive, on factorise la dérivée, et on calcule les valeurs aux points où elle s’annule.

  $f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$, positive à l’extérieur des racines $-2$ et $2$. Avec $f(-2) = -8 + 24 = 16$ et $f(2) = 8 - 24 = -16$ :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & -2 & & 2 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 16 & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & -16 & & \\
  \hline
  \end{array}
  $$

  > **2. Démarche.** On regarde, sur chacun des trois intervalles de monotonie, si $k$ est atteint, en faisant attention aux valeurs $16$ et $-16$ atteintes aux bornes.

  **Étape 1 : lire le tableau de variations selon la valeur de $k$.**

  - Si $-16 < k < 16$ : une solution sur chacun des intervalles $\interoo{-\infty}{-2}$, $\interoo{-2}{2}$ et $\interoo{2}{+\infty}$, soit **trois** solutions.
  - Si $k = 16$ : la solution $-2$, et une solution dans $\interoo{2}{+\infty}$ (où $f$ passe de $-16$ à des valeurs aussi grandes qu’on veut) : **deux** solutions. De même pour $k = -16$.
  - Si $k > 16$ ou $k < -16$ : **une** seule solution, sur $\interoo{2}{+\infty}$ ou sur $\interoo{-\infty}{-2}$.

  > **3. Démarche.** On factorise par $(x - 4)$ en identifiant les coefficients, puis on résout le trinôme restant.

  **Étape 1 : $4$ est solution.** $4^3 - 12 \times 4 - 16 = 64 - 48 - 16 = 0$.

  **Étape 2 : factorisation.** On cherche $a$, $b$, $c$ tels que, pour tout $x$ :

  $$
  \begin{aligned}
  x^3 - 12x - 16 &= (x - 4)(ax^2 + bx + c) \\
  &= ax^3 + (b - 4a)x^2 + (c - 4b)x - 4c.
  \end{aligned}
  $$

  On identifie les coefficients avec ceux de $x^3 + 0x^2 - 12x - 16$, ce qui donne un système :

  $$
  \begin{cases} a = 1 \\ b - 4a = 0 \\ c - 4b = -12 \\ -4c = -16 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = 4 \\ c = 4 \\ c = 4 \end{cases}
  $$

  La dernière équation est compatible avec les autres : $a = 1$, $b = 4$, $c = 4$, d’où

  $$
  \begin{aligned}
  x^3 - 12x - 16 &= (x - 4)(x^2 + 4x + 4) \\
  &= (x - 4)(x + 2)^2.
  \end{aligned}
  $$

  **Étape 3 : solutions.** Un produit est nul si et seulement si l’un de ses facteurs est nul : $x = 4$ ou $x = -2$.

  **Conclusion.** Il y a deux solutions, $4$ et $-2$, ce qui est cohérent avec la question 2 pour $k = 16$. La solution $-2$ est celle où la courbe a une tangente horizontale.

  > **4. Démarche.** Si $p \geq 0$, la dérivée de $g$ est positive : $g$ est strictement croissante, et prend toutes les valeurs.

  $g'(x) = 3x^2 + p \geq 0$, et ne s’annule au plus qu’en $0$ : $g$ est strictement croissante sur $\R$. Elle passe de valeurs aussi négatives qu’on veut à des valeurs aussi grandes qu’on veut : l’équation $g(x) = -q$ a exactement une solution.

  > **5.a. Démarche.** On remplace $p$ par $-3s^2$ dans $g'(x)$ et dans $g(\pm s)$.

  $g'(x) = 3x^2 - 3s^2 = 3(x - s)(x + s)$. Puis $g(-s) = -s^3 + 3s^2 \times s = 2s^3$ et $g(s) = s^3 - 3s^3 = -2s^3$.

  $g$ est croissante sur $\interof{-\infty}{-s}$, décroissante sur $\interff{-s}{s}$, croissante sur $\interfo{s}{+\infty}$, avec un maximum local $2s^3 > 0$ en $-s$ et un minimum local $-2s^3$ en $s$. C’est le même tableau qu’en partie A, avec $-s$, $s$, $2s^3$ et $-2s^3$ au lieu de $-2$, $2$, $16$ et $-16$.

  > **5.b. Démarche.** On reprend le raisonnement de la question 2 avec $k = -q$.

  - Si $-2s^3 < -q < 2s^3$, c’est-à-dire $|q| < 2s^3$ : trois solutions.
  - Si $-q = 2s^3$ ou $-q = -2s^3$, c’est-à-dire $|q| = 2s^3$ : deux solutions.
  - Si $|q| > 2s^3$ : une solution.

  > **5.c. Démarche.** Deux nombres positifs sont rangés dans le même ordre que leurs carrés ; on calcule ensuite $s^6$ en fonction de $p$.

  **Étape 1 : passer aux carrés.** $|q|$ et $2s^3$ sont positifs, donc ils sont rangés dans le même ordre que leurs carrés :

  $$
  |q| < 2s^3 \iff q^2 < 4s^6.
  $$

  **Étape 2 : exprimer $s^6$.** On sait que $s^2 = -\dfrac{p}{3}$, donc

  $$
  \begin{aligned}
  s^6 &= \left(s^2\right)^3 \\
  &= \left(-\frac{p}{3}\right)^3 \\
  &= -\frac{p^3}{27}.
  \end{aligned}
  $$

  **Étape 3 : conclure.** On remplace, puis on multiplie par $27 > 0$ :

  $$
  \begin{aligned}
  |q| < 2s^3 &\iff q^2 < -\frac{4p^3}{27} \\
  &\iff 27q^2 < -4p^3 \\
  &\iff 27q^2 + 4p^3 < 0.
  \end{aligned}
  $$

  > **6. Démarche.** On regroupe les deux cas : si $p \geq 0$, il y a une seule solution et $4p^3 + 27q^2 \geq 0$ ; si $p < 0$, on applique 5.b et 5.c.

  **Étape 1 : distinguer selon le signe de $p$.**

  - Si $p \geq 0$ : $4p^3 + 27q^2 \geq 0$, et $(E)$ a une seule solution.
  - Si $p < 0$ : $(E)$ a trois solutions si et seulement si $4p^3 + 27q^2 < 0$.

  Dans tous les cas, $(E)$ a trois solutions si et seulement si $4p^3 + 27q^2 < 0$. (De même, on voit qu’elle en a deux si $4p^3 + 27q^2 = 0$ avec $p \neq 0$, et une si $4p^3 + 27q^2 > 0$.)

  **Étape 2 : retour à la partie A.** Partie A : l’équation $x^3 - 12x - k = 0$ correspond à $p = -12$ et $q = -k$. La condition $4 \times (-1728) + 27k^2 < 0$ s’écrit $k^2 < 256$, soit $-16 < k < 16$ : on retrouve la question 2.

  > **7.a. Démarche.** On calcule $4p^3 + 27q^2$, puis on factorise grâce à une racine évidente.

  $p = -6$, $q = 4$ : $4 \times (-216) + 27 \times 16 = -864 + 432 = -432 < 0$, donc **trois** solutions. $x = 2$ est solution ($8 - 12 + 4 = 0$) et $x^3 - 6x + 4 = (x - 2)(x^2 + 2x - 2)$. Le trinôme a pour discriminant $12$, d’où les solutions $2$, $-1 + \sqrt{3}$ et $-1 - \sqrt{3}$.

  > **7.b. Démarche.** Même méthode.

  $p = -3$, $q = 2$ : $4 \times (-27) + 27 \times 4 = 0$, donc **deux** solutions. $x = 1$ est solution et $x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = (x - 1)^2(x + 2)$ : les solutions sont $1$ et $-2$.

  > **7.c. Démarche.** Ici $p = 1 > 0$ : une seule solution. On la localise avec des valeurs de $g(x) + 1$, la fonction étant croissante.

  Une seule solution $\alpha$, car $p = 1 > 0$. La fonction $x \mapsto x^3 + x + 1$ est strictement croissante, vaut $-1$ en $-1$ et $1$ en $0$, donc $-1 < \alpha < 0$. La calculatrice donne $(-0{,}69)^3 - 0{,}69 + 1 \approx -0{,}019 < 0$ et $(-0{,}68)^3 - 0{,}68 + 1 \approx 0{,}006 > 0$, donc $-0{,}69 < \alpha < -0{,}68$.

  **À retenir.** Pour compter les solutions d’une équation $g(x) = k$, on lit le tableau de variations intervalle par intervalle, en comparant $k$ aux **extremums locaux**. Ici, comparer $-q$ à $\pm 2s^3$ redonne une condition algébrique, $4p^3 + 27q^2 < 0$, qui joue pour le degré $3$ le rôle du discriminant.
---
