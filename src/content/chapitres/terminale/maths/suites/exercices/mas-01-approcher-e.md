---
titre: Approcher le nombre e avec une suite
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - suites
  - Fonction exponentielle (Première)
ordre: 1
enonce: |
  Pour tout entier $n \geq 1$, on pose

  $$
  u_n = \left(1 + \frac{1}{n}\right)^n \qquad \text{et} \qquad v_n = \left(1 + \frac{1}{n}\right)^{n+1}.
  $$

  Le nombre $1 + \dfrac{1}{n}$ se rapproche de $1$, mais l’exposant $n$ devient de plus en plus grand : les opérations sur les limites ne permettent pas de conclure. Le but de l’exercice est de montrer que ces deux suites convergent vers le nombre $\mathrm{e} = \mathrm{e}^1$.

  **Partie A. Une inégalité de Bernoulli élargie**

  1. Montrer par récurrence que, pour tout réel $a \geq -1$ et tout entier naturel $n$, $(1 + a)^n \geq 1 + na$. Le cours démontre cette inégalité pour $a > 0$ : à quel endroit de la démonstration l’hypothèse sur $a$ sert-elle vraiment ?

  **Partie B. La suite $(u_n)$ est croissante**

  2. Calculer $u_1$, $u_2$ et $u_3$ sous forme de fractions.
  3. Montrer que, pour tout entier $n \geq 1$ :
     $$
     \frac{u_{n+1}}{u_n} = \frac{n + 1}{n} \left(1 - \frac{1}{(n + 1)^2}\right)^{n+1}.
     $$
  4. En déduire que la suite $(u_n)$ est croissante.

  **Partie C. Un encadrement de $\mathrm{e}$**

  5. Montrer que, pour tout réel $t$, $\mathrm{e}^t \geq 1 + t$.
  6. En appliquant cette inégalité à $t = \dfrac{1}{n}$, montrer que $u_n \leq \mathrm{e}$ pour tout entier $n \geq 1$.
  7. En l’appliquant à $t = -\dfrac{1}{n + 1}$, montrer que $v_n \geq \mathrm{e}$ pour tout entier $n \geq 1$.
  8. Montrer que la suite $(u_n)$ converge. Montrer ensuite que $0 \leq \mathrm{e} - u_n \leq v_n - u_n \leq \dfrac{\mathrm{e}}{n}$, puis déterminer les limites des suites $(u_n)$ et $(v_n)$.
  9. Montrer que $u_{1000}$ est une valeur approchée de $\mathrm{e}$ à moins de $3 \times 10^{-3}$ près. Quel rang $n$ cet encadrement garantit-il pour obtenir $\mathrm{e}$ à $10^{-6}$ près ? Que penser de la vitesse de convergence ?
indices:
  - |
    Piste générale : pour 1, reprends la démonstration du cours et repère la ligne où l’on multiplie une inégalité par $1 + a$. Pour 3, écris $\left(\dfrac{n}{n + 1}\right)^n = \left(\dfrac{n}{n + 1}\right)^{n+1} \times \dfrac{n + 1}{n}$ pour avoir le même exposant $n + 1$ partout.
  - |
    Plus précis : pour 4, applique la partie A avec $a = -\dfrac{1}{(n + 1)^2}$ et l’exposant $n + 1$. Pour 7, on obtient $\dfrac{n}{n + 1} \leq \mathrm{e}^{-\frac{1}{n + 1}}$ : élève à la puissance $n + 1$, puis passe aux inverses.
