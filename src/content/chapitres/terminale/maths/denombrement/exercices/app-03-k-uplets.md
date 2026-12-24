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

  **1.a.** Un remplissage est la liste des réponses aux $10$ questions, dans l’ordre : c’est un $10$-uplet d’éléments d’un ensemble à $4$ réponses. Il y en a :

  $$
  4^{10} = 1\,048\,576.
  $$

  **Conclusion.** Il existe $1\,048\,576$ façons de remplir le questionnaire.

  **1.b.** L’élève répond au hasard : les $4^{10}$ remplissages sont équiprobables. Un seul est entièrement juste, donc :

  $$
  p = \frac{1}{4^{10}} \approx 9{,}5 \times 10^{-7}.
  $$

  **Conclusion.** Il a moins d’une chance sur un million d’avoir tout juste.

  **2.** Un octet est une liste de $8$ chiffres, chacun égal à $0$ ou $1$ : c’est un $8$-uplet de l’ensemble $\{0\,;\,1\}$, qui a $2$ éléments. On calcule $2^8 = 256$.

  **Conclusion.** Il existe $256$ octets différents.

  **3.a.** Les dés sont de couleurs différentes : on peut les distinguer. Un résultat est un triplet (rouge, vert, bleu) de nombres entre $1$ et $6$. Il y en a $6^3 = 216$.

  **3.b.** **Étape 1 : aucun $6$.** Chaque dé a $5$ valeurs possibles : $5^3 = 125$ résultats.

  **Étape 2 : au moins un $6$.** C’est le contraire de « aucun $6$ » : $216 - 125 = 91$ résultats.

  **Conclusion.** $125$ résultats ne comportent aucun $6$, et $91$ en comportent au moins un.

  **4.** Il reste $9$ chiffres possibles (de $1$ à $9$) à chacune des $4$ positions : c’est un $4$-uplet d’un ensemble à $9$ éléments. On calcule $9^4 = 6\,561$.

  **Conclusion.** $6\,561$ codes ne contiennent pas le chiffre $0$.

  **À retenir.** Une liste de $k$ éléments, où l’ordre compte et où chaque élément peut être choisi plusieurs fois parmi $n$ possibilités, est un $k$-uplet : il y en a $n^k$. Le complémentaire simplifie souvent les « au moins un ».
---
