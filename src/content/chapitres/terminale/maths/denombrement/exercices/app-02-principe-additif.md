---
titre: Additionner des cas
type: application
notion: Principes additif et multiplicatif
difficulte: Facile
ordre: 2

enonce: |
  1. Un code est formé de $4$, $5$ ou $6$ chiffres. Combien existe-t-il de codes ?
  2. Dans une classe de $30$ élèves, $18$ font du football, $12$ font du tennis et $5$ font les deux.
     1. Combien d’élèves pratiquent au moins l’un des deux sports ?
     2. Combien n’en pratiquent aucun ?
  3. Combien d’entiers compris entre $1$ et $100$ sont divisibles par $2$ ou par $5$ ?
  4. Combien de « mots » de trois lettres (avec les $26$ lettres de l’alphabet, qu’ils aient un sens ou non) contiennent au moins une fois la lettre A ?

indices:
  - |
    Pour la question 1, sépare selon la longueur du code. Pour les questions 2 et 3, les deux ensembles ne sont pas disjoints : en additionnant leurs cardinaux, on compte deux fois les éléments communs.
  - |
    Question 4 : compte plutôt les mots qui ne contiennent **aucun** A, puis retire-les du total.

correction: |
  > **1. Démarche.** On partage les codes selon leur longueur : trois cas disjoints. Dans chaque cas, principe multiplicatif.

  **Étape 1 : chaque cas.** Chaque chiffre a $10$ possibilités.

  - Codes de $4$ chiffres : $10^4 = 10\,000$.
  - Codes de $5$ chiffres : $10^5 = 100\,000$.
  - Codes de $6$ chiffres : $10^6 = 1\,000\,000$.

  **Étape 2 : somme.** Un code n’a qu’une seule longueur, donc les cas sont disjoints : on additionne.

  **Conclusion.** Il existe $10\,000 + 100\,000 + 1\,000\,000 = 1\,110\,000$ codes.

  > **2. Démarche.** Les footballeurs et les joueurs de tennis ne forment pas des groupes disjoints : les $5$ élèves qui font les deux seraient comptés deux fois. On les retire une fois.

  **2.a.** On additionne les deux groupes, puis on retire une fois les $5$ élèves comptés deux fois :

  $$
  18 + 12 - 5 = 25.
  $$

  $25$ élèves pratiquent au moins un des deux sports.

  **2.b.** Ce sont tous les autres élèves de la classe : $30 - 25 = 5$. Il y a $5$ élèves qui ne pratiquent aucun des deux sports.

  *Autre méthode :* on fait des cas disjoints. Football seul : $18 - 5 = 13$. Tennis seul : $12 - 5 = 7$. Les deux : $5$. On retrouve $13 + 7 + 5 = 25$.

  > **3. Démarche.** Même idée : les multiples de $2$ et ceux de $5$ ont en commun les multiples de $10$.

  **Étape 1 : multiples de $2$.** $100 \div 2 = 50$, donc il y en a $50$.

  **Étape 2 : multiples de $5$.** $100 \div 5 = 20$, donc il y en a $20$.

  **Étape 3 : multiples communs.** Être divisible par $2$ et par $5$, c’est être divisible par $10$ : il y en a $100 \div 10 = 10$. Ils ont été comptés deux fois.

  **Conclusion.** $50 + 20 - 10 = 60$ entiers sont divisibles par $2$ ou par $5$.

  > **4. Démarche.** « Au moins un A » regroupe beaucoup de cas (un, deux ou trois A, à différentes places). Le complémentaire, « aucun A », est beaucoup plus simple à compter.

  **Étape 1 : tous les mots.** $26$ possibilités pour chacune des trois lettres : $26^3 = 17\,576$.

  **Étape 2 : les mots sans A.** $25$ possibilités pour chaque lettre : $25^3 = 15\,625$.

  **Étape 3 : différence.** $17\,576 - 15\,625 = 1\,951$.

  **Conclusion.** $1\,951$ mots de trois lettres contiennent au moins un A.

  **À retenir.** On additionne les cardinaux de cas **disjoints**. Si deux ensembles se recoupent, on retire une fois leur intersection. Pour « au moins un », le passage au complémentaire évite les oublis et les doubles comptes.
---
