---
titre: Sens de variation à l’aide d’une fonction
type: application
notion: Sens de variation
difficulte: Moyen
ordre: 16

enonce: |
  1. Soit $(u_n)$ la suite définie pour tout $n \in \N$ par $u_n = \dfrac{4n + 1}{n + 2}$, et $f$ la fonction définie sur $\interfo{0}{+\infty}$ par $f(x) = \dfrac{4x + 1}{x + 2}$.
     1. Calculer $f'(x)$ et en déduire le sens de variation de $f$ sur $\interfo{0}{+\infty}$.
     2. En déduire le sens de variation de la suite $(u_n)$.
  2. Soit $(v_n)$ la suite définie par $v_0 = 6$ et, pour tout $n \in \N$, $v_{n+1} = 0,5\,v_n + 1$. On remarque que $v_{n+1} = g(v_n)$, où $g$ est la fonction $x \mapsto 0,5x + 1$, croissante sur $\R$.
     1. Calculer $v_1$, $v_2$ et $v_3$. La suite $(v_n)$ semble-t-elle croissante ?
     2. Reprendre la question précédente avec la suite $(w_n)$ définie par $w_0 = 0$ et $w_{n+1} = 0,5\,w_n + 1$.
     3. Expliquer pourquoi la croissance de $g$ ne permet pas de conclure sur le sens de variation de $(v_n)$.

indices:
  - |
    Pour une suite définie par $u_n = f(n)$, les variations de $f$ sur $\interfo{0}{+\infty}$ donnent celles de la suite. Pour dériver un quotient : $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.
  - |
    Dans la partie 2, la suite n’est pas de la forme $v_n = g(n)$ : on applique $g$ au **terme précédent**, pas au rang $n$. Compare ce que donnent $(v_n)$ et $(w_n)$, qui utilisent pourtant la même fonction $g$.

correction: |
  > **1.a. Démarche.** La suite est donnée par une formule explicite $u_n = f(n)$ : on peut donc étudier la fonction $f$ sur $\interfo{0}{+\infty}$. Pour connaître ses variations, on calcule sa dérivée et on étudie son signe.

  **Étape 1 : forme.** $f$ est un quotient $\dfrac{u}{v}$ avec

  - $u(x) = 4x + 1$, donc $u'(x) = 4$ ;
  - $v(x) = x + 2$, donc $v'(x) = 1$.

  Sur $\interfo{0}{+\infty}$, $x + 2 \geq 2 > 0$ : le dénominateur ne s’annule pas, donc $f$ est dérivable.

  **Étape 2 : dérivée.** On applique $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{4(x + 2) - (4x + 1) \times 1}{(x + 2)^2} \\
  &= \frac{4x + 8 - 4x - 1}{(x + 2)^2} \\
  &= \frac{7}{(x + 2)^2}.
  \end{aligned}
  $$

  **Étape 3 : signe.** $7 > 0$ et $(x + 2)^2 > 0$, donc $f'(x) > 0$ pour tout $x \geq 0$.

  **Conclusion.** La fonction $f$ est strictement croissante sur $\interfo{0}{+\infty}$.

  > **1.b. Démarche.** On applique la propriété du cours : si $u_n = f(n)$ et si $f$ est croissante sur $\interfo{0}{+\infty}$, alors la suite est croissante.

  Pour tout $n \in \N$, $u_n = f(n)$, et $f$ est strictement croissante sur $\interfo{0}{+\infty}$. Comme $n < n + 1$, on en déduit $f(n) < f(n + 1)$, c’est-à-dire $u_n < u_{n+1}$.

  **Conclusion.** La suite $(u_n)$ est **strictement croissante**.

  *Vérification avec la différence :*

  $$
  \begin{aligned}
  u_{n+1} - u_n &= \frac{4n + 5}{n + 3} - \frac{4n + 1}{n + 2} \\
  &= \frac{(4n + 5)(n + 2) - (4n + 1)(n + 3)}{(n + 2)(n + 3)} \\
  &= \frac{4n^2 + 13n + 10 - \left(4n^2 + 13n + 3\right)}{(n + 2)(n + 3)} \\
  &= \frac{7}{(n + 2)(n + 3)} > 0.
  \end{aligned}
  $$

  > **2.a. Démarche.** La suite est définie par récurrence : on calcule chaque terme à partir du précédent, puis on observe comment ils évoluent.

  **Étape 1 : calculs.**

  - $v_1 = 0{,}5 \times v_0 + 1 = 0{,}5 \times 6 + 1 = 4$ ;
  - $v_2 = 0{,}5 \times v_1 + 1 = 0{,}5 \times 4 + 1 = 3$ ;
  - $v_3 = 0{,}5 \times v_2 + 1 = 0{,}5 \times 3 + 1 = 2{,}5$.

  **Étape 2 : observation.** $6 > 4 > 3 > 2{,}5$ : les termes diminuent.

  **Conclusion.** La suite $(v_n)$ ne semble pas croissante : elle semble **décroissante**, alors que $g$ est croissante.

  > **2.b. Démarche.** On garde exactement la même relation, donc la même fonction $g$, mais on change le premier terme. On regarde si le comportement change.

  **Étape 1 : calculs.**

  - $w_1 = 0{,}5 \times w_0 + 1 = 0{,}5 \times 0 + 1 = 1$ ;
  - $w_2 = 0{,}5 \times w_1 + 1 = 0{,}5 \times 1 + 1 = 1{,}5$ ;
  - $w_3 = 0{,}5 \times w_2 + 1 = 0{,}5 \times 1{,}5 + 1 = 1{,}75$.

  **Étape 2 : observation.** $0 < 1 < 1{,}5 < 1{,}75$ : cette fois, les termes augmentent.

  **Conclusion.** La suite $(w_n)$ semble **croissante**.

  > **2.c. Démarche.** Pour conclure, on compare les deux expériences : même fonction $g$, mais deux comportements opposés.

  **Étape 1 : ce que dit le cours.** La propriété « $f$ croissante, donc suite croissante » ne concerne que les suites de la forme $u_n = f(n)$, où l’on applique la fonction au **rang** $n$.

  **Étape 2 : ce qui se passe ici.** On applique $g$ au **terme précédent** : $v_{n+1} = g(v_n)$. La propriété ne s’applique donc pas.

  **Étape 3 : les deux exemples le confirment.** $(v_n)$ et $(w_n)$ utilisent la même fonction croissante $g$. Pourtant, l’une semble décroître et l’autre croître : seul le premier terme a changé.

  **Conclusion.** La croissance de $g$ ne suffit pas à déterminer le sens de variation d’une suite définie par $v_{n+1} = g(v_n)$ : il dépend aussi du premier terme.

  **À retenir.** Les variations de $f$ donnent celles de la suite seulement si $u_n = f(n)$ (formule explicite). Pour une suite définie par récurrence $u_{n+1} = f(u_n)$, on revient à la différence $u_{n+1} - u_n$.
---
