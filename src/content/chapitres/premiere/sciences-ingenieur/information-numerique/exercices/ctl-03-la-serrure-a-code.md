---
titre: La serrure à code
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - information-numerique
ordre: 3

enonce: |
  L’entrée d’un local technique est protégée par une serrure électronique : un clavier, placé à l’extérieur, envoie le code tapé à un microcontrôleur, placé à l’intérieur, qui commande la gâche électrique de la porte. Le code comporte $4$ chiffres.

  **Partie A. Coder le code**

  1. Combien de codes différents peut-on former ?
  2. Le microcontrôleur stocke chaque chiffre sur $4$ bits. Pourquoi $3$ bits ne suffiraient-ils pas ? Écrire le code $2079$ ainsi en binaire, puis en hexadécimal. Que remarque-t-on ?

  **Partie B. Transmettre le code**

  Le clavier envoie chaque chiffre sous la forme de son caractère ASCII (« 0 » a le code $48$, « 1 » le code $49$, etc.), par une liaison série à $1\,200$ bit/s. Chaque trame contient un bit de start, $8$ bits de données, un bit de parité paire et un bit de stop.

  3. Écrire en binaire les codes ASCII des caractères « 2 », « 0 », « 7 » et « 9 », puis donner le bit de parité de chacun.
  4. Calculer la durée de transmission du code complet.

  **Partie C. La logique de commande**

  La gâche est commandée ($G = 1$) dans les cas suivants : le code est correct ($c = 1$) **pendant les heures d’ouverture** ($h = 1$) ; ou un agent de sécurité présente son badge ($k = 1$), à toute heure ; ou quelqu’un appuie sur le bouton de sortie intérieur ($s = 1$).

  5. Écrire l’équation logique de $G$.
  6. Dresser la table de vérité de $G$ en fonction de $c$, $h$ et $k$, lorsque $s = 0$.
  7. Un détecteur indique si la porte est ouverte ($p = 1$). Écrire l’équation d’une alarme $A$ qui sonne si la porte est ouverte alors que la gâche n’est pas commandée.

  **Partie D. La sécurité**

  8. Un intrus essaie tous les codes, à raison de $5$ s par essai. Combien de temps lui faut-il, au maximum ?
  9. Le microcontrôleur bloque le clavier $5$ minutes après $3$ codes faux. Reprendre le calcul.

indices:
  - |
    $3$ bits donnent $2^3 = 8$ valeurs. Le code ASCII de « 2 » est $48 + 2 = 50$.
  - |
    « $\ldots$ alors que la gâche n’est pas commandée » se traduit par $\overline{G}$. Avec le blocage, chaque groupe de $3$ essais dure $3 \times 5 + 300$ s.

correction: |
  > **1. Démarche.** $10$ possibilités pour chacun des $4$ chiffres.

  $10^4 = 10\,000$ codes, de $0000$ à $9999$.

  > **2. Démarche.** On compare le nombre de chiffres ($10$) au nombre de combinaisons de $3$ bits, puis on code chaque chiffre.

  $3$ bits ne donnent que $8$ valeurs, insuffisant pour $10$ chiffres. $2079 \to 0010\ 0000\ 0111\ 1001$, soit $(2079)_{16}$ en hexadécimal : les chiffres hexadécimaux sont ceux du code, car chaque chiffre occupe exactement $4$ bits (c’est le codage « décimal codé binaire »).

  > **3. Démarche.** Code ASCII $= 48 + $ chiffre, puis on compte les $1$.

  | Caractère | Code | Binaire | Nombre de $1$ | Parité |
  | --- | --- | --- | --- | --- |
  | « 2 » | $50$ | $0011\,0010$ | $3$ | $1$ |
  | « 0 » | $48$ | $0011\,0000$ | $2$ | $0$ |
  | « 7 » | $55$ | $0011\,0111$ | $5$ | $1$ |
  | « 9 » | $57$ | $0011\,1001$ | $4$ | $0$ |

  > **4. Démarche.** $4$ trames de $11$ bits, $\Delta t = \dfrac{Q}{D}$.

  $\Delta t = \dfrac{4 \times 11}{1\,200} \approx 0,037$ s $= 37$ ms, imperceptible pour l’utilisateur.

  > **5. Démarche.** Trois cas reliés par OU, le premier étant un ET.

  $G = c \cdot h + k + s$.

  > **6. Démarche.** Avec $s = 0$ : $G = c \cdot h + k$.

  | $c$ | $h$ | $k$ | $G$ |
  | --- | --- | --- | --- |
  | $0$ | $0$ | $0$ | $0$ |
  | $0$ | $0$ | $1$ | $1$ |
  | $0$ | $1$ | $0$ | $0$ |
  | $0$ | $1$ | $1$ | $1$ |
  | $1$ | $0$ | $0$ | $0$ |
  | $1$ | $0$ | $1$ | $1$ |
  | $1$ | $1$ | $0$ | $1$ |
  | $1$ | $1$ | $1$ | $1$ |

  > **7. Démarche.** « Porte ouverte » ET « gâche non commandée ».

  $A = p \cdot \overline{G}$ : l’alarme signale une porte forcée.

  > **8. Démarche.** Nombre de codes multiplié par la durée d’un essai.

  $10\,000 \times 5 = 50\,000$ s, soit environ $14$ h (en moyenne deux fois moins, $7$ h) : c’est trop peu.

  > **9. Démarche.** On compte les groupes de $3$ essais.

  $\dfrac{10\,000}{3} \approx 3\,333$ groupes de $3 \times 5 + 300 = 315$ s : $3\,333 \times 315 \approx 1,05 \times 10^{6}$ s, soit environ $12$ jours. Le blocage multiplie la durée par plus de $20$ et laisse le temps de repérer l’intrusion.

  **À retenir.** Une même information (un chiffre) peut être codée de plusieurs façons (binaire sur $4$ bits, ASCII sur $8$ bits). La logique combinatoire traduit un cahier des charges (ET, OU, NON) ; la sécurité d’un code dépend du nombre de combinaisons et du temps nécessaire pour les essayer.
---
