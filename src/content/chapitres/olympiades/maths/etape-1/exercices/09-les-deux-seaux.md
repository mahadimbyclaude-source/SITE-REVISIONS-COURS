---
titre: Les deux seaux
type: olympiade
theme: Algorithmes
difficulte: Facile
duree_estimee: 15
ordre: 9
enonce: |
  On dispose d’une fontaine et de deux seaux sans graduation. On peut seulement :

  - remplir complètement un seau à la fontaine ;
  - vider complètement un seau par terre ;
  - verser un seau dans l’autre, jusqu’à ce que le premier soit vide ou que le second soit plein.

  1. Les seaux contiennent $3$ litres et $5$ litres. Trouver une suite d’opérations qui laisse exactement $1$ litre dans un seau.
  2. Avec les mêmes seaux, obtenir exactement $4$ litres dans un seau.
  3. Les seaux contiennent maintenant $6$ litres et $9$ litres. Peut-on obtenir exactement $4$ litres dans un seau ?
indices:
  - |
    Piste générale : note à chaque étape le contenu des deux seaux, par exemple $(3\,;\,0)$. Pour les questions 1 et 2, essaie en remplissant toujours le même seau et en le versant dans l’autre.
  - |
    Plus précis : pour la question 3, fais quelques essais et écris tous les contenus obtenus. Qu’ont-ils en commun ? Explique pourquoi les opérations ne peuvent pas casser cette régularité.
correction: |
  On note $(a\,;\,b)$ le contenu des seaux : $a$ litres dans le petit et $b$ litres dans le grand. Au départ, on a $(0\,;\,0)$.

  > **1. Démarche.** On remplit plusieurs fois le petit seau, et on le verse dans le grand. Deux fois $3$ litres font $6$ litres : c’est $1$ litre de trop pour le grand seau.

  - On remplit le petit : $(3\,;\,0)$.
  - On le verse dans le grand : $(0\,;\,3)$.
  - On remplit le petit : $(3\,;\,3)$.
  - On verse dans le grand, où il ne reste que $2$ litres de place : $(1\,;\,5)$.

  **Conclusion.** Il reste exactement $1$ litre dans le petit seau.

  > **2. Démarche.** Cette fois, on remplit le grand seau et on le verse dans le petit.

  - On remplit le grand : $(0\,;\,5)$.
  - On verse dans le petit : $(3\,;\,2)$.
  - On vide le petit : $(0\,;\,2)$.
  - On verse le grand dans le petit : $(2\,;\,0)$.
  - On remplit le grand : $(2\,;\,5)$.
  - On verse dans le petit, où il ne reste que $1$ litre de place : $(3\,;\,4)$.

  **Conclusion.** Il reste exactement $4$ litres dans le grand seau.

  > **3. Démarche.** On cherche une propriété vraie au départ, et que chaque opération conserve. Ici, $6$ et $9$ sont des multiples de $3$.

  **Étape 1 : au départ.** Les deux seaux contiennent $0$ litre, et $0$ est un multiple de $3$.

  **Étape 2 : chaque opération conserve la propriété.** Supposons que les deux contenus sont des multiples de $3$.

  - Remplir ou vider : le nouveau contenu est $6$, $9$ ou $0$, un multiple de $3$.
  - Verser jusqu’à ce que le premier seau soit vide : le second contient la somme des deux contenus, donc un multiple de $3$.
  - Verser jusqu’à ce que le second soit plein : il contient $6$ ou $9$, et le premier contient la somme moins $6$ ou moins $9$, donc encore un multiple de $3$.

  **Étape 3 : la conséquence.** Les contenus sont toujours des multiples de $3$. Or $4$ n’en est pas un.

  **Conclusion.** C’est impossible d’obtenir $4$ litres, même avec un très grand nombre d’opérations.

  **À retenir.** Pour prouver que quelque chose est possible, on donne une méthode. Pour prouver que c’est **impossible**, les essais ne suffisent pas : on cherche une propriété que la règle du jeu ne peut jamais casser. On l’appelle un **invariant**.
---
