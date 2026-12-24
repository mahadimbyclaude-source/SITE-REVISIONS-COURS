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

  Un point est sur la courbe si et seulement si son ordonnée est l’image de son abscisse :

  - $A(-1\,;\,6)$ : $f(-1) = a \times (-1)^2 + b \times (-1) + c = a - b + c$, donc $a - b + c = 6$ ;
  - $B(1\,;\,2)$ : $f(1) = a + b + c$, donc $a + b + c = 2$ ;
  - $C(3\,;\,10)$ : $f(3) = a \times 3^2 + b \times 3 + c = 9a + 3b + c$, donc $9a + 3b + c = 10$.

  **Conclusion.** $a$, $b$ et $c$ sont bien solutions du système.

  > **2. Démarche.** $L_1$ et $L_2$ ne diffèrent que par le signe de $b$ : leur différence donne $b$, puis il reste un système de deux équations.

  **Étape 1 : trouver $b$.** Les deux premières équations ne diffèrent que par le signe de $b$. On remplace $L_1$ par $L_2 - L_1$ :

  $$
  \begin{aligned}
  &\ \begin{cases} a - b + c = 6 \\ a + b + c = 2 \\ 9a + 3b + c = 10 \end{cases} \\
  \iff&\ \begin{cases} 2b = -4 \\ a + b + c = 2 \\ 9a + 3b + c = 10 \end{cases} \\
  \iff&\ \begin{cases} b = -2 \\ a + c = 4 \\ 9a + c = 16 \end{cases}
  \end{aligned}
  $$

  **Étape 2 : trouver $a$ et $c$.** On remplace $L_3$ par $L_3 - L_2$ :

  $$
  \iff
  \begin{cases} b = -2 \\ a + c = 4 \\ 8a = 12 \end{cases}
  \iff
  \begin{cases} b = -2 \\ c = 2{,}5 \\ a = 1{,}5 \end{cases}
  $$

  **Conclusion.** $f(x) = 1{,}5x^2 - 2x + 2{,}5$.

  *Vérification :* $1{,}5 + 2 + 2{,}5 = 6$, $1{,}5 - 2 + 2{,}5 = 2$ et $13{,}5 - 6 + 2{,}5 = 10$.

  > **3. Démarche.** Le sommet a pour abscisse $-\dfrac{b}{2a}$.

  **Étape 1 : abscisse.**

  $$
  -\frac{b}{2a} = \frac{2}{2 \times 1{,}5} = \frac{2}{3}.
  $$

  **Étape 2 : ordonnée.**

  $$
  \begin{aligned}
  f\left(\frac{2}{3}\right) &= \frac{3}{2} \times \frac{4}{9} - 2 \times \frac{2}{3} + \frac{5}{2} \\
  &= \frac{2}{3} - \frac{4}{3} + \frac{5}{2} \\
  &= \frac{-4 + 15}{6} \\
  &= \frac{11}{6}.
  \end{aligned}
  $$

  **Conclusion.** Le sommet est le point de coordonnées $\left(\dfrac{2}{3}\,;\,\dfrac{11}{6}\right)$.

  > **4. Démarche.** On résout le système formé par les deux équations par substitution de $y$.

  Un point $(x\,;\,y)$ est commun à $\mathcal{C}$ et $\mathcal{D}$ si et seulement si $y = f(x)$ et $y = x + 2$. Son abscisse vérifie donc $f(x) = x + 2$ :

  $$
  \begin{aligned}
  &\ 1{,}5x^2 - 2x + 2{,}5 = x + 2 \\
  \iff&\ 1{,}5x^2 - 3x + 0{,}5 = 0 \\
  \iff&\ 3x^2 - 6x + 1 = 0.
  \end{aligned}
  $$

  À la dernière ligne, on a multiplié par $2$.

  > **5. Démarche.** On calcule le discriminant, puis les ordonnées avec l’équation de la droite (plus simple que celle de la parabole).

  **Étape 1 : discriminant.** $\Delta = (-6)^2 - 4 \times 3 \times 1 = 36 - 12 = 24 > 0$ : l’équation a deux solutions, donc il y a deux points communs.

  **Étape 2 : abscisses.** $\sqrt{24} = 2\sqrt{6}$ :

  $$
  \begin{aligned}
  x_1 &= \frac{6 - 2\sqrt{6}}{6} = 1 - \frac{\sqrt{6}}{3} \\
  x_2 &= \frac{6 + 2\sqrt{6}}{6} = 1 + \frac{\sqrt{6}}{3}
  \end{aligned}
  $$

  **Étape 3 : ordonnées.** On utilise l’équation de la droite, $y = x + 2$, plus simple que celle de la parabole.

  **Conclusion.** Les points communs ont pour coordonnées $\left(1 - \dfrac{\sqrt{6}}{3}\,;\,3 - \dfrac{\sqrt{6}}{3}\right)$ et $\left(1 + \dfrac{\sqrt{6}}{3}\,;\,3 + \dfrac{\sqrt{6}}{3}\right)$.

  > **6. Démarche.** Même méthode avec $p$ quelconque : on obtient une équation du second degré dont le discriminant dépend de $p$.

  **Étape 1 : équation.** Comme à la question 4 :

  $$
  \begin{aligned}
  &\ 1{,}5x^2 - 2x + 2{,}5 = x + p \\
  \iff&\ 1{,}5x^2 - 3x + 2{,}5 - p = 0 \\
  \iff&\ 3x^2 - 6x + 5 - 2p = 0.
  \end{aligned}
  $$

  **Étape 2 : discriminant.**

  $$
  \begin{aligned}
  \Delta &= 36 - 4 \times 3 \times (5 - 2p) \\
  &= 36 - 60 + 24p \\
  &= 24p - 24.
  \end{aligned}
  $$

  **Étape 3 : condition.** Il y a deux points distincts si et seulement si $\Delta > 0$ :

  $$
  24p - 24 > 0 \iff p > 1.
  $$

  **Conclusion.** La droite coupe $\mathcal{C}$ en deux points distincts si et seulement si $p > 1$.

  *Remarque :* pour $p = 1$, $\Delta = 0$ : la droite est tangente à $\mathcal{C}$.

  **À retenir.** Trouver une fonction dont la courbe passe par des points donnés revient à résoudre un système ; chercher les points communs à deux courbes aussi.
---
