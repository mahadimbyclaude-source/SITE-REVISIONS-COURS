---
titre: L’inégalité de Ptolémée
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-complexes-geometrie
ordre: 2
enonce: |
  Dans le plan complexe, on considère quatre points $A$, $B$, $C$, $D$ d’affixes $a$, $b$, $c$, $d$. On va démontrer l’**inégalité de Ptolémée** :
  $$
  AB \times CD + AD \times BC \geq AC \times BD.
  $$

  **Partie A. La démonstration**

  1. Démontrer que, pour tous nombres complexes $a$, $b$, $c$, $d$ :
     $$
     (a - b)(c - d) + (a - d)(b - c) = (a - c)(b - d).
     $$
  2. En déduire l’inégalité de Ptolémée, à l’aide de l’inégalité triangulaire.
  3. On rappelle que, pour deux nombres complexes $u$ et $v$, $|u + v| = |u| + |v|$ si et seulement si $u = 0$ ou s’il existe un réel $\lambda \geq 0$ tel que $v = \lambda u$. Traduire le cas d’égalité dans l’inégalité de Ptolémée à l’aide du quotient $\dfrac{(a - d)(b - c)}{(a - b)(c - d)}$, lorsque les points sont distincts.

  **Partie B. Deux cas d’égalité**

  4. **Un rectangle.** Soit $p$ et $q$ deux réels strictement positifs, et $A(0)$, $B(p)$, $C(p + q\mathrm{i})$, $D(q\mathrm{i})$. Vérifier que le quotient de la question 3 est un réel positif. Quel théorème célèbre l’égalité de Ptolémée donne-t-elle alors ?
  5. **Un carré inscrit dans un cercle.** Vérifier l’égalité pour $A(1)$, $B(\mathrm{i})$, $C(-1)$, $D(-\mathrm{i})$.

  **Partie C. Le pentagone régulier**

  On admet le **théorème de Ptolémée** : si $A$, $B$, $C$, $D$ sont situés dans cet ordre sur un cercle, il y a égalité.

  6. Dans un pentagone régulier $ABCDE$ de côté $1$, toutes les diagonales ont la même longueur, notée $\delta$. En appliquant le théorème au quadrilatère $ABCD$, montrer que $\delta^2 = \delta + 1$.
  7. En déduire la valeur exacte de $\delta$.
  8. Donner, sans calcul, quatre points tels que l’inégalité soit stricte. Justifier par un calcul.
indices:
  - |
    Piste générale : pour la question 1, développe les deux membres. Pour la question 2, pose $u = (a - b)(c - d)$ et $v = (a - d)(b - c)$, puis prends le module de $u + v$, avec $|zz'| = |z|\,|z'|$ et $|z - z'|$ égal à une distance.
  - |
    Plus précis : il y a égalité si et seulement si $\dfrac{v}{u}$ est un réel positif ou nul. Pour le rectangle, on trouve $\dfrac{v}{u} = \dfrac{q^2}{p^2}$. Dans le pentagone, le quadrilatère $ABCD$ a trois côtés égaux à $1$ ($AB$, $BC$, $CD$), un côté $AD$ qui est une diagonale, et deux diagonales $AC$ et $BD$.
