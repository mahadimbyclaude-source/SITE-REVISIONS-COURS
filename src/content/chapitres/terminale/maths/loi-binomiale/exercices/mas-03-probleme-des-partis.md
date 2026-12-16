---
titre: Le problème des partis
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - loi-binomiale
  - continuite
  - Probabilités conditionnelles (Première)
ordre: 3
enonce: |
  En 1654, le chevalier de Méré pose à Pascal la question suivante. Deux joueurs, Anne et Bruno, misent chacun $32$ pistoles et jouent une série de parties indépendantes ; le premier qui gagne un nombre fixé de parties emporte les $64$ pistoles. Mais le jeu est interrompu avant la fin. Comment partager équitablement la mise ? Pascal et Fermat proposent de la partager proportionnellement aux probabilités qu’aurait chaque joueur de gagner si le jeu continuait.

  On suppose qu’Anne gagne chaque partie avec la probabilité $p$ ($0 < p < 1$), et Bruno avec la probabilité $1 - p$. Au moment de l’interruption, il manque $a$ parties gagnées à Anne et $b$ à Bruno, avec $a \geq 1$ et $b \geq 1$. On note $E(a, b)$ la probabilité qu’Anne aurait de gagner le jeu.

  **Partie A. Jouer des parties fictives**

  1. Montrer que le jeu se serait terminé en au plus $a + b - 1$ parties supplémentaires.
  2. On imagine que l’on joue exactement $a + b - 1$ parties supplémentaires, même si le jeu est déjà décidé, et on note $Y$ le nombre de parties gagnées par Anne parmi elles. Montrer qu’Anne gagne le jeu si et seulement si $Y \geq a$. En déduire que $E(a, b) = P(Y \geq a)$ où $Y$ suit la loi $\mathcal{B}(a + b - 1\,;p)$.
  3. **La question du chevalier.** Les joueurs sont de même force ($p = \dfrac{1}{2}$), le jeu se joue en $5$ parties gagnantes, et il est interrompu au score de $4$ à $2$ pour Anne.
     1. Calculer $E(1, 3)$ et en déduire le partage équitable des $64$ pistoles.
     2. Comparer avec un partage proportionnel au nombre de parties déjà gagnées. Lequel avantage Anne ?
  4. Calculer $E(2, 3)$ lorsque $p = \dfrac{1}{2}$.

  **Partie B. La méthode de Pascal**

  5. On pose $E(0, b) = 1$ et $E(a, 0) = 0$ pour $a, b \geq 1$. Montrer que, pour $a, b \geq 1$ :
     $$
     E(a, b) = p\,E(a - 1, b) + (1 - p)\,E(a, b - 1).
     $$
  6. Avec $p = \dfrac{1}{2}$, dresser le tableau des valeurs de $E(a, b)$ pour $a$ et $b$ entre $0$ et $3$, et retrouver la valeur de $E(2, 3)$.

  **Partie C. Un joueur plus fort**

  7. Anne est plus forte : $p = 0{,}6$. Il lui manque $3$ parties, et $2$ à Bruno. Calculer $E(3, 2)$. Qui est favori ?
  8. Il manque toujours $3$ parties à Anne et $2$ à Bruno, mais $p$ est quelconque.
     1. Montrer que $E(3, 2) = 4p^3 - 3p^4$.
     2. Montrer qu’il existe un unique réel $p_0 \in \interoo{0}{1}$ tel que $E(3, 2) = \dfrac{1}{2}$, et en donner un encadrement d’amplitude $10^{-2}$. Interpréter.
indices:
  - |
    Piste générale : à chaque partie, l’un des deux joueurs se rapproche de la victoire ; après $a + b - 1$ parties, l’un des deux a forcément obtenu ce qui lui manquait. Pour la question 2, si Anne gagne au moins $a$ des parties fictives, combien Bruno peut-il en gagner au plus ?
  - |
    Plus précis : si $Y \geq a$, Bruno gagne au plus $b - 1$ parties, donc n’atteint jamais $b$. En B, conditionne par le résultat de la prochaine partie. En 8.b, étudie les variations de $g(p) = 4p^3 - 3p^4$ et applique le théorème des valeurs intermédiaires.
