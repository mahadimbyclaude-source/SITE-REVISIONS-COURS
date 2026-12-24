---
titre: Tangentes communes à deux paraboles
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - second-degre
  - Vecteurs (Seconde)
ordre: 3
enonce: |
  Dans un repère, on considère la parabole $\mathcal{P}$ d’équation $y = x^2$ et, pour tout réel $c$, la parabole $\mathcal{Q}_c$ d’équation $y = -x^2 + 4x - c$.

  On admet la propriété suivante : *une droite non parallèle à l’axe des ordonnées est tangente à une parabole si et seulement si elle la coupe en un seul point.*

  1. Selon les valeurs de $c$, déterminer le nombre de points d’intersection de $\mathcal{P}$ et $\mathcal{Q}_c$. Lorsqu’elles ne se coupent pas, préciser laquelle est au-dessus de l’autre.
  2. Soit $a$ et $b$ deux réels, et $D$ la droite d’équation $y = ax + b$.
     1. Montrer que $D$ est tangente à $\mathcal{P}$ si et seulement si $b = -\dfrac{a^2}{4}$.
     2. Montrer que $D$ est tangente à $\mathcal{Q}_c$ si et seulement si $(a - 4)^2 = 4(b + c)$.
  3. En déduire que $D$ est tangente à la fois à $\mathcal{P}$ et à $\mathcal{Q}_c$ si et seulement si $b = -\dfrac{a^2}{4}$ et $a^2 - 4a + 8 - 2c = 0$.
  4. Déterminer, selon les valeurs de $c$, le nombre de tangentes communes à $\mathcal{P}$ et $\mathcal{Q}_c$. Comparer avec le résultat de la question 1.
  5. Dans cette question, $c = 4$.
     1. Déterminer une équation de chaque tangente commune, ainsi que ses points de contact avec $\mathcal{P}$ et avec $\mathcal{Q}_4$.
     2. Montrer que les quatre points de contact sont les sommets d’un parallélogramme.
indices:
  - |
    Piste générale : les points d’intersection de deux courbes $y = f(x)$ et $y = g(x)$ ont pour abscisses les solutions de $f(x) = g(x)$. Ici, chaque fois, on obtient une équation du second degré : « un seul point d’intersection » se traduit par « discriminant nul ».
  - |
    Plus précis : pour la question 3, remplace $b$ par $-\dfrac{a^2}{4}$ dans la condition de la question 2.b. Pour la question 4, chaque solution $a$ de $a^2 - 4a + 8 - 2c = 0$ donne une tangente commune : compte les solutions selon le signe du discriminant, qui dépend de $c$.
