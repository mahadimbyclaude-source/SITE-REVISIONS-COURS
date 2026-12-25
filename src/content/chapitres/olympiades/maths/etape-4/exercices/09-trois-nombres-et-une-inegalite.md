---
titre: Trois nombres et une inégalité
type: olympiade
theme: Algèbre
difficulte: Difficile
duree_estimee: 35
ordre: 9
enonce: |
  1. Développer $(x - y)^2 + (y - z)^2 + (z - x)^2$. En déduire que, pour tous réels $x$, $y$ et $z$,

     $$
     x^2 + y^2 + z^2 \geq xy + yz + zx.
     $$

     Dans quel cas a-t-on l’égalité ?
  2. Les côtés d’un triangle ont pour longueurs $a$, $b$ et $c$, et vérifient $a^2 + b^2 + c^2 = ab + bc + ca$. Que peut-on dire de ce triangle ?
  3. Montrer que $(x + y + z)^2 \geq 3(xy + yz + zx)$.
  4. On fabrique la carcasse d’une boîte (un pavé droit) avec exactement $48$ cm de fil de fer, un morceau par arête. Quelle est la plus grande aire totale possible pour les six faces ?
  5. Soit $a$, $b$ et $c$ des réels strictement positifs. Montrer que $(a + b)(b + c)(c + a) \geq 8abc$.
indices:
  - |
    Piste générale : une somme de carrés est positive, et elle est nulle seulement si **chaque** carré est nul. Pour la question 4, traduis la longueur de fil et l’aire avec $x$, $y$ et $z$.
  - |
    Plus précis : pour la question 3, développe $(x + y + z)^2$ et utilise la question 1. Pour la question 5, montre d’abord que $a + b \geq 2\sqrt{ab}$, en développant $\left(\sqrt{a} - \sqrt{b}\right)^2$.
correction: |
  > **1. Démarche.** On développe les trois carrés, puis on utilise le fait qu’une somme de carrés est positive.

  **Étape 1 : développer.** Chaque carré, comme $x^2$, apparaît deux fois :

  $$
  \begin{aligned}
  & (x - y)^2 + (y - z)^2 + (z - x)^2 \\
  =\ & 2x^2 + 2y^2 + 2z^2 \\
  & - 2xy - 2yz - 2zx
  \end{aligned}
  $$

  **Étape 2 : conclure.** Cette somme de carrés est positive. En divisant par $2$, on obtient $x^2 + y^2 + z^2 - xy - yz - zx \geq 0$.

  **Étape 3 : l’égalité.** Une somme de carrés est nulle seulement si chaque carré est nul : $x = y$, $y = z$ et $z = x$.

  **Conclusion.** L’inégalité est vraie pour tous les réels, avec égalité seulement quand $x = y = z$.

  > **2. Démarche.** On reconnaît le cas d’égalité de la question 1.

  D’après la question 1, l’égalité impose $a = b = c$.

  **Conclusion.** Le triangle est **équilatéral**.

  > **3. Démarche.** On développe le carré de la somme, puis on remplace la somme des carrés par quelque chose de plus petit.

  $$
  \begin{aligned}
  (x + y + z)^2 = {}& x^2 + y^2 + z^2 \\
  & + 2(xy + yz + zx) \\
  \geq {}& (xy + yz + zx) \\
  & + 2(xy + yz + zx)
  \end{aligned}
  $$

  **Conclusion.** $(x + y + z)^2 \geq 3(xy + yz + zx)$, avec égalité seulement quand $x = y = z$.

  > **4. Démarche.** On note $x$, $y$ et $z$ les dimensions. La longueur de fil donne $x + y + z$, et l’aire s’exprime avec $xy + yz + zx$.

  **Étape 1 : la contrainte.** Un pavé droit a $4$ arêtes de chaque dimension : $4(x + y + z) = 48$, donc $x + y + z = 12$.

  **Étape 2 : l’aire.** Les six faces ont une aire totale de $2(xy + yz + zx)$. D’après la question 3 :

  $$
  \begin{aligned}
  & 3(xy + yz + zx) \leq 12^2 \\
  \iff\ & xy + yz + zx \leq 48
  \end{aligned}
  $$

  L’aire totale est donc au plus $2 \times 48 = 96$.

  **Étape 3 : cette valeur est atteinte.** Il y a égalité quand $x = y = z = 4$. L’aire vaut alors $6 \times 4^2 = 96$.

  **Conclusion.** La plus grande aire est $96$ cm², obtenue pour un **cube** de côté $4$ cm.

  > **5. Démarche.** On minore chaque facteur, puis on multiplie les trois inégalités.

  **Étape 1 : un facteur.** On a $\left(\sqrt{a} - \sqrt{b}\right)^2 = a - 2\sqrt{ab} + b \geq 0$, donc $a + b \geq 2\sqrt{ab}$. De même, $b + c \geq 2\sqrt{bc}$ et $c + a \geq 2\sqrt{ca}$.

  **Étape 2 : multiplier.** Tous ces nombres sont positifs : on peut multiplier les inégalités membre à membre.

  $$
  \begin{aligned}
  & (a + b)(b + c)(c + a) \\
  \geq\ & 8\sqrt{ab}\sqrt{bc}\sqrt{ca} \\
  =\ & 8\sqrt{a^2b^2c^2} \\
  =\ & 8abc
  \end{aligned}
  $$

  **Conclusion.** $(a + b)(b + c)(c + a) \geq 8abc$, avec égalité quand $a = b = c$.

  **À retenir.** Une inégalité **symétrique** (où $x$, $y$ et $z$ jouent le même rôle) atteint souvent son cas d’égalité quand toutes les variables sont égales. Pour l’utiliser dans un problème de maximum, il faut toujours vérifier que l’égalité est possible.
---
