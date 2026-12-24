---
titre: L’inégalité de Cauchy-Schwarz
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - calcul-integral
  - Second degré (Première)
  - logarithme
  - derivation-convexite
ordre: 3
enonce: |
  Soit $a < b$ deux réels, et $f$, $g$ deux fonctions continues sur $\interff{a}{b}$. On pose

  $$
  A = \int_a^b f(x)^2\,\mathrm{d}x, \qquad B = \int_a^b g(x)^2\,\mathrm{d}x, \qquad C = \int_a^b f(x)\,g(x)\,\mathrm{d}x.
  $$

  **Partie A. Démonstration**

  1. Justifier que $A \geq 0$ et $B \geq 0$.
  2. Pour tout réel $\lambda$, on pose $P(\lambda) = \displaystyle\int_a^b \big(f(x) + \lambda\,g(x)\big)^2\,\mathrm{d}x$. Montrer que $P(\lambda) \geq 0$ et que $P(\lambda) = B\lambda^2 + 2C\lambda + A$.
  3. On suppose $B > 0$. En utilisant le discriminant, montrer que $C^2 \leq AB$.
  4. On suppose $B = 0$. Montrer que $C = 0$. En déduire l’**inégalité de Cauchy-Schwarz** :
     $$
     \left(\int_a^b f(x)\,g(x)\,\mathrm{d}x\right)^2 \leq \int_a^b f(x)^2\,\mathrm{d}x \times \int_a^b g(x)^2\,\mathrm{d}x.
     $$

  **Partie B. Trois applications**

  5. **Moyenne.** Montrer que le carré de la valeur moyenne de $f$ sur $\interff{a}{b}$ est inférieur ou égal à la valeur moyenne de $f^2$.
  6. **Une inégalité sur le logarithme.** En appliquant l’inégalité sur $\interff{1}{x}$ à deux fonctions bien choisies, montrer que, pour tout réel $x \geq 1$ :
     $$
     \ln x \leq \frac{x - 1}{\sqrt{x}}.
     $$
     Comparer, pour $x = \mathrm{e}$ et $x = 4$, avec l’inégalité $\ln x \leq x - 1$.
  7. **Une intégrale qu’on ne sait pas calculer.** On pose $I = \displaystyle\int_0^1 \sqrt{1 + x^3}\,\mathrm{d}x$. On ne connaît pas de primitive de $x \mapsto \sqrt{1 + x^3}$.
     1. À l’aide de l’inégalité de Cauchy-Schwarz, montrer que $I \leq \dfrac{\sqrt{5}}{2}$.
     2. Montrer que la fonction $u \mapsto \sqrt{1 + u}$ est concave sur $\interff{0}{1}$. En déduire que $\sqrt{1 + u} \geq 1 + \left(\sqrt{2} - 1\right)u$ pour tout $u \in \interff{0}{1}$, puis que $I \geq \dfrac{3 + \sqrt{2}}{4}$.
     3. Donner un encadrement de $I$ d’amplitude inférieure à $0{,}02$.
indices:
  - |
    Piste générale : une intégrale d’une fonction positive, avec des bornes dans le bon ordre, est positive. Un trinôme du second degré qui reste positif pour tout $\lambda$ a au plus une racine : son discriminant est négatif ou nul. Pour la question 6, il faut deux fonctions dont le produit vaut $\dfrac{1}{t}$ et dont on sait intégrer les carrés.
  - |
    Plus précis : en 4, $P(\lambda) = 2C\lambda + A$ est une fonction affine positive sur $\R$ : que dire de son coefficient directeur ? En 6, prends $f(t) = 1$ et $g(t) = \dfrac{1}{t}$. En 7.a, prends $f(x) = 1$ et $g(x) = \sqrt{1 + x^3}$. En 7.b, une fonction concave est au-dessus de ses cordes.
