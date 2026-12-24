---
titre: Deux opérateurs téléphoniques
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - graphes-et-chaines-de-markov
  - Suites et récurrence (spé maths)
  - Fonction logarithme (spé maths)
ordre: 2

enonce: |
  Deux opérateurs $A$ et $B$ se partagent les abonnés d’un pays. Chaque année, $20$ % des abonnés de $A$ passent chez $B$, et $10$ % des abonnés de $B$ passent chez $A$ ; les autres restent fidèles. Un abonné est choisi au hasard. L’année $0$, il est chez $A$. On note $\pi_n = \begin{pmatrix} a_n & b_n \end{pmatrix}$ la distribution de son opérateur l’année $n$.

  **Partie A. Le modèle.**

  1. Dessiner le graphe probabiliste et écrire la matrice de transition $P$.
  2. Calculer $\pi_1$ et $\pi_2$.
  3. Déterminer la distribution invariante $\pi$ de la chaîne.

  **Partie B. Évolution.**

  4. Montrer que, pour tout entier naturel $n$, $a_{n+1} = 0,7a_n + 0,1$.
  5. On pose $w_n = a_n - \dfrac{1}{3}$. Montrer que $(w_n)$ est géométrique ; en déduire $a_n$ en fonction de $n$.
  6. Déterminer la limite de $a_n$ et interpréter.
  7. À partir de quelle année la probabilité que l’abonné soit chez $A$ devient-elle inférieure à $0,35$ ?

indices:
  - |
    $P = \begin{pmatrix} 0,8 & 0,2 \\ 0,1 & 0,9 \end{pmatrix}$, $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Pour la distribution invariante, $0,2x = 0,1y$ et $x + y = 1$.
  - |
    $a_{n+1} = 0,8a_n + 0,1b_n$ avec $b_n = 1 - a_n$. Puis $w_{n+1} = 0,7w_n$.
  - |
    Résous $\dfrac{1}{3} + \dfrac{2}{3} \times 0,7^n < 0,35$ : on obtient $0,7^n < \dfrac{1}{40}$, puis on applique le logarithme népérien (attention, $\ln(0,7) < 0$).

