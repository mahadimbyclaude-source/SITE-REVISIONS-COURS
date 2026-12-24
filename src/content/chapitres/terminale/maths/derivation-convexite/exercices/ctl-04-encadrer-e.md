---
titre: Encadrer le nombre e grâce à la convexité
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - derivation-convexite
  - suites
ordre: 4

enonce: |
  **Partie A. Deux inégalités.**

  1. Justifier que la fonction exponentielle est convexe sur $\R$, et déterminer une équation de sa tangente au point d’abscisse $0$. En déduire que, pour tout réel $x$ :

     $$
     \mathrm{e}^x \geq 1 + x. \qquad (1)
     $$

  2. En appliquant l’inégalité $(1)$ à $-x$, montrer que, pour tout réel $x < 1$ :

     $$
     \mathrm{e}^x \leq \frac{1}{1 - x}. \qquad (2)
     $$

  **Partie B. Deux suites qui encadrent $\mathrm{e}$.** Pour tout entier $n \geq 1$, on pose :

  $$
  u_n = \left(1 + \frac{1}{n}\right)^n \quad \text{et} \quad v_n = \left(1 + \frac{1}{n}\right)^{n+1}.
  $$

  1. En utilisant l’inégalité $(1)$ avec $x = \dfrac{1}{n}$, montrer que $u_n \leq \mathrm{e}$.
  2. En utilisant l’inégalité $(2)$ avec $x = \dfrac{1}{n + 1}$, montrer que $\mathrm{e} \leq v_n$.
  3. Calculer $v_5$ sous forme de fraction, puis sa valeur décimale. En déduire que $\mathrm{e} < 3$.
  4. Montrer que $v_n - u_n = \dfrac{u_n}{n}$, puis que $0 \leq \mathrm{e} - u_n \leq \dfrac{3}{n}$.
  5. En déduire la limite de la suite $(u_n)$.
  6. On considère la fonction Python suivante.

     ```python
     def encadrement(n):
         u = (1 + 1/n)**n
         v = (1 + 1/n)**(n + 1)
         return u, v
     ```

     L’appel `encadrement(300)` renvoie environ `(2.71377, 2.72281)`. Justifier que $u_{300}$ est une valeur approchée de $\mathrm{e}$ à $10^{-2}$ près, et donner un encadrement de $\mathrm{e}$.

indices:
  - |
    Partie A, question 2 : $(1)$ appliquée à $-x$ donne $\mathrm{e}^{-x} \geq 1 - x$. Pour $x < 1$, les deux membres sont strictement positifs : passe à l’inverse, sans oublier que la fonction inverse est décroissante sur $\interoo{0}{+\infty}$.
  - |
    Partie B, questions 1 et 2 : la fonction $x \mapsto x^n$ est croissante sur $\interfo{0}{+\infty}$, et $\left(\mathrm{e}^{\frac{1}{n}}\right)^n = \mathrm{e}$. Vérifie aussi que $\dfrac{1}{1 - \frac{1}{n + 1}} = 1 + \dfrac{1}{n}$.
  - |
    Partie B, question 4 : $v_n = u_n \times \left(1 + \dfrac{1}{n}\right)$. Puis $\mathrm{e} - u_n \leq v_n - u_n$, car $\mathrm{e} \leq v_n$. Question 5 : théorème des gendarmes.

