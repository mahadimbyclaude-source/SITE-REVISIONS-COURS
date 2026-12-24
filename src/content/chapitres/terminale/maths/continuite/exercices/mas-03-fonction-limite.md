---
titre: Une fonction définie comme une limite
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - continuite
  - suites
  - limites-fonctions
ordre: 3
enonce: |
  Pour tout réel $x$, la suite $\left(x^{2n}\right)_{n \geq 1} = \left(\left(x^2\right)^n\right)_{n \geq 1}$ est une suite géométrique de raison $x^2 \geq 0$. On s’en sert pour définir des fonctions « par passage à la limite ».

  **Partie A. Une limite de fonctions continues qui fait un saut**

  Pour tout entier $n \geq 1$ et tout réel $x$, on pose $f_n(x) = \dfrac{x^{2n}}{1 + x^{2n}}$.

  1. Justifier que chaque fonction $f_n$ est continue sur $\R$.
  2. Soit $x$ un réel fixé. Déterminer $\lim\limits_{n \to +\infty} f_n(x)$ en distinguant les cas $\lvert x \rvert < 1$, $\lvert x \rvert = 1$ et $\lvert x \rvert > 1$. On note $f(x)$ cette limite.
  3. Représenter l’allure de la courbe de $f$. La fonction $f$ est-elle continue sur $\R$ ?
  4. Calculer $f(0)$ et $f(2)$. L’équation $f(x) = \dfrac{1}{4}$ a-t-elle une solution dans $\interff{0}{2}$ ? Pourquoi n’est-ce pas en contradiction avec le théorème des valeurs intermédiaires ?

  **Partie B. Choisir les paramètres pour recoller les morceaux**

  Soit $a$ et $b$ deux réels. Pour tout réel $x$, on pose, quand cette limite existe :

  $$
  g(x) = \lim_{n \to +\infty} \frac{x^{2n+2} + ax + b}{x^{2n} + 1}.
  $$

  5. Montrer que cette limite existe pour tout réel $x$, et calculer $g(x)$ dans les cas $\lvert x \rvert < 1$, $x = 1$, $x = -1$ et $\lvert x \rvert > 1$.
  6. Déterminer les valeurs de $a$ et $b$ pour lesquelles $g$ est continue sur $\R$. Donner alors une expression simple de $g$.
  7. Avec ces valeurs, la fonction $g$ est-elle dérivable en $1$ ? Interpréter graphiquement.
indices:
  - |
    Piste générale : tout dépend de la position de $x^2$ par rapport à $1$ (limite de $q^n$ dans le cours sur les suites). Quand $\lvert x \rvert > 1$, divise le numérateur et le dénominateur par $x^{2n}$ pour faire apparaître $\left(\dfrac{1}{x^2}\right)^n$, qui tend vers $0$.
  - |
    Plus précis : pour 6, écris la continuité en $1$ et en $-1$ : la limite à gauche, la limite à droite et la valeur au point doivent être égales. Tu obtiens un système de deux équations d’inconnues $a$ et $b$. Pour 7, calcule séparément le taux d’accroissement pour $h < 0$ et pour $h > 0$.
