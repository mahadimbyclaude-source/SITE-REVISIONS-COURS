---
titre: Plans parallèles ou perpendiculaires
type: application
notion: Équation cartésienne d’un plan
difficulte: Facile
ordre: 7

enonce: |
  L’espace est muni d’un repère orthonormé. On considère les plans

  - $\mathcal{P}_1 : 2x - y + z - 3 = 0$ et $\mathcal{P}_2 : -4x + 2y - 2z + 1 = 0$ ;
  - $\mathcal{P}_3 : x + y + z = 0$ et $\mathcal{P}_4 : x - 2y + z - 5 = 0$ ;
  - $\mathcal{P}_5 : x + 2y - z - 1 = 0$ et $\mathcal{P}_6 : 2x + y + z - 4 = 0$.

  1. Pour chacun des trois couples, dire si les deux plans sont parallèles, perpendiculaires, ou sécants sans être perpendiculaires.
  2. Les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont-ils confondus ?
  3. Déterminer une équation du plan parallèle à $\mathcal{P}_1$ passant par $A(1\,;\,1\,;\,1)$.
  4. Le plan $\mathcal{P}_3$ est-il perpendiculaire au plan $(xOy)$, d’équation $z = 0$ ?

indices:
  - |
    Lis les vecteurs normaux sur les coefficients. Plans parallèles : vecteurs normaux colinéaires. Plans perpendiculaires : vecteurs normaux orthogonaux.
  - |
    Deux plans parallèles sont confondus s’ils ont un point commun : cherche un point de $\mathcal{P}_1$ et teste-le dans $\mathcal{P}_2$. Le plan $(xOy)$ a pour vecteur normal $\vec{k}(0\,;\,0\,;\,1)$.

correction: |
  > **1. Démarche.** On lit les vecteurs normaux, puis on teste la colinéarité (parallélisme), et sinon le produit scalaire (perpendicularité).

  - $\vec{n}_1(2\,;\,-1\,;\,1)$ et $\vec{n}_2(-4\,;\,2\,;\,-2) = -2\vec{n}_1$ : les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont **parallèles**.
  - $\vec{n}_3(1\,;\,1\,;\,1)$ et $\vec{n}_4(1\,;\,-2\,;\,1)$ ne sont pas colinéaires, et $\vec{n}_3 \cdot \vec{n}_4 = 1 - 2 + 1 = 0$ : les plans sont **perpendiculaires**.
  - $\vec{n}_5(1\,;\,2\,;\,-1)$ et $\vec{n}_6(2\,;\,1\,;\,1)$ ne sont pas colinéaires, et $\vec{n}_5 \cdot \vec{n}_6 = 2 + 2 - 1 = 3 \neq 0$ : les plans sont **sécants sans être perpendiculaires**.

  > **2. Démarche.** Deux plans parallèles sont confondus si et seulement s’ils ont un point commun.

  Le point $(0\,;\,0\,;\,3)$ est dans $\mathcal{P}_1$ ($0 - 0 + 3 - 3 = 0$). Dans $\mathcal{P}_2$ : $0 + 0 - 6 + 1 = -5 \neq 0$. Les plans sont **strictement** parallèles.

  (Autre façon : en divisant l’équation de $\mathcal{P}_2$ par $-2$, on obtient $2x - y + z - \dfrac{1}{2} = 0$, qui ne diffère de celle de $\mathcal{P}_1$ que par la constante.)

  > **3. Démarche.** Même vecteur normal que $\mathcal{P}_1$ ; la constante est donnée par $A$.

  Équation de la forme $2x - y + z + d = 0$, avec $2 - 1 + 1 + d = 0$, donc $d = -2$ : $2x - y + z - 2 = 0$.

  > **4. Démarche.** On calcule le produit scalaire des vecteurs normaux.

  $\vec{n}_3 \cdot \vec{k} = 0 + 0 + 1 = 1 \neq 0$ : les plans ne sont pas perpendiculaires.

  **À retenir.** Les positions relatives de deux plans se lisent sur leurs vecteurs normaux : colinéaires pour des plans parallèles (confondus s’ils ont un point commun), orthogonaux pour des plans perpendiculaires.
---
