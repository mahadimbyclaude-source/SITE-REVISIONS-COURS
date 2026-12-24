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

  **Étape 1 : solution.** C’est une équation $y' = ay$ avec $a = 0{,}5$ : $y(t) = C\mathrm{e}^{0{,}5t}$. La condition $y(0) = 1$ donne $C = 1$, donc $y(t) = \mathrm{e}^{0{,}5t}$.

  **Étape 2 : limite.** $0{,}5t$ tend vers $+\infty$, donc $y(t)$ tend vers $+\infty$.

  **Conclusion.** Une population ne peut pas augmenter indéfiniment, car la place et la nourriture sont limitées : ce modèle n’est réaliste qu’au début.

  **Partie B.**

  > **2. Démarche.** L’équation logistique n’est pas de la forme $y' = ay + b$ à cause du terme en $y^2$. Le changement de fonction $z = \dfrac{1}{y}$ la transforme en une équation que l’on sait résoudre : on dérive $z$ comme l’inverse d’une fonction.

  **Étape 1 : dérivée de $z$.** $z = \dfrac{1}{y}$, donc $z' = -\dfrac{y'}{y^2}$.

  **Étape 2 : remplacement de $y'$.** On développe : $y' = 0{,}5\,y - 0{,}05\,y^2$. Alors :

  $$
  \begin{aligned}
  z' &= -\frac{0{,}5\,y - 0{,}05\,y^2}{y^2} \\
  &= -\frac{0{,}5}{y} + 0{,}05 \\
  &= -0{,}5\,z + 0{,}05.
  \end{aligned}
  $$

  **Conclusion.** $z$ vérifie bien $z' = -0{,}5\,z + 0{,}05$.

  > **3. Démarche.** On résout l’équation $z' = az + b$, on fixe la constante avec $z(0) = \dfrac{1}{y(0)}$, puis on revient à $y = \dfrac{1}{z}$.

  **Étape 1 : toutes les solutions.** $a = -0{,}5$ et $b = 0{,}05$, donc la solution constante est $-\dfrac{0{,}05}{-0{,}5} = 0{,}1$. Ainsi $z(t) = C\mathrm{e}^{-0{,}5t} + 0{,}1$, avec $C \in \R$.

  **Étape 2 : condition initiale.** $z(0) = \dfrac{1}{y(0)} = 1$, donc $C + 0{,}1 = 1$ et $C = 0{,}9$.

  **Étape 3 : retour à $y$.** $y = \dfrac{1}{z}$. On multiplie ensuite le numérateur et le dénominateur par $10$ :

  $$
  \begin{aligned}
  y(t) &= \frac{1}{0{,}1 + 0{,}9\,\mathrm{e}^{-0{,}5t}} \\
  &= \frac{10}{1 + 9\,\mathrm{e}^{-0{,}5t}}.
  \end{aligned}
  $$

  *Vérification :* $y(0) = \dfrac{10}{1 + 9} = 1$.

  > **4. Démarche.** Le dénominateur est une fonction décroissante de $t$ : l’inverse varie en sens contraire. La limite se calcule avec celle de $\mathrm{e}^{-0{,}5t}$.

  **Étape 1 : variations.** $t \mapsto \mathrm{e}^{-0{,}5t}$ est strictement décroissante, donc $t \mapsto 1 + 9\,\mathrm{e}^{-0{,}5t}$ aussi, et elle est strictement positive. En prenant l’inverse, le sens de variation change : $y$ est strictement croissante.

  **Étape 2 : limite.** $\mathrm{e}^{-0{,}5t}$ tend vers $0$, donc $y(t)$ tend vers $\dfrac{10}{1 + 0} = 10$.

  **Conclusion.** La population augmente et se stabilise vers $10$ milliers, soit $10\,000$ bactéries : c’est la capacité maximale du milieu.

  > **5. Démarche.** On résout une équation, puis une inéquation, en isolant l’exponentielle et en appliquant $\ln$.

  **Étape 1 : moitié de la valeur limite.**

  $$
  \begin{aligned}
  y(t) = 5 &\iff 1 + 9\,\mathrm{e}^{-0{,}5t} = 2 \\
  &\iff \mathrm{e}^{-0{,}5t} = \frac{1}{9} \\
  &\iff -0{,}5t = -\ln 9 \\
  &\iff t = 2\ln 9.
  \end{aligned}
  $$

  **Étape 2 : $90\,\%$ de la valeur limite.** On cherche $t$ tel que $y(t) \geq 9$. Tous les nombres sont positifs :

  $$
  \begin{aligned}
  y(t) \geq 9 &\iff 1 + 9\,\mathrm{e}^{-0{,}5t} \leq \frac{10}{9} \\
  &\iff 9\,\mathrm{e}^{-0{,}5t} \leq \frac{1}{9} \\
  &\iff \mathrm{e}^{-0{,}5t} \leq \frac{1}{81} \\
  &\iff t \geq 2\ln 81.
  \end{aligned}
  $$

  **Conclusion.** La population atteint la moitié de sa valeur limite au bout de $2\ln 9 \approx 4{,}4$ heures, et $90\,\%$ de cette valeur au bout de $2\ln 81 \approx 8{,}8$ heures.

  > **6. Démarche.** On calcule les deux effectifs en $t = 2$ et on compare.

  **Modèle exponentiel :** $\mathrm{e}^{0{,}5 \times 2} = \mathrm{e} \approx 2{,}72$ milliers.

  **Modèle logistique :** $\dfrac{10}{1 + 9\,\mathrm{e}^{-1}} \approx 2{,}32$ milliers.

  **Conclusion.** Les deux modèles sont encore assez proches au bout de $2$ heures. Le modèle logistique augmente moins vite et reste borné, alors que le modèle exponentiel tend vers l’infini.

  **À retenir.** Une équation qui n’est pas de la forme $y' = ay + b$ peut s’y ramener par un changement de fonction suggéré par l’énoncé (ici $z = \dfrac{1}{y}$). On résout l’équation en $z$, puis on revient à $y$.
---
