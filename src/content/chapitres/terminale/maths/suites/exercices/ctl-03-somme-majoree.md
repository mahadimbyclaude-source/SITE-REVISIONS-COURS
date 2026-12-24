---
titre: Une somme croissante et majorée
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - suites
ordre: 3

enonce: |
  Pour tout entier $n \geq 1$, on pose :

  $$
  S_n = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \cdots + \frac{1}{n^2}.
  $$

  1. Calculer $S_1$, $S_2$ et $S_3$.
  2. Montrer que la suite $(S_n)$ est strictement croissante.
  3. Comparer la suite à une suite plus simple.
     1. Montrer que, pour tout entier $n \geq 1$, $\dfrac{1}{(n+1)^2} \leq \dfrac{1}{n} - \dfrac{1}{n+1}$.
     2. En déduire par récurrence que, pour tout entier $n \geq 1$, $S_n \leq 2 - \dfrac{1}{n}$.
  4. Montrer que la suite $(S_n)$ converge, et donner un encadrement de sa limite $\ell$.
  5. On considère la fonction Python suivante.

  ```python
  def somme(n):
      s = 0
      for k in range(1, n + 1):
          s = s + 1 / k**2
      return s
  ```

  Que renvoie `somme(n)` ? L’appel `somme(1000)` renvoie environ $1,6439$ : qu’en déduit-on pour $\ell$ ?

indices:
  - |
    Question 2 : $S_{n+1}$ s’obtient en ajoutant un seul terme à $S_n$, donc $S_{n+1} - S_n = \dfrac{1}{(n+1)^2}$.
  - |
    Question 3.a : réduis $\dfrac{1}{n} - \dfrac{1}{n+1}$ au même dénominateur, puis compare $n(n+1)$ et $(n+1)^2$.
  - |
    Question 3.b : dans l’hérédité, écris $S_{n+1} = S_n + \dfrac{1}{(n+1)^2}$, puis utilise l’hypothèse de récurrence et la question 3.a.
  - |
    Question 4 : une suite croissante qui converge est majorée par sa limite, et le passage à la limite conserve les inégalités larges.

correction: |
  > **1. Démarche.** On ajoute les termes un par un, en réutilisant la somme précédente.

  $$
  \begin{aligned}
  S_1 &= 1 \\
  S_2 &= 1 + \frac{1}{4} = \frac{5}{4} \\
  S_3 &= \frac{5}{4} + \frac{1}{9} = \frac{45}{36} + \frac{4}{36} = \frac{49}{36}
  \end{aligned}
  $$

  > **2. Démarche.** On étudie le signe de $S_{n+1} - S_n$. Les deux sommes ont presque tous leurs termes en commun.

  $S_{n+1}$ contient tous les termes de $S_n$, plus un nouveau terme $\dfrac{1}{(n + 1)^2}$. Donc, pour tout $n \geq 1$ :

  $$
  S_{n+1} - S_n = \frac{1}{(n + 1)^2} > 0.
  $$

  **Conclusion.** La suite $(S_n)$ est strictement croissante.

  > **3.a. Démarche.** On calcule la différence du membre de droite, puis on compare deux fractions de même numérateur $1$ : la plus petite est celle qui a le plus grand dénominateur.

  **Étape 1 : membre de droite.** Pour tout $n \geq 1$ :

  $$
  \begin{aligned}
  \frac{1}{n} - \frac{1}{n + 1} &= \frac{(n + 1) - n}{n(n + 1)} \\
  &= \frac{1}{n(n + 1)}.
  \end{aligned}
  $$

  **Étape 2 : comparaison des dénominateurs.** $n \leq n + 1$. En multipliant par $n + 1 > 0$ :

  $$
  0 < n(n + 1) \leq (n + 1)^2.
  $$

  La fonction inverse est décroissante sur $\interoo{0}{+\infty}$, donc $\dfrac{1}{(n + 1)^2} \leq \dfrac{1}{n(n + 1)}$.

  **Conclusion.** Pour tout $n \geq 1$, $\dfrac{1}{(n + 1)^2} \leq \dfrac{1}{n} - \dfrac{1}{n + 1}$.

  > **3.b. Démarche.** Dans l’hérédité, on ajoute le nouveau terme à l’hypothèse de récurrence, puis on le majore grâce à la question 3.a : un terme $\dfrac{1}{n}$ se simplifie.

  **Étape 1 : propriété.** Pour tout $n \geq 1$, on note $P(n)$ : « $S_n \leq 2 - \dfrac{1}{n}$ ».

  **Étape 2 : initialisation.** $S_1 = 1$ et $2 - \dfrac{1}{1} = 1$ : $P(1)$ est vraie.

  **Étape 3 : hérédité.** Soit $n \geq 1$ tel que $S_n \leq 2 - \dfrac{1}{n}$. Alors

  $$
  \begin{aligned}
  S_{n+1} &= S_n + \frac{1}{(n + 1)^2} \\
  &\leq \left(2 - \frac{1}{n}\right) + \left(\frac{1}{n} - \frac{1}{n + 1}\right) \\
  &= 2 - \frac{1}{n + 1}.
  \end{aligned}
  $$

  Donc $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout entier $n \geq 1$, $S_n \leq 2 - \dfrac{1}{n}$.

  > **4. Démarche.** On a déjà la croissance (question 2). Il manque un majorant **constant**, qui ne dépend pas de $n$ : on l’obtient avec la question 3.b.

  **Étape 1 : majoration.** Pour tout $n \geq 1$, $S_n \leq 2 - \dfrac{1}{n} \leq 2$. La suite est majorée par $2$.

  **Étape 2 : convergence.** $(S_n)$ est croissante et majorée : d’après le théorème de convergence monotone, elle converge vers un réel $\ell$.

  **Étape 3 : encadrement.**

  - Comme $S_n \leq 2$ pour tout $n$, par passage à la limite, $\ell \leq 2$.
  - Une suite croissante convergente est majorée par sa limite : $S_n \leq \ell$ pour tout $n$. En particulier $\ell \geq S_3 = \dfrac{49}{36} \approx 1{,}36$.

  **Conclusion.** $(S_n)$ converge et $\dfrac{49}{36} \leq \ell \leq 2$.

  > **5. Démarche.** On suit la boucle pour comprendre ce que contient `s`, puis on utilise le fait que tous les termes sont inférieurs à $\ell$.

  **Étape 1 : rôle du programme.** `s` part de $0$, puis reçoit $\dfrac{1}{k^2}$ pour $k = 1$, $2$, …, $n$. À la fin, `s` contient $1 + \dfrac{1}{2^2} + \cdots + \dfrac{1}{n^2}$ : la fonction renvoie $S_n$.

  **Étape 2 : interprétation.** $S_{1000} \approx 1{,}6439$. Comme $S_{1000} \leq \ell$, on améliore la minoration : $1{,}64 \leq \ell \leq 2$.

  **Conclusion.** `somme(n)` renvoie $S_n$, et on en déduit $1{,}64 \leq \ell \leq 2$.

  *Remarque :* on peut démontrer que $\ell = \dfrac{\pi^2}{6} \approx 1{,}6449$, mais ce résultat dépasse le programme.

  **À retenir.** Pour montrer qu’une somme converge sans savoir la calculer, on montre qu’elle est croissante (on ajoute des termes positifs) et majorée. Attention, le majorant doit être une constante : $2 - \dfrac{1}{n}$ dépend de $n$, $2$ n’en dépend pas.
---
