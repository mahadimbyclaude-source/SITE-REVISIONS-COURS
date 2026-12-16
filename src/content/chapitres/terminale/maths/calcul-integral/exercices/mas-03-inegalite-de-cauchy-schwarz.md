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
  P(\lambda) = \int_a^b \left(f(x)^2 + 2\lambda\,f(x)\,g(x) + \lambda^2\,g(x)^2\right)\mathrm{d}x = A + 2\lambda C + \lambda^2 B,
  $$

  par linéarité de l’intégrale ($\lambda$ est une constante).

  > **3. Démarche.** $P$ est un trinôme du second degré en $\lambda$, positif sur $\R$ : il ne peut pas avoir deux racines distinctes.

  Si $B > 0$, $P$ est un trinôme du second degré, de discriminant $\Delta = (2C)^2 - 4AB = 4\left(C^2 - AB\right)$. Si l’on avait $\Delta > 0$, $P$ aurait deux racines distinctes et serait strictement négatif entre elles, du signe contraire de $B$ : c’est impossible car $P(\lambda) \geq 0$ pour tout $\lambda$. Donc $\Delta \leq 0$, c’est-à-dire $C^2 \leq AB$.

  > **4. Démarche.** Une fonction affine positive sur tout $\R$ est constante : son coefficient directeur est nul.

  Si $B = 0$, $P(\lambda) = 2C\lambda + A \geq 0$ pour tout réel $\lambda$. Si l’on avait $C > 0$, on aurait $P(\lambda) < 0$ pour $\lambda < -\dfrac{A}{2C}$ ; si $C < 0$, $P(\lambda) < 0$ pour $\lambda > -\dfrac{A}{2C}$. Dans les deux cas, c’est impossible : $C = 0$.

  Alors $C^2 = 0 = AB$. Dans tous les cas, $C^2 \leq AB$ : c’est l’inégalité de Cauchy-Schwarz.

  > **5. Démarche.** On applique l’inégalité avec $g = 1$, puis on divise par $(b - a)^2$.

  Avec $g(x) = 1$ : $B = b - a$, $C = \displaystyle\int_a^b f(x)\,\mathrm{d}x$, et l’inégalité donne $\left(\displaystyle\int_a^b f(x)\,\mathrm{d}x\right)^2 \leq (b - a)\displaystyle\int_a^b f(x)^2\,\mathrm{d}x$. En divisant par $(b - a)^2 > 0$ :

  $$
  \left(\frac{1}{b - a}\int_a^b f(x)\,\mathrm{d}x\right)^2 \leq \frac{1}{b - a}\int_a^b f(x)^2\,\mathrm{d}x.
  $$

  Le carré de la moyenne est inférieur ou égal à la moyenne des carrés. C’est l’analogue, pour les fonctions, du fait qu’une variance est positive.

  > **6. Démarche.** On écrit $\ln x = \displaystyle\int_1^x 1 \times \frac{1}{t}\,\mathrm{d}t$, puis on applique l’inégalité avec $f(t) = 1$ et $g(t) = \dfrac{1}{t}$, dont les carrés s’intègrent facilement.

  Si $x = 1$, l’inégalité s’écrit $0 \leq 0$. Soit $x > 1$. Sur $\interff{1}{x}$, $f(t) = 1$ et $g(t) = \dfrac{1}{t}$ sont continues, et :

  $$
  \int_1^x f(t)\,g(t)\,\mathrm{d}t = \ln x, \qquad \int_1^x f(t)^2\,\mathrm{d}t = x - 1, \qquad \int_1^x g(t)^2\,\mathrm{d}t = \left[-\frac{1}{t}\right]_1^x = 1 - \frac{1}{x} = \frac{x - 1}{x}.
  $$

  L’inégalité de Cauchy-Schwarz donne $(\ln x)^2 \leq \dfrac{(x - 1)^2}{x}$. Comme $\ln x \geq 0$ et $\dfrac{x - 1}{\sqrt{x}} \geq 0$, la croissance de la racine carrée donne $\ln x \leq \dfrac{x - 1}{\sqrt{x}}$.

  Pour $x = \mathrm{e}$ : $\dfrac{\mathrm{e} - 1}{\sqrt{\mathrm{e}}} \approx 1{,}042$, alors que $\mathrm{e} - 1 \approx 1{,}718$, pour $\ln \mathrm{e} = 1$. Pour $x = 4$ : $\dfrac{3}{2} = 1{,}5$, alors que $x - 1 = 3$, pour $\ln 4 \approx 1{,}386$. La nouvelle inégalité est bien plus précise. Elle l’est même toujours dès que $x > 1$, car $\sqrt{x} > 1$.

  > **7.a. Démarche.** On applique l’inégalité sur $\interff{0}{1}$ avec $f(x) = 1$ et $g(x) = \sqrt{1 + x^3}$ : le carré de $g$ est un polynôme.

  $\displaystyle\int_0^1 1^2\,\mathrm{d}x = 1$ et $\displaystyle\int_0^1 \left(1 + x^3\right)\mathrm{d}x = \left[x + \frac{x^4}{4}\right]_0^1 = \frac{5}{4}$. Donc $I^2 \leq 1 \times \dfrac{5}{4}$, et comme $I \geq 0$ : $I \leq \dfrac{\sqrt{5}}{2} \approx 1{,}118\,0$.

  > **7.b. Démarche.** On étudie le signe de la dérivée seconde. Une fonction concave est au-dessus de ses cordes : ici, la corde entre $u = 0$ et $u = 1$. On intègre ensuite avec $u = x^3$.

  Soit $h(u) = \sqrt{1 + u} = (1 + u)^{\frac{1}{2}}$ sur $\interff{0}{1}$. $h'(u) = \dfrac{1}{2\sqrt{1 + u}}$, qui est décroissante car $\sqrt{1 + u}$ est croissante et positive. Donc $h$ est concave sur $\interff{0}{1}$. (Ou bien : $h''(u) = -\dfrac{1}{4(1 + u)\sqrt{1 + u}} < 0$.)

  La corde entre les points d’abscisses $0$ et $1$ a pour équation $y = 1 + \left(\sqrt{2} - 1\right)u$. Une fonction concave est au-dessus de ses cordes, donc pour tout $u \in \interff{0}{1}$ : $\sqrt{1 + u} \geq 1 + \left(\sqrt{2} - 1\right)u$.

  Pour $x \in \interff{0}{1}$, $x^3 \in \interff{0}{1}$, donc $\sqrt{1 + x^3} \geq 1 + \left(\sqrt{2} - 1\right)x^3$. Par croissance de l’intégrale :

  $$
  I \geq \int_0^1 \left(1 + \left(\sqrt{2} - 1\right)x^3\right)\mathrm{d}x = 1 + \frac{\sqrt{2} - 1}{4} = \frac{3 + \sqrt{2}}{4}.
  $$

  > **7.c. Démarche.** On regroupe les deux inégalités et on calcule l’amplitude.

  $$
  \frac{3 + \sqrt{2}}{4} \leq I \leq \frac{\sqrt{5}}{2}, \qquad \text{soit} \qquad 1{,}103 \leq I \leq 1{,}119.
  $$

  L’amplitude vaut $\dfrac{\sqrt{5}}{2} - \dfrac{3 + \sqrt{2}}{4} \approx 0{,}014\,5 < 0{,}02$. (Une valeur approchée de $I$ obtenue à la calculatrice est $1{,}111\,4$.)

  **À retenir.** Un trinôme du second degré positif pour tout réel a un discriminant négatif ou nul : c’est l’argument de l’inégalité de Cauchy-Schwarz, qui majore une intégrale de produit par des intégrales de carrés. Pour encadrer une intégrale que l’on ne sait pas calculer, on encadre la fonction par des fonctions plus simples (cordes, tangentes, inégalités), puis on intègre.
---
