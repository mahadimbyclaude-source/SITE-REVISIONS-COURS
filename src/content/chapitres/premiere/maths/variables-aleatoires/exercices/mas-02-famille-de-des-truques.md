---
titre: Une famille de dés truqués
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - variables-aleatoires
  - second-degre
  - Systèmes d’équations (Seconde)
ordre: 2
enonce: |
  Un fabricant produit des dés truqués à six faces, numérotées de $1$ à $6$. Pour chacun de ses dés, la probabilité d’obtenir la face $k$ est de la forme

  $$
  P(X = k) = ak + b \qquad \text{pour } k \in \{1, 2, 3, 4, 5, 6\},
  $$

  où $X$ désigne le résultat d’un lancer et où $a$ et $b$ sont deux réels qui dépendent du dé. On note $m = E(X)$. On donne :

  $$
  1 + 2 + \cdots + 6 = 21, \qquad 1^2 + 2^2 + \cdots + 6^2 = 91, \qquad 1^3 + 2^3 + \cdots + 6^3 = 441.
  $$

  1. Montrer que $21a + 6b = 1$ et $91a + 21b = m$.
  2. En déduire que $a = \dfrac{2m - 7}{35}$ et $b = \dfrac{13 - 3m}{15}$.
  3. Déterminer la loi de $X$ pour le dé d’espérance $m = 4$, et vérifier que c’est bien une loi de probabilité.
  4. Quelles espérances sont possibles ?
     1. Expliquer pourquoi les six probabilités sont positives si et seulement si $P(X = 1) \geq 0$ et $P(X = 6) \geq 0$.
     2. Montrer que $P(X = 1) = \dfrac{14 - 3m}{21}$ et $P(X = 6) = \dfrac{3m - 7}{21}$. En déduire l’ensemble des valeurs possibles de $m$.
     3. Donner la loi de $X$ pour la plus grande valeur possible de $m$. Que remarque-t-on ?
  5. Variance.
     1. Montrer que $E(X^2) = 441a + 91b$, puis que $V(X) = -m^2 + 7m - \dfrac{28}{3}$.
     2. Quel dé de la famille a la plus grande variance ? Le reconnaître. Quels dés ont la plus petite variance ?
     3. Un dé de cette famille peut-il avoir un écart-type égal à $1$ ? égal à $1{,}5$ ? Dans le second cas, donner la ou les espérances correspondantes.
indices:
  - |
    Piste générale : la somme des six probabilités vaut $1$, et $E(X) = \sum k \, P(X = k)$. Développe ces sommes en séparant les termes en $a$ et en $b$ : ce sont les sommes données dans l’énoncé qui apparaissent. Ensuite, c’est un système de deux équations à deux inconnues $a$ et $b$.
  - |
    Plus précis : la suite des nombres $ak + b$ est arithmétique, donc rangée dans l’ordre croissant ou décroissant : la plus petite valeur est atteinte pour $k = 1$ ou pour $k = 6$. Pour la question 5, $V(X)$ est un trinôme en $m$, à étudier sur l’intervalle des valeurs possibles de $m$ trouvé en 4.b.
