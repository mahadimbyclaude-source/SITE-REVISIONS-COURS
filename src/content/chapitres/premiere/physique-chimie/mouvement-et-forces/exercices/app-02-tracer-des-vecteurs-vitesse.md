---
titre: Tracer des vecteurs vitesse
type: application
notion: Vecteur vitesse
difficulte: Moyen
ordre: 2

enonce: |
  Une balle est lancée. On relève ses positions toutes les $\Delta t = 0,10$ s dans un repère dont l’axe $x$ est horizontal et l’axe $y$ vertical, orienté vers le haut.

  <div class="tableau-defilant">

  | Position | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $x$ (m) | $0$ | $0,30$ | $0,60$ | $0,90$ | $1,20$ | $1,50$ |
  | $y$ (m) | $0$ | $0,40$ | $0,70$ | $0,90$ | $1,00$ | $1,00$ |

  </div>

  1. Calculer la distance $M_0M_1$, puis la valeur $v_0$ de la vitesse au point $M_0$.
  2. Le vecteur vitesse $\vec{v}_i$ a la direction et le sens de $\overrightarrow{M_iM_{i+1}}$. Calculer les coordonnées des vecteurs $\vec{v}_0$ à $\vec{v}_4$, puis leurs valeurs.
  3. On représente les vitesses avec l’échelle $1$ cm pour $1$ m·s⁻¹. Quelle est la longueur des flèches $\vec{v}_0$ et $\vec{v}_4$ ? Décrire la direction et le sens de $\vec{v}_4$.
  4. Le mouvement est-il rectiligne ? uniforme ? accéléré ou ralenti ?
  5. Comment évoluent la coordonnée horizontale et la coordonnée verticale du vecteur vitesse ?

indices:
  - |
    D’après le théorème de Pythagore, $M_0M_1 = \sqrt{(x_1 - x_0)^2 + (y_1 - y_0)^2}$.
  - |
    Les coordonnées de $\vec{v}_i$ sont $\left(\dfrac{x_{i+1} - x_i}{\Delta t}\ ;\ \dfrac{y_{i+1} - y_i}{\Delta t}\right)$.

correction: |
  > **1. Démarche.** On calcule la longueur du segment $M_0M_1$ avec le théorème de Pythagore, puis on la divise par $\Delta t$.

  $$
  M_0M_1 = \sqrt{0,30^2 + 0,40^2} = \sqrt{0,25} = 0,50\ \text{m}, \qquad v_0 \approx \frac{0,50}{0,10} = 5,0\ \text{m·s}^{-1}
  $$

  > **2. Démarche.** On divise par $\Delta t$ les écarts de coordonnées entre deux positions successives.

  <div class="tableau-defilant">

  | Vecteur | $\vec{v}_0$ | $\vec{v}_1$ | $\vec{v}_2$ | $\vec{v}_3$ | $\vec{v}_4$ |
  | --- | --- | --- | --- | --- | --- |
  | coordonnées (m·s⁻¹) | $(3,0\ ;\ 4,0)$ | $(3,0\ ;\ 3,0)$ | $(3,0\ ;\ 2,0)$ | $(3,0\ ;\ 1,0)$ | $(3,0\ ;\ 0)$ |
  | valeur (m·s⁻¹) | $5,0$ | $4,2$ | $3,6$ | $3,2$ | $3,0$ |

  </div>

  Par exemple, $\vec{v}_2$ a pour coordonnées $\left(\dfrac{0,90 - 0,60}{0,10}\ ;\ \dfrac{0,90 - 0,70}{0,10}\right) = (3,0\ ;\ 2,0)$ et pour valeur $\sqrt{3,0^2 + 2,0^2} \approx 3,6$ m·s⁻¹.

  > **3. Démarche.** On applique l’échelle aux valeurs trouvées.

  La flèche $\vec{v}_0$ mesure $5,0$ cm et la flèche $\vec{v}_4$ mesure $3,0$ cm. Comme sa coordonnée verticale est nulle, $\vec{v}_4$ est **horizontal**, orienté dans le sens des $x$ croissants : la balle est au sommet de sa trajectoire.

  > **4. Démarche.** On regarde la forme de la trajectoire, puis l’évolution de la valeur de la vitesse.

  La trajectoire est courbe : le mouvement n’est pas rectiligne. La valeur de la vitesse diminue ($5,0$ puis $4,2$, $3,6$…) : le mouvement est **ralenti**, il n’est pas uniforme.

  > **5. Démarche.** On compare les coordonnées successives dans le tableau.

  La coordonnée horizontale reste égale à $3,0$ m·s⁻¹. La coordonnée verticale diminue de $1,0$ m·s⁻¹ toutes les $0,10$ s. Le vecteur vitesse ne change donc que verticalement, vers le bas : c’est l’effet du poids, comme on le verra avec la relation entre forces et variation de la vitesse.

  **À retenir.** Le vecteur vitesse $\vec{v}_i \approx \dfrac{\overrightarrow{M_iM_{i+1}}}{\Delta t}$ se calcule à partir de deux positions successives ; il est tangent à la trajectoire et orienté dans le sens du mouvement. Sa valeur peut changer même si l’une de ses coordonnées reste constante.
---
