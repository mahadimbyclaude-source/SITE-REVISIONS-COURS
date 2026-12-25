---
titre: Les chaussettes dans le noir
type: olympiade
theme: Logique
difficulte: Facile
duree_estimee: 15
ordre: 10
enonce: |
  Un tiroir contient $8$ chaussettes noires, $6$ bleues et $4$ rouges, toutes mélangées. Il fait noir : on prend des chaussettes sans voir leur couleur.

  Dans chaque cas, trouver le plus petit nombre de chaussettes à prendre pour être **certain** d’avoir :

  1. deux chaussettes de la même couleur ;
  2. deux chaussettes noires ;
  3. trois chaussettes de la même couleur ;
  4. au moins une chaussette de chaque couleur.
indices:
  - |
    Piste générale : imagine que tu es très malchanceux. Combien de chaussettes peux-tu prendre au maximum **sans** obtenir ce que tu veux ?
  - |
    Plus précis : pour la question 1, le pire est d’avoir une chaussette de chaque couleur. Que se passe-t-il à la suivante ? Pour la question 2, le pire est de tirer d’abord toutes les chaussettes qui ne sont pas noires.
correction: |
  Dans chaque question, on cherche le **pire cas** : le plus grand nombre de chaussettes que l’on peut prendre sans avoir ce que l’on veut. La réponse est ce nombre plus $1$.

  > **1. Démarche.** Tant que l’on n’a pas deux chaussettes de la même couleur, on a au plus une chaussette de chaque couleur.

  **Étape 1 : le pire cas.** On prend une noire, une bleue et une rouge : $3$ chaussettes, toutes différentes.

  **Étape 2 : une de plus.** La quatrième a forcément une couleur déjà présente, car il n’y a que trois couleurs.

  **Conclusion.** Il faut prendre $4$ chaussettes.

  > **2. Démarche.** Le pire cas est de tirer toutes les autres couleurs, puis une seule noire.

  **Étape 1 : le pire cas.** On prend les $6$ bleues, les $4$ rouges et $1$ noire : $11$ chaussettes, sans avoir deux noires.

  **Étape 2 : une de plus.** Avec $12$ chaussettes, au plus $10$ ne sont pas noires, donc au moins $2$ sont noires.

  **Conclusion.** Il faut prendre $12$ chaussettes.

  > **3. Démarche.** Tant que l’on n’a pas trois chaussettes de la même couleur, on en a au plus deux de chaque couleur.

  **Étape 1 : le pire cas.** On prend $2$ noires, $2$ bleues et $2$ rouges : $6$ chaussettes.

  **Étape 2 : une de plus.** La septième a une couleur déjà présente deux fois : on en a trois de cette couleur.

  **Conclusion.** Il faut prendre $7$ chaussettes.

  > **4. Démarche.** Le pire cas est de vider les deux couleurs les plus nombreuses avant de toucher la troisième.

  **Étape 1 : le pire cas.** On prend les $8$ noires et les $6$ bleues : $14$ chaussettes, sans aucune rouge.

  **Étape 2 : une de plus.** Avec $15$ chaussettes, aucune couleur ne peut manquer. En effet, deux couleurs réunies contiennent au plus $8 + 6 = 14$ chaussettes.

  **Conclusion.** Il faut prendre $15$ chaussettes.

  **À retenir.** « Être certain » veut dire : même avec la pire malchance. On cherche le plus grand échec possible, puis on ajoute $1$. C’est l’idée du **principe des tiroirs**, très utilisé aux olympiades.
---
