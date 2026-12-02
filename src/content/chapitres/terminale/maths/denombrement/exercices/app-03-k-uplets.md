---
titre: Questionnaires, octets et dés
type: application
notion: k-uplets et parties
difficulte: Facile
ordre: 3

enonce: |
  1. Un QCM comporte $10$ questions ; pour chacune, on coche une réponse parmi $4$ propositions.
     1. Combien existe-t-il de façons de remplir le questionnaire ?
     2. Un élève répond au hasard. Quelle est la probabilité qu’il ait tout juste ?
  2. Un octet est une suite de $8$ chiffres égaux à $0$ ou $1$. Combien existe-t-il d’octets différents ?
  3. On lance trois dés de couleurs différentes (rouge, vert, bleu) et on note le résultat de chacun.
     1. Combien y a-t-il de résultats possibles ?
     2. Combien de résultats ne comportent aucun $6$ ? Au moins un $6$ ?
  4. Combien de codes de $4$ chiffres ne contiennent pas le chiffre $0$ ?

indices:
  - |
    Chaque situation se décrit par une liste ordonnée où les répétitions sont permises : c’est un $k$-uplet. Il y en a $n^k$, où $n$ est le nombre de choix possibles à chaque position et $k$ la longueur de la liste.
  - |
    Les $4^{10}$ façons de remplir le QCM sont équiprobables si l’élève répond au hasard. Pour « au moins un $6$ », passe par le complémentaire.

correction: |
  > **Démarche générale.** Dans chaque question, un résultat est une liste ordonnée d’éléments pris dans un même ensemble, avec répétitions possibles : c’est un $k$-uplet, et il y en a $n^k$.

  **1.a.** Un remplissage est un $10$-uplet de l’ensemble des $4$ réponses : $4^{10} = 1\,048\,576$ façons.

  **1.b.** Une seule de ces façons est entièrement juste, et elles sont toutes équiprobables : la probabilité est $\dfrac{1}{4^{10}} \approx 9,5 \times 10^{-7}$, moins d’une chance sur un million.

  **2.** Un octet est un $8$-uplet de $\{0\,;\,1\}$ : $2^8 = 256$ octets.

  **3.a.** Les dés sont distinguables : un résultat est un triplet (rouge, vert, bleu) de valeurs entre $1$ et $6$, soit $6^3 = 216$ résultats.

  **3.b.** Sans $6$, chaque dé a $5$ valeurs possibles : $5^3 = 125$ résultats. Donc $216 - 125 = 91$ résultats comportent au moins un $6$.

  **4.** Il reste $9$ chiffres possibles à chaque position : $9^4 = 6\,561$ codes.

  **À retenir.** Une liste de $k$ éléments, où l’ordre compte et où chaque élément peut être choisi plusieurs fois parmi $n$ possibilités, est un $k$-uplet : il y en a $n^k$. Le complémentaire simplifie souvent les « au moins un ».
---
