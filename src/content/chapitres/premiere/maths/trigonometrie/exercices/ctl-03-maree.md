---
titre: Hauteur d’eau et marée
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - trigonometrie
  - derivation
ordre: 3

enonce: |
  La hauteur d’eau, en mètres, dans un port est modélisée en fonction du temps $t$ (en heures, $t \in \interff{0}{12}$) par $h(t) = 3 + 2\cos\left(\dfrac{\pi t}{6}\right)$.

  1. Calculer $h(0)$, $h(6)$ et $h(12)$. Interpréter.
  2. Calculer $h'(t)$ puis dresser le tableau de variations de $h$ sur $\interff{0}{12}$.
  3. Pendant quelles durées la hauteur d’eau est-elle supérieure ou égale à $4$ mètres ?
  4. La vitesse de variation de la hauteur est donnée par $h'(t)$. Déterminer à quels instants elle est maximale en valeur absolue et donner cette valeur exacte.

indices:
  - |
    Piste générale : $\cos\left(\dfrac{\pi t}{6}\right)$ vaut $1$ pour $t = 0$, $-1$ pour $t = 6$.
  - |
    Pour la question 3 : $h(t) \geq 4$ équivaut à $\cos\left(\dfrac{\pi t}{6}\right) \geq \dfrac{1}{2}$. Pose $x = \dfrac{\pi t}{6}$ avec $x \in \interff{0}{2\pi}$ puis utilise le cercle trigonométrique.
  - |
    Pour la question 4, $h'(t) = -\dfrac{\pi}{3}\sin\left(\dfrac{\pi t}{6}\right)$. La valeur absolue est maximale quand $\left|\sin\left(\dfrac{\pi t}{6}\right)\right| = 1$.

correction: |
  > **1. Démarche.** On remplace $t$ par chaque valeur et on simplifie l’angle avant de calculer le cosinus.

  $$
  \begin{aligned}
  h(0) &= 3 + 2\cos 0 \\
  &= 3 + 2 \times 1 \\
  &= 5 \\
  h(6) &= 3 + 2\cos\pi \\
  &= 3 + 2 \times (-1) \\
  &= 1 \\
  h(12) &= 3 + 2\cos(2\pi) \\
  &= 3 + 2 \times 1 \\
  &= 5
  \end{aligned}
  $$

  **Conclusion.** La marée est haute à $t = 0$ et à $t = 12$, avec $5$ m d’eau. Elle est basse à $t = 6$, avec $1$ m d’eau. Un cycle dure $12$ heures.

  > **2. Démarche.** $h$ contient $\cos(at)$ avec $a = \dfrac{\pi}{6}$ : sa dérivée est $-a\sin(at)$. On étudie ensuite le signe du sinus.

  **Étape 1 : dérivée.** $h$ est dérivable sur $\interff{0}{12}$ et

  $$
  \begin{aligned}
  h'(t) &= 2 \times \left(-\frac{\pi}{6}\right)\sin\left(\frac{\pi t}{6}\right) \\
  &= -\frac{\pi}{3}\sin\left(\frac{\pi t}{6}\right).
  \end{aligned}
  $$

  **Étape 2 : signe.** Quand $t$ va de $0$ à $12$, l’angle $\dfrac{\pi t}{6}$ va de $0$ à $2\pi$ : il fait un tour complet.

  - Si $0 < t < 6$, l’angle est entre $0$ et $\pi$ : le sinus est positif, donc $h'(t) < 0$.
  - Si $6 < t < 12$, l’angle est entre $\pi$ et $2\pi$ : le sinus est négatif, donc $h'(t) > 0$.

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  t & 0 & & 6 & & 12 \\
  \hline
  h'(t) & 0 & - & 0 & + & 0 \\
  \hline
   & 5 & & & & 5 \\
  h & & \searrow & & \nearrow & \\
   & & & 1 & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** La mer descend pendant les $6$ premières heures, puis remonte pendant les $6$ suivantes.

  > **3. Démarche.** On résout l’inéquation $h(t) \geq 4$. On se ramène à une inéquation sur un cosinus, en posant $x = \dfrac{\pi t}{6}$.

  **Étape 1 : on isole le cosinus.**

  $$
  \begin{aligned}
  h(t) \geq 4 &\iff 3 + 2\cos\left(\frac{\pi t}{6}\right) \geq 4 \\
  &\iff \cos\left(\frac{\pi t}{6}\right) \geq \frac{1}{2}.
  \end{aligned}
  $$

  **Étape 2 : on résout pour l’angle.** Pour $x \in \interff{0}{2\pi}$, l’abscisse dépasse $\dfrac{1}{2}$ pour $0 \leq x \leq \dfrac{\pi}{3}$ et pour $\dfrac{5\pi}{3} \leq x \leq 2\pi$.

  **Étape 3 : retour à $t$.** On multiplie par $\dfrac{6}{\pi}$ :

  - $0 \leq \dfrac{\pi t}{6} \leq \dfrac{\pi}{3} \iff 0 \leq t \leq 2$ ;
  - $\dfrac{5\pi}{3} \leq \dfrac{\pi t}{6} \leq 2\pi \iff 10 \leq t \leq 12$.

  **Conclusion.** Il y a au moins $4$ m d’eau pendant les $2$ premières heures et pendant les $2$ dernières heures, soit $4$ heures au total sur le cycle.

  > **4. Démarche.** On cherche quand $|h'(t)|$ est le plus grand. Le sinus est compris entre $-1$ et $1$ : sa valeur absolue vaut au plus $1$.

  $$
  |h'(t)| = \frac{\pi}{3} \times \left|\sin\left(\frac{\pi t}{6}\right)\right| \leq \frac{\pi}{3}.
  $$

  Le maximum est atteint quand le sinus vaut $1$ ou $-1$ :

  - $\dfrac{\pi t}{6} = \dfrac{\pi}{2} \iff t = 3$ ;
  - $\dfrac{\pi t}{6} = \dfrac{3\pi}{2} \iff t = 9$.

  **Conclusion.** La hauteur varie le plus vite à $t = 3$ (elle baisse) et à $t = 9$ (elle monte). La vitesse vaut alors, en valeur absolue, $\dfrac{\pi}{3} \approx 1{,}05$ m par heure.

  **À retenir.** Le niveau varie le plus vite à mi-marée, et presque pas à marée haute ou basse, où la dérivée s’annule. Dans une inéquation avec $\cos(at)$, on résout d’abord pour l’angle, puis on revient à $t$.
---
