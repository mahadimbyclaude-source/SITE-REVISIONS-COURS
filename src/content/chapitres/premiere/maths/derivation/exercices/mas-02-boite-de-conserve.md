---
titre: La boîte de conserve la plus économique
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - derivation
  - Géométrie dans l’espace (Collège)
ordre: 2
enonce: |
  Une entreprise fabrique des boîtes de conserve cylindriques fermées, d’un volume de $1$ litre, soit $1000 \text{ cm}^3$. On note $r$ le rayon de la base et $h$ la hauteur, en centimètres, avec $r > 0$. On rappelle qu’un cylindre a pour volume $\pi r^2 h$ et pour aire latérale $2\pi r h$.

  **Partie A. Utiliser le moins de métal possible**

  1. Exprimer $h$ en fonction de $r$. Montrer que l’aire totale de métal (les deux disques et la surface latérale) est $S(r) = 2\pi r^2 + \dfrac{2000}{r}$.
  2. Montrer que, pour tout $r > 0$, $S'(r) = \dfrac{4\pi\left(r^3 - \dfrac{500}{\pi}\right)}{r^2}$.
  3. On admet qu’il existe un unique réel $r_0 > 0$ tel que $r_0^3 = \dfrac{500}{\pi}$. Sachant que la fonction cube est strictement croissante sur $\R$, dresser le tableau de variations de $S$ sur $\interoo{0}{+\infty}$. À l’aide de la calculatrice, donner une valeur approchée de $r_0$ au centième.
  4. Sans utiliser de valeur approchée, montrer que la boîte la plus économique a une hauteur égale à son diamètre, puis que son aire vaut $6\pi r_0^2$. En donner une valeur approchée.
  5. Une boîte du commerce de même volume a un rayon de $5$ cm. Calculer l’aire de métal qu’elle utilise et la comparer, en pourcentage, au minimum. Pourquoi l’écart est-il si faible ?

  **Partie B. Tenir compte des chutes**

  En réalité, chaque disque est découpé dans une plaque carrée de côté $2r$, et les chutes des coins sont perdues. La surface latérale est découpée sans perte dans un rectangle.

  6. Montrer que l’aire de métal consommée est $M(r) = 8r^2 + \dfrac{2000}{r}$.
  7. Étudier les variations de $M$ et montrer qu’elle est minimale pour $r = 5$. Calculer alors $h$ et $M(5)$, puis comparer avec $M(r_0)$.

  **Partie C. Pour n’importe quel volume**

  8. On remplace $1000 \text{ cm}^3$ par un volume $V > 0$ quelconque. Montrer que les proportions des boîtes optimales ne dépendent pas de $V$ : $h = 2r$ dans le cas de la partie A et $h = \dfrac{8}{\pi}r$ dans le cas de la partie B.
indices:
  - |
    Piste générale : la contrainte $\pi r^2 h = 1000$ permet d’éliminer $h$, et l’aire ne dépend plus que de $r$. Pour dériver $\dfrac{2000}{r}$, utilise la dérivée de $\dfrac{1}{r}$, puis réduis $S'(r)$ au même dénominateur. Le signe de $S'(r)$ est celui de $r^3 - r_0^3$.
  - |
    Plus précis : ne cherche pas à calculer $r_0$ exactement. Remplace $\pi r_0^3$ par $500$ partout où il apparaît, par exemple $\dfrac{1000}{\pi r_0^2} = \dfrac{1000\, r_0}{\pi r_0^3}$. Pour l’écart de la question 5, pense à la tangente à la courbe de $S$ au point d’abscisse $r_0$.