correction: |
  > **1. Démarche.** On reprend la récurrence du cours, en vérifiant que l’on multiplie seulement par un nombre positif ou nul.

  Soit $a \geq -1$. Pour $n \in \N$, on note $P(n)$ : $(1 + a)^n \geq 1 + na$.

  **Initialisation.** $(1 + a)^0 = 1$ et $1 + 0 \times a = 1$ : $P(0)$ est vraie.

  **Hérédité.** Soit $n \in \N$ tel que $(1 + a)^n \geq 1 + na$. Comme $1 + a \geq 0$, multiplier les deux membres par $1 + a$ conserve l’inégalité :

  $$
  \begin{aligned}
  (1 + a)^{n+1} &\geq (1 + na)(1 + a) \\
  &= 1 + (n + 1)a + na^2 \\
  &\geq 1 + (n + 1)a,
  \end{aligned}
  $$

  car $na^2 \geq 0$. Donc $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $(1 + a)^n \geq 1 + na$.

  L’hypothèse sur $a$ ne sert qu’à une chose : multiplier par $1 + a$ sans changer le sens de l’inégalité. Il suffit donc que $1 + a \geq 0$, c’est-à-dire $a \geq -1$.

  > **2. Démarche.** Calcul direct.

  $u_1 = 2$, $u_2 = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$ et $u_3 = \left(\dfrac{4}{3}\right)^3 = \dfrac{64}{27} \approx 2{,}37$.

  > **3. Démarche.** On écrit le quotient, on fait apparaître le même exposant $n + 1$, puis on regroupe.

  $$
  \begin{aligned}
  \frac{u_{n+1}}{u_n} &= \left(\frac{n + 2}{n + 1}\right)^{n+1} \times \left(\frac{n}{n + 1}\right)^n \\
  &= \left(\frac{n + 2}{n + 1}\right)^{n+1} \times \left(\frac{n}{n + 1}\right)^{n+1} \times \frac{n + 1}{n} \\
  &= \frac{n + 1}{n} \left(\frac{n(n + 2)}{(n + 1)^2}\right)^{n+1}.
  \end{aligned}
  $$

  Or $n(n + 2) = (n + 1)^2 - 1$, donc $\dfrac{n(n + 2)}{(n + 1)^2} = 1 - \dfrac{1}{(n + 1)^2}$, d’où l’égalité demandée.

  > **4. Démarche.** On minore la parenthèse avec l’inégalité de Bernoulli élargie.

  Avec $a = -\dfrac{1}{(n + 1)^2}$, qui est bien supérieur ou égal à $-1$, et l’exposant $n + 1$ :

  $$
  \begin{aligned}
  \left(1 - \frac{1}{(n + 1)^2}\right)^{n+1} &\geq 1 - \frac{n + 1}{(n + 1)^2} \\
  &= 1 - \frac{1}{n + 1} \\
  &= \frac{n}{n + 1}.
  \end{aligned}
  $$

  Donc $\dfrac{u_{n+1}}{u_n} \geq \dfrac{n + 1}{n} \times \dfrac{n}{n + 1} = 1$. Comme $u_n > 0$, on obtient $u_{n+1} \geq u_n$ : la suite $(u_n)$ est croissante.

  > **5. Démarche.** On étudie la différence $g(t) = \mathrm{e}^t - 1 - t$.

  $g$ est dérivable sur $\R$ et $g'(t) = \mathrm{e}^t - 1$. Comme l’exponentielle est strictement croissante et $\mathrm{e}^0 = 1$, $g'(t) < 0$ pour $t < 0$ et $g'(t) > 0$ pour $t > 0$. Donc $g$ admet un minimum en $0$, égal à $g(0) = 0$ : pour tout réel $t$, $g(t) \geq 0$, c’est-à-dire $\mathrm{e}^t \geq 1 + t$.

  > **6. Démarche.** On élève à la puissance $n$ une inégalité entre nombres positifs.

  Avec $t = \dfrac{1}{n}$ : $0 < 1 + \dfrac{1}{n} \leq \mathrm{e}^{\frac{1}{n}}$. La fonction $x \mapsto x^n$ est croissante sur $\interfo{0}{+\infty}$, donc

  $$
  \begin{aligned}
  u_n &= \left(1 + \frac{1}{n}\right)^n \leq \left(\mathrm{e}^{\frac{1}{n}}\right)^n \\
  &= \mathrm{e}^1 \\
  &= \mathrm{e}.
  \end{aligned}
  $$

  > **7. Démarche.** Même idée avec une inégalité « à l’envers », puis on passe aux inverses, ce qui change le sens.

  Avec $t = -\dfrac{1}{n + 1}$ : $1 - \dfrac{1}{n + 1} = \dfrac{n}{n + 1} \leq \mathrm{e}^{-\frac{1}{n + 1}}$, et $\dfrac{n}{n + 1} > 0$. En élevant à la puissance $n + 1$ :

  $$
  \left(\frac{n}{n + 1}\right)^{n+1} \leq \mathrm{e}^{-1}.
  $$

  Les deux membres sont strictement positifs, et la fonction inverse est décroissante sur $\interoo{0}{+\infty}$ : $\left(\dfrac{n + 1}{n}\right)^{n+1} \geq \mathrm{e}$, c’est-à-dire $v_n \geq \mathrm{e}$.

  > **8. Démarche.** Croissante et majorée donne la convergence ; l’écart $v_n - u_n$ se calcule et tend vers $0$, ce qui permet d’utiliser les gendarmes.

  **Étape 1 : $(u_n)$ converge.** La suite $(u_n)$ est croissante (question 4) et majorée par $\mathrm{e}$ (question 6) : d’après le théorème de convergence monotone, elle converge.

  **Étape 2 : majorer l’écart avec $\mathrm{e}$.** D’après les questions 6 et 7, $u_n \leq \mathrm{e} \leq v_n$, donc $0 \leq \mathrm{e} - u_n \leq v_n - u_n$. De plus :

  $$
  \begin{aligned}
  v_n - u_n &= u_n\left(1 + \frac{1}{n}\right) - u_n \\
  &= \frac{u_n}{n} \leq \frac{\mathrm{e}}{n}.
  \end{aligned}
  $$

  **Étape 3 : limites.** Comme $\lim\limits_{n \to +\infty} \dfrac{\mathrm{e}}{n} = 0$, le théorème des gendarmes donne $\lim\limits_{n \to +\infty} (\mathrm{e} - u_n) = 0$, donc $\lim\limits_{n \to +\infty} u_n = \mathrm{e}$. Enfin $v_n = u_n\left(1 + \dfrac{1}{n}\right)$ tend vers $\mathrm{e} \times 1 = \mathrm{e}$.

  **Conclusion.** Les deux suites convergent vers $\mathrm{e}$.

  > **9. Démarche.** On utilise la majoration de l’erreur $\mathrm{e} - u_n \leq \dfrac{\mathrm{e}}{n}$, avec $\mathrm{e} < 3$.

  **Étape 1 : majorer l’erreur.** $0 \leq \mathrm{e} - u_{1000} \leq \dfrac{\mathrm{e}}{1000} < \dfrac{3}{1000}$. À la calculatrice, $u_{1000} \approx 2{,}7169$ et $\mathrm{e} \approx 2{,}7183$.

  **Étape 2 : trouver un rang suffisant.** Pour avoir $\mathrm{e}$ à $10^{-6}$ près, il suffit que $\dfrac{3}{n} \leq 10^{-6}$, c’est-à-dire $n \geq 3 \times 10^6$. La convergence est **lente** : l’erreur est de l’ordre de $\dfrac{1}{n}$, alors que pour une suite géométrique de raison $\dfrac{1}{2}$, l’erreur est divisée par $2$ à chaque rang.

  **À retenir.** Pour encadrer une puissance $(1 + t)^n$, on dispose de deux outils : l’inégalité de Bernoulli pour la minorer, et l’inégalité $\mathrm{e}^t \geq 1 + t$ pour la majorer, car $(1 + t)^n \leq \mathrm{e}^{nt}$. Quand une suite est coincée entre deux suites dont l’écart tend vers $0$, le théorème des gendarmes donne la limite, et l’écart mesure la précision.
---
