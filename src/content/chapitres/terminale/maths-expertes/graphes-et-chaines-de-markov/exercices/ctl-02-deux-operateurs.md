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

  Le graphe comporte une boucle sur $A$ de poids $0,8$, un arc $A \to B$ de poids $0,2$, un arc $B \to A$ de poids $0,1$ et une boucle sur $B$ de poids $0,9$.

  $$
  P = \begin{pmatrix} 0,8 & 0,2 \\ 0,1 & 0,9 \end{pmatrix}.
  $$

  > **2. Démarche.** $\pi_0 = \begin{pmatrix} 1 & 0 \end{pmatrix}$ et $\pi_{n+1} = \pi_nP$.

  $\pi_1 = \begin{pmatrix} 0,8 & 0,2 \end{pmatrix}$, puis $\pi_2 = \begin{pmatrix} 0,64 + 0,02 & 0,16 + 0,18 \end{pmatrix} = \begin{pmatrix} 0,66 & 0,34 \end{pmatrix}$.

  > **3. Démarche.** On résout $\pi P = \pi$ avec $x + y = 1$.

  $$
  \begin{cases} 0{,}8x + 0{,}1y = x \\ x + y = 1 \end{cases}
  \iff
  \begin{cases} y = 2x \\ x + 2x = 1 \end{cases}
  \iff
  \begin{cases} x = \dfrac{1}{3} \\[4pt] y = \dfrac{2}{3} \end{cases}
  $$

  Donc $\pi = \begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$.

  **Partie B.**

  > **4. Démarche.** Premier coefficient de $\pi_{n+1} = \pi_nP$, avec $b_n = 1 - a_n$.

  $a_{n+1} = 0,8a_n + 0,1b_n = 0,8a_n + 0,1(1 - a_n) = 0,7a_n + 0,1$.

  > **5. Démarche.** On calcule $w_{n+1}$ en fonction de $w_n$.

  $w_{n+1} = 0,7a_n + 0,1 - \dfrac{1}{3} = 0,7a_n - \dfrac{7}{30} = 0,7\left(a_n - \dfrac{1}{3}\right) = 0,7w_n$.

  $(w_n)$ est géométrique de raison $0,7$ et de premier terme $w_0 = 1 - \dfrac{1}{3} = \dfrac{2}{3}$. Donc $w_n = \dfrac{2}{3} \times 0,7^n$ et

  $$
  a_n = \frac{1}{3} + \frac{2}{3} \times 0,7^n.
  $$

  Contrôle : $a_2 = \dfrac{1}{3} + \dfrac{2}{3} \times 0,49 = \dfrac{1 + 0,98}{3} = 0,66$.

  > **6. Démarche.** Limite d’une suite géométrique de raison comprise entre $-1$ et $1$.

  Comme $0 < 0,7 < 1$, $0,7^n$ tend vers $0$, donc $a_n$ tend vers $\dfrac{1}{3}$ : à long terme, l’abonné est chez $A$ avec une probabilité proche de $\dfrac{1}{3}$. On retrouve la distribution invariante.

  > **7. Démarche.** On résout l’inéquation avec le logarithme népérien, en faisant attention au signe de $\ln(0,7)$.

  $$
  a_n < 0,35 \iff \frac{2}{3} \times 0,7^n < \frac{1}{60} \iff 0,7^n < \frac{1}{40} \iff n\ln(0,7) < -\ln(40) \iff n > \frac{\ln(40)}{-\ln(0,7)},
  $$

  car $\ln(0,7) < 0$ : on change le sens de l’inégalité en divisant. Or $\dfrac{\ln(40)}{-\ln(0,7)} \approx 10,34$. La probabilité devient inférieure à $0,35$ à partir de l’année $11$.

  Vérification : $a_{10} \approx 0,3522$ et $a_{11} \approx 0,3465$.

  Conclusion : $a_n = \dfrac{1}{3} + \dfrac{2}{3} \times 0,7^n$ tend vers $\dfrac{1}{3}$, la distribution invariante est $\begin{pmatrix} \frac{1}{3} & \frac{2}{3} \end{pmatrix}$, et $a_n < 0,35$ à partir de $n = 11$.

  **À retenir.** Pour une chaîne à deux états, le premier coefficient de $\pi_n$ suit une suite arithmético-géométrique dont la limite est donnée par la distribution invariante. Pour un seuil, on résout une inéquation avec $\ln$, en surveillant le signe.
---