correction: |
  > **1. Démarche.** Un carré est positif, et l’intégrale d’une fonction continue positive sur $\interff{a}{b}$, avec $a < b$, est positive.

  Les fonctions $f^2$ et $g^2$ sont continues et positives sur $\interff{a}{b}$, et $a < b$ : par positivité de l’intégrale, $A \geq 0$ et $B \geq 0$.

  > **2. Démarche.** Même argument pour $P(\lambda)$, puis on développe le carré et on utilise la linéarité de l’intégrale.

  Pour $\lambda$ fixé, $x \mapsto \big(f(x) + \lambda g(x)\big)^2$ est continue et positive, donc $P(\lambda) \geq 0$. En développant :

  $$
  \begin{aligned}
  P(\lambda) &= \int_a^b \left(f(x)^2 + 2\lambda\,f(x)\,g(x) + \lambda^2\,g(x)^2\right)\mathrm{d}x \\
  &= A + 2\lambda C + \lambda^2 B,
  \end{aligned}
  $$

  par linéarité de l’intégrale ($\lambda$ est une constante).

  > **3. Démarche.** $P$ est un trinôme du second degré en $\lambda$, positif sur $\R$ : il ne peut pas avoir deux racines distinctes.

  **Étape 1 : discriminant.** Comme $B > 0$, $P$ est un trinôme du second degré en $\lambda$, de discriminant

  $$
  \begin{aligned}
  \Delta &= (2C)^2 - 4AB \\
  &= 4\left(C^2 - AB\right).
  \end{aligned}
  $$

  **Étape 2 : $\Delta$ ne peut pas être strictement positif.** Si l’on avait $\Delta > 0$, $P$ aurait deux racines distinctes. Entre elles, il serait du signe contraire de $B$, donc strictement négatif. C’est impossible, car $P(\lambda) \geq 0$ pour tout réel $\lambda$. Donc $\Delta \leq 0$.

  **Conclusion.** On obtient $4\left(C^2 - AB\right) \leq 0$, c’est-à-dire $C^2 \leq AB$.

  > **4. Démarche.** Une fonction affine positive sur tout $\R$ est constante : son coefficient directeur est nul.

  Si $B = 0$, $P(\lambda) = 2C\lambda + A \geq 0$ pour tout réel $\lambda$. Si l’on avait $C > 0$, on aurait $P(\lambda) < 0$ pour $\lambda < -\dfrac{A}{2C}$ ; si $C < 0$, $P(\lambda) < 0$ pour $\lambda > -\dfrac{A}{2C}$. Dans les deux cas, c’est impossible : $C = 0$.

  Alors $C^2 = 0 = AB$. Dans tous les cas, $C^2 \leq AB$ : c’est l’inégalité de Cauchy-Schwarz.

  > **5. Démarche.** On applique l’inégalité avec $g = 1$, puis on divise par $(b - a)^2$.

  **Étape 1 : choisir $g(x) = 1$.** Avec $g(x) = 1$ : $B = b - a$, $C = \displaystyle\int_a^b f(x)\,\mathrm{d}x$, et l’inégalité donne $\left(\displaystyle\int_a^b f(x)\,\mathrm{d}x\right)^2 \leq (b - a)\displaystyle\int_a^b f(x)^2\,\mathrm{d}x$. En divisant par $(b - a)^2 > 0$ :

  $$
  \left(\frac{1}{b - a}\int_a^b f(x)\,\mathrm{d}x\right)^2 \leq \frac{1}{b - a}\int_a^b f(x)^2\,\mathrm{d}x.
  $$

  **Étape 2 : interprétation.** Le carré de la moyenne est inférieur ou égal à la moyenne des carrés. C’est l’analogue, pour les fonctions, du fait qu’une variance est positive.

  > **6. Démarche.** On écrit $\ln x = \displaystyle\int_1^x 1 \times \frac{1}{t}\,\mathrm{d}t$, puis on applique l’inégalité avec $f(t) = 1$ et $g(t) = \dfrac{1}{t}$, dont les carrés s’intègrent facilement.

  **Étape 1 : cas $x = 1$.** L’inégalité s’écrit $0 \leq 0$ : elle est vraie.

  **Étape 2 : cas $x > 1$, les trois intégrales.** Les fonctions $f(t) = 1$ et $g(t) = \dfrac{1}{t}$ sont continues sur $\interff{1}{x}$, et :

  $$
  \int_1^x f(t)\,g(t)\,\mathrm{d}t = \int_1^x \frac{1}{t}\,\mathrm{d}t = \ln x,
  $$

  $$
  \int_1^x f(t)^2\,\mathrm{d}t = x - 1,
  $$

  $$
  \begin{aligned}
  \int_1^x g(t)^2\,\mathrm{d}t &= \left[-\frac{1}{t}\right]_1^x \\
  &= 1 - \frac{1}{x} \\
  &= \frac{x - 1}{x}.
  \end{aligned}
  $$

  **Étape 3 : inégalité de Cauchy-Schwarz.**

  $$
  \begin{aligned}
  (\ln x)^2 &\leq (x - 1) \times \frac{x - 1}{x} \\
  &= \frac{(x - 1)^2}{x}.
  \end{aligned}
  $$

  La racine carrée est croissante, et les nombres $\ln x$ et $\dfrac{x - 1}{\sqrt{x}}$ sont positifs. Donc $\ln x \leq \dfrac{x - 1}{\sqrt{x}}$.

  **Étape 4 : comparaison avec $\ln x \leq x - 1$.**

  | $x$ | $\ln x$ | $\dfrac{x - 1}{\sqrt{x}}$ | $x - 1$ |
  | --- | --- | --- | --- |
  | $\mathrm{e}$ | $1$ | environ $1{,}042$ | environ $1{,}718$ |
  | $4$ | environ $1{,}386$ | $1{,}5$ | $3$ |

  **Conclusion.** Pour tout $x \geq 1$, $\ln x \leq \dfrac{x - 1}{\sqrt{x}}$. Cette inégalité est bien plus précise que $\ln x \leq x - 1$. Elle l’est même toujours dès que $x > 1$, car alors $\sqrt{x} > 1$.

  > **7.a. Démarche.** On applique l’inégalité sur $\interff{0}{1}$ avec $f(x) = 1$ et $g(x) = \sqrt{1 + x^3}$ : le carré de $g$ est un polynôme.

  $\displaystyle\int_0^1 1^2\,\mathrm{d}x = 1$ et $\displaystyle\int_0^1 \left(1 + x^3\right)\mathrm{d}x = \left[x + \frac{x^4}{4}\right]_0^1 = \frac{5}{4}$. Donc $I^2 \leq 1 \times \dfrac{5}{4}$, et comme $I \geq 0$ : $I \leq \dfrac{\sqrt{5}}{2} \approx 1{,}118\,0$.

  > **7.b. Démarche.** On étudie le signe de la dérivée seconde. Une fonction concave est au-dessus de ses cordes : ici, la corde entre $u = 0$ et $u = 1$. On intègre ensuite avec $u = x^3$.

  **Étape 1 : concavité.** Soit $h(u) = \sqrt{1 + u}$ sur $\interff{0}{1}$. On a $h'(u) = \dfrac{1}{2\sqrt{1 + u}}$. Comme $u \mapsto \sqrt{1 + u}$ est croissante et strictement positive, son inverse est décroissant, donc $h'$ est décroissante : $h$ est concave sur $\interff{0}{1}$.

  *Autre méthode :* $h''(u) = -\dfrac{1}{4(1 + u)\sqrt{1 + u}} < 0$.

  **Étape 2 : la corde.** On a $h(0) = 1$ et $h(1) = \sqrt{2}$. La corde entre les points d’abscisses $0$ et $1$ a pour équation $y = 1 + \left(\sqrt{2} - 1\right)u$. Une fonction concave est au-dessus de ses cordes, donc, pour tout $u \in \interff{0}{1}$ :

  $$
  \sqrt{1 + u} \geq 1 + \left(\sqrt{2} - 1\right)u.
  $$

  **Étape 3 : remplacer $u$ par $x^3$.** Pour $x \in \interff{0}{1}$, $x^3 \in \interff{0}{1}$, donc $\sqrt{1 + x^3} \geq 1 + \left(\sqrt{2} - 1\right)x^3$.

  **Étape 4 : intégrer.** Par croissance de l’intégrale :

  $$
  \begin{aligned}
  I &\geq \int_0^1 \left(1 + \left(\sqrt{2} - 1\right)x^3\right)\mathrm{d}x \\
  &= \left[x + \left(\sqrt{2} - 1\right)\frac{x^4}{4}\right]_0^1 \\
  &= 1 + \frac{\sqrt{2} - 1}{4} \\
  &= \frac{3 + \sqrt{2}}{4}.
  \end{aligned}
  $$

  **Conclusion.** $I \geq \dfrac{3 + \sqrt{2}}{4}$.

  > **7.c. Démarche.** On regroupe les deux inégalités et on calcule l’amplitude.

  $$
  \frac{3 + \sqrt{2}}{4} \leq I \leq \frac{\sqrt{5}}{2},
  $$

  soit

  $$
  1{,}103 \leq I \leq 1{,}119.
  $$

  L’amplitude vaut $\dfrac{\sqrt{5}}{2} - \dfrac{3 + \sqrt{2}}{4} \approx 0{,}014\,5 < 0{,}02$. (Une valeur approchée de $I$ obtenue à la calculatrice est $1{,}111\,4$.)

  **À retenir.** Un trinôme du second degré positif pour tout réel a un discriminant négatif ou nul : c’est l’argument de l’inégalité de Cauchy-Schwarz, qui majore une intégrale de produit par des intégrales de carrés. Pour encadrer une intégrale que l’on ne sait pas calculer, on encadre la fonction par des fonctions plus simples (cordes, tangentes, inégalités), puis on intègre.
---
