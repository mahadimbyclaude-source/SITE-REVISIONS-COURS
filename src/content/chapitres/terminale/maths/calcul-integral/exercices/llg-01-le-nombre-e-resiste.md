---
titre: Le nombre e résiste aux fractions, et au second degré
type: llg
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - calcul-integral
  - suites
ordre: 1
enonce: |
  Pour tout entier naturel $n$, on pose

  $$
  I_n = \int_0^1 (1 - t)^n\,\mathrm{e}^{t}\,\mathrm{d}t \qquad \text{et} \qquad J_n = \int_0^1 (1 - t)^n\,\mathrm{e}^{-t}\,\mathrm{d}t.
  $$

  On rappelle que $n! = 1 \times 2 \times \cdots \times n$ et $0! = 1$.

  1. Montrer que, pour tout $n \in \N$, $0 < I_n \leq \dfrac{\mathrm{e}}{n + 1}$ et $0 < J_n \leq \dfrac{1}{n + 1}$.
  2. Exprimer $I_{n+1}$ en fonction de $I_n$, puis $J_{n+1}$ en fonction de $J_n$.
  3. Montrer que, pour tout $n \in \N$, il existe deux entiers relatifs $A_n$ et $B_n$ tels que

     $$
     I_n = n!\,\mathrm{e} - A_n \qquad \text{et} \qquad J_n = B_n - (-1)^n\,n!\,\mathrm{e}^{-1}.
     $$
  4. En déduire que $\mathrm{e}$ est irrationnel.
  5. Montrer que $\mathrm{e}$ n’est solution d’aucune équation du second degré à coefficients entiers.
indices:
  - |
    Piste générale : un entier compris strictement entre $0$ et $1$ n’existe pas. Pour 4 et 5, suppose le contraire, puis fabrique un entier trop petit à partir de $I_n$ et de $J_n$.
  - |
    Plus précis : pour 4, si $\mathrm{e} = \dfrac{p}{q}$, regarde le nombre $q\,I_n$ quand $n$ est grand. Pour 5, divise $a\mathrm{e}^2 + b\mathrm{e} + c = 0$ par $\mathrm{e}$, puis multiplie par $n!$.
  - |
    Encore plus précis : pour 5, $a\,I_n - (-1)^n c\,J_n$ est un entier, et il tend vers $0$ : que vaut-il quand $n$ est grand ? Choisis ensuite la parité de $n$ pour que ses deux termes aient le même signe.