correction: |
  > **1. Démarche.** On développe chaque membre et on compare.

  $$
  \begin{aligned}
  & (a - b)(c - d) + (a - d)(b - c) \\
  =\ & (ac - ad - bc + bd) + (ab - ac - bd + cd) \\
  =\ & ab - ad - bc + cd.
  \end{aligned}
  $$

  Et $(a - c)(b - d) = ab - ad - bc + cd$. Les deux membres sont égaux.

  > **2. Démarche.** On prend le module des deux membres, on majore le module de la somme par l’inégalité triangulaire, et on remplace chaque module par une distance.

  On pose $u = (a - b)(c - d)$ et $v = (a - d)(b - c)$. D’après la question 1, $u + v = (a - c)(b - d)$, et $|u + v| \leq |u| + |v|$. Or $|u| = |a - b|\,|c - d| = AB \times CD$, $|v| = AD \times BC$ et $|u + v| = AC \times BD$. Donc

  $$
  AC \times BD \leq AB \times CD + AD \times BC.
  $$

  > **3. Démarche.** Si les points sont distincts, $u \neq 0$ ; on traduit « $v = \lambda u$ avec $\lambda \geq 0$ » à l’aide du quotient $\dfrac{v}{u}$.

  Si $A$, $B$, $C$, $D$ sont distincts, $u \neq 0$. Il y a égalité si et seulement s’il existe $\lambda \geq 0$ tel que $v = \lambda u$, c’est-à-dire si et seulement si

  $$
  \frac{(a - d)(b - c)}{(a - b)(c - d)} \text{ est un réel positif.}
  $$

  > **4. Démarche.** On calcule le quotient avec les affixes données, puis on lit l’égalité de Ptolémée avec les longueurs du rectangle.

  $a - d = -q\mathrm{i}$, $b - c = -q\mathrm{i}$, $a - b = -p$ et $c - d = p$. Donc

  $$
  \begin{aligned}
  \frac{(a - d)(b - c)}{(a - b)(c - d)} &= \frac{(-q\mathrm{i})^2}{-p^2} \\
  &= \frac{-q^2}{-p^2} \\
  &= \frac{q^2}{p^2} > 0.
  \end{aligned}
  $$

  Il y a égalité. Or $AB = CD = p$, $AD = BC = q$, et $AC = BD$ est la diagonale : l’égalité s’écrit $p^2 + q^2 = AC^2$. C’est le **théorème de Pythagore** dans le triangle $ABC$ rectangle en $B$.

  > **5. Démarche.** On calcule les six distances.

  **Étape 1 : les côtés.** $AB = |1 - \mathrm{i}| = \sqrt{1 + 1} = \sqrt{2}$, et de même $BC = CD = DA = \sqrt{2}$.

  **Étape 2 : les diagonales.** $AC = |1 - (-1)| = 2$ et $BD = |\mathrm{i} - (-\mathrm{i})| = |2\mathrm{i}| = 2$.

  **Étape 3 : comparaison.**

  $$
  \begin{aligned}
  AB \times CD + AD \times BC &= \sqrt{2} \times \sqrt{2} + \sqrt{2} \times \sqrt{2} \\
  &= 4,
  \end{aligned}
  $$

  $$
  AC \times BD = 2 \times 2 = 4.
  $$

  **Conclusion.** Il y a égalité : c’est cohérent, car les sommets d’un carré sont sur un même cercle.

  > **6. Démarche.** Les cinq sommets d’un pentagone régulier sont sur un cercle ; on identifie côtés et diagonales du quadrilatère $ABCD$.

  **Étape 1 : les longueurs.** Dans le quadrilatère $ABCD$ :

  - $AB = BC = CD = 1$, car ce sont des côtés du pentagone ;
  - $AD = AC = BD = \delta$, car ce sont des diagonales du pentagone.

  **Étape 2 : théorème de Ptolémée.** Les points $A$, $B$, $C$ et $D$ sont dans cet ordre sur le cercle circonscrit au pentagone, donc il y a égalité :

  $$
  \begin{aligned}
  & AB \times CD + AD \times BC = AC \times BD \\
  \iff\ & 1 \times 1 + \delta \times 1 = \delta \times \delta \\
  \iff\ & \delta^2 = \delta + 1.
  \end{aligned}
  $$

  **Conclusion.** La longueur $\delta$ des diagonales vérifie $\delta^2 = \delta + 1$.

  > **7. Démarche.** On résout l’équation du second degré et on garde la solution positive.

  $\delta^2 - \delta - 1 = 0$ a pour discriminant $5$ et pour racines $\dfrac{1 \pm \sqrt{5}}{2}$. Comme $\delta > 0$, $\delta = \dfrac{1 + \sqrt{5}}{2} \approx 1{,}618$ : c’est le **nombre d’or**.

  > **8. Démarche.** On choisit quatre points qui ne sont pas sur un même cercle, puis on calcule les distances.

  **Étape 1 : choix des points.** On prend $A(0)$, $B(1)$, $C(1 + \mathrm{i})$ et $D(2\mathrm{i})$.

  **Étape 2 : les six distances.**

  - $AB = 1$ et $CD = |1 - \mathrm{i}| = \sqrt{2}$ ;
  - $AD = 2$ et $BC = |\mathrm{i}| = 1$ ;
  - $AC = |1 + \mathrm{i}| = \sqrt{2}$ et $BD = |1 - 2\mathrm{i}| = \sqrt{5}$.

  **Étape 3 : comparaison.**

  $$
  AB \times CD + AD \times BC = \sqrt{2} + 2 \approx 3{,}41,
  $$

  $$
  \begin{aligned}
  AC \times BD &= \sqrt{2} \times \sqrt{5} \\
  &= \sqrt{10} \approx 3{,}16.
  \end{aligned}
  $$

  L’inégalité est stricte.

  **Étape 4 : le quotient.** D’après la question 3, il ne doit pas être un réel positif :

  $$
  \begin{aligned}
  \frac{(a - d)(b - c)}{(a - b)(c - d)} &= \frac{(-2\mathrm{i})(-\mathrm{i})}{(-1)(1 - \mathrm{i})} \\
  &= \frac{-2}{-1 + \mathrm{i}} \\
  &= \frac{-2(-1 - \mathrm{i})}{2} \\
  &= 1 + \mathrm{i}.
  \end{aligned}
  $$

  **Conclusion.** Le quotient n’est pas réel, ce qui confirme que l’inégalité est stricte pour ces quatre points.

  **À retenir.** Une identité algébrique entre affixes, suivie de l’inégalité triangulaire $|u + v| \leq |u| + |v|$, donne une inégalité entre distances. Il y a égalité exactement quand $u$ et $v$ ont « la même direction et le même sens » : $\dfrac{v}{u}$ réel positif.
---
