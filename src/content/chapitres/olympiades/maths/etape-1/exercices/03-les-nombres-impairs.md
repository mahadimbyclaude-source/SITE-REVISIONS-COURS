---
titre: Additionner les nombres impairs
type: olympiade
theme: Suites
difficulte: Facile
duree_estimee: 15
ordre: 3
enonce: |
  1. Calculer $1$, puis $1 + 3$, puis $1 + 3 + 5$, puis $1 + 3 + 5 + 7$. Que remarque-t-on ?
  2. On dessine un carré formé de $n$ lignes de $n$ points. Combien de points faut-il ajouter pour obtenir un carré de $n + 1$ lignes de $n + 1$ points ? En déduire une explication de la remarque précédente.
  3. Calculer $1 + 3 + 5 + \cdots + 99$.
  4. Calculer $101 + 103 + 105 + \cdots + 199$.
indices:
  - |
    Piste générale : les résultats de la question 1 sont des nombres très connus. Pour la question 2, dessine un carré de $3$ points sur $3$, puis entoure d’une autre couleur les points qui manquent pour faire un carré de $4$ sur $4$.
  - |
    Plus précis : pour la question 3, compte combien il y a de nombres impairs entre $1$ et $99$. Pour la question 4, calcule d’abord $1 + 3 + \cdots + 199$, puis retire ce qui est en trop.
correction: |
  > **1. Démarche.** On calcule, puis on compare les résultats à des nombres connus.

  - $1 = 1^2$
  - $1 + 3 = 4 = 2^2$
  - $1 + 3 + 5 = 9 = 3^2$
  - $1 + 3 + 5 + 7 = 16 = 4^2$

  **Conclusion.** La somme des premiers nombres impairs semble être un carré : celui du **nombre de termes** additionnés.

  > **2. Démarche.** On regarde le bord que l’on ajoute à un carré de $n$ points sur $n$.

  **Étape 1 : compter les points ajoutés.** On ajoute une colonne de $n$ points à droite, une ligne de $n$ points en bas, et le point du coin. Cela fait $n + n + 1 = 2n + 1$ points.

  **Étape 2 : relier à la somme.** On part d’un carré de $1$ point. Avec $n = 1$, on ajoute $3$ points ; avec $n = 2$, on en ajoute $5$ ; avec $n = 3$, on en ajoute $7$. On ajoute donc les nombres impairs les uns après les autres, et on obtient un carré à chaque étape.

  **Conclusion.** La somme des $n$ premiers nombres impairs vaut $n^2$.

  > **3. Démarche.** On compte les termes, puis on applique la question 2.

  **Étape 1 : nombre de termes.** De $1$ à $100$, il y a autant de nombres impairs que de nombres pairs : $50$ de chaque. La somme a donc $50$ termes.

  **Étape 2 : calcul.** $50^2 = 2\,500$.

  **Conclusion.** $1 + 3 + 5 + \cdots + 99 = 2\,500$.

  > **4. Démarche.** La somme ne commence pas à $1$. On calcule la somme complète jusqu’à $199$, puis on retire le début.

  **Étape 1 : la somme complète.** De $1$ à $199$, il y a $100$ nombres impairs, donc leur somme vaut $100^2 = 10\,000$.

  **Étape 2 : on retire le début.** Le début, de $1$ à $99$, vaut $2\,500$.

  $$
  10\,000 - 2\,500 = 7\,500
  $$

  **Conclusion.** $101 + 103 + 105 + \cdots + 199 = 7\,500$.

  **À retenir.** Un dessin peut être une vraie démonstration, à condition d’expliquer ce que l’on ajoute à chaque étape. Et une somme qui ne commence pas au début se calcule comme une différence de deux sommes.
---
