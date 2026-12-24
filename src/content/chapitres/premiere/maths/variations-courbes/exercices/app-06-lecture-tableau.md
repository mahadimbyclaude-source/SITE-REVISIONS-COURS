---
titre: Lire un tableau de variations
type: application
notion: Lecture de tableau
difficulte: Facile
ordre: 6

enonce: |
  On donne le tableau de variations d’une fonction $f$ définie sur $\R$ :

  $$
  \begin{array}{c|ccccccc}
  x & -\infty & & -2 & & 1 & & +\infty \\ \hline
  f & & \nearrow & 3 & \searrow & -1 & \nearrow &
  \end{array}
  $$

  On admet que $f(x)$ tend vers $-\infty$ quand $x$ tend vers $-\infty$ et vers $+\infty$ quand $x$ tend vers $+\infty$.

  1. Donner le signe de $f'(x)$ sur chaque intervalle.
  2. Quels sont les extremums locaux de $f$ ?
  3. Combien de solutions possède l’équation $f(x) = 0$ ?
  4. Combien de solutions possède l’équation $f(x) = 5$ ?
  5. Combien de solutions possède l’équation $f(x) = -1$ ?

indices:
  - |
    Piste générale : flèche montante signifie $f' > 0$, flèche descendante signifie $f' < 0$.
  - |
    Plus précis : pour compter les solutions de $f(x) = k$, regarde chaque intervalle de monotonie et vérifie si $k$ est strictement entre les valeurs des bornes. Pour la question 5, attention à la valeur $-1$ atteinte en un point précis.

correction: |
  > **1. Démarche.** On lit le tableau « à l’envers » : quand la flèche monte, $f'$ est positive ; quand elle descend, $f'$ est négative.

  - $f$ est croissante sur $\interof{-\infty}{-2}$ : $f'(x) \geq 0$ sur cet intervalle.
  - $f$ est décroissante sur $\interff{-2}{1}$ : $f'(x) \leq 0$ sur cet intervalle.
  - $f$ est croissante sur $\interfo{1}{+\infty}$ : $f'(x) \geq 0$ sur cet intervalle.

  La dérivée s’annule en $-2$ et en $1$, où $f$ change de sens de variation.

  > **2. Démarche.** Un extremum local se trouve là où le sens de variation change.

  - En $-2$, $f$ passe de croissante à décroissante : **maximum local** égal à $3$.
  - En $1$, $f$ passe de décroissante à croissante : **minimum local** égal à $-1$.

  > **3. Démarche.** Résoudre $f(x) = k$, c’est chercher combien de fois la courbe coupe la droite horizontale $y = k$. On regarde chaque flèche : sur un intervalle où $f$ est strictement monotone, elle prend chaque valeur **une fois au plus**.

  - Sur $\interof{-\infty}{-2}$, $f$ monte de $-\infty$ à $3$ : elle passe une fois par $0$.
  - Sur $\interff{-2}{1}$, $f$ descend de $3$ à $-1$ : elle passe une fois par $0$.
  - Sur $\interfo{1}{+\infty}$, $f$ monte de $-1$ à $+\infty$ : elle passe une fois par $0$.

  **Conclusion.** L’équation $f(x) = 0$ possède **trois solutions**.

  > **4. Démarche.** On refait la même lecture avec $k = 5$, qui est plus grand que le maximum local $3$.

  - Sur les deux premiers intervalles, $f(x) \leq 3 < 5$ : aucune solution.
  - Sur $\interfo{1}{+\infty}$, $f$ monte de $-1$ à $+\infty$ : elle passe une fois par $5$.

  **Conclusion.** L’équation $f(x) = 5$ possède **une seule solution**.

  > **5. Démarche.** Cette fois, $k = -1$ est exactement la valeur du minimum local. Il faut faire attention à ne pas compter deux fois la même solution.

  - Sur $\interof{-\infty}{-2}$, $f$ monte de $-\infty$ à $3$ : elle passe une fois par $-1$.
  - Sur $\interff{-2}{1}$, $f$ n’atteint la valeur $-1$ qu’en $x = 1$.
  - Sur $\interfo{1}{+\infty}$, $f$ part de $-1$ et augmente : la seule solution est encore $x = 1$, déjà comptée.

  **Conclusion.** L’équation $f(x) = -1$ possède **deux solutions** : une dans $\interoo{-\infty}{-2}$, et $x = 1$.

  **À retenir.** Pour compter les solutions, on dessine une allure de la courbe à partir du tableau et on fait glisser une droite horizontale. Quand la droite touche un extremum, le nombre de solutions change.
---
