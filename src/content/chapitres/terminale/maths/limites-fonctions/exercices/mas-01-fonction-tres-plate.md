---
titre: Une fonction plus plate que toutes les puissances
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - limites-fonctions
  - Fonction exponentielle (Première)
  - Dérivation (Première)
ordre: 1
enonce: |
  Soit $f$ la fonction définie sur $\R$ par

  $$
  f(x) = \mathrm{e}^{-\frac{1}{x^2}} \text{ si } x \neq 0 \qquad \text{et} \qquad f(0) = 0.
  $$

  **Partie A. Allure de la courbe**

  1. Montrer que $f$ est paire. Déterminer les limites de $f$ en $+\infty$ et en $-\infty$, et interpréter graphiquement.
  2. Soit $a$ et $b$ deux réels tels que $0 < a < b$. Montrer, sans dériver, que $f(a) < f(b)$. En déduire le sens de variation de $f$ sur $\interoo{0}{+\infty}$ et sur $\interoo{-\infty}{0}$, puis montrer que $0 < f(x) < 1$ pour tout réel $x \neq 0$.
  3. Déterminer $\lim\limits_{x \to 0} f(x)$ et comparer avec $f(0)$. La courbe fait-elle un saut en $0$ ?

  **Partie B. Plus plate que toutes les puissances**

  4. Soit $m \geq 1$ un entier. En posant $X = \dfrac{1}{x^2}$, montrer que $\lim\limits_{x \to 0} \dfrac{f(x)}{x^{2m}} = 0$.
  5. En déduire que, pour tout entier $n \geq 1$, $\lim\limits_{x \to 0} \dfrac{f(x)}{x^n} = 0$.
  6. Montrer que $f$ est dérivable en $0$ et donner $f'(0)$. Interpréter graphiquement.
  7. On prend $n = 10$ dans la question 5.
     1. Montrer qu’il existe un réel $\delta > 0$ tel que, pour tout réel $x$ vérifiant $0 < \lvert x \rvert < \delta$, on a $0 < f(x) < x^{10}$.
     2. Comparer $f\left(\dfrac{1}{2}\right)$ et $\left(\dfrac{1}{2}\right)^{10}$. Que peut-on en déduire pour $\delta$ ?
  8. Donner la valeur exacte de $f\left(\dfrac{1}{10}\right)$, puis un ordre de grandeur. Pourquoi, sur l’écran d’une calculatrice, la courbe semble-t-elle collée à l’axe des abscisses autour de $0$ ?
indices:
  - |
    Piste générale : pour chaque limite, repère la fonction intérieure $x \mapsto -\dfrac{1}{x^2}$ et utilise la limite d’une composée. Dans la partie B, le changement de variable $X = \dfrac{1}{x^2}$ ramène une limite en $0$ à une limite en $+\infty$, où les croissances comparées s’appliquent.
  - |
    Plus précis : pour 4, $x^{2m} = \left(x^2\right)^m = \dfrac{1}{X^m}$, donc $\dfrac{f(x)}{x^{2m}} = \dfrac{X^m}{\mathrm{e}^X}$. Pour 5, si $n$ est impair, écris $\dfrac{f(x)}{x^n} = x \times \dfrac{f(x)}{x^{n+1}}$. Pour 6, le taux d’accroissement en $0$ vaut $\dfrac{f(h)}{h}$.
