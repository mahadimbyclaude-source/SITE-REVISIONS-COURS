---
titre: Les triangles rectangles parfaits
type: olympiade
theme: Géométrie
difficulte: Difficile
duree_estimee: 50
ordre: 5
enonce: |
  On dit qu’un triangle rectangle est **parfait** si ses trois côtés sont des entiers et si son aire est égale à son périmètre. On note $a$ et $b$ les côtés de l’angle droit, avec $a \leq b$, et $c$ l’hypoténuse.

  1. Vérifier que le triangle de côtés $6$, $8$ et $10$ est parfait.
  2. Montrer que, si le triangle est parfait, alors $c = \dfrac{ab}{2} - a - b$.
  3. En utilisant le théorème de Pythagore, montrer que $(a - 4)(b - 4) = 8$.
  4. En déduire tous les triangles rectangles parfaits.
  5. Le **cercle inscrit** dans un triangle est le cercle tangent aux trois côtés. On note $r$ son rayon. En découpant le triangle en trois à partir du centre de ce cercle, montrer que l’aire d’un triangle vaut $\dfrac{r \times p}{2}$, où $p$ est le périmètre. Que vaut $r$ pour un triangle parfait ?
  6. Trouver tous les triangles rectangles à côtés entiers dont le cercle inscrit a pour rayon $4$.
indices:
  - |
    Piste générale : pour la question 3, remplace $c$ dans $a^2 + b^2 = c^2$, développe, puis simplifie par $ab$. Il faut ensuite factoriser, comme dans « Aire égale périmètre » à l’étape 3.
  - |
    Plus précis : écris $c = \dfrac{ab}{2} - (a + b)$ et développe comme $(u - v)^2$. Le terme $(a + b)^2$ fait apparaître $a^2 + b^2$, qui se simplifie. Pour la question 6, l’aire vaut le double du périmètre : refais les mêmes calculs.
