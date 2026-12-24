---
titre: La formule du binôme
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - denombrement
  - suites
ordre: 4

enonce: |
  **Partie A. Une formule de développement**

  1. Développer $(a + b)^2$ et $(a + b)^3$. Comparer les coefficients obtenus avec les lignes $n = 2$ et $n = 3$ du triangle de Pascal.
  2. Soit $n \geq 1$. On développe le produit de $n$ facteurs
     $$
     (a + b)^n = (a + b)(a + b)\cdots(a + b)
     $$
     en choisissant, dans chaque facteur, soit $a$, soit $b$, puis en additionnant tous les produits obtenus. Expliquer pourquoi le terme $a^k b^{n - k}$ apparaît exactement $\dbinom{n}{k}$ fois. En déduire la **formule du binôme** :
     $$
     (a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^k b^{n - k}.
     $$

  **Partie B. Conséquences**

  3. En choisissant bien $a$ et $b$, retrouver que $\displaystyle\sum_{k=0}^{n} \binom{n}{k} = 2^n$, puis montrer que $\displaystyle\sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0$ pour $n \geq 1$.
  4. En déduire qu’un ensemble à $n \geq 1$ éléments possède autant de parties ayant un nombre pair d’éléments que de parties ayant un nombre impair d’éléments. Combien y en a-t-il de chaque sorte ?
  5. Montrer que, pour tout réel $x \geq 0$ et tout entier $n \geq 2$, $(1 + x)^n \geq 1 + nx + \dfrac{n(n - 1)}{2}x^2$.
  6. Application numérique.
     1. À l’aide des trois premiers termes de la formule, donner une valeur approchée de $1,01^{10}$, puis améliorer cette valeur avec le quatrième terme. Comparer avec la calculatrice.
     2. Montrer que $1,01^{100} \geq 2,49$.
  7. Soit $q > 1$. En écrivant $q = 1 + x$ avec $x > 0$, utiliser la question 5 pour montrer que $\lim\limits_{n \to +\infty} \dfrac{q^n}{n} = +\infty$.

indices:
  - |
    Question 2 : un terme $a^k b^{n - k}$ correspond au choix des $k$ facteurs dans lesquels on prend $a$ (on prend $b$ dans les autres). Question 3 : prends $a = b = 1$, puis $a = -1$ et $b = 1$.
  - |
    Question 4 : additionne et soustrais les deux sommes de la question 3. Question 5 : tous les termes de la formule du binôme sont positifs quand $x \geq 0$ ; on garde les trois premiers. Question 7 : $\dfrac{q^n}{n} \geq \dfrac{(n - 1)x^2}{2}$.

correction: |
  > **1. Démarche.** On développe avec les identités remarquables, puis on lit les coefficients.

  **Étape 1 : carré.** $(a + b)^2 = a^2 + 2ab + b^2$, de coefficients $1$, $2$, $1$.

  **Étape 2 : cube.** On multiplie le résultat par $a + b$ :

  $$
  \begin{aligned}
  (a + b)^3 &= (a^2 + 2ab + b^2)(a + b) \\
  &= a^3 + a^2b + 2a^2b + 2ab^2 + ab^2 + b^3 \\
  &= a^3 + 3a^2b + 3ab^2 + b^3.
  \end{aligned}
  $$

  **Conclusion.** Les coefficients $1, 2, 1$ et $1, 3, 3, 1$ sont ceux des lignes $2$ et $3$ du triangle de Pascal.

  > **2. Démarche.** Chaque produit obtenu en développant correspond à un choix de $a$ ou de $b$ dans chacun des $n$ facteurs. On compte les choix qui donnent $a^k b^{n - k}$.

  **Étape 1 : quand obtient-on $a^k b^{n - k}$ ?** Exactement quand on choisit $a$ dans $k$ facteurs, et $b$ dans les $n - k$ autres.

  **Étape 2 : combien de fois ?** Un tel choix est déterminé par les $k$ facteurs dans lesquels on prend $a$. L’ordre ne compte pas : on choisit $k$ facteurs parmi $n$, donc il y a $\dbinom{n}{k}$ façons.

  **Étape 3 : regroupement.** On regroupe les termes identiques, pour $k$ allant de $0$ (que des $b$) à $n$ (que des $a$).

  **Conclusion.** $(a + b)^n = \displaystyle\sum_{k=0}^{n} \binom{n}{k} a^k b^{n - k}$.

  > **3. Démarche.** On choisit des valeurs de $a$ et $b$ qui simplifient $a^k b^{n - k}$.

  **Première somme.** Avec $a = b = 1$, on a $a^k b^{n - k} = 1$ et $(1 + 1)^n = 2^n$ :

  $$
  \sum_{k=0}^{n} \binom{n}{k} = 2^n.
  $$

  **Seconde somme.** Avec $a = -1$ et $b = 1$, on a $a^k b^{n - k} = (-1)^k$ et $(-1 + 1)^n = 0^n = 0$, car $n \geq 1$ :

  $$
  \sum_{k=0}^{n} (-1)^k\binom{n}{k} = 0.
  $$

  > **4. Démarche.** Notons $P$ la somme des $\dbinom{n}{k}$ pour $k$ pair et $I$ celle pour $k$ impair : ce sont les nombres de parties de cardinal pair et impair. La question 3 donne $P + I$ et $P - I$.

  **Étape 1 : traduction.** $\dbinom{n}{k}$ est le nombre de parties à $k$ éléments. On note $P$ la somme de ces nombres pour $k$ pair, et $I$ leur somme pour $k$ impair.

  **Étape 2 : système.** La première somme de la question 3 vaut $P + I$. Dans la seconde, les termes d’indice pair ont le signe $+$ et les autres le signe $-$ : elle vaut $P - I$.

  $$
  \begin{aligned}
  & \begin{cases} P + I = 2^n \\ P - I = 0 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 2P = 2^n \\ I = P \end{cases} \\[6pt]
  \iff\ & \begin{cases} P = 2^{n - 1} \\ I = 2^{n - 1} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** Il y a autant de parties de chaque sorte : $2^{n - 1}$ parties à nombre pair d’éléments et $2^{n - 1}$ à nombre impair.

  > **5. Démarche.** Pour $x \geq 0$, tous les termes $\dbinom{n}{k}x^k$ sont positifs : la somme complète est supérieure à la somme de ses trois premiers termes.

  **Étape 1 : formule du binôme.** Avec $a = x$ et $b = 1$ :

  $$
  (1 + x)^n = \sum_{k=0}^{n} \binom{n}{k} x^k.
  $$

  **Étape 2 : on garde trois termes.** Comme $x \geq 0$, tous les termes sont positifs : en supprimer diminue la somme (ou la laisse égale). Comme $n \geq 2$, les termes $k = 0$, $1$ et $2$ existent :

  $$
  (1 + x)^n \geq \binom{n}{0} + \binom{n}{1}x + \binom{n}{2}x^2.
  $$

  **Conclusion.** $(1 + x)^n \geq 1 + nx + \dfrac{n(n - 1)}{2}x^2$.

  > **6. Démarche.** On utilise la formule avec $x = 0{,}01$ et on garde les premiers termes, qui deviennent vite très petits.

  **6.a.** On prend $n = 10$ et $x = 0{,}01$. Les trois premiers termes donnent :

  $$
  1 + 10 \times 0{,}01 + 45 \times 0{,}0001 = 1{,}1045.
  $$

  Le quatrième terme vaut $\dbinom{10}{3} \times 0{,}01^3 = 120 \times 0{,}000001 = 0{,}00012$. On obtient $1{,}1045 + 0{,}00012 = 1{,}10462$.

  La calculatrice donne $1{,}01^{10} \approx 1{,}104622$ : quatre termes suffisent pour avoir cinq décimales exactes.

  **6.b.** On applique la question 5 avec $n = 100$ et $x = 0{,}01$ :

  $$
  \begin{aligned}
  1{,}01^{100} &\geq 1 + 100 \times 0{,}01 + \frac{100 \times 99}{2} \times 0{,}0001 \\
  &= 1 + 1 + 0{,}495 \\
  &= 2{,}495.
  \end{aligned}
  $$

  **Conclusion.** $1{,}01^{100} \geq 2{,}495 \geq 2{,}49$.

  > **7. Démarche.** On minore $q^n$ grâce à la question 5, on divise par $n$, et on utilise le théorème de comparaison.

  **Étape 1 : minoration.** Pour $n \geq 2$, la question 5 donne $q^n = (1 + x)^n \geq \dfrac{n(n - 1)}{2}x^2$, car les deux autres termes, $1$ et $nx$, sont positifs.

  **Étape 2 : division par $n > 0$.**

  $$
  \frac{q^n}{n} \geq \frac{(n - 1)x^2}{2}.
  $$

  **Étape 3 : limite.** $x^2 > 0$, donc $\dfrac{(n - 1)x^2}{2}$ tend vers $+\infty$.

  **Conclusion.** Par comparaison, $\lim\limits_{n \to +\infty} \dfrac{q^n}{n} = +\infty$.

  **À retenir.** Dans le développement de $(a + b)^n$, le coefficient de $a^k b^{n - k}$ est $\dbinom{n}{k}$ : c’est le nombre de façons de choisir les $k$ facteurs qui fournissent $a$. Cette formule donne des sommes de coefficients binomiaux et des minorations utiles pour les limites.
---
