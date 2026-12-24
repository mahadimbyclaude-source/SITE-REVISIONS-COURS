---
titre: L’inégalité de Gibbs, de l’entropie au plus grand produit
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - logarithme
  - derivation-convexite
  - Variables aléatoires (Première)
ordre: 2
enonce: |
  Dans tout l’exercice, $n \geq 1$ est un entier. On appelle **loi de probabilité** sur $n$ issues une liste $(p_1, p_2, \ldots, p_n)$ de réels **strictement positifs** dont la somme vaut $1$.

  **Partie A. L’inégalité de Gibbs**

  1. Montrer que, pour tout réel $x > 0$, $\ln x \leq x - 1$, avec égalité si et seulement si $x = 1$.
  2. Soit $(p_1, \ldots, p_n)$ et $(q_1, \ldots, q_n)$ deux lois de probabilité. Montrer que :

     $$
     \begin{aligned}
     & p_1 \ln q_1 + \cdots + p_n \ln q_n \\
     \leq {} & p_1 \ln p_1 + \cdots + p_n \ln p_n,
     \end{aligned}
     $$

     avec égalité si et seulement si $q_i = p_i$ pour tout $i$.

  **Partie B. L’entropie**

  L’**entropie** d’une loi de probabilité $(p_1, \ldots, p_n)$ est le nombre $H = -\left(p_1 \ln p_1 + p_2 \ln p_2 + \cdots + p_n \ln p_n\right)$. Elle mesure l’incertitude sur le résultat d’une expérience aléatoire.

  3. On suppose $n \geq 2$. Montrer que $0 < H \leq \ln n$, et que $H = \ln n$ si et seulement si $p_1 = p_2 = \cdots = p_n = \dfrac{1}{n}$. Interpréter.
  4. Calculer l’entropie d’un dé équilibré à six faces. Un dé truqué donne $6$ avec la probabilité $\dfrac{1}{2}$, et chacune des cinq autres faces avec la probabilité $\dfrac{1}{10}$. Montrer que son entropie vaut $\ln\left(2\sqrt{5}\right)$, et comparer.
  5. Pour $p \in \interoo{0}{1}$, on note $h(p)$ l’entropie de la loi $(p, 1 - p)$ d’une pièce truquée. Étudier la fonction $h$ sur $\interoo{0}{1}$ : limites en $0$ et en $1$, variations, maximum.

  **Partie C. Le plus grand produit**

  6. Soit $x_1, \ldots, x_n$ des réels strictement positifs, et $S = x_1 + \cdots + x_n$. En appliquant la question 2 avec $p_i = \dfrac{1}{n}$ et $q_i = \dfrac{x_i}{S}$, montrer que :

     $$
     x_1 x_2 \cdots x_n \leq \left(\frac{S}{n}\right)^n,
     $$

     avec égalité si et seulement si tous les $x_i$ sont égaux.
  7. On veut écrire $10$ comme une somme de réels strictement positifs, en nombre quelconque, dont le produit soit le plus grand possible.
     1. Pour un nombre $n$ de termes fixé, quel est le plus grand produit possible ?
     2. Étudier les variations de la fonction $\varphi : x \mapsto x\left(\ln 10 - \ln x\right)$ sur $\interoo{0}{+\infty}$.
     3. En déduire la décomposition de $10$ qui donne le plus grand produit, et la valeur de ce produit.
indices:
  - |
    Piste générale : en 2, applique la question 1 à $x = \dfrac{q_i}{p_i}$, multiplie par $p_i > 0$ et additionne : les sommes des $q_i$ et des $p_i$ valent toutes les deux $1$. Toute la suite de l’exercice consiste à choisir les deux lois dans l’inégalité de Gibbs.
  - |
    Plus précis : en 3, prends $q_i = \dfrac{1}{n}$ pour tout $i$. En 5, utilise $\lim\limits_{x \to 0} x \ln x = 0$, et trouve $h'(p) = \ln(1 - p) - \ln p$. En 6, multiplie l’inégalité par $n$ et utilise $\ln(ab) = \ln a + \ln b$. En 7.b, remarque que $\varphi(n) = \ln\left(\left(\dfrac{10}{n}\right)^n\right)$.
