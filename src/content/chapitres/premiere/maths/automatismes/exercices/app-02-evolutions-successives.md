---
titre: Évolutions successives et taux moyen
type: application
notion: Pourcentages
difficulte: Facile
ordre: 2

enonce: |
  1. Un prix augmente de $10\ \%$ chaque année pendant $3$ ans. Quelle est la hausse globale ?
  2. Une quantité augmente de $21\ \%$ en deux ans, avec le même taux chaque année. Quel est ce taux annuel ?

indices:
  - |
    Piste générale : trois hausses de $10\ \%$ donnent un coefficient $1{,}1^3$.
  - |
    Plus précis : pour la question 2, cherche un nombre $c$ tel que $c^2 = 1{,}21$. Pense à $1{,}1^2$.

correction: |
  > **1. Démarche.** On répète trois fois la même évolution : on multiplie donc trois fois par le même coefficient multiplicateur.

  Une hausse de $10\ \%$ a pour coefficient $1 + \dfrac{10}{100} = 1{,}1$. Pour trois ans, le coefficient global est

  $$
  \begin{aligned}
  1{,}1 \times 1{,}1 \times 1{,}1 &= 1{,}1^3 \\
  &= 1{,}21 \times 1{,}1 \\
  &= 1{,}331.
  \end{aligned}
  $$

  On revient au pourcentage : $1{,}331 = 1 + 0{,}331 = 1 + \dfrac{33{,}1}{100}$.

  **Conclusion.** La hausse globale est de $33{,}1\ \%$, et non de $30\ \%$ : chaque année, la hausse porte sur un prix déjà augmenté.

  > **2. Démarche.** On connaît l’évolution globale et on cherche l’évolution annuelle. On note $c$ le coefficient multiplicateur annuel, inconnu, et on écrit que deux évolutions identiques donnent le coefficient global.

  **Étape 1 : mise en équation.** Une hausse globale de $21\ \%$ a pour coefficient $1{,}21$. Deux évolutions de coefficient $c$ ont pour coefficient global $c \times c = c^2$. Donc

  $$
  c^2 = 1{,}21.
  $$

  **Étape 2 : résolution.** Un coefficient multiplicateur est positif, donc $c = \sqrt{1{,}21}$. Comme $11^2 = 121$, on a $1{,}1^2 = 1{,}21$, donc $c = 1{,}1$.

  **Étape 3 : retour au pourcentage.** $1{,}1 = 1 + \dfrac{10}{100}$.

  **Conclusion.** Le taux annuel est de $10\ \%$.

  **À retenir.** Le taux moyen n’est pas la moyenne des pourcentages : ici, $21 \div 2 = 10{,}5$, ce qui est faux. On passe par le coefficient multiplicateur global, puis par une racine carrée s’il y a deux évolutions.
---