correction: |
  > **1. Démarche.** Un point $M(x \,;\, y)$ est commun aux deux paraboles si et seulement si ses coordonnées vérifient les deux équations. Par substitution, le système se ramène à une équation du second degré en $x$ ; on compte ses solutions avec le discriminant, qui dépend de $c$. Pour la position, on étudie le signe de la différence des deux expressions.

  **Étape 1 : le système.** Un point est commun aux deux paraboles si et seulement si ses coordonnées vérifient les deux équations.

  $$
  \begin{aligned}
  & \begin{cases} y = x^2 \\ y = -x^2 + 4x - c \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = x^2 \\ x^2 = -x^2 + 4x - c \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = x^2 \\ 2x^2 - 4x + c = 0 \end{cases}
  \end{aligned}
  $$

  **Étape 2 : nombre de solutions.** Chaque solution $x$ de l’équation donne un seul point, d’ordonnée $x^2$. Le discriminant de cette équation est $\Delta = 16 - 8c = 8(2 - c)$.

  - Si $c < 2$ : $\Delta > 0$, deux points d’intersection.
  - Si $c = 2$ : $\Delta = 0$, un seul point, d’abscisse $x = \dfrac{4}{4} = 1$, c’est-à-dire $(1 \,;\, 1)$.
  - Si $c > 2$ : $\Delta < 0$, aucun point d’intersection.

  **Étape 3 : position relative lorsque $c > 2$.** Lorsque $c > 2$, la différence $x^2 - (-x^2 + 4x - c) = 2x^2 - 4x + c$ est un trinôme de discriminant négatif et de coefficient dominant $2 > 0$ : elle est strictement positive pour tout $x$. La parabole $\mathcal{P}$ est donc au-dessus de $\mathcal{Q}_c$.

  **Conclusion.** Les paraboles ont deux points communs si $c < 2$, un seul si $c = 2$ et aucun si $c > 2$.

  > **2.a. Démarche.** On écrit le système des points communs à $D$ et $\mathcal{P}$ et on le ramène, par substitution, à une équation en $x$. $D$ est tangente si et seulement si le système a une seule solution, donc si cette équation a une seule solution, c’est-à-dire si son discriminant est nul.

  $$
  \begin{aligned}
  & \begin{cases} y = x^2 \\ y = ax + b \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = ax + b \\ x^2 - ax - b = 0 \end{cases}
  \end{aligned}
  $$

  $$
  \Delta = a^2 + 4b.
  $$

  $D$ est tangente à $\mathcal{P}$ si et seulement si $a^2 + 4b = 0$, c’est-à-dire $b = -\dfrac{a^2}{4}$.

  > **2.b. Démarche.** Même méthode avec $\mathcal{Q}_c$.

  $$
  \begin{aligned}
  & \begin{cases} y = -x^2 + 4x - c \\ y = ax + b \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = ax + b \\ x^2 + (a - 4)x + b + c = 0 \end{cases}
  \end{aligned}
  $$

  $$
  \Delta = (a - 4)^2 - 4(b + c).
  $$

  $D$ est tangente à $\mathcal{Q}_c$ si et seulement si $(a - 4)^2 = 4(b + c)$.

  > **3. Démarche.** $D$ est tangente aux deux paraboles si et seulement si les deux conditions sont vraies en même temps : c’est un système d’inconnues $a$ et $b$. On le résout par substitution, en remplaçant $b$ par $-\dfrac{a^2}{4}$ dans la seconde équation.

  **Étape 1 : le système.** Les deux conditions des questions 2.a et 2.b doivent être vraies en même temps. On remplace $b$ par $-\dfrac{a^2}{4}$ dans la seconde :

  $$
  \begin{aligned}
  & \begin{cases} b = -\dfrac{a^2}{4} \\ (a - 4)^2 = 4(b + c) \end{cases} \\
  \iff\ & \begin{cases} b = -\dfrac{a^2}{4} \\ (a - 4)^2 = -a^2 + 4c \end{cases}
  \end{aligned}
  $$

  **Étape 2 : simplification de la seconde équation.**

  $$
  \begin{aligned}
  & (a - 4)^2 = -a^2 + 4c \\
  \iff\ & a^2 - 8a + 16 = -a^2 + 4c \\
  \iff\ & 2a^2 - 8a + 16 - 4c = 0 \\
  \iff\ & a^2 - 4a + 8 - 2c = 0.
  \end{aligned}
  $$

  À la dernière ligne, on a divisé par $2$.

  **Conclusion.** $D$ est tangente aux deux paraboles si et seulement si

  $$
  \begin{cases} b = -\dfrac{a^2}{4} \\ a^2 - 4a + 8 - 2c = 0 \end{cases}
  $$

  > **4. Démarche.** Une tangente commune est déterminée par son coefficient directeur $a$, solution de $a^2 - 4a + 8 - 2c = 0$ ($b$ s’en déduit). Le nombre de tangentes communes est donc le nombre de solutions de cette équation en $a$.

  **Étape 1 : le discriminant.** Le discriminant de $a^2 - 4a + 8 - 2c = 0$ (d’inconnue $a$) vaut

  $$
  \begin{aligned}
  \Delta' &= 16 - 4(8 - 2c) \\
  &= 8c - 16 \\
  &= 8(c - 2).
  \end{aligned}
  $$

  **Étape 2 : les trois cas.**

  - Si $c < 2$ : aucune tangente commune.
  - Si $c = 2$ : une seule, avec $a = 2$ et $b = -1$, c’est-à-dire $y = 2x - 1$. Elle passe par $(1 \,;\, 1)$, le point où les deux paraboles se touchent.
  - Si $c > 2$ : deux tangentes communes.

  **Conclusion.** On compare avec la question 1 :

  - quand les paraboles se coupent en deux points ($c < 2$), il n’y a pas de tangente commune ;
  - quand elles se touchent ($c = 2$), il y en a une, au point de contact ;
  - quand elles sont séparées ($c > 2$), il y en a deux.

  > **5.a. Démarche.** On résout $a^2 - 4a + 8 - 2c = 0$ pour $c = 4$, on en déduit $b$, puis on cherche la solution unique (double) de chaque équation d’intersection : c’est l’abscisse du point de contact.

  **Étape 1 : équations des tangentes communes.** Pour $c = 4$, le système de la question 3 devient

  $$
  \begin{cases} b = -\dfrac{a^2}{4} \\ a(a - 4) = 0 \end{cases}
  \iff
  \begin{cases} a = 0 \\ b = 0 \end{cases}
  \ \text{ou}\
  \begin{cases} a = 4 \\ b = -4 \end{cases}
  $$

  **Étape 2 : points de contact.**

  - $a = 0$ et $b = 0$ : la tangente $D_1$ a pour équation $y = 0$.
    - Avec $\mathcal{P}$ : $x^2 = 0$, donc $x = 0$. Point de contact $O(0 \,;\, 0)$.
    - Avec $\mathcal{Q}_4$ : $x^2 - 4x + 4 = 0$, soit $(x - 2)^2 = 0$, donc $x = 2$. Point de contact $B(2 \,;\, 0)$.
  - $a = 4$ et $b = -\dfrac{16}{4} = -4$ : la tangente $D_2$ a pour équation $y = 4x - 4$.
    - Avec $\mathcal{P}$ : $x^2 - 4x + 4 = 0$, donc $x = 2$. Point de contact $C(2 \,;\, 4)$.
    - Avec $\mathcal{Q}_4$ : $x^2 + (4 - 4)x + (-4 + 4) = 0$, soit $x^2 = 0$, donc $x = 0$. Point de contact $E(0 \,;\, -4)$.

  Vérification : $C$ est bien sur $\mathcal{P}$ ($2^2 = 4$) et $E$ sur $\mathcal{Q}_4$ ($-0 + 0 - 4 = -4$).

  **Conclusion.** Les deux tangentes communes sont $D_1 : y = 0$, qui touche les paraboles en $O$ et $B$, et $D_2 : y = 4x - 4$, qui les touche en $C$ et $E$.

  > **5.b. Démarche.** Un quadrilatère $OCBE$ est un parallélogramme si et seulement si $\overrightarrow{OC} = \overrightarrow{EB}$. On compare les coordonnées des deux vecteurs.

  $$
  \overrightarrow{OC} \begin{pmatrix} 2 \\ 4 \end{pmatrix}
  $$

  et

  $$
  \begin{aligned}
  & \overrightarrow{EB} \begin{pmatrix} 2 - 0 \\ 0 - (-4) \end{pmatrix} \\
  =\ & \begin{pmatrix} 2 \\ 4 \end{pmatrix}.
  \end{aligned}
  $$

  Les vecteurs sont égaux, et les points $O$, $C$, $B$ ne sont pas alignés : $OCBE$ est un parallélogramme.

  **À retenir.** Pour une droite et une parabole, « tangente » équivaut à « un seul point commun », c’est-à-dire à « discriminant nul » pour l’équation aux abscisses des points d’intersection. Quand l’inconnue est une droite $y = ax + b$, chaque condition devient une équation en $a$ et $b$ : on obtient un système, que l’on résout par substitution.
---
