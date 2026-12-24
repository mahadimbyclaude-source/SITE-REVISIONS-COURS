---
titre: Loi binomiale ou pas ?
type: application
notion: Loi binomiale
difficulte: Facile
ordre: 3

enonce: |
  Dans chaque situation, dire si la variable aléatoire $X$ suit une loi binomiale. Si oui, préciser ses paramètres ; sinon, expliquer pourquoi.

  1. On lance $10$ fois une pièce équilibrée ; $X$ est le nombre de « face ».
  2. Une urne contient $5$ boules rouges et $5$ noires. On tire successivement $3$ boules **sans remise** ; $X$ est le nombre de boules rouges.
  3. Même urne, mais les $3$ tirages se font **avec remise**.
  4. On lance un dé jusqu’à obtenir un $6$ ; $X$ est le nombre de lancers effectués.
  5. Dans un pays, $12$ % des habitants sont gauchers. On interroge $30$ habitants au hasard ; la population est assez grande pour assimiler ce choix à des tirages avec remise. $X$ est le nombre de gauchers interrogés.
  6. On lance $8$ fois un dé équilibré ; $X$ est la somme des résultats obtenus.

indices:
  - |
    Il faut : une épreuve à deux issues (succès / échec), répétée un nombre **fixé** $n$ de fois, de façon **identique et indépendante**, et $X$ doit **compter les succès**.
  - |
    Sans remise, la composition de l’urne change après chaque tirage. Quand on lance un dé jusqu’à obtenir $6$, le nombre de lancers n’est pas fixé à l’avance.

correction: |
  > **Démarche générale.** On vérifie les trois conditions d’un schéma de Bernoulli : deux issues avec une probabilité de succès $p$ ; un nombre fixé $n$ de répétitions identiques et indépendantes ; $X$ égale au nombre de succès.

  **1.** **Oui.**

  - Épreuve : lancer la pièce, avec deux issues ; le succès est « face », de probabilité $0{,}5$.
  - Répétition : $10$ lancers identiques et indépendants.
  - $X$ compte les succès.

  **Conclusion.** $X$ suit la loi $\mathcal{B}(10\,;\,0{,}5)$.

  **2.** **Non.** Sans remise, la composition de l’urne change. Au deuxième tirage, la probabilité de tirer une rouge est $\dfrac{4}{9}$ si la première boule était rouge, et $\dfrac{5}{9}$ si elle était noire. Les épreuves ne sont donc pas indépendantes.

  **3.** **Oui.**

  - Épreuve : tirer une boule ; le succès est « rouge », de probabilité $\dfrac{5}{10} = 0{,}5$.
  - Répétition : $3$ tirages identiques et indépendants, grâce à la remise.
  - $X$ compte les succès.

  **Conclusion.** $X$ suit la loi $\mathcal{B}(3\,;\,0{,}5)$.

  **4.** **Non.** Le nombre de lancers n’est pas fixé à l’avance : on s’arrête au premier $6$. De plus, $X$ compte des lancers, pas des succès.

  **5.** **Oui**, avec l’approximation indiquée dans l’énoncé.

  - Épreuve : interroger un habitant ; le succès est « il est gaucher », de probabilité $0{,}12$.
  - Répétition : $30$ fois, de façon identique et indépendante (c’est le rôle de l’approximation « avec remise »).
  - $X$ compte les succès.

  **Conclusion.** $X$ suit la loi $\mathcal{B}(30\,;\,0{,}12)$.

  **6.** **Non.** Chaque lancer a six issues, et $X$ est une somme de résultats, pas un nombre de succès.

  *Remarque :* en revanche, le nombre de $6$ obtenus suivrait la loi $\mathcal{B}\left(8\,;\,\dfrac{1}{6}\right)$.

  **À retenir.** Une loi binomiale compte des succès dans un nombre fixé de répétitions identiques et indépendantes d’une épreuve à deux issues. Les tirages sans remise dans une petite urne et les expériences « jusqu’à » ne sont pas des schémas de Bernoulli.
---
