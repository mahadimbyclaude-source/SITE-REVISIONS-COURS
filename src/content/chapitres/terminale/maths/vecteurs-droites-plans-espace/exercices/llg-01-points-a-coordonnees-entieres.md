---
titre: Des points à coordonnées entières
type: llg
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - vecteurs-droites-plans-espace
  - Produit scalaire (Première)
ordre: 1
enonce: |
  L’espace est muni d’un repère orthonormé. Un point est dit **entier** si ses trois coordonnées sont des nombres entiers relatifs. On rappelle que $\sqrt{2}$ et $\sqrt{3}$ sont irrationnels.

  1. On choisit neuf points entiers de l’espace, tous différents. Montrer que l’on peut toujours en trouver deux dont le milieu est aussi un point entier. Le résultat reste-t-il vrai avec huit points ?
  2. Montrer qu’une droite qui passe par deux points entiers différents en contient une infinité.
  3. Donner un exemple de droite qui contient exactement un point entier, puis un exemple de droite, non parallèle aux axes du repère, qui n’en contient aucun.
  4. Montrer que, dans le plan muni d’un repère orthonormé, il n’existe pas de triangle équilatéral dont les trois sommets sont à coordonnées entières.
  5. Dans l’espace, existe-t-il un triangle équilatéral dont les sommets sont des points entiers ? Un tétraèdre régulier ?
indices:
  - |
    Piste générale : pour 1, le milieu de deux points est entier selon la parité de leurs coordonnées. Combien y a-t-il de « profils de parité » possibles pour un point ? Pour 4, raisonne par l’absurde et calcule une même quantité de deux façons.
  - |
    Plus précis : pour 3, une droite dirigée par $\vec{u}(1\,;\,\sqrt{2}\,;\,0)$. Pour 4, avec $\overrightarrow{AB}(a\,;\,b)$ et $\overrightarrow{AC}(c\,;\,d)$, développe $(ac + bd)^2 + (ad - bc)^2$, puis utilise $\widehat{BAC} = 60°$. Pour 5, pense aux sommets d’un cube.