correction: |
  > **1. Démarche.** On calcule $f(-x)$, puis on cherche la limite de la fonction intérieure $-\dfrac{1}{x^2}$ avant d’appliquer l’exponentielle.

  Pour $x \neq 0$, $(-x)^2 = x^2$, donc $f(-x) = f(x)$ ; et $f(-0) = f(0)$. La fonction $f$ est paire.

  Quand $x$ tend vers $+\infty$, $X = -\dfrac{1}{x^2}$ tend vers $0$, et $\lim\limits_{X \to 0} \mathrm{e}^X = \mathrm{e}^0 = 1$. Par composition, $\lim\limits_{x \to +\infty} f(x) = 1$, et de même en $-\infty$. La droite d’équation $y = 1$ est asymptote horizontale à la courbe en $+\infty$ et en $-\infty$.

  > **2. Démarche.** On enchaîne les fonctions de référence en suivant leur sens de variation : carré, inverse, opposé, exponentielle.

  **Étape 1 : comparer deux images.** Si $0 < a < b$, alors $a^2 < b^2$ (carré croissant sur $\interfo{0}{+\infty}$), puis $\dfrac{1}{a^2} > \dfrac{1}{b^2}$ (inverse décroissante sur $\interoo{0}{+\infty}$), puis $-\dfrac{1}{a^2} < -\dfrac{1}{b^2}$, et enfin $f(a) < f(b)$ (exponentielle strictement croissante).

  **Étape 2 : variations.** D’après l’étape 1, $f$ est strictement croissante sur $\interoo{0}{+\infty}$ et, par parité, strictement décroissante sur $\interoo{-\infty}{0}$.

  **Étape 3 : encadrement.** Pour $x \neq 0$, $f(x) > 0$ car une exponentielle est strictement positive, et $-\dfrac{1}{x^2} < 0$ donne $f(x) < \mathrm{e}^0 = 1$.

  > **3. Démarche.** Limite d’une composée : la fonction intérieure tend vers $-\infty$.

  Quand $x$ tend vers $0$ avec $x \neq 0$, $x^2$ tend vers $0$ en restant strictement positif, donc $\dfrac{1}{x^2}$ tend vers $+\infty$ et $X = -\dfrac{1}{x^2}$ tend vers $-\infty$. Comme $\lim\limits_{X \to -\infty} \mathrm{e}^X = 0$, on obtient $\lim\limits_{x \to 0} f(x) = 0 = f(0)$.

  La limite en $0$ est égale à la valeur en $0$ : la courbe ne fait pas de saut. On dira dans le chapitre suivant que $f$ est **continue** en $0$.

  > **4. Démarche.** On écrit le quotient en fonction de $X$, ce qui fait apparaître une limite de croissances comparées.

  **Étape 1 : changement de variable.** Pour $x \neq 0$, on pose $X = \dfrac{1}{x^2} > 0$. Alors $x^{2m} = \left(x^2\right)^m = \dfrac{1}{X^m}$ et :

  $$
  \begin{aligned}
  \frac{f(x)}{x^{2m}} &= \mathrm{e}^{-X} \times X^m \\
  &= \frac{X^m}{\mathrm{e}^X} \\
  &= \frac{1}{\dfrac{\mathrm{e}^X}{X^m}}.
  \end{aligned}
  $$

  **Étape 2 : croissances comparées.** Quand $x$ tend vers $0$, $X$ tend vers $+\infty$. Par croissances comparées, $\dfrac{\mathrm{e}^X}{X^m}$ tend vers $+\infty$, donc son inverse tend vers $0$. Par composition, $\lim\limits_{x \to 0} \dfrac{f(x)}{x^{2m}} = 0$.

  > **5. Démarche.** On distingue $n$ pair, déjà traité, et $n$ impair, que l’on ramène au cas pair.

  - Si $n$ est pair, $n = 2m$ avec $m \geq 1$ : c’est la question 4.
  - Si $n$ est impair, $n + 1 = 2m$ est pair, et pour $x \neq 0$, $\dfrac{f(x)}{x^n} = x \times \dfrac{f(x)}{x^{n+1}}$. Le premier facteur tend vers $0$, le second aussi d’après la question 4 : par produit, la limite vaut $0$.

  > **6. Démarche.** On calcule la limite du taux d’accroissement en $0$ : c’est la question 5 avec $n = 1$.

  Pour $h \neq 0$, $\dfrac{f(0 + h) - f(0)}{h} = \dfrac{f(h)}{h}$, qui tend vers $0$ quand $h$ tend vers $0$ (question 5 avec $n = 1$). Donc $f$ est dérivable en $0$ et $f'(0) = 0$.

  La tangente à la courbe à l’origine est horizontale : c’est l’axe des abscisses.

  > **7.a. Démarche.** On traduit la limite nulle avec la définition : l’intervalle $\interoo{-1}{1}$ contient $0$.

  **Étape 1 : traduire la limite.** D’après la question 5, $\dfrac{f(x)}{x^{10}}$ tend vers $0$ quand $x$ tend vers $0$. L’intervalle ouvert $\interoo{-1}{1}$ contient $0$, donc il contient toutes les valeurs $\dfrac{f(x)}{x^{10}}$ dès que $x$ est assez proche de $0$. Autrement dit, il existe $\delta > 0$ tel que, pour $0 < \lvert x \rvert < \delta$ :

  $$
  \frac{f(x)}{x^{10}} < 1.
  $$

  **Étape 2 : conclure.** On multiplie par $x^{10} > 0$ : $f(x) < x^{10}$. De plus $f(x) > 0$, car c’est une exponentielle.

  **Conclusion.** Pour $0 < \lvert x \rvert < \delta$, on a $0 < f(x) < x^{10}$.

  > **7.b. Démarche.** Calcul numérique.

  **Étape 1 : les deux valeurs.**

  $$
  f\left(\frac{1}{2}\right) = \mathrm{e}^{-4} \approx 0{,}018,
  $$

  $$
  \left(\frac{1}{2}\right)^{10} = \frac{1}{1024} \approx 0{,}001.
  $$

  **Étape 2 : comparaison.** On a $f\left(\dfrac{1}{2}\right) > \left(\dfrac{1}{2}\right)^{10}$ : l’inégalité de 7.a est fausse en $\dfrac{1}{2}$.

  **Conclusion.** Le réel $\delta$ vérifie donc $\delta \leq \dfrac{1}{2}$. « Assez proche de $0$ » peut vouloir dire très proche.

  > **8. Démarche.** On calcule, puis on compare à la taille d’un pixel.

  **Étape 1 : calcul.**

  $$
  f\left(\frac{1}{10}\right) = \mathrm{e}^{-100} \approx 3{,}7 \times 10^{-44}.
  $$

  **Étape 2 : comparaison avec un pixel.** Sur un écran, un pixel représente au mieux quelques millièmes d’unité. Tous les points de la courbe d’abscisse comprise entre $-\dfrac{1}{10}$ et $\dfrac{1}{10}$ sont donc affichés sur l’axe des abscisses, alors que $f(x) > 0$ pour tout $x \neq 0$.

  **Conclusion.** L’écran donne l’impression que $f$ est nulle autour de $0$, mais c’est faux. La courbe « décolle » de l’axe plus lentement que celle de n’importe quelle fonction $x \mapsto x^n$.

  **À retenir.** Pour une limite en $0$ qui mélange exponentielle et puissances, un changement de variable (ici $X = \dfrac{1}{x^2}$) ramène à une limite en $+\infty$, où les croissances comparées s’appliquent : $\mathrm{e}^X$ l’emporte sur toute puissance de $X$. Le nombre dérivé en $a$ est la limite du taux d’accroissement : en $0$, c’est la limite de $\dfrac{f(h) - f(0)}{h}$.
---
