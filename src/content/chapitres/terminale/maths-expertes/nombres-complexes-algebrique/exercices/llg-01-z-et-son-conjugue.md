---
titre: Des équations qui mélangent z et son conjugué
type: llg
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - nombres-complexes-algebrique
ordre: 1
enonce: |
  1. Résoudre dans $\C$ l’équation $z^2 = \overline{z}$.
  2. Résoudre dans $\C$ l’équation $z^3 = \overline{z}$. On pourra commencer par déterminer les valeurs possibles de $|z|$.

  Soit $a$, $b$ et $c$ trois nombres complexes. On étudie l’équation $(E)$ : $az + b\overline{z} = c$, d’inconnue $z \in \C$.

  3. On suppose que $|a| \neq |b|$. Montrer que $(E)$ admet une unique solution et l’exprimer en fonction de $a$, $b$ et $c$.
  4. On suppose que $|a| = |b|$ et que $a \neq 0$. Montrer que $(E)$ a soit aucune solution, soit une infinité de solutions, et donner une condition simple sur $a$, $b$ et $c$ qui permet de savoir dans quel cas on se trouve.
  5. Résoudre $2z + \mathrm{i}\overline{z} = 3$, puis $(1 + \mathrm{i})z + (1 - \mathrm{i})\overline{z} = 2$.
indices:
  - |
    Piste générale : une équation où figurent $z$ et $\overline{z}$ en cache une seconde, son égalité conjuguée. Pour 3, les deux forment un système dont les inconnues sont $z$ et $\overline{z}$.
  - |
    Plus précis : pour 3, multiplie la première équation par $\overline{a}$ et la seconde par $b$, puis soustrais. Pense à vérifier que le nombre obtenu est bien solution. Pour 4, si $\overline{a}c = b\overline{c}$, essaie $z = \dfrac{c}{2a}$, puis cherche à lui ajouter des solutions de $az + b\overline{z} = 0$.