correction: |
  **Partie A.**

  > **1. Démarche.** États $A$ et $B$ ; une boucle et un arc sortant par état, de poids de somme $1$.

  **Étape 1 : probabilités.** Un abonné de $A$ reste chez $A$ avec la probabilité $1 - 0{,}2 = 0{,}8$. Un abonné de $B$ reste chez $B$ avec la probabilité $1 - 0{,}1 = 0{,}9$.

  **Étape 2 : graphe.** Il a deux sommets et quatre arcs :

  | Départ | Arrivée | Poids |
  | --- | --- | --- |
  | $A$ | $A$ (boucle) | $0{,}8$ |
  | $A$ | $B$ | $0{,}2$ |
  | $B$ | $A$ | $0{,}1$ |
  | $B$ | $B$ (boucle) | $0{,}9$ |

  **Conclusion.**

  $$
  P = \begin{pmatrix} 0{,}8 & 0{,}2 \\ 0{,}1 & 0{,}9 \end{pmatrix}.
  $$

  > **2. Démarche.** $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ et $\pi_{n+1} = \pi_nP$.

  **Étape 1 : $\pi_1$.** L’année $0$, l’abonné est chez $A$ : $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$. Donc $\pi_1 = \pi_0P = \begin{pmatrix} 0{,}8 & 0{,}2 \end{pmatrix}$.

  **Étape 2 : $\pi_2 = \pi_1P$.**

  - Premier coefficient : $0{,}8 \times 0{,}8 + 0{,}2 \times 0{,}1 = 0{,}64 + 0{,}02 = 0{,}66$.
  - Second coefficient : $0{,}8 \times 0{,}2 + 0{,}2 \times 0{,}9 = 0{,}16 + 0{,}18 = 0{,}34$.

  **Conclusion.** $\pi_2 = \begin{pmatrix} 0{,}66 & 0{,}34 \end{pmatrix}$.

  > **3. Démarche.** On résout $\pi P = \pi$ avec $x + y = 1$.

  **Étape 1 : système.** On pose $\pi = \begin{pmatrix} x & y \end{pmatrix}$. Le premier coefficient de $\pi P = \pi$ donne $0{,}8x + 0{,}1y = x$, donc $0{,}1y = 0{,}2x$ et $y = 2x$ :

  $$
  \begin{aligned}
  & \begin{cases} 0{,}8x + 0{,}1y = x \\ x + y = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} y = 2x \\ 3x = 1 \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = \dfrac{1}{3} \\[4pt] y = \dfrac{2}{3} \end{cases}
  \end{aligned}
  $$

  **Conclusion.** La distribution invariante est $\pi = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$.

  **Partie B.**

  > **4. Démarche.** Premier coefficient de $\pi_{n+1} = \pi_nP$, avec $b_n = 1 - a_n$.

  On lit le premier coefficient de $\pi_{n+1} = \pi_nP$, et on remplace $b_n$ par $1 - a_n$ :

  $$
  \begin{aligned}
  a_{n+1} &= 0{,}8a_n + 0{,}1b_n \\
  &= 0{,}8a_n + 0{,}1(1 - a_n) \\
  &= 0{,}7a_n + 0{,}1.
  \end{aligned}
  $$

  > **5. Démarche.** On calcule $w_{n+1}$ en fonction de $w_n$.

  **Étape 1 : relation.** $0{,}1 - \dfrac{1}{3} = \dfrac{3 - 10}{30} = -\dfrac{7}{30}$, et $\dfrac{7}{30} = 0{,}7 \times \dfrac{1}{3}$ :

  $$
  \begin{aligned}
  w_{n+1} &= a_{n+1} - \frac{1}{3} \\
  &= 0{,}7a_n + 0{,}1 - \frac{1}{3} \\
  &= 0{,}7a_n - \frac{7}{30} \\
  &= 0{,}7\left(a_n - \frac{1}{3}\right) \\
  &= 0{,}7w_n.
  \end{aligned}
  $$

  **Étape 2 : expression de $w_n$.** $(w_n)$ est géométrique de raison $0{,}7$ et de premier terme $w_0 = 1 - \dfrac{1}{3} = \dfrac{2}{3}$. Donc $w_n = \dfrac{2}{3} \times 0{,}7^n$.

  **Conclusion.** Pour tout entier naturel $n$ :

  $$
  a_n = \frac{1}{3} + \frac{2}{3} \times 0{,}7^n.
  $$

  *Vérification :* $a_2 = \dfrac{1 + 2 \times 0{,}49}{3} = \dfrac{1{,}98}{3} = 0{,}66$.

  > **6. Démarche.** Limite d’une suite géométrique de raison comprise entre $-1$ et $1$.

  **Étape 1 : limite.** $0 < 0{,}7 < 1$, donc $0{,}7^n$ tend vers $0$ et $a_n$ tend vers $\dfrac{1}{3}$.

  **Conclusion.** À long terme, la probabilité que l’abonné soit chez $A$ est proche de $\dfrac{1}{3}$. On retrouve la distribution invariante.

  > **7. Démarche.** On résout l’inéquation avec le logarithme népérien, en faisant attention au signe de $\ln(0{,}7)$.

  **Étape 1 : isoler la puissance.** $0{,}35 - \dfrac{1}{3} = \dfrac{1{,}05 - 1}{3} = \dfrac{1}{60}$ :

  $$
  \begin{aligned}
  a_n < 0{,}35 &\iff \frac{2}{3} \times 0{,}7^n < \frac{1}{60} \\
  &\iff 0{,}7^n < \frac{1}{40}.
  \end{aligned}
  $$

  **Étape 2 : logarithme.** $\ln$ est strictement croissante. On divise ensuite par $\ln(0{,}7) < 0$, donc le sens change :

  $$
  \begin{aligned}
  & 0{,}7^n < \frac{1}{40} \\
  \iff\ & n\ln(0{,}7) < -\ln(40) \\
  \iff\ & n > \frac{-\ln(40)}{\ln(0{,}7)}.
  \end{aligned}
  $$

  Ce quotient est environ égal à $10{,}34$.

  **Conclusion.** La probabilité devient inférieure à $0{,}35$ à partir de l’année $11$.

  *Vérification :* $a_{10} \approx 0{,}3522$ et $a_{11} \approx 0{,}3465$.

  **À retenir.** Pour une chaîne à deux états, le premier coefficient de $\pi_n$ suit une suite arithmético-géométrique dont la limite est donnée par la distribution invariante. Pour un seuil, on résout une inéquation avec $\ln$, en surveillant le signe.
---
