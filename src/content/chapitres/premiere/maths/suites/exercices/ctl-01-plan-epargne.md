---
titre: Un plan d’épargne
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - suites
  - second-degre
ordre: 1

enonce: |
  Une personne ouvre un plan d’épargne. Le mois $0$, elle verse $100$ euros, puis chaque mois elle verse $20$ euros de plus que le mois précédent. On note $u_n$ la somme versée le mois $n$ et $S_n = u_0 + u_1 + \cdots + u_n$ la somme totale versée au bout du mois $n$ (en euros).

  1. Montrer que $(u_n)$ est une suite arithmétique et donner l’expression de $u_n$ en fonction de $n$.
  2. Calculer $u_{10}$ puis $S_{10}$.
  3. Montrer que $S_n = 10n^2 + 110n + 100$.
  4. Déterminer à partir de quelle valeur de $n$ on a $S_n \geq 1360$.
  5. Montrer que la suite $(S_n)$ est croissante.

indices:
  - |
    « $20$ euros de plus » signifie qu’on ajoute toujours le même nombre. La question 3 utilise la formule de la somme d’une suite arithmétique, la question 4 se ramène à une inéquation du second degré.
  - |
    $S_n = (n+1) \times \dfrac{u_0 + u_n}{2}$. Pour la question 4, développe et regroupe pour obtenir $n^2 + 11n - 126 \geq 0$, puis calcule $\Delta$ ($\Delta = 625$).
  - |
    Pour la question 5, calcule $S_{n+1} - S_n$ : que vaut cette différence ?

correction: |
  > **1. Démarche.** On traduit la phrase « elle verse $20$ euros de plus que le mois précédent » par une relation entre $u_{n+1}$ et $u_n$. On reconnaît alors le type de suite.

  Chaque mois, la somme versée augmente de $20$ euros : pour tout $n \in \N$, $u_{n+1} = u_n + 20$. On ajoute toujours le même nombre.

  **Conclusion.** $(u_n)$ est une suite arithmétique de raison $r = 20$ et de premier terme $u_0 = 100$. Donc, pour tout $n \in \N$ :

  $$
  u_n = u_0 + nr = 100 + 20n.
  $$

  > **2. Démarche.** On calcule $u_{10}$ avec la formule, puis on applique la formule de la somme : nombre de termes $\times$ moyenne du premier et du dernier.

  **Étape 1 : $u_{10}$.** $u_{10} = 100 + 20 \times 10 = 300$.

  **Étape 2 : nombre de termes.** De $u_0$ à $u_{10}$, il y a $10 - 0 + 1 = 11$ termes.

  **Étape 3 : somme.**

  $$
  \begin{aligned}
  S_{10} &= 11 \times \frac{u_0 + u_{10}}{2} \\
  &= 11 \times \frac{100 + 300}{2} \\
  &= 11 \times 200 \\
  &= 2\,200.
  \end{aligned}
  $$

  **Conclusion.** Le mois $10$, la personne verse $300$ euros. Au total, elle a alors versé $2\,200$ euros.

  > **3. Démarche.** On refait le même calcul, mais avec $n$ à la place de $10$ : de $u_0$ à $u_n$, il y a $n + 1$ termes.

  $$
  \begin{aligned}
  S_n &= (n + 1) \times \frac{u_0 + u_n}{2} \\
  &= (n + 1) \times \frac{100 + 100 + 20n}{2} \\
  &= (n + 1)(100 + 10n) \\
  &= 100n + 10n^2 + 100 + 10n \\
  &= 10n^2 + 110n + 100.
  \end{aligned}
  $$

  *Vérification pour $n = 10$ :* $10 \times 100 + 110 \times 10 + 100 = 1\,000 + 1\,100 + 100 = 2\,200$. On retrouve $S_{10}$.

  > **4. Démarche.** On résout l’inéquation $S_n \geq 1\,360$. C’est une inéquation du second degré : on cherche les racines, puis le signe. À la fin, on se souvient que $n$ est un entier naturel.

  **Étape 1 : on se ramène à un trinôme plus simple.** On soustrait $1\,360$, puis on divise par $10 > 0$ :

  $$
  \begin{aligned}
  & S_n \geq 1\,360 \\
  \iff\ & 10n^2 + 110n + 100 \geq 1\,360 \\
  \iff\ & 10n^2 + 110n - 1\,260 \geq 0 \\
  \iff\ & n^2 + 11n - 126 \geq 0.
  \end{aligned}
  $$

  **Étape 2 : racines.** $\Delta = 11^2 - 4 \times 1 \times (-126) = 121 + 504 = 625$ et $\sqrt{\Delta} = 25$. Donc

  $$
  \begin{aligned}
  n_1 &= \frac{-11 - 25}{2} = -18 \\
  n_2 &= \frac{-11 + 25}{2} = 7
  \end{aligned}
  $$

  **Étape 3 : signe.** Le coefficient de $n^2$ est positif : le trinôme est positif ou nul à l’extérieur des racines, donc pour $n \leq -18$ ou $n \geq 7$. Comme $n \in \N$, seul le cas $n \geq 7$ est possible.

  **Conclusion.** $S_n \geq 1\,360$ à partir de $n = 7$. *Vérification :* $S_7 = 490 + 770 + 100 = 1\,360$.

  > **5. Démarche.** Pour étudier les variations d’une suite de sommes, on calcule $S_{n+1} - S_n$ : il ne reste que le dernier terme ajouté.

  $S_{n+1} = u_0 + \cdots + u_n + u_{n+1} = S_n + u_{n+1}$. Donc, pour tout $n \in \N$ :

  $$
  \begin{aligned}
  S_{n+1} - S_n &= u_{n+1} \\
  &= 100 + 20(n + 1) \\
  &= 120 + 20n > 0.
  \end{aligned}
  $$

  **Conclusion.** La suite $(S_n)$ est strictement croissante. C’est logique : la somme totale augmente à chaque versement.

  **À retenir.** De $u_0$ à $u_n$, il y a $n + 1$ termes, et non $n$. Et pour une suite de sommes, $S_{n+1} - S_n = u_{n+1}$ : le signe des termes donne les variations de $(S_n)$.
---
