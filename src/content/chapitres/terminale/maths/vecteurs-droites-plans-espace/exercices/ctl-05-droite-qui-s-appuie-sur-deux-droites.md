---
titre: Une droite qui s’appuie sur deux droites
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - vecteurs-droites-plans-espace
ordre: 5

enonce: |
  L’espace est muni d’un repère orthonormé $\left(O\,;\,\vec{\imath},\vec{\jmath},\vec{k}\right)$. On considère les droites

  $$
  d_1 : \begin{cases} x = t \\ y = 0 \\ z = 0 \end{cases} \ (t \in \R) \qquad \text{et} \qquad d_2 : \begin{cases} x = 0 \\ y = s \\ z = 1 \end{cases} \ (s \in \R).
  $$

  On cherche, pour un point $P$ donné, s’il existe une droite passant par $P$ qui coupe à la fois $d_1$ et $d_2$.

  **Partie A. Un premier exemple**

  1. Montrer que les droites $d_1$ et $d_2$ sont non coplanaires.
  2. On prend $P\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$. Soit $M(t\,;\,0\,;\,0)$ un point de $d_1$ et $N(0\,;\,s\,;\,1)$ un point de $d_2$. Montrer que $P$, $M$, $N$ sont alignés si et seulement si $t = 1$ et $s = 1$.
  3. En déduire qu’il existe une unique droite $\Delta$ passant par $P$ et coupant $d_1$ et $d_2$. En donner une représentation paramétrique.

  **Partie B. Cas général**

  On considère maintenant un point $P(a\,;\,b\,;\,c)$ avec $0 < c < 1$.

  4. Montrer qu’il existe une unique droite passant par $P$ qui coupe $d_1$ et $d_2$, et qu’elle coupe $d_1$ au point d’abscisse $\dfrac{a}{1 - c}$ et $d_2$ au point d’ordonnée $\dfrac{b}{c}$.
  5. Vérifier ce résultat avec le point $P$ de la partie A, puis l’appliquer au point $P\left(1\,;\,2\,;\,\dfrac{1}{3}\right)$.
  6. On suppose maintenant $c = 0$ et $b \neq 0$. Montrer qu’aucune droite passant par $P$ ne coupe à la fois $d_1$ et $d_2$. Interpréter géométriquement, en considérant le plan d’équation $z = 0$.

indices:
  - |
    Question 1 : compare les vecteurs directeurs, puis cherche un point commun (regarde la cote). Question 2 : $P$, $M$, $N$ alignés équivaut à l’existence d’un réel $k$ tel que $\overrightarrow{PN} = k\overrightarrow{PM}$. La troisième coordonnée donne $k$ directement.
  - |
    Question 4 : même méthode avec des lettres ; la cote donne $k = -\dfrac{1 - c}{c}$, puis on en déduit $t$ et $s$. Question 6 : si $c = 0$, la cote de $\overrightarrow{PN}$ vaut $1$ et celle de $\overrightarrow{PM}$ vaut $0$. Pense aussi au cas où $N$ et $M$ sont confondus avec $P$.

