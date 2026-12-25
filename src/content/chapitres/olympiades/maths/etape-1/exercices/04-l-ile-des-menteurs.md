---
titre: L’île des menteurs
type: olympiade
theme: Logique
difficulte: Facile
duree_estimee: 15
ordre: 4
enonce: |
  Sur une île, chaque habitant est soit un **sincère**, qui dit toujours la vérité, soit un **menteur**, qui ment toujours.

  1. On rencontre Alix et Bao. Alix déclare : « Nous sommes tous les deux des menteurs. » Que sont Alix et Bao ?
  2. On rencontre ensuite Charlie, Dani et Eden.
     - Charlie dit : « Dani est un menteur. »
     - Dani dit : « Eden est un menteur. »
     - Eden dit : « Charlie et Dani sont tous les deux des menteurs. »

     Que sont Charlie, Dani et Eden ?
  3. Un habitant de l’île peut-il dire « Je suis un menteur » ?
indices:
  - |
    Piste générale : choisis une personne et étudie les deux cas, « elle est sincère » puis « elle ment ». Pour chaque cas, déduis tout ce que tu peux.
  - |
    Plus précis : si une hypothèse mène à une contradiction, elle est fausse. Quand une personne ment, c’est le contraire de sa phrase qui est vrai. Attention : le contraire de « tous les deux sont des menteurs » est « au moins un des deux est sincère ».
correction: |
  > **1. Démarche.** On étudie les deux possibilités pour Alix.

  **Étape 1 : si Alix était sincère.** Sa phrase serait vraie, donc Alix serait un menteur. C’est contradictoire : ce cas est impossible.

  **Étape 2 : Alix ment donc.** Sa phrase est fausse : ils ne sont pas tous les deux des menteurs, donc au moins l’un des deux est sincère. Comme ce n’est pas Alix, c’est Bao.

  **Conclusion.** Alix est un menteur et Bao est un sincère.

  > **2. Démarche.** On fait la même chose avec Charlie, puis on suit la chaîne des déductions.

  **Étape 1 : si Charlie était sincère.** Dani serait un menteur, donc sa phrase serait fausse et Eden serait sincère. Mais Eden affirme que Charlie est un menteur : contradiction. Ce cas est impossible.

  **Étape 2 : Charlie ment donc.** Sa phrase est fausse : Dani est sincère. La phrase de Dani est donc vraie : Eden est un menteur.

  **Étape 3 : on vérifie la phrase d’Eden.** Eden dit que Charlie et Dani sont tous les deux des menteurs. C’est faux, puisque Dani est sincère. C’est bien ce que l’on attend d’un menteur.

  **Conclusion.** Dani est la seule personne sincère : Charlie et Eden sont des menteurs.

  > **3. Démarche.** On teste les deux cas possibles.

  - Un sincère qui dirait cela mentirait : impossible.
  - Un menteur qui dirait cela dirait la vérité : impossible.

  **Conclusion.** Aucun habitant ne peut prononcer cette phrase.

  **À retenir.** Quand il y a peu de possibilités, on les étudie **toutes**, une par une. On élimine celles qui mènent à une contradiction, et on n’oublie pas de vérifier que la dernière convient vraiment.
---