correction: |
  > **1. Démarche.** Le milieu de deux points entiers est entier exactement quand leurs coordonnées ont, une à une, la même parité. On classe donc les points selon la parité de leurs coordonnées, et on compte les classes.

  Le milieu de $A(x\,;\,y\,;\,z)$ et $B(x'\,;\,y'\,;\,z')$ a pour coordonnées $\left(\dfrac{x + x'}{2}\,;\,\dfrac{y + y'}{2}\,;\,\dfrac{z + z'}{2}\right)$. Il est entier si et seulement si $x$ et $x'$ ont la même parité, ainsi que $y$ et $y'$, et $z$ et $z'$.

  Chaque coordonnée est paire ou impaire : il y a $2 \times 2 \times 2 = 8$ profils possibles, comme (pair, pair, impair). Avec neuf points et huit profils, deux points au moins ont le même profil : leur milieu est entier.

  **Avec huit points**, c’est faux : les huit sommets du cube, c’est-à-dire les points dont les coordonnées valent $0$ ou $1$, ont huit profils différents. Le milieu de deux d’entre eux n’est jamais entier.

  > **2. Démarche.** On écrit une représentation paramétrique avec un vecteur directeur à coordonnées entières, puis on donne au paramètre des valeurs entières.

  Soit $A(x\,;\,y\,;\,z)$ et $B$ deux points entiers différents. Le vecteur $\overrightarrow{AB}(\alpha\,;\,\beta\,;\,\gamma)$ a des coordonnées entières et n’est pas nul. La droite $(AB)$ a pour représentation paramétrique

  $$
  \begin{cases} X = x + t\alpha \\ Y = y + t\beta \\ Z = z + t\gamma \end{cases} \qquad t \in \R.
  $$

  Pour tout entier relatif $t$, le point obtenu est entier. Deux valeurs différentes de $t$ donnent deux points différents, car $\overrightarrow{AB} \neq \vec{0}$. La droite contient donc une infinité de points entiers.

  > **3. Démarche.** On choisit un vecteur directeur « irrationnel » : deux coordonnées ne peuvent plus être entières en même temps, sauf par exception.

  **Exactement un.** Soit $d$ la droite passant par l’origine $O$ et dirigée par $\vec{u}(1\,;\,\sqrt{2}\,;\,0)$. Ses points sont $(t\,;\,t\sqrt{2}\,;\,0)$ avec $t \in \R$. Si un tel point est entier, $t$ et $t\sqrt{2}$ sont entiers. Si $t \neq 0$, alors $\sqrt{2} = \dfrac{t\sqrt{2}}{t}$ serait rationnel, ce qui est faux. Donc $t = 0$ : le seul point entier de $d$ est $O$.

  **Aucun.** On décale la droite : soit $d'$ la droite passant par $\left(0\,;\,0\,;\,\dfrac{1}{2}\right)$ et dirigée par $\vec{u}$. Tous ses points ont pour cote $\dfrac{1}{2}$, qui n’est pas un entier : elle ne contient aucun point entier. Elle n’est parallèle à aucun axe, car $\vec{u}$ a deux coordonnées non nulles.

  > **4. Démarche.** On suppose qu’un tel triangle existe. Le produit scalaire et une identité remarquable donnent alors une égalité entre nombres entiers qui contiendrait $\sqrt{3}$.

  Supposons $ABC$ équilatéral, à sommets de coordonnées entières. On note $\overrightarrow{AB}(a\,;\,b)$ et $\overrightarrow{AC}(c\,;\,d)$, où $a$, $b$, $c$ et $d$ sont entiers, et $s = AB^2 = AC^2$, qui est un entier strictement positif.

  En développant, on vérifie l’identité

  $$
  (ac + bd)^2 + (ad - bc)^2 = (a^2 + b^2)(c^2 + d^2),
  $$

  car les doubles produits $2abcd$ et $-2abcd$ s’annulent. Le membre de droite vaut $AB^2 \times AC^2 = s^2$.

  D’autre part, $ac + bd = \overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AC \times \cos 60° = \dfrac{s}{2}$. Donc

  $$
  (ad - bc)^2 = s^2 - \frac{s^2}{4} = \frac{3s^2}{4}, \qquad \text{d’où} \qquad |ad - bc| = \frac{s\sqrt{3}}{2}.
  $$

  Alors $\sqrt{3} = \dfrac{2\,|ad - bc|}{s}$ serait le quotient de deux entiers : c’est faux, car $\sqrt{3}$ est irrationnel. Il n’existe pas de tel triangle.

  > **5. Démarche.** Dans l’espace, il y a plus de place. On cherche parmi les sommets d’un cube, dont les diagonales des faces ont toutes la même longueur.

  On considère les points $O(0\,;\,0\,;\,0)$, $P(1\,;\,1\,;\,0)$, $Q(1\,;\,0\,;\,1)$ et $R(0\,;\,1\,;\,1)$, quatre sommets d’un cube d’arête $1$.

  - $OP^2 = 1 + 1 + 0 = 2$, et de même $OQ^2 = 2$ et $OR^2 = 2$.
  - $\overrightarrow{PQ}(0\,;\,-1\,;\,1)$, $\overrightarrow{PR}(-1\,;\,0\,;\,1)$ et $\overrightarrow{QR}(-1\,;\,1\,;\,0)$ : $PQ^2 = PR^2 = QR^2 = 2$.

  Les six longueurs sont égales à $\sqrt{2}$. De plus, les quatre points ne sont pas coplanaires : si $\overrightarrow{OR} = \alpha\,\overrightarrow{OP} + \beta\,\overrightarrow{OQ}$, alors

  $$
  \begin{cases} \alpha + \beta = 0 \\ \alpha = 1 \\ \beta = 1 \end{cases}
  $$

  ce qui est impossible, car $1 + 1 \neq 0$. Donc $OPQR$ est un tétraèdre régulier. En particulier, $OPQ$ est un triangle équilatéral à sommets entiers.

  La réponse est donc oui dans les deux cas : ce qui est impossible dans le plan devient possible dans l’espace.

  **À retenir.** Quand on range plus d’objets que de cases, deux objets sont dans la même case : c’est le principe des tiroirs, et tout l’art est de choisir les cases, ici les parités. Avec des coordonnées entières, on aboutit souvent à une contradiction sur un nombre irrationnel.
---
