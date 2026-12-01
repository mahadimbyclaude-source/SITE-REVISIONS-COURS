---
titre: Une population qui se stabilise
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - primitives-equations-differentielles
  - logarithme
  - limites-fonctions
ordre: 3

enonce: |
  On étudie une population de bactéries. On note $y(t)$ son effectif (en milliers) au temps $t$ (en heures), avec $y(0) = 1$.

  **Partie A. Un premier modèle.** On suppose d’abord que $y' = 0,5\,y$.

  1. Exprimer $y(t)$ en fonction de $t$, puis donner sa limite en $+\infty$. Ce modèle est-il réaliste sur une longue durée ?

  **Partie B. Le modèle logistique.** Pour tenir compte des ressources limitées, on suppose maintenant que $y$ est strictement positive et vérifie :

  $$
  y' = 0,5\,y\left(1 - \frac{y}{10}\right).
  $$

  2. On pose $z = \dfrac{1}{y}$. Montrer que $z' = -0,5\,z + 0,05$.
  3. Résoudre cette équation, et en déduire que $y(t) = \dfrac{10}{1 + 9\,\mathrm{e}^{-0,5t}}$.
  4. Étudier le sens de variation de $y$ et sa limite en $+\infty$. Interpréter.
  5. Au bout de combien de temps la population atteint-elle la moitié de sa valeur limite ? Et $90\,\%$ de cette valeur ?
  6. Comparer les deux modèles au bout de $2$ heures.

indices:
  - |
    Question 2 : $z' = -\dfrac{y'}{y^2}$. Remplace $y'$ par son expression, puis simplifie en faisant apparaître $\dfrac{1}{y} = z$.
  - |
    Question 3 : $z' = az + b$ avec $a = -0,5$ et $b = 0,05$. La condition $y(0) = 1$ donne $z(0) = 1$. Pour finir, $y = \dfrac{1}{z}$ : multiplie numérateur et dénominateur par $10$.
  - |
    Question 5 : résous $y(t) = 5$ puis $y(t) \geq 9$, en isolant $\mathrm{e}^{-0,5t}$.

correction: |
  **Partie A.**

  > **1. Démarche.** On reconnaît l’équation $y' = ay$, dont les solutions sont $C\mathrm{e}^{at}$, puis on utilise la condition initiale.

  $y(t) = C\mathrm{e}^{0,5t}$ et $y(0) = C = 1$, donc $y(t) = \mathrm{e}^{0,5t}$, qui tend vers $+\infty$. Une population ne peut pas croître indéfiniment (place et nourriture limitées) : ce modèle n’est réaliste qu’au début.

  **Partie B.**

  > **2. Démarche.** L’équation logistique n’est pas de la forme $y' = ay + b$ à cause du terme en $y^2$. Le changement de fonction $z = \dfrac{1}{y}$ la transforme en une équation que l’on sait résoudre : on dérive $z$ comme l’inverse d’une fonction.

  $z = \dfrac{1}{y}$ donne $z' = -\dfrac{y'}{y^2}$. Or $y' = 0,5\,y - 0,05\,y^2$, donc :

  $$
  z' = -\frac{0,5\,y - 0,05\,y^2}{y^2} = -\frac{0,5}{y} + 0,05 = -0,5\,z + 0,05.
  $$

  > **3. Démarche.** On résout l’équation $z' = az + b$, on fixe la constante avec $z(0) = \dfrac{1}{y(0)}$, puis on revient à $y = \dfrac{1}{z}$.

  La solution constante est $-\dfrac{0,05}{-0,5} = 0,1$, donc $z(t) = C\mathrm{e}^{-0,5t} + 0,1$. Comme $z(0) = \dfrac{1}{y(0)} = 1$, on a $C + 0,1 = 1$, soit $C = 0,9$. Ainsi :

  $$
  y(t) = \frac{1}{0,1 + 0,9\,\mathrm{e}^{-0,5t}} = \frac{10}{1 + 9\,\mathrm{e}^{-0,5t}}.
  $$

  > **4. Démarche.** Le dénominateur est une fonction décroissante de $t$ : l’inverse varie en sens contraire. La limite se calcule avec celle de $\mathrm{e}^{-0,5t}$.

  La fonction $t \mapsto 1 + 9\,\mathrm{e}^{-0,5t}$ est strictement décroissante et strictement positive, donc $y$ est strictement croissante. On peut aussi le voir sur l’équation : $0 < y < 10$, donc $y' = 0,5\,y\left(1 - \dfrac{y}{10}\right) > 0$.

  $\lim\limits_{t \to +\infty} \mathrm{e}^{-0,5t} = 0$, donc $\lim\limits_{t \to +\infty} y(t) = 10$. La population croît et se stabilise vers $10\,000$ bactéries : c’est la capacité maximale du milieu.

  > **5. Démarche.** On résout une équation, puis une inéquation, en isolant l’exponentielle et en appliquant $\ln$.

  $y(t) = 5 \iff 1 + 9\,\mathrm{e}^{-0,5t} = 2 \iff \mathrm{e}^{-0,5t} = \dfrac{1}{9} \iff t = 2\ln 9 \approx 4,4$ heures.

  $y(t) \geq 9 \iff 1 + 9\,\mathrm{e}^{-0,5t} \leq \dfrac{10}{9} \iff \mathrm{e}^{-0,5t} \leq \dfrac{1}{81} \iff t \geq 2\ln 81 \approx 8,8$ heures.

  > **6. Démarche.** On calcule les deux effectifs en $t = 2$ et on compare.

  Modèle exponentiel : $\mathrm{e}^{1} \approx 2,72$ milliers. Modèle logistique : $\dfrac{10}{1 + 9\,\mathrm{e}^{-1}} \approx 2,32$ milliers. Les deux modèles sont proches au début, mais le modèle logistique croît moins vite et reste borné.

  **À retenir.** Une équation qui n’est pas de la forme $y' = ay + b$ peut s’y ramener par un changement de fonction suggéré par l’énoncé (ici $z = \dfrac{1}{y}$). On résout l’équation en $z$, puis on revient à $y$.
---