correction: |
  > **1. Démarche.** On utilise la contrainte de volume pour exprimer $h$, puis on remplace dans l’aire totale.

  $\pi r^2 h = 1000$ donne $h = \dfrac{1000}{\pi r^2}$. L’aire totale est celle des deux disques plus l’aire latérale :

  $$
  \begin{aligned}
  S(r) &= 2\pi r^2 + 2\pi r h \\
  &= 2\pi r^2 + 2\pi r \times \frac{1000}{\pi r^2} \\
  &= 2\pi r^2 + \frac{2000}{r}.
  \end{aligned}
  $$

  > **2. Démarche.** On dérive terme à terme, puis on réduit au même dénominateur et on factorise par $4\pi$.

  $$
  \begin{aligned}
  S'(r) &= 4\pi r - \frac{2000}{r^2} \\
  &= \frac{4\pi r^3 - 2000}{r^2} \\
  &= \frac{4\pi\left(r^3 - \dfrac{500}{\pi}\right)}{r^2},
  \end{aligned}
  $$

  car $4\pi \times \dfrac{500}{\pi} = 2000$.

  > **3. Démarche.** Comme $4\pi > 0$ et $r^2 > 0$, le signe de $S'(r)$ est celui de $r^3 - r_0^3$. La croissance de la fonction cube permet de comparer $r^3$ et $r_0^3$.

  **Étape 1 : signe de $S'(r)$.** La fonction cube étant strictement croissante : si $0 < r < r_0$, alors $r^3 < r_0^3$ et $S'(r) < 0$ ; si $r > r_0$, alors $r^3 > r_0^3$ et $S'(r) > 0$.

  **Étape 2 : tableau de variations.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  r & 0 & & r_0 & & +\infty \\
  \hline
  S'(r) & & - & 0 & + & \\
  \hline
  S & & \searrow & & \nearrow & \\
   & & & S(r_0) & & \\
  \hline
  \end{array}
  $$

  **Étape 3 : minimum et valeur approchée.** $S$ est minimale en $r_0$. Comme $\dfrac{500}{\pi} \approx 159{,}15$, que $5{,}41^3 \approx 158{,}34$ et que $5{,}42^3 \approx 159{,}22$, on a $5{,}41 < r_0 < 5{,}42$, et $r_0 \approx 5{,}42$ cm.

  > **4. Démarche.** On calcule $h$ et $S(r_0)$ en utilisant uniquement la relation $\pi r_0^3 = 500$.

  $$
  \begin{aligned}
  h_0 &= \frac{1000}{\pi r_0^2} \\
  &= \frac{1000\, r_0}{\pi r_0^3} \\
  &= \frac{1000\, r_0}{500} \\
  &= 2r_0.
  \end{aligned}
  $$

  La hauteur est égale au diamètre $2r_0$ : la boîte optimale est aussi haute que large.

  De même, $2000 = 4\pi r_0^3$, donc $\dfrac{2000}{r_0} = 4\pi r_0^2$ et

  $$
  \begin{aligned}
  S(r_0) &= 2\pi r_0^2 + 4\pi r_0^2 \\
  &= 6\pi r_0^2 \approx 553{,}6 \text{ cm}^2.
  \end{aligned}
  $$

  > **5. Démarche.** On calcule $S(5)$, puis l’écart relatif. Pour expliquer sa petitesse, on utilise $S'(r_0) = 0$.

  $S(5) = 2\pi \times 25 + \dfrac{2000}{5} = 50\pi + 400 \approx 557{,}1 \text{ cm}^2$, soit environ $3{,}5 \text{ cm}^2$ de plus que le minimum : un écart d’environ $0{,}6\,\%$.

  Comme $S'(r_0) = 0$, la tangente à la courbe de $S$ au point d’abscisse $r_0$ est horizontale : près de $r_0$, la courbe est presque plate et $S(r)$ varie très peu. Le fabricant peut s’écarter un peu de la forme optimale sans gaspiller beaucoup.

  > **6. Démarche.** Chaque disque consomme maintenant un carré entier de côté $2r$.

  $$
  \begin{aligned}
  M(r) &= 2 \times (2r)^2 + 2\pi r h \\
  &= 8r^2 + \frac{2000}{r}.
  \end{aligned}
  $$

  > **7. Démarche.** Même méthode qu’en partie A : on dérive, on réduit au même dénominateur, et on compare $r^3$ à $125 = 5^3$.

  **Étape 1 : dérivée de $M$.**

  $$
  \begin{aligned}
  M'(r) &= 16r - \frac{2000}{r^2} \\
  &= \frac{16r^3 - 2000}{r^2} \\
  &= \frac{16\left(r^3 - 125\right)}{r^2}.
  \end{aligned}
  $$

  **Étape 2 : signe.** Comme $r^2 > 0$, $M'(r)$ a le signe de $r^3 - 125$. La fonction cube est strictement croissante et $125 = 5^3$ :

  $$
  \begin{aligned}
  r^3 < 125 &\iff r^3 < 5^3 \\
  &\iff r < 5.
  \end{aligned}
  $$

  Donc $M'(r) < 0$ sur $\interoo{0}{5}$ et $M'(r) > 0$ sur $\interoo{5}{+\infty}$.

  **Étape 3 : minimum.** $M$ est décroissante sur $\interof{0}{5}$, puis croissante sur $\interfo{5}{+\infty}$ : elle est minimale en $r = 5$. La hauteur et la quantité de métal correspondantes sont

  $$
  h = \frac{1000}{25\pi} = \frac{40}{\pi} \approx 12{,}73 \text{ cm},
  $$

  $$
  M(5) = 200 + 400 = 600 \text{ cm}^2.
  $$

  **Étape 4 : comparaison avec la partie A.** Pour le rayon $r_0$ de la partie A :

  $$
  M(r_0) = 8r_0^2 + \frac{2000}{r_0} \approx 604{,}0 \text{ cm}^2.
  $$

  **Conclusion.** En tenant compte des chutes, la boîte la plus économique a pour rayon $5$ cm et pour hauteur environ $12{,}73$ cm. Celle de la partie A consomme environ $4 \text{ cm}^2$ de plus. La nouvelle boîte est plus haute ($h \approx 2{,}55\,r$ au lieu de $2r$), comme beaucoup de boîtes du commerce.

  > **8. Démarche.** On reprend les calculs avec $V$ au lieu de $1000$, et on utilise encore uniquement la relation qui caractérise le rayon optimal.

  **Étape 1 : partie A avec un volume $V$.** On a $S(r) = 2\pi r^2 + \dfrac{2V}{r}$ et $S'(r) = \dfrac{4\pi r^3 - 2V}{r^2}$. Comme précédemment, $S$ est minimale pour le rayon $r$ tel que $4\pi r^3 = 2V$, c’est-à-dire $\pi r^3 = \dfrac{V}{2}$. Pour ce rayon, on multiplie le numérateur et le dénominateur de $h$ par $r$ :

  $$
  \begin{aligned}
  h &= \frac{V}{\pi r^2} \\
  &= \frac{Vr}{\pi r^3} \\
  &= Vr \times \frac{2}{V} \\
  &= 2r.
  \end{aligned}
  $$

  **Étape 2 : partie B avec un volume $V$.** On a $M(r) = 8r^2 + \dfrac{2V}{r}$ et $M'(r) = \dfrac{16r^3 - 2V}{r^2}$. $M$ est minimale pour le rayon $r$ tel que $16r^3 = 2V$, c’est-à-dire $r^3 = \dfrac{V}{8}$. Pour ce rayon :

  $$
  \begin{aligned}
  h &= \frac{Vr}{\pi r^3} \\
  &= \frac{Vr}{\pi} \times \frac{8}{V} \\
  &= \frac{8}{\pi}\,r.
  \end{aligned}
  $$

  **Conclusion.** Le rapport $\dfrac{h}{r}$ vaut $2$ dans la partie A et $\dfrac{8}{\pi}$ dans la partie B : il ne dépend pas du volume. Une boîte optimale de $5$ litres a la même forme qu’une boîte optimale de $1$ litre, en plus grand.

  **À retenir.** Dans un problème d’optimisation, on utilise la contrainte (ici le volume) pour n’avoir plus qu’une variable, puis on étudie les variations. Quand on ne sait pas calculer exactement la valeur où l’extremum est atteint (ici $r_0^3 = \dfrac{500}{\pi}$), on travaille avec la **relation qui la caractérise** : c’est elle qui donne $h = 2r_0$ sans aucune valeur approchée.
---