correction: |
  > **1. Démarche.** Quotient de fonctions polynômes dont le dénominateur ne s’annule pas.

  $x \mapsto x^{2n}$ et $x \mapsto 1 + x^{2n}$ sont des fonctions polynômes, donc continues sur $\R$, et $1 + x^{2n} \geq 1 > 0$ ne s’annule jamais. Par quotient, $f_n$ est continue sur $\R$.

  > **2. Démarche.** On utilise la limite de $q^n$ avec $q = x^2$, ou avec $q = \dfrac{1}{x^2}$ quand $x^2 > 1$.

  **Étape 1 : distinguer trois cas.**

  - Si $\lvert x \rvert < 1$ : $0 \leq x^2 < 1$, donc $\left(x^2\right)^n$ tend vers $0$, et $f_n(x)$ tend vers $\dfrac{0}{1 + 0} = 0$.
  - Si $\lvert x \rvert = 1$ : $x^{2n} = 1$ pour tout $n$, donc $f_n(x) = \dfrac{1}{2}$.
  - Si $\lvert x \rvert > 1$ : en divisant par $x^{2n} \neq 0$, $f_n(x) = \dfrac{1}{\left(\frac{1}{x^2}\right)^n + 1}$. Comme $0 < \dfrac{1}{x^2} < 1$, $\left(\dfrac{1}{x^2}\right)^n$ tend vers $0$, et $f_n(x)$ tend vers $1$.

  **Conclusion.** $f(x) = 0$ si $\lvert x \rvert < 1$, $f(\pm 1) = \dfrac{1}{2}$ et $f(x) = 1$ si $\lvert x \rvert > 1$.

  > **3. Démarche.** On regarde les limites à gauche et à droite en $1$ et en $-1$, et on compare à la valeur.

  **Étape 1 : la courbe.** Elle est formée :

  - de trois morceaux horizontaux : à hauteur $1$ sur $\interoo{-\infty}{-1}$, à hauteur $0$ sur $\interoo{-1}{1}$ et à hauteur $1$ sur $\interoo{1}{+\infty}$ ;
  - de deux points isolés, $\left(-1 \,;\, \dfrac{1}{2}\right)$ et $\left(1 \,;\, \dfrac{1}{2}\right)$.

  **Étape 2 : étude en $1$.**

  $$
  \lim_{x \to 1^-} f(x) = 0,
  $$

  $$
  f(1) = \frac{1}{2},
  $$

  $$
  \lim_{x \to 1^+} f(x) = 1.
  $$

  Ces trois valeurs sont différentes : $f$ n’est **pas continue** en $1$. Par symétrie, elle ne l’est pas non plus en $-1$.

  **Étape 3 : ailleurs.** Autour de chaque autre point, $f$ est constante, donc continue.

  **Conclusion.** $f$ est continue sur $\R$ sauf en $-1$ et en $1$. Pourtant, chaque fonction $f_n$ est continue. Quand $n$ augmente, la courbe de $f_n$ monte de plus en plus brutalement autour de $-1$ et de $1$, et à la limite elle se casse.

  > **4. Démarche.** On regarde les valeurs prises par $f$ et on vérifie les hypothèses du théorème.

  **Étape 1 : $\dfrac{1}{4}$ est une valeur intermédiaire.** On a $f(0) = 0$ et $f(2) = 1$, et $0 < \dfrac{1}{4} < 1$.

  **Étape 2 : l’équation n’a pas de solution.** $f$ ne prend que les valeurs $0$, $\dfrac{1}{2}$ et $1$. Elle ne prend donc jamais la valeur $\dfrac{1}{4}$.

  **Conclusion.** Ce n’est pas contradictoire avec le théorème des valeurs intermédiaires : il suppose que $f$ est continue sur $\interff{0}{2}$, et c’est faux en $1$.

  > **5. Démarche.** Mêmes cas qu’en partie A. Quand $\lvert x \rvert > 1$, on divise par $x^{2n}$ ; le terme $ax + b$ est un nombre fixé, car c’est $n$ qui varie.

  **Étape 1 : cas où $\lvert x \rvert \leq 1$.**

  - Si $\lvert x \rvert < 1$ : $x^{2n+2} = x^2\left(x^2\right)^n$ et $x^{2n}$ tendent vers $0$, donc $g(x) = \dfrac{0 + ax + b}{0 + 1} = ax + b$.
  - Si $x = 1$ : le quotient vaut $\dfrac{1 + a + b}{2}$ pour tout $n$, donc $g(1) = \dfrac{1 + a + b}{2}$.
  - Si $x = -1$ : $(-1)^{2n+2} = (-1)^{2n} = 1$, donc $g(-1) = \dfrac{1 - a + b}{2}$.

  **Étape 2 : cas où $\lvert x \rvert > 1$.** Si $\lvert x \rvert > 1$, on divise le numérateur et le dénominateur par $x^{2n} \neq 0$ :

  $$
  \frac{x^{2n+2} + ax + b}{x^{2n} + 1} = \frac{x^2 + (ax + b)\left(\frac{1}{x^2}\right)^n}{1 + \left(\frac{1}{x^2}\right)^n}.
  $$

  Comme $\left(\dfrac{1}{x^2}\right)^n$ tend vers $0$ et que $ax + b$ ne dépend pas de $n$, le quotient tend vers $x^2$ : $g(x) = x^2$.

  **Conclusion.** $g(x) = ax + b$ si $\lvert x \rvert < 1$, $g(x) = x^2$ si $\lvert x \rvert > 1$, $g(1) = \dfrac{1 + a + b}{2}$ et $g(-1) = \dfrac{1 - a + b}{2}$.

  > **6. Démarche.** Sur chaque intervalle ouvert, $g$ est un polynôme. Il reste à écrire la continuité en $1$ et en $-1$, ce qui donne un système.

  **Étape 1 : continuité sur les trois intervalles ouverts.** Sur $\interoo{-\infty}{-1}$, $\interoo{-1}{1}$ et $\interoo{1}{+\infty}$, $g$ est une fonction polynôme, donc continue.

  **Étape 2 : conditions en $1$ et en $-1$.**

  - En $1$ : $\lim\limits_{x \to 1^-} g(x) = a + b$, $\lim\limits_{x \to 1^+} g(x) = 1$ et $g(1) = \dfrac{1 + a + b}{2}$. Ces trois nombres sont égaux si et seulement si $a + b = 1$ (et alors $g(1) = 1$).
  - En $-1$ : $\lim\limits_{x \to -1^-} g(x) = 1$, $\lim\limits_{x \to -1^+} g(x) = -a + b$ et $g(-1) = \dfrac{1 - a + b}{2}$. Ces trois nombres sont égaux si et seulement si $-a + b = 1$.

  **Étape 3 : résoudre le système.** On résout le système formé par ces deux conditions, en remplaçant la seconde équation par la somme des deux ($L_2 \leftarrow L_1 + L_2$) :

  $$
  \begin{aligned}
  & \begin{cases} a + b = 1 \\ -a + b = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a + b = 1 \\ 2b = 2 \end{cases} \\[6pt]
  \iff\ & \begin{cases} a = 0 \\ b = 1 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Pour ces valeurs, $g$ est continue sur $\R$, et :

  $$
  g(x) = \begin{cases} 1 & \text{si } -1 \leq x \leq 1, \\ x^2 & \text{sinon.} \end{cases}
  $$

  > **7. Démarche.** On calcule le taux d’accroissement en $1$ à gauche et à droite, avec la formule qui convient de chaque côté.

  **Étape 1 : à gauche de $1$.** Pour $-2 < h < 0$, $1 + h \in \interoo{-1}{1}$, donc $g(1 + h) = 1$ :

  $$
  \frac{g(1 + h) - g(1)}{h} = \frac{1 - 1}{h} = 0.
  $$

  Le taux d’accroissement tend vers $0$.

  **Étape 2 : à droite de $1$.** Pour $h > 0$, $1 + h > 1$, donc $g(1 + h) = (1 + h)^2$ :

  $$
  \begin{aligned}
  \frac{g(1 + h) - g(1)}{h} &= \frac{(1 + h)^2 - 1}{h} \\
  &= \frac{2h + h^2}{h} \\
  &= 2 + h.
  \end{aligned}
  $$

  Le taux d’accroissement tend vers $2$.

  **Conclusion.** Les limites à gauche et à droite sont différentes, donc le taux d’accroissement n’a pas de limite : $g$ n’est **pas dérivable** en $1$. La courbe forme un angle au point $(1 \,;\, 1)$, avec une demi-tangente horizontale à gauche et une demi-tangente de coefficient directeur $2$ à droite.

  *Remarque :* comme la valeur absolue en $0$, $g$ est continue en ce point sans y être dérivable.

  **À retenir.** Une suite de fonctions continues peut converger vers une fonction qui n’est pas continue : la continuité ne passe pas toujours à la limite. Pour étudier la continuité en un point où la formule change, on compare la limite à gauche, la limite à droite et la valeur au point ; pour la dérivabilité, on compare les limites à gauche et à droite du taux d’accroissement.
---
