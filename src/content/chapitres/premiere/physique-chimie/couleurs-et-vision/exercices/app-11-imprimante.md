---
titre: Comment imprime une imprimante ?
type: application
notion: Filtres et synthèse soustractive
difficulte: Moyen
ordre: 11

enonce: |
  Une imprimante à jet d’encre utilise des encres cyan, magenta et jaune, déposées sur du papier blanc éclairé en lumière blanche. Chaque encre se comporte comme un filtre : la lumière la traverse, se réfléchit sur le papier, puis la retraverse.

  1. Quelle couleur primaire chaque encre absorbe-t-elle ?
  2. Quelles encres l’imprimante doit-elle superposer pour imprimer du rouge ? du vert ? du bleu ? Justifier.
  3. Comment imprime-t-elle du blanc ? du noir ?
  4. Pourquoi les imprimantes utilisent-elles aussi une cartouche d’encre noire ?
  5. On imprime une image sur du papier jaune pâle. Peut-on encore imprimer du bleu ? Que devient une zone imprimée en cyan ?

indices:
  - |
    Une encre transmet sa couleur et absorbe sa complémentaire : le cyan absorbe le rouge, le magenta le vert, le jaune le bleu. Pour imprimer une couleur, il faut absorber toutes les primaires qui ne la composent pas.
  - |
    Le papier blanc diffuse toutes les primaires ; un papier jaune absorbe déjà le bleu.

correction: |
  > **1. Démarche.** Chaque encre transmet les primaires de sa couleur et absorbe celle qui manque.

  Le cyan (vert + bleu) absorbe le **rouge** ; le magenta (rouge + bleu) absorbe le **vert** ; le jaune (rouge + vert) absorbe le **bleu**.

  > **2. Démarche.** Pour obtenir une primaire, il faut absorber les deux autres : on choisit les deux encres qui les absorbent.

  - Rouge : absorber le vert et le bleu, donc **magenta + jaune**.
  - Vert : absorber le rouge et le bleu, donc **cyan + jaune**.
  - Bleu : absorber le rouge et le vert, donc **cyan + magenta**.

  > **3. Démarche.** On se demande ce qu’il faut absorber dans chaque cas.

  - Blanc : on n’absorbe rien, donc on ne dépose **aucune encre** : c’est le papier qui diffuse toute la lumière.
  - Noir : il faut tout absorber, donc superposer les **trois encres**.

  > **4. Démarche.** On compare le noir obtenu avec trois encres et celui d’une encre noire.

  Les encres réelles n’absorbent pas parfaitement : la superposition des trois donne un brun-gris foncé plutôt qu’un noir profond. De plus, le texte noir est très fréquent, et utiliser trois encres pour chaque caractère coûterait cher et mouillerait beaucoup le papier. Une encre noire (le « K » de CMJN) résout ces deux problèmes.

  > **5. Démarche.** Le papier jaune diffuse le rouge et le vert, mais absorbe le bleu : il retire déjà le bleu de toute la lumière renvoyée.

  On ne peut plus imprimer de bleu : il faudrait que le papier renvoie du bleu, ce qu’il ne fait pas. Une zone en cyan retire le rouge ; le papier retire le bleu : il ne reste que le **vert**.

  **À retenir.** L’impression utilise la synthèse soustractive : chaque encre retire une primaire de la lumière blanche renvoyée par le papier. Magenta + jaune = rouge, cyan + jaune = vert, cyan + magenta = bleu ; la couleur du papier compte aussi.
---
