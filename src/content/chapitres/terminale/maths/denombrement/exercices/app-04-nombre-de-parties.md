---
titre: Interrupteurs et pizzas
type: application
notion: k-uplets et parties
difficulte: Moyen
ordre: 4

enonce: |
  1. Écrire toutes les parties de l’ensemble $E = \{a\,;\,b\,;\,c\}$. Combien y en a-t-il ?
  2. Une pièce est éclairée par $6$ lampes, chacune commandée par son propre interrupteur. Combien d’éclairages différents peut-on obtenir (on compte aussi la pièce dans le noir) ?
  3. Une pizzeria propose une base à laquelle on ajoute des ingrédients choisis parmi $5$.
     1. Combien de pizzas différentes peut-on composer ?
     2. Combien de pizzas comportent au moins deux ingrédients ?
  4. Soit $F$ un ensemble à $10$ éléments et $a$ un élément de $F$. Combien de parties de $F$ contiennent $a$ ? Quelle proportion des parties de $F$ cela représente-t-il ?
  5. Quel est le plus petit entier $n$ tel qu’un ensemble à $n$ éléments ait plus d’un million de parties ?

indices:
  - |
    Un ensemble à $n$ éléments a $2^n$ parties : pour chaque élément, on décide s’il est dans la partie ou non, ce qui fait $2$ choix par élément.
  - |
    Question 3.b : retire les pizzas à $0$ ingrédient et à $1$ ingrédient. Question 4 : une partie contenant $a$ est déterminée par le choix des autres éléments parmi les $9$ restants.

correction: |
  > **1. Démarche.** On énumère méthodiquement, par nombre d’éléments.

  - Aucun élément : $\varnothing$ ($1$ partie).
  - Un élément : $\{a\}$, $\{b\}$, $\{c\}$ ($3$ parties).
  - Deux éléments : $\{a\,;\,b\}$, $\{a\,;\,c\}$, $\{b\,;\,c\}$ ($3$ parties).
  - Trois éléments : $\{a\,;\,b\,;\,c\}$ ($1$ partie).

  **Conclusion.** $E$ a $1 + 3 + 3 + 1 = 8$ parties. On retrouve $2^3 = 8$.

  *Attention :* on n’oublie ni l’ensemble vide $\varnothing$, ni l’ensemble $E$ tout entier.

  > **2. Démarche.** Un éclairage est déterminé par l’ensemble des lampes allumées, c’est-à-dire par une partie de l’ensemble des $6$ lampes. On peut aussi le voir comme un $6$-uplet de « allumée / éteinte ».

  Pour chaque lampe, il y a $2$ possibilités : allumée ou éteinte. Avec $6$ lampes, on a :

  $$
  2 \times 2 \times 2 \times 2 \times 2 \times 2 = 2^6 = 64.
  $$

  **Conclusion.** On peut obtenir $64$ éclairages, y compris la pièce dans le noir (aucune lampe allumée).

  > **3. Démarche.** Une pizza correspond à la partie formée de ses ingrédients. Pour « au moins deux », on retire les cas « zéro » et « un ».

  **3.a.** Pour chacun des $5$ ingrédients, on décide de le mettre ou non : $2^5 = 32$. On peut composer $32$ pizzas.

  **3.b.** On retire les pizzas qui ont moins de deux ingrédients :

  - $1$ pizza sans aucun ingrédient ;
  - $5$ pizzas à un seul ingrédient (une par ingrédient).

  $32 - 1 - 5 = 26$. Il y a donc $26$ pizzas à au moins deux ingrédients.

  > **4. Démarche.** Une partie qui contient $a$ s’écrit $\{a\} \cup B$, où $B$ est une partie quelconque des $9$ autres éléments : il y a autant de telles parties que de parties d’un ensemble à $9$ éléments.

  **Étape 1 : nombre de parties contenant $a$.** L’élément $a$ est imposé. Pour chacun des $9$ autres éléments, on a deux possibilités : $2^9 = 512$ parties.

  **Étape 2 : proportion.** $F$ a $2^{10} = 1\,024$ parties en tout, et

  $$
  \frac{2^9}{2^{10}} = \frac{1}{2}.
  $$

  **Conclusion.** $512$ parties contiennent $a$ : c’est exactement la moitié des parties de $F$.

  > **5. Démarche.** On cherche le plus petit $n$ tel que $2^n > 1\,000\,000$, en calculant des puissances de $2$ (ou avec le logarithme).

  **Étape 1 : inéquation.** Un ensemble à $n$ éléments a $2^n$ parties : on cherche le plus petit $n$ tel que $2^n > 1\,000\,000$.

  **Étape 2 : calcul de puissances.**

  $$
  \begin{aligned}
  2^{19} &= 524\,288 < 1\,000\,000 \\
  2^{20} &= 1\,048\,576 > 1\,000\,000
  \end{aligned}
  $$

  **Conclusion.** Le plus petit entier est $n = 20$.

  *Autre méthode :* avec le logarithme, $2^n > 10^6 \iff n > \dfrac{6\ln 10}{\ln 2} \approx 19{,}9$.

  **À retenir.** Une partie d’un ensemble à $n$ éléments se construit en décidant, pour chaque élément, s’il en fait partie ou non : $2^n$ parties. Ce nombre double à chaque élément ajouté.
---
