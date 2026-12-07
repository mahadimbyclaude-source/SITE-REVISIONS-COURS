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

  | $r_i$ | $12$ | $4$ | $0$ |
  | --- | --- | --- | --- |
  | $P(R = r_i)$ | $\dfrac{1}{8}$ | $\dfrac{3}{8}$ | $\dfrac{1}{2}$ |

  $$
  E(R) = 12 \times \frac{1}{8} + 4 \times \frac{3}{8} + 0 \times \frac{1}{2} = \frac{12 + 12}{8} = 3.
  $$

  > **2. Démarche.** On retire la mise à chaque somme reçue : les valeurs changent, les probabilités restent les mêmes.

  | $g_i$ | $12 - m$ | $4 - m$ | $-m$ |
  | --- | --- | --- | --- |
  | $P(G = g_i)$ | $\dfrac{1}{8}$ | $\dfrac{3}{8}$ | $\dfrac{1}{2}$ |

  $$
  E(G) = \frac{12 - m}{8} + \frac{3(4 - m)}{8} - \frac{4m}{8} = \frac{12 - m + 12 - 3m - 4m}{8} = \frac{24 - 8m}{8} = 3 - m.
  $$

  > **3. Démarche.** Un jeu est équitable quand l’espérance du gain du joueur est nulle.

  $E(G) = 0 \iff m = 3$ : le jeu est équitable pour une mise de $3$ €.

  > **4. Démarche.** On calcule $E(G)$ pour $m = 3,5$ ; le gain moyen des organisateurs est l’opposé de celui du joueur.

  $E(G) = 3 - 3,5 = -0,5 < 0$ : le jeu est défavorable au joueur, qui perd en moyenne $0,50$ € par partie. Sur $200$ parties, les organisateurs peuvent espérer un bénéfice d’environ $200 \times 0,5 = 100$ €.

  > **5. Démarche.** L’inconnue est maintenant la somme $a$ reçue pour un as : on écrit $E(G)$ en fonction de $a$ et on résout $E(G) = 0$.

  $$
  E(G) = \frac{a - 3,5}{8} + \frac{3(4 - 3,5)}{8} - \frac{4 \times 3,5}{8} = \frac{a - 3,5 + 1,5 - 14}{8} = \frac{a - 16}{8}.
  $$

  $E(G) = 0 \iff a = 16$ : il faudrait donner $16$ € pour un as.

  **À retenir.** Gain algébrique = somme reçue moins mise. Pour rendre un jeu équitable, on exprime l’espérance du gain en fonction de l’inconnue (mise ou lot) et on résout $E(G) = 0$.
---
