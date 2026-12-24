---
titre: Les carrés magiques
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - systemes-equations
ordre: 2

enonce: |
  On remplit un tableau de $3$ lignes et $3$ colonnes avec des réels :

  $$
  \begin{array}{|c|c|c|} \hline a & b & c \\ \hline d & e & f \\ \hline g & h & i \\ \hline \end{array}
  $$

  Le tableau est un **carré magique** de somme $s$ si les $3$ lignes, les $3$ colonnes et les $2$ diagonales ont toutes la même somme $s$. Ces $8$ conditions forment un système de $8$ équations à $9$ inconnues.

  **Partie A. La case centrale**

  1. Montrer que $a + b + c + d + e + f + g + h + i = 3s$.
  2. En additionnant la ligne du milieu, la colonne du milieu et les deux diagonales, montrer que $e = \dfrac{s}{3}$.

  **Partie B. Tous les carrés magiques**

  On note $m = e$, et on pose $p = a - m$ et $q = c - m$.

  3. À l’aide des diagonales, de la première ligne, de la première et de la dernière colonne, puis de la dernière ligne, exprimer $i$, $g$, $b$, $d$, $f$ et $h$ en fonction de $m$, $p$ et $q$.
  4. Vérifier que les deux conditions restantes (ligne et colonne du milieu) sont alors automatiquement satisfaites.
  5. En déduire que les carrés magiques sont exactement les tableaux de la forme suivante, avec $m$, $p$, $q$ réels :

     $$
     \begin{array}{|c|c|c|} \hline m + p & m - p - q & m + q \\ \hline m - p + q & m & m + p - q \\ \hline m - q & m + p + q & m - p \\ \hline \end{array}
     $$

  **Partie C. Les entiers de 1 à 9**

  On cherche les carrés magiques qui contiennent chacun des entiers $1$, $2$, …, $9$ exactement une fois.

  6. Montrer que $s = 15$ et $m = 5$.
  7. Montrer qu’alors $\{|p|\,;\,|q|\,;\,|p + q|\,;\,|p - q|\} = \{1\,;\,2\,;\,3\,;\,4\}$, et en déduire que $\{|p|\,;\,|q|\} = \{1\,;\,3\}$.
  8. Combien y a-t-il de tels carrés magiques ? En écrire un.
  9. Montrer que dans un tel carré, le nombre $1$ n’est jamais dans un coin.

indices:
  - |
    Question 1 : additionne les trois lignes. Question 2 : dans la somme « ligne du milieu + colonne du milieu + deux diagonales », la case $e$ est comptée $4$ fois et chaque autre case une fois. Question 3 : la diagonale $a + e + i = 3m$ donne $i = m - p$.
  - |
    Question 7 : les huit cases autres que le centre valent $5 \pm p$, $5 \pm q$, $5 \pm (p + q)$, $5 \pm (p - q)$, et doivent être $1$, $2$, $3$, $4$, $6$, $7$, $8$, $9$. Teste les couples possibles pour $|p|$ et $|q|$ parmi $1$, $2$, $3$, $4$. Question 9 : les coins valent $5 \pm p$ et $5 \pm q$.