correction: |
  > **1. Démarche.** On passe à la forme algébrique : une égalité entre complexes donne un système de deux équations réelles.

  Soit $z = x + \mathrm{i}y$ avec $x$ et $y$ réels. Alors $z^2 = x^2 - y^2 + 2\mathrm{i}xy$ et $\overline{z} = x - \mathrm{i}y$, donc

  $$
  z^2 = \overline{z} \iff \begin{cases} x^2 - y^2 = x \\ 2xy = -y \end{cases} \iff \begin{cases} x^2 - y^2 = x \\ y(2x + 1) = 0 \end{cases}
  $$

  - **Si $y = 0$** : $x^2 = x$, donc $x = 0$ ou $x = 1$.
  - **Si $x = -\dfrac{1}{2}$** : $\dfrac{1}{4} - y^2 = -\dfrac{1}{2}$, donc $y^2 = \dfrac{3}{4}$ et $y = \dfrac{\sqrt{3}}{2}$ ou $y = -\dfrac{\sqrt{3}}{2}$.

  L’équation a quatre solutions : $0$, $1$, $-\dfrac{1}{2} + \mathrm{i}\dfrac{\sqrt{3}}{2}$ et $-\dfrac{1}{2} - \mathrm{i}\dfrac{\sqrt{3}}{2}$. Une équation avec $\overline{z}$ n’est pas une équation polynomiale : elle peut avoir plus de solutions que son « degré » ne le laisse penser.

  > **2. Démarche.** Prendre le module fait disparaître la différence entre $z$ et $\overline{z}$. On sait alors remplacer $\overline{z}$ par $\dfrac{1}{z}$.

  Si $z^3 = \overline{z}$, alors $|z|^3 = |\overline{z}| = |z|$, donc $|z|\bigl(|z|^2 - 1\bigr) = 0$ : $|z| = 0$ ou $|z| = 1$.

  - **Si $|z| = 0$**, $z = 0$, qui est bien solution.
  - **Si $|z| = 1$**, alors $z\overline{z} = 1$. Comme $z \neq 0$, l’équation équivaut à $z^4 = z\overline{z} = 1$, c’est-à-dire $(z^2 - 1)(z^2 + 1) = 0$, soit $z \in \{1\,;\,-1\,;\,\mathrm{i}\,;\,-\mathrm{i}\}$. Ces quatre nombres sont de module $1$ : ils sont solutions.

  Les solutions sont $0$, $1$, $-1$, $\mathrm{i}$ et $-\mathrm{i}$.

  > **3. Démarche.** On ajoute à $(E)$ son égalité conjuguée et on élimine $\overline{z}$ par combinaison. On raisonne par analyse et synthèse : on trouve d’abord la seule valeur possible, puis on vérifie.

  **Analyse.** Si $z$ est solution, en conjuguant :

  $$
  \begin{cases} az + b\overline{z} = c & (L_1) \\ \overline{b}z + \overline{a}\,\overline{z} = \overline{c} & (L_2) \end{cases}
  $$

  La combinaison $\overline{a}L_1 - bL_2$ élimine $\overline{z}$ et donne $\bigl(a\overline{a} - b\overline{b}\bigr)z = \overline{a}c - b\overline{c}$, c’est-à-dire

  $$
  \bigl(|a|^2 - |b|^2\bigr)z = \overline{a}c - b\overline{c}.
  $$

  Comme $|a| \neq |b|$, la seule solution possible est $z_0 = \dfrac{\overline{a}c - b\overline{c}}{|a|^2 - |b|^2}$.

  **Synthèse.** Le dénominateur $\delta = |a|^2 - |b|^2$ est réel, donc $\overline{z_0} = \dfrac{a\overline{c} - \overline{b}c}{\delta}$ et

  $$
  az_0 + b\overline{z_0} = \frac{a\overline{a}c - ab\overline{c} + ab\overline{c} - b\overline{b}c}{\delta} = \frac{\bigl(|a|^2 - |b|^2\bigr)c}{\delta} = c.
  $$

  L’équation $(E)$ admet donc une unique solution :

  $$
  z_0 = \frac{\overline{a}c - b\overline{c}}{|a|^2 - |b|^2}.
  $$

  > **4. Démarche.** Dans ce cas, l’égalité trouvée à la question 3 devient une condition sur $a$, $b$ et $c$. On montre qu’elle est nécessaire, puis qu’elle suffit pour avoir une infinité de solutions.

  **La condition est nécessaire.** Si $(E)$ a une solution $z$, la même combinaison donne $0 \times z = \overline{a}c - b\overline{c}$, donc $\overline{a}c = b\overline{c}$. Si $\overline{a}c \neq b\overline{c}$, il n’y a donc aucune solution.

  **Elle est suffisante.** On suppose $\overline{a}c = b\overline{c}$. Soit $z_1 = \dfrac{c}{2a}$. Alors

  $$
  az_1 + b\overline{z_1} = \frac{c}{2} + \frac{b\overline{c}}{2\overline{a}} = \frac{c}{2} + \frac{\overline{a}c}{2\overline{a}} = c :
  $$

  $z_1$ est solution.

  Pour obtenir les autres, on cherche un complexe $w \neq 0$ tel que $aw + b\overline{w} = 0$. Pour tout $u \in \C$, le nombre $w = u - \dfrac{b}{a}\overline{u}$ convient :

  $$
  aw + b\overline{w} = au - b\overline{u} + b\overline{u} - \frac{b\overline{b}}{\overline{a}}u = \frac{|a|^2 - |b|^2}{\overline{a}}\,u = 0.
  $$

  Avec $u = 1$, $w = 1 - \dfrac{b}{a}$, qui est non nul si $a \neq b$. Si $a = b$, on prend $u = \mathrm{i}$ : $w = \mathrm{i} + \mathrm{i} = 2\mathrm{i} \neq 0$. Il existe donc toujours un tel $w$ non nul.

  Alors, pour tout **réel** $t$, $\overline{tw} = t\overline{w}$, donc $z_1 + tw$ est encore solution : $a(z_1 + tw) + b\overline{(z_1 + tw)} = c + t(aw + b\overline{w}) = c$. Il y a une infinité de solutions.

  **Conclusion.** Si $|a| = |b| \neq 0$, $(E)$ a une infinité de solutions si $\overline{a}c = b\overline{c}$, et aucune sinon.

  > **5. Démarche.** On compare les modules de $a$ et $b$ pour savoir quelle question appliquer.

  **Première équation.** $a = 2$, $b = \mathrm{i}$ et $c = 3$ : $|a| = 2 \neq 1 = |b|$. L’unique solution est

  $$
  z = \frac{2 \times 3 - \mathrm{i} \times 3}{4 - 1} = 2 - \mathrm{i}.
  $$

  Vérification : $2(2 - \mathrm{i}) + \mathrm{i}(2 + \mathrm{i}) = 4 - 2\mathrm{i} + 2\mathrm{i} - 1 = 3$.

  **Seconde équation.** $a = 1 + \mathrm{i}$, $b = 1 - \mathrm{i}$ et $c = 2$ : $|a| = |b| = \sqrt{2}$. De plus $\overline{a}c = 2(1 - \mathrm{i}) = b\overline{c}$ : il y a une infinité de solutions. Ici $b\overline{z}$ est le conjugué de $az$, donc l’équation s’écrit $2\operatorname{Re}\bigl((1 + \mathrm{i})z\bigr) = 2$. Avec $z = x + \mathrm{i}y$, $\operatorname{Re}\bigl((1 + \mathrm{i})z\bigr) = x - y$.

  Les solutions sont les complexes $x + \mathrm{i}y$ tels que $x - y = 1$ : leurs images forment une droite.

  **À retenir.** Une équation avec $z$ et $\overline{z}$ équivaut à un système : on lui ajoute son égalité conjuguée, puis on élimine $\overline{z}$. Prendre le module est l’autre réflexe, car $|\overline{z}| = |z|$.
---
