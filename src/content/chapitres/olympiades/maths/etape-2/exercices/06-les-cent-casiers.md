---
titre: Les cent casiers
type: olympiade
theme: Arithmétique
difficulte: Moyen
duree_estimee: 25
ordre: 6
enonce: |
  Dans un couloir, $100$ casiers numérotés de $1$ à $100$ sont fermés. Cent élèves passent l’un après l’autre. L’élève numéro $1$ change l’état de tous les casiers (il les ouvre tous). L’élève numéro $2$ change l’état des casiers $2$, $4$, $6$, … L’élève numéro $3$ change l’état des casiers $3$, $6$, $9$, … Et ainsi de suite : l’élève numéro $k$ change l’état des casiers dont le numéro est un multiple de $k$.

  « Changer l’état » veut dire ouvrir un casier fermé, ou fermer un casier ouvert.

  1. Quels élèves touchent au casier $12$ ? Est-il ouvert ou fermé à la fin ?
  2. Même question pour le casier $16$.
  3. À quelle condition sur son nombre de diviseurs un casier est-il ouvert à la fin ?
  4. Montrer qu’un entier a un nombre impair de diviseurs si et seulement si c’est le carré d’un entier. Combien de casiers sont ouverts à la fin ?
indices:
  - |
    Piste générale : l’élève $k$ touche au casier $n$ exactement quand $k$ divise $n$. Écris la liste des diviseurs de $12$, puis de $16$.
  - |
    Plus précis : les diviseurs vont par deux. Pour $12$ : $1 \times 12$, $2 \times 6$, $3 \times 4$. Que se passe-t-il pour $16$, quand les deux nombres d’une paire sont égaux ?
correction: |
  > **1. Démarche.** L’élève $k$ touche au casier $12$ quand $12$ est un multiple de $k$, c’est-à-dire quand $k$ est un diviseur de $12$.

  Les diviseurs de $12$ sont $1$, $2$, $3$, $4$, $6$ et $12$. Le casier change d’état $6$ fois : ouvert, fermé, ouvert, fermé, ouvert, fermé.

  **Conclusion.** Le casier $12$ est **fermé** à la fin.

  > **2. Démarche.** On fait la liste des diviseurs de $16$.

  Les diviseurs de $16$ sont $1$, $2$, $4$, $8$ et $16$. Le casier change d’état $5$ fois.

  **Conclusion.** Le casier $16$ est **ouvert** à la fin.

  > **3. Démarche.** Un casier fermé au départ est ouvert après $1$, $3$, $5$, … changements.

  **Conclusion.** Un casier est ouvert à la fin exactement quand son numéro a un nombre **impair** de diviseurs.

  > **4. Démarche.** On range les diviseurs de $n$ par paires. On regarde quand une paire est formée de deux nombres égaux.

  **Étape 1 : former des paires.** Si $d$ divise $n$, alors $\dfrac{n}{d}$ est aussi un diviseur de $n$. On associe $d$ et $\dfrac{n}{d}$ : leur produit vaut $n$.

  **Étape 2 : si $n$ n’est pas un carré.** Les deux nombres d’une paire sont toujours différents, car $d = \dfrac{n}{d}$ donnerait $n = d^2$. Les diviseurs se rangent donc exactement deux par deux : leur nombre est pair.

  **Étape 3 : si $n$ est un carré.** On a $n = d^2$ pour un seul entier positif $d$. Ce diviseur est associé à lui-même, et tous les autres vont par deux : le nombre de diviseurs est impair.

  **Étape 4 : compter les carrés.** Les carrés entre $1$ et $100$ sont $1^2$, $2^2$, …, $10^2$ : il y en a $10$.

  **Conclusion.** Un entier a un nombre impair de diviseurs si et seulement si c’est un carré. À la fin, $10$ casiers sont ouverts : $1$, $4$, $9$, $16$, $25$, $36$, $49$, $64$, $81$ et $100$.

  **À retenir.** Les diviseurs d’un entier $n$ vont par paires $d$ et $\dfrac{n}{d}$. Pour chercher tous les diviseurs, il suffit donc de tester les nombres jusqu’à $\sqrt{n}$.
---
