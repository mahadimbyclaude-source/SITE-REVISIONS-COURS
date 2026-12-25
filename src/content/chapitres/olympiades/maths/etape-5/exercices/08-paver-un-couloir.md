---
titre: Paver un couloir
type: olympiade
theme: Dénombrement
difficulte: Très difficile
duree_estimee: 55
ordre: 8
enonce: |
  Un couloir est un rectangle de $2$ cases de haut et $n$ cases de long. On le recouvre entièrement avec des dominos de $2$ cases, placés horizontalement ou verticalement, sans chevauchement. On note $f_n$ le nombre de façons de le faire. On convient que $f_0 = 1$.

  1. Trouver $f_1$, $f_2$ et $f_3$ en dessinant les pavages.
  2. Montrer que, pour $n \geq 2$, $f_n = f_{n - 1} + f_{n - 2}$. Calculer $f_{10}$.
  3. Montrer que, pour tous entiers $m \geq 1$ et $n \geq 1$, $f_{m + n} = f_m f_n + f_{m - 1}f_{n - 1}$. En déduire $f_{20}$ sans calculer les termes intermédiaires.
  4. On dispose maintenant aussi de dalles carrées de $2$ cases sur $2$. Soit $t_n$ le nouveau nombre de pavages, avec $t_0 = 1$. Montrer que $t_n = t_{n - 1} + 2t_{n - 2}$ pour $n \geq 2$, et calculer $t_5$.
  5. Montrer que $t_n = \dfrac{2^{n + 1} + (-1)^n}{3}$ pour tout $n \geq 0$. Calculer $t_{10}$.
indices:
  - |
    Piste générale : regarde comment est recouverte la **dernière** colonne. Il y a très peu de possibilités, et chacune laisse un couloir plus court.
  - |
    Plus précis : pour la question 3, trace la ligne verticale entre la colonne $m$ et la colonne $m + 1$. Soit aucun domino ne la traverse, soit deux dominos horizontaux la traversent. Pour la question 5, vérifie que la formule donne les bonnes valeurs pour $n = 0$ et $n = 1$, et qu’elle vérifie la même relation que $(t_n)$.
correction: |
  > **1. Démarche.** On dessine tous les pavages, en notant V un domino vertical et H une paire de dominos horizontaux superposés.

  - $n = 1$ : V. Donc $f_1 = 1$.
  - $n = 2$ : VV et H. Donc $f_2 = 2$.
  - $n = 3$ : VVV, VH et HV. Donc $f_3 = 3$.

  > **2. Démarche.** On regarde comment la dernière colonne est recouverte.

  **Étape 1 : les deux cas.**

  - Un domino vertical : il reste un couloir de longueur $n - 1$, qui a $f_{n - 1}$ pavages.
  - Deux dominos horizontaux : ils recouvrent les deux dernières colonnes. Il reste un couloir de longueur $n - 2$, qui a $f_{n - 2}$ pavages.

  Il n’y a pas d’autre cas : si la case du haut est recouverte par un domino horizontal, celle du bas aussi, car un domino vertical aurait besoin des deux.

  **Étape 2 : additionner.** Les deux cas sont différents, donc $f_n = f_{n - 1} + f_{n - 2}$.

  **Étape 3 : $f_{10}$.** On obtient successivement $1$, $1$, $2$, $3$, $5$, $8$, $13$, $21$, $34$, $55$ et $89$.

  **Conclusion.** $f_{10} = 89$. On reconnaît les nombres de Fibonacci.

  > **3. Démarche.** On coupe le couloir de longueur $m + n$ entre les colonnes $m$ et $m + 1$, et on distingue deux cas.

  **Étape 1 : aucun domino ne traverse la coupure.** On pave séparément un couloir de longueur $m$ et un couloir de longueur $n$ : cela fait $f_m \times f_n$ pavages.

  **Étape 2 : un domino horizontal traverse.** Il occupe une case de la colonne $m$. L’autre case de cette colonne est à gauche de la coupure. Les $m$ premières colonnes ont $2m$ cases, un nombre pair. Si un seul domino traversait, il resterait $2m - 1$ cases à recouvrir à gauche par des dominos entiers : c’est impossible. Deux dominos traversent donc. Il reste un couloir de longueur $m - 1$ à gauche et un autre de longueur $n - 1$ à droite : cela fait $f_{m - 1} \times f_{n - 1}$ pavages.

  **Étape 3 : $f_{20}$.** Avec $m = n = 10$ :

  $$
  \begin{aligned}
  f_{20} &= f_{10}^2 + f_9^2 \\
  &= 89^2 + 55^2 \\
  &= 7\,921 + 3\,025 \\
  &= 10\,946
  \end{aligned}
  $$

  **Conclusion.** $f_{m + n} = f_m f_n + f_{m - 1}f_{n - 1}$ et $f_{20} = 10\,946$.

  > **4. Démarche.** On regarde encore la dernière colonne. Il y a une possibilité de plus : la dalle carrée.

  **Étape 1 : les trois cas.**

  - Un domino vertical : il reste une longueur $n - 1$, donc $t_{n - 1}$ pavages.
  - Deux dominos horizontaux : il reste une longueur $n - 2$, donc $t_{n - 2}$ pavages.
  - Une dalle carrée : il reste aussi une longueur $n - 2$, donc $t_{n - 2}$ pavages.

  Donc $t_n = t_{n - 1} + 2t_{n - 2}$.

  **Étape 2 : calculer.** $t_0 = 1$ et $t_1 = 1$, puis :

  - $t_2 = 1 + 2 \times 1 = 3$ ;
  - $t_3 = 3 + 2 \times 1 = 5$ ;
  - $t_4 = 5 + 2 \times 3 = 11$ ;
  - $t_5 = 11 + 2 \times 5 = 21$.

  **Conclusion.** $t_5 = 21$.

  > **5. Démarche.** On pose $s_n = \dfrac{2^{n + 1} + (-1)^n}{3}$. Si $(s_n)$ a les deux mêmes premiers termes que $(t_n)$ et vérifie la même relation, les deux suites sont égales de proche en proche.

  **Étape 1 : les premiers termes.** $s_0 = \dfrac{2 + 1}{3} = 1$ et $s_1 = \dfrac{4 - 1}{3} = 1$.

  **Étape 2 : la relation.** On calcule $3(s_{n - 1} + 2s_{n - 2})$ :

  $$
  \begin{aligned}
  & 2^n + (-1)^{n - 1} \\
  & + 2 \times 2^{n - 1} + 2(-1)^{n - 2} \\
  =\ & 2^n + 2^n - (-1)^n + 2(-1)^n \\
  =\ & 2^{n + 1} + (-1)^n
  \end{aligned}
  $$

  On a utilisé $(-1)^{n - 1} = -(-1)^n$ et $(-1)^{n - 2} = (-1)^n$. Donc $s_{n - 1} + 2s_{n - 2} = s_n$.

  **Étape 3 : conclure.** $t_0 = s_0$ et $t_1 = s_1$. Comme chaque terme se calcule de la même façon à partir des deux précédents, on a $t_2 = s_2$, puis $t_3 = s_3$, et ainsi de suite.

  **Conclusion.** $t_n = \dfrac{2^{n + 1} + (-1)^n}{3}$ pour tout $n$, et $t_{10} = \dfrac{2\,048 + 1}{3} = 683$.

  **À retenir.** Deux idées très puissantes pour compter des pavages : regarder la **fin** du couloir donne une relation entre termes voisins, et couper **au milieu** permet de faire des grands sauts.
---