correction: |
  > **1. Démarche.** On additionne les trois lignes : chaque case est comptée une fois.

  $(a + b + c) + (d + e + f) + (g + h + i) = s + s + s = 3s$.

  > **2. Démarche.** On additionne quatre alignements qui passent tous par le centre.

  Ligne du milieu, colonne du milieu et deux diagonales : la somme vaut $4s$. Dans cette somme, $e$ apparaît $4$ fois et chacune des $8$ autres cases une fois, donc elle vaut aussi $3s + 3e$ (la somme de toutes les cases, plus $3e$). Ainsi $3s + 3e = 4s$, donc $e = \dfrac{s}{3}$.

  > **3. Démarche.** On a $s = 3m$, $a = m + p$, $c = m + q$ : on utilise les équations dans un ordre où une seule inconnue reste à chaque fois.

  - Diagonale $a + e + i = 3m$ : $i = 3m - (m + p) - m = m - p$.
  - Diagonale $c + e + g = 3m$ : $g = m - q$.
  - Première ligne : $b = 3m - (m + p) - (m + q) = m - p - q$.
  - Première colonne : $d = 3m - (m + p) - (m - q) = m - p + q$.
  - Dernière colonne : $f = 3m - (m + q) - (m - p) = m + p - q$.
  - Dernière ligne : $h = 3m - (m - q) - (m - p) = m + p + q$.

  > **4. Démarche.** On calcule les deux sommes restantes avec les expressions trouvées.

  Ligne du milieu : $(m - p + q) + m + (m + p - q) = 3m$. Colonne du milieu : $(m - p - q) + m + (m + p + q) = 3m$. Les $8$ conditions sont vérifiées.

  > **5. Démarche.** On regroupe : tout carré magique est de cette forme (questions 2 et 3), et tout tableau de cette forme est magique (questions 3 et 4).

  Les questions 2 et 3 montrent que tout carré magique s’écrit ainsi, avec $m = e$, $p = a - m$, $q = c - m$. Réciproquement, pour tous réels $m$, $p$, $q$, ce tableau vérifie les $8$ conditions avec $s = 3m$. Le système a donc une infinité de solutions, décrites par trois paramètres.

  > **6. Démarche.** La somme de toutes les cases vaut $3s$ (question 1).

  **Étape 1 : somme de toutes les cases.** On utilise tous les entiers de $1$ à $9$ une seule fois :

  $$
  1 + 2 + \cdots + 9 = \frac{9 \times 10}{2} = 45.
  $$

  **Étape 2 : somme magique.** D’après la question 1, ce total vaut $3s$ : $3s = 45$, donc $s = 15$.

  **Étape 3 : case centrale.** $m = \dfrac{s}{3} = \dfrac{15}{3} = 5$.

  **Conclusion.** La somme magique est $15$ et la case centrale contient $5$.

  > **7. Démarche.** Les cases autres que le centre doivent valoir $1$, $2$, $3$, $4$, $6$, $7$, $8$, $9$, c’est-à-dire $5 \pm 1$, $5 \pm 2$, $5 \pm 3$, $5 \pm 4$.

  **Étape 1 : ce que doivent valoir les cases.** Les huit cases autres que le centre contiennent $1$, $2$, $3$, $4$, $6$, $7$, $8$ et $9$, c’est-à-dire $5 \pm 1$, $5 \pm 2$, $5 \pm 3$ et $5 \pm 4$.

  **Étape 2 : traduction.** Ces cases valent aussi $5 \pm p$, $5 \pm q$, $5 \pm (p + q)$ et $5 \pm (p - q)$. Les quatre nombres $|p|$, $|q|$, $|p + q|$ et $|p - q|$ doivent donc être $1$, $2$, $3$ et $4$, dans un certain ordre.

  **Étape 3 : on teste tous les cas.** $|p|$ et $|q|$ sont deux nombres distincts de $\{1\,;\,2\,;\,3\,;\,4\}$. Les nombres $|p + q|$ et $|p - q|$ sont alors leur somme et leur différence :

  | $\{\lvert p\rvert\,;\,\lvert q\rvert\}$ | Somme | Différence | Convient ? |
  | --- | --- | --- | --- |
  | $\{1\,;\,2\}$ | $3$ | $1$ | non, $1$ est répété |
  | $\{1\,;\,3\}$ | $4$ | $2$ | **oui** |
  | $\{1\,;\,4\}$ | $5$ | $3$ | non, $5$ est trop grand |
  | $\{2\,;\,3\}$ | $5$ | $1$ | non, $5$ est trop grand |
  | $\{2\,;\,4\}$ | $6$ | $2$ | non, $6$ est trop grand |
  | $\{3\,;\,4\}$ | $7$ | $1$ | non, $7$ est trop grand |

  **Conclusion.** Seul $\{|p|\,;\,|q|\} = \{1\,;\,3\}$ convient.

  > **8. Démarche.** On compte les choix de signes et d’ordre pour $p$ et $q$.

  $p = \pm 1$ et $q = \pm 3$, ou $p = \pm 3$ et $q = \pm 1$ : $8$ choix, qui donnent $8$ carrés magiques différents (car $a = 5 + p$ et $c = 5 + q$ changent). Avec $p = 1$ et $q = 3$ :

  $$
  \begin{array}{|c|c|c|} \hline 6 & 1 & 8 \\ \hline 7 & 5 & 3 \\ \hline 2 & 9 & 4 \\ \hline \end{array}
  $$

  Chaque ligne, colonne et diagonale a pour somme $15$.

  > **9. Démarche.** On lit les coins dans la forme générale.

  Les coins valent $5 + p$, $5 + q$, $5 - q$, $5 - p$, avec $\{|p|\,;\,|q|\} = \{1\,;\,3\}$ : ce sont $4$, $6$, $2$, $8$. Ils sont tous pairs, donc le $1$ (comme tous les nombres impairs autres que $5$) est toujours au milieu d’un côté.

  **À retenir.** Un système avec plus d’inconnues que d’équations indépendantes se décrit par des paramètres. Ici, $8$ équations pour $9$ inconnues laissent $3$ paramètres, car deux des équations sont conséquences des autres.
---
