---
titre: La nature d’un mouvement
type: application
notion: Variation du vecteur vitesse
difficulte: Facile
ordre: 4

enonce: |
  Trois objets A, B et C se déplacent en ligne droite. On relève leur position $x$ toutes les $\Delta t = 0,50$ s.

  <div class="tableau-defilant">

  | Position (m) | $x_0$ | $x_1$ | $x_2$ | $x_3$ | $x_4$ |
  | --- | --- | --- | --- | --- | --- |
  | Objet A | $0$ | $2,0$ | $4,0$ | $6,0$ | $8,0$ |
  | Objet B | $0$ | $1,0$ | $4,0$ | $9,0$ | $16,0$ |
  | Objet C | $0$ | $7,0$ | $12,0$ | $15,0$ | $16,0$ |

  </div>

  Un quatrième objet D est un siège de manège : ses positions successives sont également espacées sur un cercle.

  1. Pour A, B et C, calculer les valeurs $v_0$, $v_1$, $v_2$ et $v_3$ de la vitesse.
  2. En déduire la nature du mouvement de chaque objet : uniforme, accéléré ou ralenti.
  3. Pour A, B et C, le vecteur $\Delta\vec{v}$ entre deux positions successives est-il nul ? Sinon, quel est son sens ?
  4. Quelle est la nature du mouvement de D ? Son vecteur vitesse est-il constant ?
  5. Pour lequel de ces objets les forces qui s’exercent se compensent-elles ?

indices:
  - |
    $v_i \approx \dfrac{x_{i+1} - x_i}{\Delta t}$.
  - |
    D’après le principe d’inertie, les forces se compensent si et seulement si le vecteur vitesse est constant.

correction: |
  > **1. Démarche.** On calcule la distance parcourue pendant chaque intervalle, puis on la divise par $\Delta t = 0,50$ s.

  <div class="tableau-defilant">

  | Vitesse (m·s⁻¹) | $v_0$ | $v_1$ | $v_2$ | $v_3$ |
  | --- | --- | --- | --- | --- |
  | Objet A | $4,0$ | $4,0$ | $4,0$ | $4,0$ |
  | Objet B | $2,0$ | $6,0$ | $10$ | $14$ |
  | Objet C | $14$ | $10$ | $6,0$ | $2,0$ |

  </div>

  Par exemple, pour B : $v_1 \approx \dfrac{4,0 - 1,0}{0,50} = 6,0$ m·s⁻¹.

  > **2. Démarche.** On regarde comment évolue la valeur de la vitesse.

  - A : vitesse constante, mouvement **rectiligne uniforme**.
  - B : vitesse croissante (positions de plus en plus espacées), mouvement **rectiligne accéléré**.
  - C : vitesse décroissante (positions de plus en plus resserrées), mouvement **rectiligne ralenti**.

  > **3. Démarche.** Le mouvement étant rectiligne, la direction de la vitesse ne change pas ; seule sa valeur peut varier.

  - A : $\Delta\vec{v} = \vec{0}$.
  - B : la vitesse augmente de $4,0$ m·s⁻¹ à chaque intervalle ; $\Delta\vec{v}$ est dans le **sens du mouvement**.
  - C : la vitesse diminue de $4,0$ m·s⁻¹ à chaque intervalle ; $\Delta\vec{v}$ est **opposé au mouvement**.

  > **4. Démarche.** Positions également espacées : la valeur de la vitesse est constante ; trajectoire circulaire : la direction change.

  D a un mouvement **circulaire uniforme**. La valeur de sa vitesse est constante, mais pas sa direction : le vecteur vitesse n’est pas constant, et $\Delta\vec{v}$ est dirigé vers le centre du cercle.

  > **5. Démarche.** On applique le principe d’inertie : les forces se compensent seulement si le vecteur vitesse est constant.

  Seul l’objet A a un vecteur vitesse constant : c’est le seul pour lequel les forces se compensent. Pour B, la somme des forces est dans le sens du mouvement ; pour C, elle lui est opposée ; pour D, elle est dirigée vers le centre.

  **À retenir.** L’espacement des positions renseigne sur la valeur de la vitesse, la forme de la trajectoire sur sa direction. Seul un mouvement rectiligne uniforme (ou le repos) correspond à $\Delta\vec{v} = \vec{0}$ et à des forces qui se compensent.
---
