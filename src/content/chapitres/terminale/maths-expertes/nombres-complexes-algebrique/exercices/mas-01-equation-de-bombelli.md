---
titre: L’équation de Bombelli
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-complexes-algebrique
ordre: 1
enonce: |
  Au XVIᵉ siècle, Cardan publie une méthode pour résoudre les équations du type $x^3 = px + q$. En l’appliquant à l’équation
  $$
  (E) : \quad x^3 = 15x + 4,
  $$
  Bombelli tombe sur la racine carrée d’un nombre négatif… alors que $(E)$ a une solution évidente. C’est l’une des premières apparitions des nombres complexes. On refait son calcul.

  **Partie A. La méthode de Cardan**

  1. Soit $u$ et $v$ deux nombres complexes tels que $u^3 + v^3 = 4$ et $uv = 5$. Développer $(u + v)^3$ et montrer que $x = u + v$ est solution de $(E)$.
  2. Montrer que $u^3$ et $v^3$ sont alors les solutions de l’équation $t^2 - 4t + 125 = 0$, et résoudre cette équation dans $\C$.

  **Partie B. Le calcul de Bombelli**

  3. Calculer $(2 + \mathrm{i})^3$ et $(2 - \mathrm{i})^3$.
  4. Vérifier que $u = 2 + \mathrm{i}$ et $v = 2 - \mathrm{i}$ conviennent, et en déduire une solution réelle de $(E)$. La vérifier directement.
  5. Factoriser $x^3 - 15x - 4$ et résoudre $(E)$ dans $\R$.

  **Partie C. Les deux autres solutions, par la même méthode**

  On pose $j = -\dfrac{1}{2} + \dfrac{\sqrt{3}}{2}\mathrm{i}$.

  6. Calculer $j^2$, puis montrer que $j^3 = 1$, $1 + j + j^2 = 0$ et $\overline{j} = j^2$.
  7. On pose $u' = j(2 + \mathrm{i})$ et $v' = j^2(2 - \mathrm{i})$. Montrer que $u'^3 + v'^3 = 4$, que $u'v' = 5$, et que $v' = \overline{u'}$.
  8. En déduire que $u' + v' = 2\operatorname{Re}(u')$, puis retrouver une deuxième solution de $(E)$. Comment obtenir la troisième ?
indices:
  - |
    Piste générale : $(u + v)^3 = u^3 + v^3 + 3uv(u + v)$. Deux nombres dont on connaît la somme $S$ et le produit $P$ sont les solutions de $t^2 - St + P = 0$ ; ici le produit est $u^3v^3 = (uv)^3$.
  - |
    Plus précis : le discriminant vaut $-484 = -22^2$. Pour la partie C, $\overline{j(2 + \mathrm{i})} = \overline{j}\,\overline{2 + \mathrm{i}} = j^2(2 - \mathrm{i})$ ; et $u'^3 = j^3(2 + \mathrm{i})^3 = (2 + \mathrm{i})^3$. Pour la troisième solution, échange les rôles de $j$ et $j^2$.
correction: |
  > **1. Démarche.** On développe avec la formule du binôme, puis on remplace $u^3 + v^3$ et $uv$ par leurs valeurs.

  $(u + v)^3 = u^3 + 3u^2v + 3uv^2 + v^3 = u^3 + v^3 + 3uv(u + v)$. Avec $u^3 + v^3 = 4$ et $uv = 5$ :

  $$
  (u + v)^3 = 4 + 15(u + v),
  $$

  donc $x = u + v$ vérifie $x^3 = 15x + 4$.

  > **2. Démarche.** On connaît la somme $u^3 + v^3$ et le produit $u^3v^3$ ; on écrit l’équation du second degré dont ils sont les solutions.

  Comme $u^3v^3 = (uv)^3 = 125$, les nombres $u^3$ et $v^3$ vérifient le système

  $$
  \begin{cases} u^3 + v^3 = 4 \\ u^3v^3 = 125 \end{cases}
  $$

  Pour tout complexe $t$, $(t - u^3)(t - v^3) = t^2 - (u^3 + v^3)t + u^3v^3 = t^2 - 4t + 125$ : $u^3$ et $v^3$ sont les solutions de $t^2 - 4t + 125 = 0$.

  Le discriminant vaut $\Delta = 16 - 500 = -484 = -22^2 < 0$ : les solutions sont

  $$
  t = \frac{4 + 22\mathrm{i}}{2} = 2 + 11\mathrm{i} \qquad \text{et} \qquad t = 2 - 11\mathrm{i}.
  $$

  C’est ici que Bombelli rencontre la « racine de $-484$ », alors qu’il cherche une solution réelle.

  > **3. Démarche.** Formule du binôme, avec $\mathrm{i}^2 = -1$ et $\mathrm{i}^3 = -\mathrm{i}$ ; le second calcul s’obtient par conjugaison.

  $$
  (2 + \mathrm{i})^3 = 8 + 3 \times 4\mathrm{i} + 3 \times 2\mathrm{i}^2 + \mathrm{i}^3 = 8 + 12\mathrm{i} - 6 - \mathrm{i} = 2 + 11\mathrm{i}.
  $$

  Le conjugué d’une puissance est la puissance du conjugué : $(2 - \mathrm{i})^3 = \overline{(2 + \mathrm{i})^3} = 2 - 11\mathrm{i}$.

  > **4. Démarche.** On vérifie les deux conditions de la question 1, puis on calcule $u + v$.

  $u^3 + v^3 = (2 + 11\mathrm{i}) + (2 - 11\mathrm{i}) = 4$ et $uv = (2 + \mathrm{i})(2 - \mathrm{i}) = 4 + 1 = 5$. D’après la question 1, $x = u + v = 4$ est solution de $(E)$.

  Vérification : $4^3 = 64$ et $15 \times 4 + 4 = 64$. Les nombres complexes ont servi d’intermédiaire de calcul pour obtenir une solution réelle.

  > **5. Démarche.** $4$ est racine, donc on peut factoriser par $x - 4$ ; on identifie les coefficients du quotient, puis on résout l’équation du second degré.

  On cherche $a$, $b$, $c$ tels que $x^3 - 15x - 4 = (x - 4)(ax^2 + bx + c) = ax^3 + (b - 4a)x^2 + (c - 4b)x - 4c$. Par identification des coefficients :

  $$
  \begin{cases} a = 1 \\ b - 4a = 0 \\ c - 4b = -15 \\ -4c = -4 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = 4 \\ c - 4b = -15 \\ c = 1 \end{cases}
  $$

  On obtient $a = 1$, $b = 4$, $c = 1$, et la troisième équation est bien vérifiée : $1 - 16 = -15$. Donc

  $$
  x^3 - 15x - 4 = (x - 4)\left(x^2 + 4x + 1\right).
  $$

  $x^2 + 4x + 1$ a pour discriminant $16 - 4 = 12$, et pour racines $\dfrac{-4 \pm 2\sqrt{3}}{2} = -2 \pm \sqrt{3}$. Les solutions de $(E)$ sont $4$, $-2 + \sqrt{3}$ et $-2 - \sqrt{3}$.

  > **6. Démarche.** Calcul direct de $j^2$ ; ensuite $j^3 = j \times j^2$, et la somme se lit sur les formes algébriques.

  $$
  j^2 = \frac{1}{4} - 2 \times \frac{1}{2} \times \frac{\sqrt{3}}{2}\mathrm{i} + \frac{3}{4}\mathrm{i}^2 = -\frac{1}{2} - \frac{\sqrt{3}}{2}\mathrm{i}.
  $$

  Donc $\overline{j} = j^2$, et $1 + j + j^2 = 1 - \dfrac{1}{2} - \dfrac{1}{2} + \left(\dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{3}}{2}\right)\mathrm{i} = 0$. Enfin $j^3 = j \times j^2 = j\,\overline{j} = |j|^2 = \dfrac{1}{4} + \dfrac{3}{4} = 1$.

  > **7. Démarche.** On utilise $j^3 = 1$ pour les cubes, $j^3 = 1$ encore pour le produit, et $\overline{j} = j^2$ pour le conjugué.

  - $u'^3 = j^3(2 + \mathrm{i})^3 = 2 + 11\mathrm{i}$ et $v'^3 = \left(j^3\right)^2(2 - \mathrm{i})^3 = 2 - 11\mathrm{i}$, donc $u'^3 + v'^3 = 4$.
  - $u'v' = j^3(2 + \mathrm{i})(2 - \mathrm{i}) = 5$.
  - $\overline{u'} = \overline{j}\,\overline{2 + \mathrm{i}} = j^2(2 - \mathrm{i}) = v'$.

  > **8. Démarche.** $z + \overline{z} = 2\operatorname{Re}(z)$ ; on calcule la partie réelle de $u'$.

  D’après la question 1, $x = u' + v'$ est solution de $(E)$, et $u' + v' = u' + \overline{u'} = 2\operatorname{Re}(u')$. Or

  $$
  u' = \left(-\frac{1}{2} + \frac{\sqrt{3}}{2}\mathrm{i}\right)(2 + \mathrm{i}) = -1 - \frac{1}{2}\mathrm{i} + \sqrt{3}\mathrm{i} + \frac{\sqrt{3}}{2}\mathrm{i}^2 = -1 - \frac{\sqrt{3}}{2} + \left(\sqrt{3} - \frac{1}{2}\right)\mathrm{i},
  $$

  donc $x = 2\operatorname{Re}(u') = -2 - \sqrt{3}$ : on retrouve une des solutions de la question 5.

  Pour la troisième, on prend $u'' = j^2(2 + \mathrm{i})$ et $v'' = j(2 - \mathrm{i}) = \overline{u''}$ : les mêmes calculs donnent $u''^3 + v''^3 = 4$ et $u''v'' = 5$, et $x = 2\operatorname{Re}(u'') = 2\operatorname{Re}\left(\left(-\dfrac{1}{2} - \dfrac{\sqrt{3}}{2}\mathrm{i}\right)(2 + \mathrm{i})\right) = 2\left(-1 + \dfrac{\sqrt{3}}{2}\right) = -2 + \sqrt{3}$.

  **À retenir.** Si l’on connaît la somme $S$ et le produit $P$ de deux nombres, ce sont les solutions de $t^2 - St + P = 0$. Le nombre $j$ vérifie $j^3 = 1$, $1 + j + j^2 = 0$ et $\overline{j} = j^2$ : multiplier un nombre par $j$ ou $j^2$ ne change pas son cube.
---