correction: |
  > **1. Démarche.** On raisonne par l’absurde : si le jeu dure $a + b - 1$ parties sans être décidé, Anne en a gagné au plus $a - 1$ et Bruno au plus $b - 1$.

  Si, après $a + b - 1$ parties supplémentaires, aucun joueur n’avait encore gagné, Anne aurait gagné au plus $a - 1$ de ces parties et Bruno au plus $b - 1$, soit au plus $a + b - 2$ parties en tout : c’est impossible. Le jeu se termine donc en au plus $a + b - 1$ parties.

  > **2. Démarche.** Jouer des parties en trop ne change pas le vainqueur : on montre que $Y \geq a$ entraîne la victoire d’Anne, et $Y \leq a - 1$ celle de Bruno.

  - Si $Y \geq a$ : Bruno gagne au plus $(a + b - 1) - a = b - 1$ des parties fictives, donc il n’atteint jamais les $b$ victoires qui lui manquent, alors qu’Anne atteint ses $a$ victoires à un moment. Anne est donc la première à gagner : elle gagne le jeu.
  - Si $Y \leq a - 1$ : Anne n’atteint jamais ses $a$ victoires, et Bruno gagne au moins $b$ parties. Bruno gagne le jeu.

  Ainsi, Anne gagne le jeu si et seulement si $Y \geq a$. Les $a + b - 1$ parties fictives sont des épreuves de Bernoulli indépendantes de même paramètre $p$ : $Y$ suit la loi $\mathcal{B}(a + b - 1\,;p)$, et $E(a, b) = P(Y \geq a)$.

  > **3.a. Démarche.** Au score de $4$ à $2$ en $5$ parties gagnantes, il manque $a = 1$ partie à Anne et $b = 3$ à Bruno : $Y$ suit $\mathcal{B}\left(3\,;\dfrac{1}{2}\right)$.

  $E(1, 3) = P(Y \geq 1) = 1 - P(Y = 0) = 1 - \left(\dfrac{1}{2}\right)^3 = \dfrac{7}{8}$.

  Le partage équitable donne à Anne $\dfrac{7}{8} \times 64 = 56$ pistoles et à Bruno $\dfrac{1}{8} \times 64 = 8$ pistoles.

  > **3.b. Démarche.** On partage $64$ dans le rapport $4$ à $2$.

  Proportionnellement aux parties gagnées ($4$ contre $2$), Anne recevrait $\dfrac{4}{6} \times 64 \approx 42{,}67$ pistoles, et Bruno $21{,}33$. Ce partage désavantage Anne : il ignore qu’une seule victoire lui suffit, alors que Bruno devrait gagner trois parties de suite.

  > **4. Démarche.** $Y$ suit $\mathcal{B}\left(4\,;\dfrac{1}{2}\right)$ et l’on calcule $P(Y \geq 2)$.

  $$
  E(2, 3) = P(Y \geq 2) = \frac{\binom{4}{2} + \binom{4}{3} + \binom{4}{4}}{2^4} = \frac{6 + 4 + 1}{16} = \frac{11}{16}.
  $$

  > **5. Démarche.** Formule des probabilités totales, selon le résultat de la prochaine partie, en utilisant l’indépendance des parties.

  Si Anne gagne la prochaine partie (probabilité $p$), il lui manque $a - 1$ parties et toujours $b$ à Bruno ; comme les parties suivantes sont indépendantes de celle-ci, sa probabilité de gagner devient $E(a - 1, b)$ (égale à $1$ si $a - 1 = 0$). Si elle la perd (probabilité $1 - p$), elle devient $E(a, b - 1)$ (égale à $0$ si $b - 1 = 0$). La formule des probabilités totales donne :

  $$
  E(a, b) = p\,E(a - 1, b) + (1 - p)\,E(a, b - 1).
  $$

  > **6. Démarche.** On remplit le tableau ligne par ligne : chaque case est la moyenne de la case « au-dessus » ($a - 1$) et de la case « à gauche » ($b - 1$).

  | | $b = 1$ | $b = 2$ | $b = 3$ |
  | --- | --- | --- | --- |
  | $a = 1$ | $\dfrac{1}{2}$ | $\dfrac{3}{4}$ | $\dfrac{7}{8}$ |
  | $a = 2$ | $\dfrac{1}{4}$ | $\dfrac{1}{2}$ | $\dfrac{11}{16}$ |
  | $a = 3$ | $\dfrac{1}{8}$ | $\dfrac{5}{16}$ | $\dfrac{1}{2}$ |

  Par exemple $E(1, 1) = \dfrac{1}{2}(1 + 0)$, $E(1, 2) = \dfrac{1}{2}\left(1 + \dfrac{1}{2}\right) = \dfrac{3}{4}$, $E(2, 2) = \dfrac{1}{2}\left(\dfrac{3}{4} + \dfrac{1}{4}\right) = \dfrac{1}{2}$ et $E(2, 3) = \dfrac{1}{2}\left(E(1, 3) + E(2, 2)\right) = \dfrac{1}{2}\left(\dfrac{7}{8} + \dfrac{1}{2}\right) = \dfrac{11}{16}$. On retrouve la valeur de la question 4, ainsi que $E(1, 3) = \dfrac{7}{8}$.

  > **7. Démarche.** $Y$ suit $\mathcal{B}(4\,;0{,}6)$ et l’on calcule $P(Y \geq 3)$.

  $E(3, 2) = P(Y = 3) + P(Y = 4) = 4 \times 0{,}6^3 \times 0{,}4 + 0{,}6^4 = 0{,}345\,6 + 0{,}129\,6 = 0{,}475\,2$.

  Bien qu’Anne soit plus forte, c’est Bruno qui est favori : il a une partie d’avance, et cela compte davantage que l’écart de niveau.

  > **8.a. Démarche.** Même calcul qu’en 7 avec $p$ quelconque.

  $E(3, 2) = P(Y \geq 3) = 4p^3(1 - p) + p^4 = 4p^3 - 3p^4$.

  > **8.b. Démarche.** On étudie $g(p) = 4p^3 - 3p^4$ sur $\interff{0}{1}$ : elle est continue et strictement croissante, de $0$ à $1$. Le théorème des valeurs intermédiaires (version strictement monotone) donne l’existence et l’unicité, puis on balaie à la calculatrice.

  $g'(p) = 12p^2 - 12p^3 = 12p^2(1 - p) > 0$ sur $\interoo{0}{1}$ : $g$ est continue et strictement croissante sur $\interff{0}{1}$, avec $g(0) = 0$ et $g(1) = 1$. Comme $\dfrac{1}{2} \in \interff{0}{1}$, il existe un unique $p_0 \in \interoo{0}{1}$ tel que $g(p_0) = \dfrac{1}{2}$.

  À la calculatrice : $g(0{,}61) \approx 0{,}492\,5 < \dfrac{1}{2}$ et $g(0{,}62) \approx 0{,}510\,0 > \dfrac{1}{2}$, donc $0{,}61 < p_0 < 0{,}62$ (en fait $p_0 \approx 0{,}614$).

  Pour être favorite avec une partie de retard ($3$ contre $2$), Anne doit gagner chaque partie avec une probabilité supérieure à environ $0{,}614$.

  **À retenir.** Pour calculer la probabilité de gagner un jeu « en un nombre fixé de victoires », on peut imaginer que l’on joue toutes les parties possibles : le vainqueur ne change pas, et l’on se ramène à une loi binomiale. Un conditionnement par la prochaine partie donne une relation de récurrence, qui permet de vérifier le résultat.
---