correction: |
  > **1. Démarche.** On étudie l’écart $g(x) = x - 1 - \ln x$ : son minimum est atteint en $1$ et vaut $0$. Pour le cas d’égalité, on utilise la stricte monotonie de part et d’autre de $1$.

  **Étape 1 : fonction écart.** On pose $g(x) = x - 1 - \ln x$ sur $\interoo{0}{+\infty}$. Elle est dérivable et

  $$
  \begin{aligned}
  g'(x) &= 1 - \frac{1}{x} \\
  &= \frac{x - 1}{x}.
  \end{aligned}
  $$

  **Étape 2 : variations.** Comme $x > 0$, $g'(x)$ a le signe de $x - 1$. Donc $g$ est strictement décroissante sur $\interof{0}{1}$ et strictement croissante sur $\interfo{1}{+\infty}$.

  **Étape 3 : minimum.** Il est atteint seulement en $1$ et vaut $g(1) = 1 - 1 - 0 = 0$. Donc $g(x) > 0$ pour tout $x \neq 1$.

  **Conclusion.** Pour tout $x > 0$, $\ln x \leq x - 1$, avec égalité seulement pour $x = 1$.

  > **2. Démarche.** On applique la question 1 aux quotients $\dfrac{q_i}{p_i}$, on multiplie par les poids $p_i$ et on additionne : le membre de droite devient $1 - 1 = 0$.

  **Étape 1 : une inégalité pour chaque $i$.** Pour tout $i$, $\dfrac{q_i}{p_i} > 0$, donc $\ln\left(\dfrac{q_i}{p_i}\right) \leq \dfrac{q_i}{p_i} - 1$. En multipliant par $p_i > 0$ :

  $$
  p_i \ln q_i - p_i \ln p_i \leq q_i - p_i.
  $$

  **Étape 2 : additionner.** En additionnant ces $n$ inégalités :

  $$
  \begin{aligned}
  \sum_{i=1}^{n} p_i \ln q_i - \sum_{i=1}^{n} p_i \ln p_i &\leq \sum_{i=1}^{n} q_i - \sum_{i=1}^{n} p_i \\
  &= 1 - 1 \\
  &= 0.
  \end{aligned}
  $$

  **Étape 3 : cas d’égalité.** C’est l’inégalité voulue. Il y a égalité si et seulement si chacune des $n$ inégalités est une égalité (si l’une est stricte, la somme l’est aussi), c’est-à-dire si $\dfrac{q_i}{p_i} = 1$ pour tout $i$, d’après le cas d’égalité de la question 1.

  **Conclusion.** $\displaystyle\sum_{i=1}^{n} p_i \ln q_i \leq \sum_{i=1}^{n} p_i \ln p_i$, avec égalité si et seulement si $q_i = p_i$ pour tout $i$.

  > **3. Démarche.** On compare la loi $(p_i)$ à la loi uniforme, qui donne la même probabilité $\dfrac{1}{n}$ à chaque issue.

  **Étape 1 : comparer avec la loi équirépartie.** La liste $q_i = \dfrac{1}{n}$ est une loi de probabilité. La question 2 donne :

  $$
  \sum_{i=1}^{n} p_i \ln\left(\frac{1}{n}\right) \leq \sum_{i=1}^{n} p_i \ln p_i,
  $$

  soit :

  $$
  -\ln n \times \sum_{i=1}^{n} p_i = -\ln n \leq -H.
  $$

  Donc $H \leq \ln n$, avec égalité si et seulement si $p_i = \dfrac{1}{n}$ pour tout $i$.

  **Étape 2 : $H$ est strictement positif.** Comme $n \geq 2$ et que les $p_i$ sont strictement positifs de somme $1$, chaque $p_i$ vérifie $0 < p_i < 1$, donc $\ln p_i < 0$ et $-p_i \ln p_i > 0$ : $H > 0$.

  **Conclusion.** $0 < H \leq \ln n$.

  *Interprétation :* l’incertitude est la plus grande quand toutes les issues sont équiprobables, et elle n’est jamais nulle quand plusieurs issues sont possibles.

  > **4. Démarche.** On applique la définition, puis on regroupe les logarithmes avec les propriétés algébriques.

  **Étape 1 : dé équilibré.** Pour le dé équilibré, la question 3 donne directement $H = \ln 6 \approx 1{,}792$.

  **Étape 2 : dé truqué.** Le $6$ a la probabilité $\dfrac{1}{2}$, et chacune des cinq autres faces la probabilité $\dfrac{1}{10}$ :

  $$
  \begin{aligned}
  H &= -\left(\frac{1}{2}\ln\frac{1}{2} + 5 \times \frac{1}{10}\ln\frac{1}{10}\right) \\
  &= \frac{1}{2}\ln 2 + \frac{1}{2}\ln 10 \\
  &= \frac{1}{2}\ln 20 \\
  &= \ln\sqrt{20} \\
  &= \ln\left(2\sqrt{5}\right).
  \end{aligned}
  $$

  **Étape 3 : comparer.** On a $H \approx 1{,}498 < \ln 6$, comme le prévoit la question 3 : le résultat du dé truqué est plus prévisible (le $6$ sort une fois sur deux).

  > **5. Démarche.** On dérive les deux produits $p \ln p$ et $(1 - p)\ln(1 - p)$ ; aux bornes, on utilise la croissance comparée $x \ln x \to 0$.

  Pour $p \in \interoo{0}{1}$, $h(p) = -p \ln p - (1 - p)\ln(1 - p)$.

  **Étape 1 : limites.** Quand $p$ tend vers $0$ :

  - $p \ln p$ tend vers $0$, par croissances comparées ;
  - $(1 - p)\ln(1 - p)$ tend vers $1 \times \ln 1 = 0$.

  Donc $\lim\limits_{p \to 0} h(p) = 0$. Comme $h(1 - p) = h(p)$, on a aussi $\lim\limits_{p \to 1} h(p) = 0$.

  **Étape 2 : dérivée.** On dérive les deux produits :

  $$
  (p \ln p)' = \ln p + p \times \frac{1}{p} = \ln p + 1,
  $$

  $$
  \begin{aligned}
  & \big((1 - p)\ln(1 - p)\big)' \\
  =\ & -\ln(1 - p) + (1 - p) \times \frac{-1}{1 - p} \\
  =\ & -\ln(1 - p) - 1.
  \end{aligned}
  $$

  Donc

  $$
  \begin{aligned}
  h'(p) &= -\ln p - 1 + \ln(1 - p) + 1 \\
  &= \ln(1 - p) - \ln p.
  \end{aligned}
  $$

  **Étape 3 : signe.** La fonction $\ln$ est strictement croissante :

  $$
  \begin{aligned}
  h'(p) > 0 &\iff \ln(1 - p) > \ln p \\
  &\iff 1 - p > p \\
  &\iff p < \frac{1}{2}.
  \end{aligned}
  $$

  La fonction $h$ est strictement croissante sur $\interof{0}{\frac{1}{2}}$ et strictement décroissante sur $\interfo{\frac{1}{2}}{1}$.

  **Étape 4 : maximum.**

  $$
  \begin{aligned}
  h\left(\frac{1}{2}\right) &= -\frac{1}{2}\ln\frac{1}{2} - \frac{1}{2}\ln\frac{1}{2} \\
  &= -\ln\frac{1}{2} \\
  &= \ln 2 \approx 0{,}693.
  \end{aligned}
  $$

  **Conclusion.** L’entropie est maximale pour $p = \dfrac{1}{2}$ et vaut alors $\ln 2$, c’est-à-dire $\ln n$ pour $n = 2$. Une pièce équilibrée est la plus imprévisible. Une pièce qui tombe presque toujours sur pile a une entropie proche de $0$.

  > **6. Démarche.** Les $q_i = \dfrac{x_i}{S}$ sont strictement positifs et de somme $1$ : c’est une loi de probabilité. On applique Gibbs, puis on se débarrasse des logarithmes.

  **Étape 1 : utiliser la question 2.** On a bien $q_i > 0$ et $q_1 + \cdots + q_n = \dfrac{S}{S} = 1$. La question 2 avec $p_i = \dfrac{1}{n}$ donne :

  $$
  \frac{1}{n}\sum_{i=1}^{n} \ln\left(\frac{x_i}{S}\right) \leq \frac{1}{n}\sum_{i=1}^{n} \ln\left(\frac{1}{n}\right) = -\ln n.
  $$

  **Étape 2 : revenir aux nombres $x_i$.** En multipliant par $n$ et en écrivant $\ln\left(\dfrac{x_i}{S}\right) = \ln x_i - \ln S$ :

  $$
  \ln x_1 + \cdots + \ln x_n - n\ln S \leq -n\ln n,
  $$

  soit :

  $$
  \ln\left(x_1 \cdots x_n\right) \leq n\ln\left(\frac{S}{n}\right) = \ln\left(\left(\frac{S}{n}\right)^n\right).
  $$

  **Étape 3 : comparer, et cas d’égalité.** La fonction $\ln$ étant strictement croissante, $x_1 \cdots x_n \leq \left(\dfrac{S}{n}\right)^n$. Il y a égalité si et seulement si $q_i = p_i$ pour tout $i$, c’est-à-dire $x_i = \dfrac{S}{n}$ : tous les $x_i$ sont égaux.

  > **7.a. Démarche.** C’est la question 6 avec $S = 10$, en vérifiant que la borne est atteinte.

  Pour $n$ termes de somme $10$, le produit est au plus $\left(\dfrac{10}{n}\right)^n$, et cette valeur est atteinte en prenant $n$ termes égaux à $\dfrac{10}{n}$. Le plus grand produit avec $n$ termes est donc $\left(\dfrac{10}{n}\right)^n$.

  > **7.b. Démarche.** On dérive le produit $x \times (\ln 10 - \ln x)$ et on étudie le signe de la dérivée.

  **Étape 1 : dérivée.** $\varphi(x) = x(\ln 10 - \ln x)$ est un produit :

  $$
  \begin{aligned}
  \varphi'(x) &= \ln 10 - \ln x + x \times \left(-\frac{1}{x}\right) \\
  &= \ln 10 - \ln x - 1.
  \end{aligned}
  $$

  **Étape 2 : signe.**

  $$
  \begin{aligned}
  \varphi'(x) > 0 &\iff \ln x < \ln 10 - 1 \\
  &\iff \ln x < \ln\left(\frac{10}{\mathrm{e}}\right) \\
  &\iff x < \frac{10}{\mathrm{e}}.
  \end{aligned}
  $$

  **Conclusion.** $\varphi$ est strictement croissante sur $\interof{0}{\frac{10}{\mathrm{e}}}$ et strictement décroissante sur $\interfo{\frac{10}{\mathrm{e}}}{+\infty}$, avec $\dfrac{10}{\mathrm{e}} \approx 3{,}68$.

  > **7.c. Démarche.** Maximiser $\left(\dfrac{10}{n}\right)^n$, c’est maximiser son logarithme $\varphi(n)$. Le maximum de $\varphi$ est en $\dfrac{10}{\mathrm{e}} \approx 3{,}68$, qui n’est pas entier : on compare les deux entiers qui l’entourent.

  **Étape 1 : passer au logarithme.** Pour tout entier $n \geq 1$ :

  $$
  \begin{aligned}
  \ln\left(\left(\frac{10}{n}\right)^n\right) &= n\left(\ln 10 - \ln n\right) \\
  &= \varphi(n).
  \end{aligned}
  $$

  La fonction $\ln$ est strictement croissante : le produit est maximal quand $\varphi(n)$ l’est.

  **Étape 2 : éliminer presque tous les entiers.** On a $3 < \dfrac{10}{\mathrm{e}} < 4$. D’après 7.b :

  - $\varphi$ est croissante avant $\dfrac{10}{\mathrm{e}}$, donc $\varphi(1) < \varphi(2) < \varphi(3)$ ;
  - $\varphi$ est décroissante après, donc $\varphi(4) > \varphi(5) > \cdots$.

  **Étape 3 : comparer $3$ et $4$.**

  $$
  \varphi(3) = 3\ln\left(\frac{10}{3}\right) \approx 3{,}612,
  $$

  $$
  \varphi(4) = 4\ln\left(\frac{5}{2}\right) \approx 3{,}665.
  $$

  Le maximum est atteint pour $n = 4$.

  **Conclusion.** La meilleure décomposition est $10 = 2{,}5 + 2{,}5 + 2{,}5 + 2{,}5$, avec un produit $(2{,}5)^4 = 39{,}0625$.

  *Vérification :* trois termes égaux donnent $\left(\dfrac{10}{3}\right)^3 \approx 37{,}04$, et cinq termes égaux donnent $2^5 = 32$.

  **À retenir.** L’inégalité $\ln x \leq x - 1$, appliquée à des quotients puis additionnée avec des poids, donne l’inégalité de Gibbs : elle compare deux lois de probabilité. En choisissant bien les deux lois, on obtient que l’entropie est maximale pour la loi uniforme, et que, à somme fixée, le produit est maximal quand tous les nombres sont égaux.
---
