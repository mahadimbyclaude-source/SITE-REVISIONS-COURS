---
titre: La parabole et la droite
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - systemes-equations
  - Second degré (Première)
ordre: 1

enonce: |
  Dans un repère, on cherche une fonction $f$ définie sur $\R$ par $f(x) = ax^2 + bx + c$, dont la courbe $\mathcal{C}$ passe par les points $A(-1\,;\,6)$, $B(1\,;\,2)$ et $C(3\,;\,10)$.

  **Partie A. Trouver la fonction**

  1. Montrer que $a$, $b$ et $c$ sont solutions du système
     $$
     \begin{cases} a - b + c = 6 \\ a + b + c = 2 \\ 9a + 3b + c = 10 \end{cases}
     $$
  2. Résoudre ce système. En déduire que $f(x) = 1,5x^2 - 2x + 2,5$.
  3. Déterminer les coordonnées du sommet de la parabole $\mathcal{C}$.

  **Partie B. Intersection avec une droite**

  On considère la droite $\mathcal{D}$ d’équation $y = x + 2$.

  4. Montrer que les abscisses des points communs à $\mathcal{C}$ et $\mathcal{D}$ sont les solutions de l’équation $3x^2 - 6x + 1 = 0$.
  5. En déduire que $\mathcal{C}$ et $\mathcal{D}$ ont deux points communs, et donner leurs coordonnées exactes.
  6. Pour quelles valeurs du réel $p$ la droite d’équation $y = x + p$ coupe-t-elle $\mathcal{C}$ en deux points distincts ?

indices:
  - |
    Un point $M(x_0\,;\,y_0)$ est sur $\mathcal{C}$ si et seulement si $f(x_0) = y_0$. Dans le système, $L_2 - L_1$ donne directement $b$.
  - |
    Partie B : on résout le système $\begin{cases} y = f(x) \\ y = x + 2 \end{cases}$ par substitution. Pour la question 6, le discriminant de l’équation obtenue doit être strictement positif.

correction: |
  > **1. Démarche.** Chaque point de la courbe donne une équation : on remplace $x$ par son abscisse et $f(x)$ par son ordonnée.

  $f(-1) = 6$ s’écrit $a - b + c = 6$ ; $f(1) = 2$ s’écrit $a + b + c = 2$ ; $f(3) = 10$ s’écrit $9a + 3b + c = 10$.

  > **2. Démarche.** $L_1$ et $L_2$ ne diffèrent que par le signe de $b$ : leur différence donne $b$, puis il reste un système de deux équations.

  $L_2 - L_1$ : $2b = -4$, donc $b = -2$. Alors $L_2$ donne $a + c = 4$ et $L_3$ donne $9a + c = 16$. Par différence, $8a = 12$, donc $a = \dfrac{3}{2} = 1,5$, puis $c = 4 - 1,5 = 2,5$.

  Vérification : $1,5 + 2 + 2,5 = 6$, $1,5 - 2 + 2,5 = 2$ et $13,5 - 6 + 2,5 = 10$. Donc $f(x) = 1,5x^2 - 2x + 2,5$.

  > **3. Démarche.** Le sommet a pour abscisse $-\dfrac{b}{2a}$.

  $-\dfrac{b}{2a} = \dfrac{2}{3}$ et $f\left(\dfrac{2}{3}\right) = 1,5 \times \dfrac{4}{9} - \dfrac{4}{3} + \dfrac{5}{2} = \dfrac{2}{3} - \dfrac{4}{3} + \dfrac{5}{2} = \dfrac{11}{6}$. Le sommet est $S\left(\dfrac{2}{3}\,;\,\dfrac{11}{6}\right)$.

  > **4. Démarche.** On résout le système formé par les deux équations par substitution de $y$.

  $1,5x^2 - 2x + 2,5 = x + 2 \iff 1,5x^2 - 3x + 0,5 = 0 \iff 3x^2 - 6x + 1 = 0$ (en multipliant par $2$).

  > **5. Démarche.** On calcule le discriminant, puis les ordonnées avec l’équation de la droite (plus simple que celle de la parabole).

  $\Delta = 36 - 12 = 24 > 0$ : deux solutions, $x = \dfrac{6 \pm 2\sqrt{6}}{6} = 1 \pm \dfrac{\sqrt{6}}{3}$. Avec $y = x + 2$, les points communs sont $\left(1 - \dfrac{\sqrt{6}}{3}\,;\,3 - \dfrac{\sqrt{6}}{3}\right)$ et $\left(1 + \dfrac{\sqrt{6}}{3}\,;\,3 + \dfrac{\sqrt{6}}{3}\right)$.

  > **6. Démarche.** Même méthode avec $p$ quelconque : on obtient une équation du second degré dont le discriminant dépend de $p$.

  $1,5x^2 - 2x + 2,5 = x + p \iff 3x^2 - 6x + 5 - 2p = 0$. Son discriminant vaut $36 - 12(5 - 2p) = 24p - 24$. Il y a deux points distincts si et seulement si $24p - 24 > 0$, c’est-à-dire $p > 1$. (Pour $p = 1$, la droite est tangente à $\mathcal{C}$.)

  **À retenir.** Trouver une fonction dont la courbe passe par des points donnés revient à résoudre un système ; chercher les points communs à deux courbes aussi.
---
