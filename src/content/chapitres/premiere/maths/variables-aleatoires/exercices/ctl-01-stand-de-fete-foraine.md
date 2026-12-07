---
titre: Le stand de la fête foraine
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - variables-aleatoires
  - probabilites-conditionnelles
ordre: 1

enonce: |
  Un stand de fête foraine propose le jeu suivant. Le joueur paie une mise de $2$ €, puis lance un dé équilibré à six faces.

  - S’il obtient $5$ ou $6$, il tire une boule au hasard dans l’urne $U_1$, qui contient $1$ boule dorée et $1$ boule blanche.
  - Sinon, il tire une boule au hasard dans l’urne $U_2$, qui contient $1$ boule dorée et $3$ boules blanches.

  Une boule dorée rapporte $6$ € ; une boule blanche ne rapporte rien. On note $D$ l’événement « le joueur tire une boule dorée » et $G$ son gain algébrique (somme reçue moins mise).

  1. Construire un arbre pondéré, puis montrer que $P(D) = \dfrac{1}{3}$.
  2. Un joueur a tiré une boule dorée. Quelle est la probabilité qu’il ait tiré dans l’urne $U_1$ ?
  3. Donner la loi de $G$, puis calculer $E(G)$. Le jeu est-il équitable ?
  4. Calculer $V(G)$ et $\sigma(G)$.
  5. Le forain veut gagner en moyenne $0,50$ € par partie.
     1. En gardant le lot de $6$ €, quelle mise doit-il demander ?
     2. En gardant la mise de $2$ €, quelle somme doit rapporter une boule dorée ?
  6. Avec la mise trouvée au 5.a, quel bénéfice le forain peut-il espérer sur une soirée de $300$ parties ?

indices:
  - |
    Premier niveau de l’arbre : l’urne ($U_1$ avec la probabilité $\dfrac{2}{6}$). Deuxième niveau : la couleur. Puis $P(D) = P(U_1 \cap D) + P(U_2 \cap D)$ (probabilités totales), et $P_D(U_1) = \dfrac{P(U_1 \cap D)}{P(D)}$.
  - |
    $G$ vaut $6 - 2 = 4$ avec la probabilité $\dfrac{1}{3}$, et $-2$ sinon. Le forain gagne $0,50$ € en moyenne si $E(G) = -0,5$ : écris $E(G)$ en fonction de la mise $m$ (ou du lot $a$).

correction: |
  > **1. Démarche.** L’expérience a deux étapes (le dé choisit l’urne, puis on tire une boule) : on construit l’arbre, puis on applique la formule des probabilités totales avec la partition $\{U_1\,;\,U_2\}$.

  Premier niveau : $U_1$ avec la probabilité $\dfrac{2}{6} = \dfrac{1}{3}$, $U_2$ avec $\dfrac{2}{3}$. Deuxième niveau : après $U_1$, $D$ avec $\dfrac{1}{2}$ et $\overline{D}$ avec $\dfrac{1}{2}$ ; après $U_2$, $D$ avec $\dfrac{1}{4}$ et $\overline{D}$ avec $\dfrac{3}{4}$.

  $$
  P(D) = P(U_1) \times P_{U_1}(D) + P(U_2) \times P_{U_2}(D) = \frac{1}{3} \times \frac{1}{2} + \frac{2}{3} \times \frac{1}{4} = \frac{1}{6} + \frac{1}{6} = \frac{1}{3}.
  $$

  > **2. Démarche.** On « remonte » l’arbre : on cherche $P_D(U_1)$, avec la définition d’une probabilité conditionnelle.

  $$
  P_D(U_1) = \frac{P(U_1 \cap D)}{P(D)} = \frac{\frac{1}{6}}{\frac{1}{3}} = \frac{1}{2}.
  $$

  Parmi les joueurs qui gagnent, la moitié a tiré dans l’urne $U_1$.

  > **3. Démarche.** Le gain ne dépend que de la couleur de la boule : on retire la mise à la somme reçue, puis on calcule l’espérance.

  | $g_i$ | $4$ | $-2$ |
  | --- | --- | --- |
  | $P(G = g_i)$ | $\dfrac{1}{3}$ | $\dfrac{2}{3}$ |

  $$
  E(G) = 4 \times \frac{1}{3} + (-2) \times \frac{2}{3} = \frac{4 - 4}{3} = 0.
  $$

  Le jeu est équitable : ni le joueur ni le forain ne gagne d’argent en moyenne.

  > **4. Démarche.** Formule de König-Huygens, puis racine carrée.

  $E\left(G^2\right) = 16 \times \dfrac{1}{3} + 4 \times \dfrac{2}{3} = \dfrac{16 + 8}{3} = 8$, donc $V(G) = 8 - 0^2 = 8$ et $\sigma(G) = \sqrt{8} = 2\sqrt{2} \approx 2,83$ €.

  > **5.a. Démarche.** On appelle $m$ la nouvelle mise : $G$ vaut $6 - m$ ou $-m$, avec les mêmes probabilités. On résout $E(G) = -0,5$.

  $$
  E(G) = \frac{6 - m}{3} - \frac{2m}{3} = \frac{6 - 3m}{3} = 2 - m, \qquad 2 - m = -0,5 \iff m = 2,5.
  $$

  Le forain doit demander une mise de $2,50$ €.

  > **5.b. Démarche.** La mise reste $2$ € et l’inconnue est le lot $a$ : $G$ vaut $a - 2$ ou $-2$.

  $$
  E(G) = \frac{a - 2}{3} - \frac{4}{3} = \frac{a - 6}{3}, \qquad \frac{a - 6}{3} = -0,5 \iff a - 6 = -1,5 \iff a = 4,5.
  $$

  Une boule dorée doit rapporter $4,50$ €.

  > **6. Démarche.** L’espérance est un gain moyen par partie ; sur $300$ parties, on multiplie.

  Le joueur perd en moyenne $0,50$ € par partie, donc le forain peut espérer un bénéfice d’environ $300 \times 0,5 = 150$ € sur la soirée.

  **À retenir.** Un arbre pondéré et la formule des probabilités totales donnent la loi d’un gain obtenu en plusieurs étapes. Pour fixer une mise ou un lot, on écrit l’espérance du gain en fonction de l’inconnue et on la rend égale à la valeur voulue ($0$ pour un jeu équitable).
---
