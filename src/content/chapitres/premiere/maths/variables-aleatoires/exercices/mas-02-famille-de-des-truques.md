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
  \sum_{k=1}^{6} (ak + b) = a(1 + 2 + \cdots + 6) + 6b = 21a + 6b = 1.
  $$

  $$
  m = \sum_{k=1}^{6} k(ak + b) = a(1^2 + 2^2 + \cdots + 6^2) + b(1 + 2 + \cdots + 6) = 91a + 21b.
  $$

  > **2. Démarche.** Les deux égalités de la question 1 forment un système d’inconnues $a$ et $b$. On élimine $b$ par combinaison : on multiplie la première équation par $7$ et la seconde par $2$, pour obtenir $42b$ dans les deux, puis on remplace la seconde par la différence ($L_2 \leftarrow L_2 - L_1$).

  $$
  \begin{cases} 21a + 6b = 1 \\ 91a + 21b = m \end{cases}
  \iff
  \begin{cases} 147a + 42b = 7 \\ 182a + 42b = 2m \end{cases}
  \iff
  \begin{cases} 147a + 42b = 7 \\ 35a = 2m - 7 \end{cases}
  $$

  Donc $a = \dfrac{2m - 7}{35}$. On reporte dans la première équation de départ : $6b = 1 - 21a = 1 - \dfrac{3(2m - 7)}{5} = \dfrac{26 - 6m}{5}$, d’où $b = \dfrac{26 - 6m}{30} = \dfrac{13 - 3m}{15}$. Finalement,

  $$
  \begin{cases} a = \dfrac{2m - 7}{35} \\ b = \dfrac{13 - 3m}{15} \end{cases}
  $$

  > **3. Démarche.** On remplace $m$ par $4$ dans les formules de $a$ et $b$, puis on calcule les six probabilités.

  $a = \dfrac{1}{35}$ et $b = \dfrac{1}{15}$, donc $P(X = k) = \dfrac{k}{35} + \dfrac{1}{15} = \dfrac{3k + 7}{105}$.

  | $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $P(X = k)$ | $\dfrac{10}{105}$ | $\dfrac{13}{105}$ | $\dfrac{16}{105}$ | $\dfrac{19}{105}$ | $\dfrac{22}{105}$ | $\dfrac{25}{105}$ |

  Ces nombres sont positifs et leur somme vaut $\dfrac{10 + 13 + 16 + 19 + 22 + 25}{105} = \dfrac{105}{105} = 1$ : c’est bien une loi de probabilité. Vérification de l’espérance : $\dfrac{10 + 26 + 48 + 76 + 110 + 150}{105} = \dfrac{420}{105} = 4$.

  > **4.a. Démarche.** Les nombres $a + b$, $2a + b$, …, $6a + b$ augmentent (ou diminuent) régulièrement de $a$ : le plus petit est le premier ou le dernier.

  La suite $(ak + b)$ est arithmétique de raison $a$. Si $a \geq 0$, la plus petite des six probabilités est $P(X = 1)$ ; si $a < 0$, c’est $P(X = 6)$. Dans les deux cas, les six probabilités sont positives si et seulement si $P(X = 1) \geq 0$ et $P(X = 6) \geq 0$. (Elles sont alors automatiquement inférieures à $1$, car leur somme vaut $1$.)

  > **4.b. Démarche.** On calcule $a + b$ et $6a + b$ au dénominateur commun $105$, puis on résout les deux inéquations.

  $$
  P(X = 1) = a + b = \frac{3(2m - 7) + 7(13 - 3m)}{105} = \frac{70 - 15m}{105} = \frac{14 - 3m}{21}.
  $$

  $$
  P(X = 6) = 6a + b = \frac{18(2m - 7) + 7(13 - 3m)}{105} = \frac{15m - 35}{105} = \frac{3m - 7}{21}.
  $$

  $P(X = 1) \geq 0 \iff m \leq \dfrac{14}{3}$ et $P(X = 6) \geq 0 \iff m \geq \dfrac{7}{3}$. Les espérances possibles sont les réels de l’intervalle $\interff{\frac{7}{3}}{\frac{14}{3}}$.

  > **4.c. Démarche.** On calcule $a$ et $b$ pour $m = \dfrac{14}{3}$.

  $a = \dfrac{\frac{28}{3} - 7}{35} = \dfrac{\frac{7}{3}}{35} = \dfrac{1}{15}$ et $b = \dfrac{13 - 14}{15} = -\dfrac{1}{15}$, donc $P(X = k) = \dfrac{k - 1}{15}$ :

  | $k$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $P(X = k)$ | $0$ | $\dfrac{1}{15}$ | $\dfrac{2}{15}$ | $\dfrac{3}{15}$ | $\dfrac{4}{15}$ | $\dfrac{5}{15}$ |

  La face $1$ ne sort jamais : c’est le dé le plus truqué « vers le haut » de la famille.

  > **5.a. Démarche.** Même calcul qu’en 1 avec $k^2$ à la place de $k$, puis formule de König-Huygens $V(X) = E(X^2) - E(X)^2$.

  $$
  E(X^2) = \sum_{k=1}^{6} k^2(ak + b) = 441a + 91b = \frac{63(2m - 7)}{5} + \frac{91(13 - 3m)}{15} = \frac{378m - 1323 + 1183 - 273m}{15} = \frac{105m - 140}{15}.
  $$

  Donc $E(X^2) = 7m - \dfrac{28}{3}$ et $V(X) = 7m - \dfrac{28}{3} - m^2 = -m^2 + 7m - \dfrac{28}{3}$.

  > **5.b. Démarche.** On étudie le trinôme $V(m) = -m^2 + 7m - \dfrac{28}{3}$ sur $\interff{\frac{7}{3}}{\frac{14}{3}}$ : il est maximal en son sommet, et minimal à une extrémité de l’intervalle.

  Le sommet a pour abscisse $m = \dfrac{7}{2}$, qui est dans l’intervalle. $V$ est croissante sur $\interff{\frac{7}{3}}{\frac{7}{2}}$ et décroissante sur $\interff{\frac{7}{2}}{\frac{14}{3}}$.

  - Maximum : $V\left(\dfrac{7}{2}\right) = -\dfrac{49}{4} + \dfrac{49}{2} - \dfrac{28}{3} = \dfrac{147 - 112}{12} = \dfrac{35}{12}$. Pour $m = \dfrac{7}{2}$ : $a = 0$ et $b = \dfrac{1}{6}$, c’est le **dé équilibré** !
  - Minimum : $V\left(\dfrac{7}{3}\right) = V\left(\dfrac{14}{3}\right) = -\dfrac{49}{9} + \dfrac{49}{3} - \dfrac{28}{3} = \dfrac{-49 + 63}{9} = \dfrac{14}{9}$, atteint pour les deux dés les plus truqués.

  > **5.c. Démarche.** Un écart-type $\sigma$ correspond à une variance $\sigma^2$, qui doit être comprise entre $\dfrac{14}{9}$ et $\dfrac{35}{12}$ d’après 5.b.

  - $\sigma = 1$ donne $V = 1 < \dfrac{14}{9}$ : **impossible**.
  - $\sigma = 1{,}5$ donne $V = \dfrac{9}{4}$, et $\dfrac{14}{9} \approx 1{,}56 \leq 2{,}25 \leq \dfrac{35}{12} \approx 2{,}92$ : c’est possible. On résout

  $$
  -m^2 + 7m - \frac{28}{3} = \frac{9}{4} \iff m^2 - 7m + \frac{139}{12} = 0.
  $$

  $\Delta = 49 - \dfrac{139}{3} = \dfrac{8}{3}$, donc $m = \dfrac{7 \pm \sqrt{\frac{8}{3}}}{2} = \dfrac{7}{2} \pm \dfrac{\sqrt{6}}{3}$, soit $m \approx 2{,}68$ ou $m \approx 4{,}32$. Les deux valeurs sont bien dans $\interff{\frac{7}{3}}{\frac{14}{3}}$ : il y a deux dés qui conviennent.

  **À retenir.** Quand une loi dépend de paramètres, on obtient des équations en écrivant que **la somme des probabilités vaut $1$** et en traduisant les informations sur l’espérance. Et il ne faut pas oublier la condition cachée : chaque probabilité doit être **positive**, ce qui limite les valeurs possibles des paramètres.
---