correction: |
  > **1. Démarche.** On vérifie que le triangle est rectangle, puis on compare l’aire et le périmètre.

  - $6^2 + 8^2 = 36 + 64 = 100 = 10^2$ : il est rectangle.
  - Son aire vaut $\dfrac{6 \times 8}{2} = 24$ et son périmètre $6 + 8 + 10 = 24$.

  **Conclusion.** Ce triangle est parfait.

  > **2. Démarche.** On écrit l’égalité de l’aire et du périmètre, puis on isole $c$.

  $$
  \begin{aligned}
  & \frac{ab}{2} = a + b + c \\
  \iff\ & c = \frac{ab}{2} - a - b
  \end{aligned}
  $$

  > **3. Démarche.** On élève au carré l’expression de $c$, on la compare à $a^2 + b^2$, puis on simplifie et on factorise.

  **Étape 1 : développer $c^2$.** On écrit $c = \dfrac{ab}{2} - (a + b)$ :

  $$
  c^2 = \frac{a^2b^2}{4} - ab(a + b) + (a + b)^2
  $$

  **Étape 2 : utiliser Pythagore.** On a $c^2 = a^2 + b^2$ et $(a + b)^2 = a^2 + b^2 + 2ab$. Les carrés $a^2$ et $b^2$ se simplifient :

  $$
  0 = \frac{a^2b^2}{4} - ab(a + b) + 2ab
  $$

  **Étape 3 : diviser par $ab$.** Comme $ab \neq 0$ :

  $$
  0 = \frac{ab}{4} - (a + b) + 2
  $$

  **Étape 4 : factoriser.** On multiplie par $4$, puis on ajoute $8$ des deux côtés :

  $$
  \begin{aligned}
  & ab - 4a - 4b + 8 = 0 \\
  \iff\ & ab - 4a - 4b + 16 = 8 \\
  \iff\ & (a - 4)(b - 4) = 8
  \end{aligned}
  $$

  **Conclusion.** Si le triangle est parfait, alors $(a - 4)(b - 4) = 8$.

  > **4. Démarche.** On cherche deux entiers de produit $8$, puis on vérifie que les triangles trouvés conviennent vraiment.

  **Étape 1 : les facteurs négatifs.** Comme $a \geq 1$ et $b \geq 1$, les deux facteurs sont au moins égaux à $-3$. Or $8 = (-1) \times (-8) = (-2) \times (-4)$ : dans les deux cas, un facteur est trop petit.

  **Étape 2 : les facteurs positifs.** Avec $a \leq b$ :

  - $a - 4 = 1$ et $b - 4 = 8$ : $a = 5$, $b = 12$, donc $c = 30 - 17 = 13$ ;
  - $a - 4 = 2$ et $b - 4 = 4$ : $a = 6$, $b = 8$, donc $c = 24 - 14 = 10$.

  **Étape 3 : vérifier.** $5^2 + 12^2 = 169 = 13^2$, l’aire vaut $30$ et le périmètre $5 + 12 + 13 = 30$. Le triangle $6$, $8$, $10$ a été vérifié à la question 1.

  **Conclusion.** Il y a exactement deux triangles rectangles parfaits : $(5\,;\,12\,;\,13)$ et $(6\,;\,8\,;\,10)$.

  > **5. Démarche.** On relie le centre du cercle aux trois sommets. Chaque petit triangle a pour hauteur un rayon.

  **Étape 1 : les trois triangles.** Soit $\Omega$ le centre du cercle inscrit. Le cercle est tangent à chaque côté, donc le rayon est perpendiculaire au côté. Les trois petits triangles ont pour bases $a$, $b$ et $c$, et pour hauteur $r$.

  **Étape 2 : l’aire totale.**

  $$
  \begin{aligned}
  & \frac{r \times a}{2} + \frac{r \times b}{2} + \frac{r \times c}{2} \\
  =\ & \frac{r(a + b + c)}{2} \\
  =\ & \frac{r \times p}{2}
  \end{aligned}
  $$

  **Étape 3 : le cas parfait.** L’aire est égale au périmètre : $\dfrac{r \times p}{2} = p$, donc $r = 2$.

  **Conclusion.** L’aire vaut $\dfrac{r \times p}{2}$. Un triangle est parfait exactement quand son cercle inscrit a pour rayon $2$.

  > **6. Démarche.** Si $r = 4$, l’aire vaut $2p$. On refait les calculs des questions 2 à 4 avec cette nouvelle condition.

  **Étape 1 : isoler $c$.** $\dfrac{ab}{2} = 2(a + b + c)$ donne $c = \dfrac{ab}{4} - (a + b)$.

  **Étape 2 : utiliser Pythagore.** Comme à la question 3, on élève au carré, on simplifie, puis on divise par $ab$ :

  $$
  0 = \frac{ab}{16} - \frac{a + b}{2} + 2
  $$

  **Étape 3 : factoriser.** On multiplie par $16$ :

  $$
  \begin{aligned}
  & ab - 8a - 8b + 32 = 0 \\
  \iff\ & (a - 8)(b - 8) = 32
  \end{aligned}
  $$

  **Étape 4 : les facteurs.** Les facteurs sont au moins égaux à $-7$. S’ils étaient négatifs, l’un vaudrait au plus $-8$, car $32 = 1 \times 32 = 2 \times 16 = 4 \times 8$ : c’est impossible. Il reste :

  - $a = 9$ et $b = 40$ : $c = 90 - 49 = 41$ ;
  - $a = 10$ et $b = 24$ : $c = 60 - 34 = 26$ ;
  - $a = 12$ et $b = 16$ : $c = 48 - 28 = 20$.

  On vérifie : $9^2 + 40^2 = 41^2$, $10^2 + 24^2 = 26^2$ et $12^2 + 16^2 = 20^2$.

  **Conclusion.** Il y a trois triangles : $(9\,;\,40\,;\,41)$, $(10\,;\,24\,;\,26)$ et $(12\,;\,16\,;\,20)$.

  **À retenir.** On a d’abord cherché des conditions **nécessaires**, qui ont réduit le problème à quelques cas. Il ne faut jamais oublier la seconde moitié du travail : vérifier que chaque cas trouvé convient.
---
