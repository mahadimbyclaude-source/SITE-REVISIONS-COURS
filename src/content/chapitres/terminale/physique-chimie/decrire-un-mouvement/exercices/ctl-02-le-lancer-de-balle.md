---
titre: Analyse d’un lancer de balle
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - decrire-un-mouvement
ordre: 2

enonce: |
  On filme le lancer d’une balle et on relève ses positions dans un repère $(O\,;\vec i,\vec j)$, $\vec j$ vertical vers le haut, toutes les $\tau = 50$ ms :

  | Point | $M_0$ | $M_1$ | $M_2$ | $M_3$ | $M_4$ | $M_5$ |
  | --- | --- | --- | --- | --- | --- | --- |
  | $x$ (cm) | $0$ | $15,0$ | $30,0$ | $45,0$ | $60,0$ | $75,0$ |
  | $y$ (cm) | $0$ | $18,8$ | $35,1$ | $49,0$ | $60,4$ | $69,4$ |

  **Partie A. La vitesse**

  1. Que peut-on dire du mouvement de la projection de la balle sur l’axe horizontal ? Calculer $v_x$.
  2. Calculer $v_y$ aux points $M_2$, $M_3$ et $M_4$.
  3. Calculer la norme du vecteur vitesse en $M_3$.

  **Partie B. L’accélération**

  4. Calculer $a_x$ et $a_y$. Caractériser le vecteur accélération (direction, sens, valeur).
  5. À quelle grandeur connue cette valeur correspond-elle ?

  **Partie C. Modélisation**

  6. En déduire les équations horaires $x(t)$ et $y(t)$, avec $v_{0x} = 3,0$ m·s⁻¹ et $v_{0y} = 4,0$ m·s⁻¹.
  7. À quelle date la balle atteint-elle le sommet de sa trajectoire ? À quelle hauteur ?
  8. Établir l’équation de la trajectoire.

indices:
  - |
    $v_{y,i} = \dfrac{y_{i+1} - y_{i-1}}{2\tau}$ ; $a_y \approx \dfrac{v_{y,4} - v_{y,2}}{2\tau}$.
  - |
    Au sommet, $v_y = 0$.

correction: |
  > **1. Démarche.** $x$ augmente de $15,0$ cm à chaque intervalle.

  Mouvement horizontal uniforme : $v_x = \dfrac{0,150}{0,050} = 3,0$ m·s⁻¹.

  > **2. Démarche.** $2\tau = 0,100$ s.

  $v_{y,2} = \dfrac{49,0 - 18,8}{0,100} = 302$ cm·s⁻¹ ; $v_{y,3} = \dfrac{60,4 - 35,1}{0,100} = 253$ cm·s⁻¹ ; $v_{y,4} = \dfrac{69,4 - 49,0}{0,100} = 204$ cm·s⁻¹.

  > **3. Démarche.** $v = \sqrt{v_x^2 + v_y^2}$.

  $v_3 = \sqrt{3,0^2 + 2,53^2} \approx 3,9$ m·s⁻¹.

  > **4. Démarche.** $a_x = 0$ (vitesse horizontale constante) ; $a_y = \dfrac{2,04 - 3,02}{0,100}$.

  $a_y \approx -9,8$ m·s⁻² : $\vec a$ est vertical, vers le bas, de valeur $9,8$ m·s⁻².

  > **5. Démarche.** Comparaison.

  C’est l’intensité de la pesanteur $g$.

  > **6. Démarche.** Primitives de $a_x = 0$ et $a_y = -g$.

  $x(t) = 3,0\,t$ et $y(t) = -4,9\,t^2 + 4,0\,t$.

  > **7. Démarche.** $v_y = -9,8\,t + 4,0 = 0$.

  $t \approx 0,41$ s ; $y_\text{max} = \dfrac{4,0^2}{2 \times 9,8} \approx 0,82$ m.

  > **8. Démarche.** $t = \dfrac{x}{3,0}$.

  $y = -\dfrac{4,9}{9,0}\,x^2 + \dfrac{4,0}{3,0}\,x \approx -0,54\,x^2 + 1,33\,x$ : une parabole.

  **À retenir.** Une chronophotographie permet de mesurer l’accélération ; pour une balle lancée, elle est verticale et vaut $g$ : la trajectoire est parabolique.
---