correction: |
  > **1. Démarche.** On encadre la fonction sous l’intégrale, puis on utilise la croissance de l’intégrale.

  Pour $t \in \interff{0}{1}$, $(1 - t)^n \geq 0$, $1 \leq \mathrm{e}^t \leq \mathrm{e}$ et $0 < \mathrm{e}^{-t} \leq 1$. Donc

  $$
  (1 - t)^n \leq (1 - t)^n\,\mathrm{e}^t \leq \mathrm{e}\,(1 - t)^n \qquad \text{et} \qquad \mathrm{e}^{-1}(1 - t)^n \leq (1 - t)^n\,\mathrm{e}^{-t} \leq (1 - t)^n.
  $$

  Or $\displaystyle\int_0^1 (1 - t)^n\,\mathrm{d}t = \left[-\frac{(1 - t)^{n+1}}{n + 1}\right]_0^1 = \frac{1}{n + 1}$. Par croissance de l’intégrale :

  $$
  0 < \frac{1}{n + 1} \leq I_n \leq \frac{\mathrm{e}}{n + 1} \qquad \text{et} \qquad 0 < \frac{\mathrm{e}^{-1}}{n + 1} \leq J_n \leq \frac{1}{n + 1}.
  $$

  > **2. Démarche.** On intègre par parties en dérivant la puissance, pour faire baisser l’exposant.

  **Pour $I_{n+1}$.** On pose $u(t) = (1 - t)^{n+1}$ et $v'(t) = \mathrm{e}^t$, donc $u'(t) = -(n + 1)(1 - t)^n$ et $v(t) = \mathrm{e}^t$ :

  $$
  \begin{aligned}
  I_{n+1} &= \Bigl[(1 - t)^{n+1}\,\mathrm{e}^t\Bigr]_0^1 + (n + 1)\int_0^1 (1 - t)^n\,\mathrm{e}^t\,\mathrm{d}t \\
  &= (n + 1)\,I_n - 1.
  \end{aligned}
  $$

  **Pour $J_{n+1}$.** Avec le même $u$ et $v'(t) = \mathrm{e}^{-t}$, donc $v(t) = -\mathrm{e}^{-t}$ :

  $$
  \begin{aligned}
  J_{n+1} &= \Bigl[-(1 - t)^{n+1}\,\mathrm{e}^{-t}\Bigr]_0^1 - (n + 1)\int_0^1 (1 - t)^n\,\mathrm{e}^{-t}\,\mathrm{d}t \\
  &= 1 - (n + 1)\,J_n.
  \end{aligned}
  $$

  > **3. Démarche.** On raisonne par récurrence : les relations de la question 2 transforment des entiers en entiers.

  **Initialisation.** $I_0 = \displaystyle\int_0^1 \mathrm{e}^t\,\mathrm{d}t = \mathrm{e} - 1$ et $J_0 = \displaystyle\int_0^1 \mathrm{e}^{-t}\,\mathrm{d}t = 1 - \mathrm{e}^{-1}$ : on prend $A_0 = 1$ et $B_0 = 1$.

  **Hérédité.** Soit $n \in \N$ pour lequel $A_n$ et $B_n$ existent. Alors

  $$
  I_{n+1} = (n + 1)\bigl(n!\,\mathrm{e} - A_n\bigr) - 1 = (n + 1)!\,\mathrm{e} - \bigl((n + 1)A_n + 1\bigr),
  $$

  et $A_{n+1} = (n + 1)A_n + 1$ est un entier. De même :

  $$
  \begin{aligned}
  J_{n+1} &= 1 - (n + 1)\bigl(B_n - (-1)^n\,n!\,\mathrm{e}^{-1}\bigr) \\
  &= \bigl(1 - (n + 1)B_n\bigr) - (-1)^{n+1}(n + 1)!\,\mathrm{e}^{-1},
  \end{aligned}
  $$

  et $B_{n+1} = 1 - (n + 1)B_n$ est un entier.

  **Conclusion.** Pour tout $n \in \N$, de tels entiers $A_n$ et $B_n$ existent.

  > **4. Démarche.** Si $\mathrm{e}$ était une fraction de dénominateur $q$, $q\,I_n$ serait un entier. Mais il est strictement positif et tend vers $0$ : c’est impossible.

  Supposons $\mathrm{e} = \dfrac{p}{q}$ avec $p$ et $q$ entiers strictement positifs. Pour tout $n \in \N$ :

  $$
  q\,I_n = n!\,p - q\,A_n,
  $$

  qui est un entier. D’après la question 1, $0 < q\,I_n \leq \dfrac{q\,\mathrm{e}}{n + 1}$. Pour $n$ assez grand, $\dfrac{q\,\mathrm{e}}{n + 1} < 1$ : l’entier $q\,I_n$ serait strictement compris entre $0$ et $1$. C’est une contradiction : $\mathrm{e}$ est irrationnel.

  > **5. Démarche.** On divise l’équation par $\mathrm{e}$ pour faire apparaître $\mathrm{e}$ et $\mathrm{e}^{-1}$, que l’on remplace avec la question 3. On obtient encore un entier qui tend vers $0$, donc nul pour $n$ grand. Le choix de la parité de $n$ permet de conclure.

  Supposons qu’il existe des entiers $a$, $b$ et $c$, avec $a \neq 0$, tels que $a\mathrm{e}^2 + b\mathrm{e} + c = 0$. En divisant par $\mathrm{e}$, puis en multipliant par $n!$ :

  $$
  a\,n!\,\mathrm{e} + b\,n! + c\,n!\,\mathrm{e}^{-1} = 0.
  $$

  D’après la question 3, $n!\,\mathrm{e} = I_n + A_n$ et $n!\,\mathrm{e}^{-1} = (-1)^n(B_n - J_n)$, car $(-1)^n \times (-1)^n = 1$. Donc

  $$
  a\,I_n - (-1)^n c\,J_n = -a\,A_n - b\,n! - (-1)^n c\,B_n.
  $$

  Le membre de droite est un entier. Le membre de gauche vérifie, d’après l’inégalité triangulaire et la question 1,

  $$
  \bigl|a\,I_n - (-1)^n c\,J_n\bigr| \leq \frac{|a|\,\mathrm{e} + |c|}{n + 1}.
  $$

  Le majorant tend vers $0$ : il existe un rang $N$ à partir duquel il est strictement inférieur à $1$. Un entier de valeur absolue strictement inférieure à $1$ est nul, donc, pour tout $n \geq N$ :

  $$
  a\,I_n = (-1)^n c\,J_n.
  $$

  Comme $a \neq 0$ et $I_n > 0$, le membre de gauche est non nul et a toujours le signe de $a$. Le membre de droite n’est donc pas nul non plus, ce qui impose $c \neq 0$. Comme $J_n > 0$, il a le signe de $(-1)^n c$, qui change quand on passe de $n$ à $n + 1$. L’égalité ne peut donc pas être vraie à la fois pour $n = N$ et pour $n = N + 1$ : c’est une contradiction.

  Le nombre $\mathrm{e}$ n’est solution d’aucune équation du second degré à coefficients entiers. Il est donc « plus irrationnel » que $\sqrt{2}$, qui est solution de $x^2 - 2 = 0$.

  **À retenir.** Pour montrer qu’un nombre est irrationnel, on construit une suite de quantités strictement positives qui tend vers $0$ et qui serait formée d’entiers si le nombre était rationnel. Les intégrales sont idéales pour cela : elles sont faciles à encadrer, et l’intégration par parties fait apparaître des entiers.
---
