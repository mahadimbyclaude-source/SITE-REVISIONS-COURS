---
titre: Le duel équitable
type: olympiade
theme: Probabilités
difficulte: Difficile
duree_estimee: 40
ordre: 8
enonce: |
  Alix et Bao jouent aux fléchettes. Ils lancent à tour de rôle, et le premier qui touche le centre gagne. Alix commence. À chaque lancer, Alix touche le centre avec la probabilité $\dfrac{1}{3}$ et Bao avec la probabilité $\dfrac{1}{2}$. Les lancers sont indépendants. Un **tour** est formé d’un lancer d’Alix puis, si nécessaire, d’un lancer de Bao.

  1. Calculer la probabilité qu’Alix gagne au premier tour, que Bao gagne au premier tour, et que personne ne gagne au premier tour.
  2. Montrer que la probabilité qu’Alix gagne pendant l’un des $n$ premiers tours est $\dfrac{1}{2}\left(1 - \left(\dfrac{1}{3}\right)^n\right)$. Que devient ce nombre quand $n$ est très grand ? Le jeu est-il équitable ?
  3. On remplace $\dfrac{1}{3}$ par $a$ et $\dfrac{1}{2}$ par $b$, avec $0 < a < 1$ et $0 < b \leq 1$. Montrer que le jeu est équitable si et seulement si $b = \dfrac{a}{1 - a}$. Que se passe-t-il si $a > \dfrac{1}{2}$ ?
  4. Deux joueurs lancent à tour de rôle un dé équilibré. Le premier qui obtient un six gagne. Quelle est la probabilité que le joueur qui commence gagne ?
indices:
  - |
    Piste générale : si personne ne gagne au premier tour, on se retrouve exactement dans la situation de départ. Dans la question 2, tu reconnaîtras une somme de termes d’une suite géométrique.
  - |
    Plus précis : pour la question 3, le jeu est équitable quand, à chaque tour, les deux joueurs ont la même probabilité de gagner. Pour la question 4, appelle $p$ la probabilité cherchée et écris une équation : soit on gagne tout de suite, soit les deux ratent et tout recommence.
correction: |
  > **1. Démarche.** On suit l’ordre des lancers et on multiplie les probabilités.

  - Alix gagne si son premier lancer touche le centre : $\dfrac{1}{3}$.
  - Bao gagne si Alix rate, puis si Bao touche : $\dfrac{2}{3} \times \dfrac{1}{2} = \dfrac{1}{3}$.
  - Personne ne gagne si les deux ratent : $\dfrac{2}{3} \times \dfrac{1}{2} = \dfrac{1}{3}$.

  **Conclusion.** Les trois probabilités sont égales à $\dfrac{1}{3}$. Leur somme vaut bien $1$.

  > **2. Démarche.** Alix gagne au tour $k$ si les $k - 1$ premiers tours n’ont donné aucun gagnant, puis si son lancer touche le centre. On additionne ensuite pour $k$ allant de $1$ à $n$.

  **Étape 1 : gagner au tour $k$.** Chaque tour sans gagnant a la probabilité $\dfrac{1}{3}$. La probabilité qu’Alix gagne au tour $k$ est donc

  $$
  \left(\frac{1}{3}\right)^{k - 1} \times \frac{1}{3} = \left(\frac{1}{3}\right)^k.
  $$

  **Étape 2 : additionner.** On reconnaît une somme géométrique de raison $\dfrac{1}{3}$ et de premier terme $\dfrac{1}{3}$ :

  $$
  \begin{aligned}
  & \frac{1}{3} + \left(\frac{1}{3}\right)^2 + \cdots + \left(\frac{1}{3}\right)^n \\
  =\ & \frac{1}{3} \times \frac{1 - \left(\frac{1}{3}\right)^n}{1 - \frac{1}{3}} \\
  =\ & \frac{1}{2}\left(1 - \left(\frac{1}{3}\right)^n\right)
  \end{aligned}
  $$

  **Étape 3 : quand $n$ est très grand.** $\left(\dfrac{1}{3}\right)^n$ devient aussi proche de $0$ que l’on veut, donc la probabilité se rapproche de $\dfrac{1}{2}$.

  **Conclusion.** À chaque tour, Bao a la même probabilité de gagner qu’Alix. Ils ont donc tous les deux une chance sur deux de gagner : le jeu est **équitable**.

  > **3. Démarche.** À chaque tour, on compare la probabilité de victoire des deux joueurs.

  **Étape 1 : un tour.** Alix gagne le tour avec la probabilité $a$. Bao le gagne avec la probabilité $(1 - a)b$. S’il n’y a pas de gagnant, on recommence dans les mêmes conditions.

  **Étape 2 : comparer.** Si $a$ est plus grand que $(1 - a)b$, Alix est avantagé à **chaque** tour. Si $a$ est plus petit, c’est Bao. Le jeu est donc équitable si et seulement si les deux nombres sont égaux :

  $$
  \begin{aligned}
  & (1 - a)b = a \\
  \iff\ & b = \frac{a}{1 - a}
  \end{aligned}
  $$

  On peut diviser, car $1 - a > 0$.

  **Étape 3 : le cas $a > \dfrac{1}{2}$.** Alors $1 - a < \dfrac{1}{2} < a$, donc $\dfrac{a}{1 - a} > 1$. Or $b$ est une probabilité.

  **Conclusion.** Le jeu est équitable si et seulement si $b = \dfrac{a}{1 - a}$. Si $a > \dfrac{1}{2}$, c’est impossible : Alix est avantagé, même si Bao ne rate jamais.

  > **4. Démarche.** On note $p$ la probabilité que le premier joueur gagne. Si les deux ratent, on revient au point de départ : cela donne une équation.

  **Étape 1 : l’équation.** Le premier joueur gagne soit tout de suite, avec la probabilité $\dfrac{1}{6}$, soit après deux échecs, avec la probabilité $\dfrac{5}{6} \times \dfrac{5}{6} \times p$ :

  $$
  p = \frac{1}{6} + \frac{25}{36}p
  $$

  **Étape 2 : résoudre.**

  $$
  \begin{aligned}
  & p - \frac{25}{36}p = \frac{1}{6} \\
  \iff\ & \frac{11}{36}p = \frac{1}{6} \\
  \iff\ & p = \frac{6}{11}
  \end{aligned}
  $$

  **Conclusion.** Le joueur qui commence gagne avec la probabilité $\dfrac{6}{11} \approx 0{,}545$ : il est légèrement avantagé.

  **À retenir.** Quand un jeu peut revenir à sa situation de départ, on nomme $p$ la probabilité cherchée et on écrit une équation où $p$ apparaît des deux côtés. C’est souvent plus rapide qu’une somme.
---