correction: |
  > **1. Démarche.** On compare les vecteurs directeurs, puis on cherche un point commun.

  Un vecteur directeur de $d_1$ est $\vec{\imath}(1\,;\,0\,;\,0)$, un vecteur directeur de $d_2$ est $\vec{\jmath}(0\,;\,1\,;\,0)$ : ils ne sont pas colinéaires. Un point commun s’écrirait $(t\,;\,0\,;\,0)$ (car sur $d_1$) et $(0\,;\,s\,;\,1)$ (car sur $d_2$). En égalant les coordonnées, on obtient le système $\begin{cases} t = 0 \\ 0 = s \\ 0 = 1 \end{cases}$, dont la troisième équation est impossible : il n’a pas de solution. Les droites ne sont ni parallèles ni sécantes : elles sont non coplanaires.

  > **2. Démarche.** On traduit l’alignement par la colinéarité de $\overrightarrow{PM}$ et $\overrightarrow{PN}$. Comme $\overrightarrow{PM}$ n’est pas nul (la cote de $P$ n’est pas nulle), l’alignement équivaut à $\overrightarrow{PN} = k\overrightarrow{PM}$ pour un réel $k$.

  $\overrightarrow{PM}\left(t - \dfrac{1}{2}\,;\,-\dfrac{1}{2}\,;\,-\dfrac{1}{2}\right)$ et $\overrightarrow{PN}\left(-\dfrac{1}{2}\,;\,s - \dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$. Le système $\overrightarrow{PN} = k\overrightarrow{PM}$ s’écrit

  $$
  \begin{cases} -\dfrac{1}{2} = k\left(t - \dfrac{1}{2}\right) \\[4pt] s - \dfrac{1}{2} = -\dfrac{k}{2} \\[4pt] \dfrac{1}{2} = -\dfrac{k}{2} \end{cases}
  \iff
  \begin{cases} -\dfrac{1}{2} = -t + \dfrac{1}{2} \\[4pt] s - \dfrac{1}{2} = \dfrac{1}{2} \\[4pt] k = -1 \end{cases}
  \iff
  \begin{cases} t = 1 \\ s = 1 \\ k = -1 \end{cases}
  $$

  La troisième équation donne $k = -1$, que l’on remplace dans les deux autres. La première devient $-\dfrac{1}{2} = -t + \dfrac{1}{2}$, soit $t = 1$, et la deuxième $s - \dfrac{1}{2} = \dfrac{1}{2}$, soit $s = 1$. Réciproquement, avec $t = s = 1$ et $k = -1$, les trois équations sont vérifiées.

  > **3. Démarche.** Une droite passant par $P$ et coupant $d_1$ en $M$ et $d_2$ en $N$ contient $P$, $M$, $N$ : ces points sont alignés, donc, d’après la question 2, $M$ et $N$ sont uniques.

  La seule possibilité est $M(1\,;\,0\,;\,0)$ et $N(0\,;\,1\,;\,1)$, et la droite $(MN)$ passe bien par $P$ (milieu de $[MN]$, puisque $k = -1$). La droite $\Delta = (MN)$ est unique ; avec le point $M$ et le vecteur $\overrightarrow{MN}(-1\,;\,1\,;\,1)$ :

  $$
  \Delta : \begin{cases} x = 1 - u \\ y = u \\ z = u \end{cases} \qquad (u \in \R).
  $$

  > **4. Démarche.** On refait le calcul de la question 2 avec des lettres. La condition $0 < c < 1$ garantit que l’on peut diviser par $c$ et par $1 - c$, et que $P$ n’est sur aucune des deux droites.

  $\overrightarrow{PM}(t - a\,;\,-b\,;\,-c)$, non nul car $c \neq 0$, et $\overrightarrow{PN}(-a\,;\,s - b\,;\,1 - c)$. Le système $\overrightarrow{PN} = k\overrightarrow{PM}$ s’écrit

  $$
  \begin{cases} -a = k(t - a) \\ s - b = -kb \\ 1 - c = -kc \end{cases}
  $$

  La troisième équation donne $k = -\dfrac{1 - c}{c}$, qui est non nul. La première donne alors $t - a = -\dfrac{a}{k} = \dfrac{ac}{1 - c}$, soit

  $$
  t = a + \frac{ac}{1 - c} = \frac{a}{1 - c},
  $$

  et la deuxième donne $s = b - kb = b + \dfrac{b(1 - c)}{c} = \dfrac{b}{c}$. Finalement,

  $$
  \begin{cases} -a = k(t - a) \\ s - b = -kb \\ 1 - c = -kc \end{cases}
  \iff
  \begin{cases} t = \dfrac{a}{1 - c} \\[4pt] s = \dfrac{b}{c} \\[4pt] k = -\dfrac{1 - c}{c} \end{cases}
  $$

  Le système a donc une unique solution : les points $M$ et $N$ sont uniques, et la droite $(MN)$, qui passe par $P$, est l’unique droite cherchée. Elle coupe $d_1$ au point d’abscisse $\dfrac{a}{1 - c}$ et $d_2$ au point d’ordonnée $\dfrac{b}{c}$.

  > **5. Démarche.** On remplace $a$, $b$, $c$ par leurs valeurs.

  - Pour $P\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2}\right)$ : $t = \dfrac{0,5}{1 - 0,5} = 1$ et $s = \dfrac{0,5}{0,5} = 1$. On retrouve la partie A.
  - Pour $P\left(1\,;\,2\,;\,\dfrac{1}{3}\right)$ : $1 - c = \dfrac{2}{3}$, donc $t = 1 \times \dfrac{3}{2} = \dfrac{3}{2}$ et $s = 2 \times 3 = 6$. La droite passe par $M\left(\dfrac{3}{2}\,;\,0\,;\,0\right)$ et $N(0\,;\,6\,;\,1)$.

  *Vérification* : $\overrightarrow{PM}\left(\dfrac{1}{2}\,;\,-2\,;\,-\dfrac{1}{3}\right)$ et $\overrightarrow{PN}\left(-1\,;\,4\,;\,\dfrac{2}{3}\right) = -2\,\overrightarrow{PM}$ : les points sont bien alignés.

  > **6. Démarche.** On reprend la condition d’alignement : cette fois, la cote de $\overrightarrow{PM}$ est nulle. On distingue le cas où $M = P$.

  Si $c = 0$, alors $P(a\,;\,b\,;\,0)$ avec $b \neq 0$, donc $P \notin d_1$ (dont les points ont une ordonnée nulle) : pour tout $M \in d_1$, $\overrightarrow{PM}(t - a\,;\,-b\,;\,0)$ est non nul. L’alignement de $P$, $M$, $N$ imposerait $\overrightarrow{PN} = k\overrightarrow{PM}$ ; la cote donnerait $1 = k \times 0$ : impossible. Aucune droite passant par $P$ ne coupe à la fois $d_1$ et $d_2$.

  Interprétation : $P$ et $d_1$ sont dans le plan d’équation $z = 0$. Une droite qui passe par $P$ et coupe $d_1$ (en un point distinct de $P$) est contenue dans ce plan. Or $d_2$ est dans le plan d’équation $z = 1$, parallèle au précédent : elle ne peut pas la couper.

  **À retenir.** Pour trouver une droite qui passe par un point et s’appuie sur deux droites, on écrit un point général de chaque droite (deux paramètres) et on traduit l’alignement par une colinéarité. La discussion des cas particuliers (division par zéro) a souvent une interprétation géométrique : ici, des plans parallèles.
---
