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

  $\varnothing$ ; $\{a\}$, $\{b\}$, $\{c\}$ ; $\{a\,;\,b\}$, $\{a\,;\,c\}$, $\{b\,;\,c\}$ ; $\{a\,;\,b\,;\,c\}$. Il y en a $8 = 2^3$.

  > **2. Démarche.** Un éclairage est déterminé par l’ensemble des lampes allumées, c’est-à-dire par une partie de l’ensemble des $6$ lampes. On peut aussi le voir comme un $6$-uplet de « allumée / éteinte ».

  $2^6 = 64$ éclairages.

  > **3. Démarche.** Une pizza correspond à la partie formée de ses ingrédients. Pour « au moins deux », on retire les cas « zéro » et « un ».

  1. $2^5 = 32$ pizzas.
  2. Il y a $1$ pizza sans ingrédient et $5$ pizzas à un seul ingrédient, donc $32 - 1 - 5 = 26$ pizzas à au moins deux ingrédients.

  > **4. Démarche.** Une partie qui contient $a$ s’écrit $\{a\} \cup B$, où $B$ est une partie quelconque des $9$ autres éléments : il y a autant de telles parties que de parties d’un ensemble à $9$ éléments.

  $2^9 = 512$ parties contiennent $a$, sur $2^{10} = 1\,024$ : c’est exactement la moitié. (L’autre moitié, celles qui ne contiennent pas $a$, sont aussi les parties des $9$ autres éléments.)

  > **5. Démarche.** On cherche le plus petit $n$ tel que $2^n > 1\,000\,000$, en calculant des puissances de $2$ (ou avec le logarithme).

  $2^{19} = 524\,288 < 10^6 < 2^{20} = 1\,048\,576$. Donc $n = 20$. (Avec le logarithme : $n > \dfrac{6\ln 10}{\ln 2} \approx 19,9$.)

  **À retenir.** Une partie d’un ensemble à $n$ éléments se construit en décidant, pour chaque élément, s’il en fait partie ou non : $2^n$ parties. Ce nombre double à chaque élément ajouté.
---