correction: |
  > **1. Démarche.** On écrit que la somme des probabilités vaut $1$, puis la définition de l’espérance, en regroupant les termes en $a$ et en $b$.

  $$
  \begin{aligned}
  \sum_{k=1}^{6} (ak + b) &= a(1 + 2 + \cdots + 6) + 6b \\
  &= 21a + 6b \\
  &= 1.
  \end{aligned}
  $$

  $$
  \begin{aligned}
  m &= \sum_{k=1}^{6} k(ak + b) \\
  &= a(1^2 + 2^2 + \cdots + 6^2) + b(1 + 2 + \cdots + 6) \\
  &= 91a + 21b.
  \end{aligned}
  $$

  > **2. Démarche.** Les deux égalités de la question 1 forment un système d’inconnues $a$ et $b$. On élimine $b$ par combinaison : on multiplie la première équation par $7$ et la seconde par $2$, pour obtenir $42b$ dans les deux, puis on remplace la seconde par la différence ($L_2 \leftarrow L_2 - L_1$).

  **Étape 1 : élimination de $b$.** On multiplie la première équation par $7$ et la seconde par $2$, pour obtenir $42b$ dans les deux. Puis on remplace la seconde par la différence des deux :

  $$
  \begin{aligned}
  & \begin{cases} 21a + 6b = 1 \\ 91a + 21b = m \end{cases} \\
  \iff\ & \begin{cases} 147a + 42b = 7 \\ 182a + 42b = 2m \end{cases} \\
  \iff\ & \begin{cases} 147a + 42b = 7 \\ 35a = 2m - 7 \end{cases}
  \end{aligned}
  $$

  Donc $a = \dfrac{2m - 7}{35}$.

  **Étape 2 : calcul de $b$.** On reporte $a$ dans la première équation de départ :

  $$
  \begin{aligned}
  6b &= 1 - 21a \\
  &= 1 - \frac{21(2m - 7)}{35} \\
  &= 1 - \frac{3(2m - 7)}{5} \\
  &= \frac{5 - 6m + 21}{5} \\
  &= \frac{26 - 6m}{5},
  \end{aligned}
  $$

  donc $b = \dfrac{26 - 6m}{30} = \dfrac{13 - 3m}{15}$.

  **Conclusion.**

  $$
  \begin{cases} a = \dfrac{2m - 7}{35} \\ b = \dfrac{13 - 3m}{15} \end{cases}
  $$

  > **3. Démarche.** On remplace $m$ par $4$ dans les formules de $a$ et $b$, puis on calcule les six probabilités.

  **Étape 1 : valeurs de $a$ et $b$.** Pour $m = 4$, $a = \dfrac{8 - 7}{35} = \dfrac{1}{35}$ et $b = \dfrac{13 - 12}{15} = \dfrac{1}{15}$.

  **Étape 2 : probabilités.** On met tout au dénominateur $105$ :

  $$
  \begin{aligned}
  P(X = k) &= \frac{k}{35} + \frac{1}{15} \\
  &= \frac{3k}{105} + \frac{7}{105} \\
  &= \frac{3k + 7}{105}.
  \end{aligned}
  $$

  | $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $P(X = k)$ | $\dfrac{10}{105}$ | $\dfrac{13}{105}$ | $\dfrac{16}{105}$ | $\dfrac{19}{105}$ | $\dfrac{22}{105}$ | $\dfrac{25}{105}$ |

  **Étape 3 : c’est bien une loi.** Ces nombres sont positifs, et leur somme vaut

  $$
  \begin{aligned}
  \frac{10 + 13 + 16 + 19 + 22 + 25}{105} &= \frac{105}{105} \\
  &= 1.
  \end{aligned}
  $$

  *Vérification de l’espérance :*

  $$
  \begin{aligned}
  \frac{10 + 26 + 48 + 76 + 110 + 150}{105} &= \frac{420}{105} \\
  &= 4.
  \end{aligned}
  $$

  > **4.a. Démarche.** Les nombres $a + b$, $2a + b$, …, $6a + b$ augmentent (ou diminuent) régulièrement de $a$ : le plus petit est le premier ou le dernier.

  **Étape 1 : la plus petite des six probabilités.** Les nombres $ak + b$, pour $k = 1$, …, $6$, sont des termes consécutifs d’une suite arithmétique de raison $a$.

  - Si $a \geq 0$, ils sont rangés dans l’ordre croissant : le plus petit est $P(X = 1)$.
  - Si $a < 0$, ils sont rangés dans l’ordre décroissant : le plus petit est $P(X = 6)$.

  **Étape 2 : conclusion.** Les six probabilités sont positives si et seulement si la plus petite l’est, ce qui revient à demander $P(X = 1) \geq 0$ et $P(X = 6) \geq 0$.

  *Remarque :* elles sont alors automatiquement inférieures à $1$, car elles sont positives et leur somme vaut $1$.

  > **4.b. Démarche.** On calcule $a + b$ et $6a + b$ au dénominateur commun $105$, puis on résout les deux inéquations.

  **Étape 1 : $P(X = 1)$.**

  $$
  \begin{aligned}
  P(X = 1) &= a + b \\
  &= \frac{3(2m - 7) + 7(13 - 3m)}{105} \\
  &= \frac{6m - 21 + 91 - 21m}{105} \\
  &= \frac{70 - 15m}{105} \\
  &= \frac{14 - 3m}{21}.
  \end{aligned}
  $$

  **Étape 2 : $P(X = 6)$.**

  $$
  \begin{aligned}
  P(X = 6) &= 6a + b \\
  &= \frac{18(2m - 7) + 7(13 - 3m)}{105} \\
  &= \frac{36m - 126 + 91 - 21m}{105} \\
  &= \frac{15m - 35}{105} \\
  &= \frac{3m - 7}{21}.
  \end{aligned}
  $$

  **Étape 3 : inéquations.**

  - $P(X = 1) \geq 0 \iff 14 - 3m \geq 0 \iff m \leq \dfrac{14}{3}$ ;
  - $P(X = 6) \geq 0 \iff 3m - 7 \geq 0 \iff m \geq \dfrac{7}{3}$.

  **Conclusion.** Les espérances possibles sont les réels de l’intervalle $\interff{\frac{7}{3}}{\frac{14}{3}}$.

  > **4.c. Démarche.** On calcule $a$ et $b$ pour $m = \dfrac{14}{3}$.

  **Étape 1 : valeurs de $a$ et $b$.** Pour $m = \dfrac{14}{3}$, on a $2m - 7 = \dfrac{28}{3} - \dfrac{21}{3} = \dfrac{7}{3}$ et $3m = 14$ :

  $$
  \begin{aligned}
  a &= \frac{7}{3} \times \frac{1}{35} \\
  &= \frac{1}{15}
  \end{aligned}
  $$

  et

  $$
  b = \frac{13 - 14}{15} = -\frac{1}{15}.
  $$

  **Étape 2 : loi.** $P(X = k) = \dfrac{k}{15} - \dfrac{1}{15} = \dfrac{k - 1}{15}$ :

  | $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $P(X = k)$ | $0$ | $\dfrac{1}{15}$ | $\dfrac{2}{15}$ | $\dfrac{3}{15}$ | $\dfrac{4}{15}$ | $\dfrac{5}{15}$ |

  **Conclusion.** La face $1$ ne sort jamais : c’est le dé le plus truqué « vers le haut » de la famille.

  > **5.a. Démarche.** Même calcul qu’en 1 avec $k^2$ à la place de $k$, puis formule de König-Huygens $V(X) = E(X^2) - E(X)^2$.

  $$
  \begin{aligned}
  E(X^2) &= \sum_{k=1}^{6} k^2(ak + b) \\
  &= 441a + 91b \\
  &= \frac{63(2m - 7)}{5} + \frac{91(13 - 3m)}{15} \\
  &= \frac{378m - 1323 + 1183 - 273m}{15} \\
  &= \frac{105m - 140}{15}.
  \end{aligned}
  $$

  Donc $E(X^2) = 7m - \dfrac{28}{3}$ et $V(X) = 7m - \dfrac{28}{3} - m^2 = -m^2 + 7m - \dfrac{28}{3}$.

  > **5.b. Démarche.** On étudie le trinôme $V(m) = -m^2 + 7m - \dfrac{28}{3}$ sur $\interff{\frac{7}{3}}{\frac{14}{3}}$ : il est maximal en son sommet, et minimal à une extrémité de l’intervalle.

  **Étape 1 : variations de $V$.** Le coefficient de $m^2$ est $-1 < 0$. Le sommet a pour abscisse $-\dfrac{7}{2 \times (-1)} = \dfrac{7}{2}$, qui est dans l’intervalle. Donc $V$ est croissante sur $\interff{\frac{7}{3}}{\frac{7}{2}}$, puis décroissante sur $\interff{\frac{7}{2}}{\frac{14}{3}}$.

  **Étape 2 : maximum.**

  $$
  \begin{aligned}
  V\left(\frac{7}{2}\right) &= -\frac{49}{4} + \frac{49}{2} - \frac{28}{3} \\
  &= \frac{49}{4} - \frac{28}{3} \\
  &= \frac{147 - 112}{12} \\
  &= \frac{35}{12}.
  \end{aligned}
  $$

  Pour $m = \dfrac{7}{2}$, on a $a = 0$ et $b = \dfrac{1}{6}$ : c’est le **dé équilibré** !

  **Étape 3 : minimum.** Il est atteint à une extrémité de l’intervalle. Les deux extrémités sont symétriques par rapport à $\dfrac{7}{2}$, donc $V$ y prend la même valeur :

  $$
  \begin{aligned}
  V\left(\frac{7}{3}\right) &= -\frac{49}{9} + \frac{49}{3} - \frac{28}{3} \\
  &= \frac{-49 + 147 - 84}{9} \\
  &= \frac{14}{9}.
  \end{aligned}
  $$

  **Conclusion.** La variance est maximale, égale à $\dfrac{35}{12}$, pour le dé équilibré. Elle est minimale, égale à $\dfrac{14}{9}$, pour les deux dés les plus truqués.

  > **5.c. Démarche.** Un écart-type $\sigma$ correspond à une variance $\sigma^2$, qui doit être comprise entre $\dfrac{14}{9}$ et $\dfrac{35}{12}$ d’après 5.b.

  **Étape 1 : comparer la variance aux bornes possibles.**

  - $\sigma = 1$ donne $V = 1 < \dfrac{14}{9}$ : **impossible**.
  - $\sigma = 1{,}5$ donne $V = \dfrac{9}{4}$, et $\dfrac{14}{9} \approx 1{,}56 \leq 2{,}25 \leq \dfrac{35}{12} \approx 2{,}92$ : c’est possible. On résout

  $$
  \begin{aligned}
  & -m^2 + 7m - \frac{28}{3} = \frac{9}{4} \\
  \iff\ & m^2 - 7m + \frac{139}{12} = 0.
  \end{aligned}
  $$

  **Étape 2 : résoudre l’équation du second degré.** $\Delta = 49 - \dfrac{139}{3} = \dfrac{8}{3}$, donc $m = \dfrac{7 \pm \sqrt{\frac{8}{3}}}{2} = \dfrac{7}{2} \pm \dfrac{\sqrt{6}}{3}$, soit $m \approx 2{,}68$ ou $m \approx 4{,}32$. Les deux valeurs sont bien dans $\interff{\frac{7}{3}}{\frac{14}{3}}$ : il y a deux dés qui conviennent.

  **Conclusion.** Seul $\sigma = 1{,}5$ est possible, et il correspond à deux dés, d’espérances $m \approx 2{,}68$ et $m \approx 4{,}32$.

  **À retenir.** Quand une loi dépend de paramètres, on obtient des équations en écrivant que **la somme des probabilités vaut $1$** et en traduisant les informations sur l’espérance. Et il ne faut pas oublier la condition cachée : chaque probabilité doit être **positive**, ce qui limite les valeurs possibles des paramètres.
---
