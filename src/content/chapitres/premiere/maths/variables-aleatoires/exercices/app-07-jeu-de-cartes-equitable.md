---
titre: Un jeu de cartes équitable
type: application
notion: Espérance
difficulte: Moyen
ordre: 7

enonce: |
  Un jeu de $32$ cartes contient $4$ as, $12$ figures (rois, dames et valets) et $16$ autres cartes. Lors d’une fête, on propose le jeu suivant : le joueur paie une mise de $m$ euros, puis tire une carte au hasard. Il reçoit $12$ € s’il tire un as, $4$ € s’il tire une figure, et rien sinon.

  1. On note $R$ la somme reçue. Donner la loi de $R$ et calculer $E(R)$.
  2. On note $G$ le gain algébrique du joueur. Donner la loi de $G$ en fonction de $m$, puis montrer que $E(G) = 3 - m$.
  3. Pour quelle mise le jeu est-il équitable ?
  4. Les organisateurs fixent la mise à $3,50$ €. Le jeu est-il favorable au joueur ? Quel bénéfice les organisateurs peuvent-ils espérer sur $200$ parties ?
  5. Avec une mise de $3,50$ €, quelle somme faudrait-il donner pour un as (les autres gains restant les mêmes) pour que le jeu soit équitable ?

indices:
  - |
    $P(\text{as}) = \dfrac{4}{32}$, $P(\text{figure}) = \dfrac{12}{32}$ et $P(\text{autre}) = \dfrac{16}{32}$. Le gain algébrique est la somme reçue moins la mise.
  - |
    Le jeu est équitable quand $E(G) = 0$. Pour la question 5, appelle $a$ la somme reçue pour un as et écris $E(G)$ en fonction de $a$.

correction: |
  > **1. Démarche.** Le tirage se fait au hasard : chaque probabilité est un nombre de cartes divisé par $32$.

  **Étape 1 : probabilités.** Il y a $32$ cartes, toutes équiprobables :

  - un as : $P(R = 12) = \dfrac{4}{32} = \dfrac{1}{8}$ ;
  - une figure : $P(R = 4) = \dfrac{12}{32} = \dfrac{3}{8}$ ;
  - une autre carte : $P(R = 0) = \dfrac{16}{32} = \dfrac{1}{2}$.

  **Étape 2 : loi de $R$.**

  | $r_i$ | $12$ | $4$ | $0$ |
  | --- | --- | --- | --- |
  | $P(R = r_i)$ | $\dfrac{1}{8}$ | $\dfrac{3}{8}$ | $\dfrac{1}{2}$ |

  *Vérification :* $\dfrac{1}{8} + \dfrac{3}{8} + \dfrac{4}{8} = 1$.

  **Étape 3 : espérance.**

  $$
  \begin{aligned}
  E(R) &= 12 \times \frac{1}{8} + 4 \times \frac{3}{8} + 0 \times \frac{1}{2} \\
  &= \frac{12}{8} + \frac{12}{8} \\
  &= \frac{24}{8} \\
  &= 3.
  \end{aligned}
  $$

  **Conclusion.** Le joueur reçoit en moyenne $3$ € par partie.

  > **2. Démarche.** On retire la mise à chaque somme reçue : les valeurs changent, les probabilités restent les mêmes.

  **Étape 1 : loi de $G$.** Le gain est la somme reçue moins la mise : $G = R - m$. Les valeurs $12$, $4$ et $0$ deviennent $12 - m$, $4 - m$ et $-m$ :

  | $g_i$ | $12 - m$ | $4 - m$ | $-m$ |
  | --- | --- | --- | --- |
  | $P(G = g_i)$ | $\dfrac{1}{8}$ | $\dfrac{3}{8}$ | $\dfrac{1}{2}$ |

  **Étape 2 : espérance.** On écrit toutes les fractions avec le dénominateur $8$ (en particulier $\dfrac{1}{2} = \dfrac{4}{8}$) :

  $$
  \begin{aligned}
  E(G) &= (12 - m) \times \frac{1}{8} + (4 - m) \times \frac{3}{8} + (-m) \times \frac{4}{8} \\
  &= \frac{12 - m + 3(4 - m) - 4m}{8} \\
  &= \frac{12 - m + 12 - 3m - 4m}{8} \\
  &= \frac{24 - 8m}{8} \\
  &= 3 - m.
  \end{aligned}
  $$

  **Conclusion.** $E(G) = 3 - m$. C’est cohérent : en moyenne, le joueur reçoit $3$ € et paie $m$ €.

  > **3. Démarche.** Un jeu est équitable quand l’espérance du gain du joueur est nulle.

  $$
  \begin{aligned}
  E(G) = 0 &\iff 3 - m = 0 \\
  &\iff m = 3.
  \end{aligned}
  $$

  **Conclusion.** Le jeu est équitable pour une mise de $3$ €.

  > **4. Démarche.** On calcule $E(G)$ pour $m = 3{,}5$ ; le gain moyen des organisateurs est l’opposé de celui du joueur.

  **Étape 1 : signe de l’espérance.** Pour $m = 3{,}5$ :

  $$
  E(G) = 3 - 3{,}5 = -0{,}5.
  $$

  L’espérance est négative : le jeu est **défavorable** au joueur, qui perd en moyenne $0{,}50$ € par partie.

  **Étape 2 : bénéfice des organisateurs.** Ce que le joueur perd, les organisateurs le gagnent : leur gain moyen est de $0{,}50$ € par partie. Sur $200$ parties :

  $$
  200 \times 0{,}5 = 100.
  $$

  **Conclusion.** Les organisateurs peuvent espérer un bénéfice d’environ $100$ €.

  > **5. Démarche.** L’inconnue est maintenant la somme $a$ reçue pour un as : on écrit $E(G)$ en fonction de $a$ et on résout $E(G) = 0$.

  **Étape 1 : nouvelle espérance.** Le gain vaut $a - 3{,}5$ pour un as, $4 - 3{,}5 = 0{,}5$ pour une figure et $-3{,}5$ sinon. Les probabilités n’ont pas changé :

  $$
  \begin{aligned}
  E(G) &= (a - 3{,}5) \times \frac{1}{8} + 0{,}5 \times \frac{3}{8} + (-3{,}5) \times \frac{4}{8} \\
  &= \frac{a - 3{,}5 + 1{,}5 - 14}{8} \\
  &= \frac{a - 16}{8}.
  \end{aligned}
  $$

  **Étape 2 : résolution.** Un quotient est nul quand son numérateur est nul :

  $$
  \begin{aligned}
  E(G) = 0 &\iff a - 16 = 0 \\
  &\iff a = 16.
  \end{aligned}
  $$

  **Conclusion.** Il faudrait donner $16$ € pour un as.

  *Vérification :* la somme reçue en moyenne serait $\dfrac{16 + 12}{8} = \dfrac{28}{8} = 3{,}5$, c’est-à-dire exactement la mise.

  **À retenir.** Gain algébrique = somme reçue moins mise. Pour rendre un jeu équitable, on exprime l’espérance du gain en fonction de l’inconnue (mise ou lot) et on résout $E(G) = 0$.
---