correction: |
  **Partie A**

  > **1. Démarche.** On étudie la dérivée seconde pour la convexité, puis on compare la courbe à sa tangente en $0$.

  **Étape 1 : convexité.** La dérivée seconde de l’exponentielle est $\mathrm{e}^x > 0$ : la fonction est convexe sur $\R$.

  **Étape 2 : tangente.** $\exp(0) = 1$ et $\exp'(0) = 1$, donc $y = 1 \times (x - 0) + 1$, soit $y = x + 1$.

  **Conclusion.** La courbe d’une fonction convexe est au-dessus de ses tangentes : pour tout réel $x$, $\mathrm{e}^x \geq 1 + x$.

  > **2. Démarche.** On remplace $x$ par $-x$ dans l’inégalité $(1)$, puis on passe à l’inverse. Pour cela, les deux membres doivent être strictement positifs : c’est le rôle de la condition $x < 1$.

  **Étape 1 : inégalité $(1)$ appliquée à $-x$.** $\mathrm{e}^{-x} \geq 1 - x$.

  **Étape 2 : passage à l’inverse.** Si $x < 1$, $1 - x > 0$. La fonction inverse est décroissante sur $\interoo{0}{+\infty}$, donc l’ordre change :

  $$
  \frac{1}{\mathrm{e}^{-x}} \leq \frac{1}{1 - x}.
  $$

  **Étape 3 : simplification.** $\dfrac{1}{\mathrm{e}^{-x}} = \mathrm{e}^x$.

  **Conclusion.** Pour tout $x < 1$, $\mathrm{e}^x \leq \dfrac{1}{1 - x}$.

  **Partie B**

  > **1. Démarche.** On choisit $x = \dfrac{1}{n}$ dans $(1)$ pour faire apparaître $1 + \dfrac{1}{n}$, puis on élève à la puissance $n$.

  **Étape 1 : inégalité $(1)$.** $\mathrm{e}^{\frac{1}{n}} \geq 1 + \dfrac{1}{n} > 0$.

  **Étape 2 : puissance $n$.** La fonction $x \mapsto x^n$ est croissante sur $\interfo{0}{+\infty}$ :

  $$
  \left(\mathrm{e}^{\frac{1}{n}}\right)^n \geq \left(1 + \frac{1}{n}\right)^n.
  $$

  Or $\left(\mathrm{e}^{\frac{1}{n}}\right)^n = \mathrm{e}^{\frac{n}{n}} = \mathrm{e}$.

  **Conclusion.** $u_n \leq \mathrm{e}$.

  > **2. Démarche.** On applique $(2)$ avec $x = \dfrac{1}{n + 1}$, on simplifie la fraction, puis on élève à la puissance $n + 1$.

  **Étape 1 : inégalité $(2)$.** $\dfrac{1}{n + 1} < 1$, donc on peut l’utiliser :

  $$
  \begin{aligned}
  \mathrm{e}^{\frac{1}{n + 1}} &\leq \frac{1}{1 - \frac{1}{n + 1}} \\
  &= \frac{1}{\frac{n}{n + 1}} \\
  &= \frac{n + 1}{n} = 1 + \frac{1}{n}.
  \end{aligned}
  $$

  **Étape 2 : puissance $n + 1$.** Les deux membres sont positifs, donc $\mathrm{e} \leq \left(1 + \dfrac{1}{n}\right)^{n+1}$.

  **Conclusion.** $\mathrm{e} \leq v_n$.

  > **3. Démarche.** On remplace $n$ par $5$ et on calcule une puissance de fraction.

  $$
  \begin{aligned}
  v_5 &= \left(1 + \frac{1}{5}\right)^6 \\
  &= \left(\frac{6}{5}\right)^6 \\
  &= \frac{46\,656}{15\,625} \\
  &= 2{,}985984.
  \end{aligned}
  $$

  **Conclusion.** D’après la question 2, $\mathrm{e} \leq v_5 = 2{,}985984 < 3$.

  > **4. Démarche.** On écrit $v_n$ avec un facteur de plus que $u_n$, puis on utilise l’encadrement $u_n \leq \mathrm{e} \leq v_n$.

  **Étape 1 : différence.**

  $$
  \begin{aligned}
  v_n &= \left(1 + \frac{1}{n}\right)^n \times \left(1 + \frac{1}{n}\right) \\
  &= u_n\left(1 + \frac{1}{n}\right) \\
  &= u_n + \frac{u_n}{n}.
  \end{aligned}
  $$

  Donc $v_n - u_n = \dfrac{u_n}{n}$.

  **Étape 2 : encadrement.** On retranche $u_n$ dans $u_n \leq \mathrm{e} \leq v_n$ :

  $$
  0 \leq \mathrm{e} - u_n \leq v_n - u_n = \frac{u_n}{n}.
  $$

  **Étape 3 : majoration.** $u_n \leq \mathrm{e} < 3$, donc $\dfrac{u_n}{n} \leq \dfrac{3}{n}$.

  **Conclusion.** Pour tout $n \geq 1$, $0 \leq \mathrm{e} - u_n \leq \dfrac{3}{n}$.

  > **5. Démarche.** On applique le théorème des gendarmes à l’encadrement précédent.

  $\lim\limits_{n \to +\infty} \dfrac{3}{n} = 0$, et le membre de gauche est constant, égal à $0$. Donc $\mathrm{e} - u_n$ tend vers $0$.

  **Conclusion.** $\lim\limits_{n \to +\infty} u_n = \mathrm{e}$.

  > **6. Démarche.** On utilise la majoration de l’erreur avec $n = 300$, puis l’encadrement $u_n \leq \mathrm{e} \leq v_n$.

  **Étape 1 : erreur.** $0 \leq \mathrm{e} - u_{300} \leq \dfrac{3}{300} = 0{,}01 = 10^{-2}$.

  **Étape 2 : encadrement.** $u_{300} \approx 2{,}71377$ et $v_{300} \approx 2{,}72281$. On arrondit la borne inférieure par défaut et la borne supérieure par excès.

  **Conclusion.** $u_{300}$ est une valeur approchée de $\mathrm{e}$ à $10^{-2}$ près, et $2{,}713 < \mathrm{e} < 2{,}723$.

  *Remarque :* en réalité, $\mathrm{e} \approx 2{,}718\,28$. L’erreur diminue seulement comme $\dfrac{3}{n}$ : la suite converge lentement.

  **À retenir.** Une majoration de l’erreur, comme $\dfrac{3}{n}$, sert deux fois : elle prouve la convergence et elle dit combien de termes calculer pour une précision donnée.
---
