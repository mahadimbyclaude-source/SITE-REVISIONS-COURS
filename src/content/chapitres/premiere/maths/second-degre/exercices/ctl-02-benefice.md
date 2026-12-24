---
titre: Optimiser le bénéfice d’un artisan
type: controle
difficulte: Moyen
duree_estimee: 30
chapitres_mobilises:
  - second-degre
  - Fonctions (Seconde)
ordre: 2
enonce: |
  Un artisan fabrique et vend entre $0$ et $60$ objets par semaine. Le coût de fabrication de $x$ objets, en euros, est

  $$
  C(x) = x^2 + 10x + 500, \qquad x \in \interff{0}{60}.
  $$

  Chaque objet est vendu $70$ euros et toute la production est vendue.

  1. Exprimer la recette $R(x)$, puis montrer que le bénéfice vaut $B(x) = -x^2 + 60x - 500$.
  2. Écrire $B(x)$ sous forme canonique.
  3. Combien d’objets l’artisan doit-il vendre pour que son bénéfice soit maximal ? Quel est ce bénéfice maximal ?
  4. Pour quelles quantités l’artisan ne travaille-t-il pas à perte ?
  5. L’artisan veut gagner au moins $300$ euros par semaine. Combien d’objets doit-il vendre ?
indices:
  - |
    Le bénéfice est la différence entre la recette et le coût. Pour les questions 3 à 5, la forme canonique et le signe d’un trinôme sont les outils clés.
  - |
    $R(x) = 70x$. Forme canonique : $\alpha = -\dfrac{b}{2a} = 30$. Question 4 : résoudre $B(x) \geq 0$ sur $\interff{0}{60}$. Question 5 : $B(x) \geq 300$ revient à $-x^2 + 60x - 800 \geq 0$.
correction: |
  > **1. Démarche.** La recette est le prix d’un objet multiplié par le nombre d’objets vendus, et le bénéfice est la recette moins le coût.

  Chaque objet est vendu $70$ euros, donc $R(x) = 70x$. Alors, en faisant attention au signe « $-$ » devant la parenthèse :

  $$
  \begin{aligned}
  B(x) &= R(x) - C(x) \\
  &= 70x - (x^2 + 10x + 500) \\
  &= 70x - x^2 - 10x - 500 \\
  &= -x^2 + 60x - 500.
  \end{aligned}
  $$

  > **2. Démarche.** On calcule $\alpha = -\dfrac{b}{2a}$ et $\beta = B(\alpha)$, avec $a = -1$, $b = 60$ et $c = -500$.

  $$
  \alpha = -\frac{60}{2 \times (-1)} = 30,
  $$

  $$
  \begin{aligned}
  \beta &= B(30) \\
  &= -30^2 + 60 \times 30 - 500 \\
  &= -900 + 1\,800 - 500 \\
  &= 400.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $x \in \interff{0}{60}$, $B(x) = -(x - 30)^2 + 400$.

  > **3. Démarche.** La forme canonique donne directement le maximum : on enlève à $400$ un nombre positif ou nul, donc le résultat est le plus grand possible quand ce nombre est nul.

  Pour tout $x$, $(x - 30)^2 \geq 0$, donc $-(x - 30)^2 \leq 0$ et $B(x) \leq 400$. L’égalité $B(x) = 400$ a lieu quand $x - 30 = 0$, c’est-à-dire pour $x = 30$, qui est bien dans l’intervalle $\interff{0}{60}$.

  **Conclusion.** L’artisan doit vendre **30 objets** par semaine. Son bénéfice maximal est alors de **400 euros**.

  > **4. Démarche.** « Ne pas travailler à perte » signifie que le bénéfice est positif ou nul. On résout donc l’inéquation $B(x) \geq 0$ avec un tableau de signes.

  **Étape 1 : racines de $B$.** On résout $-x^2 + 60x - 500 = 0$ :

  $$
  \begin{aligned}
  \Delta &= 60^2 - 4 \times (-1) \times (-500) \\
  &= 3\,600 - 2\,000 \\
  &= 1\,600 > 0
  \end{aligned}
  $$

  et $\sqrt{\Delta} = 40$. Donc

  $$
  \begin{aligned}
  x_1 &= \frac{-60 - 40}{2 \times (-1)} = \frac{-100}{-2} = 50 \\
  x_2 &= \frac{-60 + 40}{2 \times (-1)} = \frac{-20}{-2} = 10
  \end{aligned}
  $$

  **Étape 2 : signe.** Comme $a = -1 < 0$, $B(x)$ est positif entre les racines et négatif à l’extérieur :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & 0 & & 10 & & 50 & & 60 \\
  \hline
  B(x) & & - & 0 & + & 0 & - & \\
  \hline
  \end{array}
  $$

  **Conclusion.** L’artisan ne travaille pas à perte s’il vend entre $10$ et $50$ objets par semaine (bornes comprises).

  > **5. Démarche.** « Gagner au moins $300$ euros » se traduit par $B(x) \geq 300$. On ramène tout dans le membre de gauche pour étudier le signe d’un trinôme.

  **Étape 1 : mise en équation.**

  $$
  \begin{aligned}
  & B(x) \geq 300 \\
  \iff\ & -x^2 + 60x - 500 - 300 \geq 0 \\
  \iff\ & -x^2 + 60x - 800 \geq 0.
  \end{aligned}
  $$

  **Étape 2 : racines.** $\Delta = 60^2 - 4 \times (-1) \times (-800) = 3\,600 - 3\,200 = 400 > 0$ et $\sqrt{\Delta} = 20$. Donc

  $$
  \begin{aligned}
  x_1 &= \frac{-60 - 20}{-2} = 40 \\
  x_2 &= \frac{-60 + 20}{-2} = 20
  \end{aligned}
  $$

  **Étape 3 : signe.** Comme $a = -1 < 0$, ce trinôme est positif ou nul entre ses racines, donc pour $20 \leq x \leq 40$.

  **Conclusion.** L’artisan doit vendre entre $20$ et $40$ objets par semaine.

  *Autre méthode, avec la forme canonique :*

  $$
  \begin{aligned}
  & -(x - 30)^2 + 400 \geq 300 \\
  \iff\ & (x - 30)^2 \leq 100 \\
  \iff\ & -10 \leq x - 30 \leq 10 \\
  \iff\ & 20 \leq x \leq 40.
  \end{aligned}
  $$

  **À retenir.** Chaque forme d’un trinôme a son utilité : la forme canonique donne l’extremum, la forme factorisée (ou les racines) donne le signe. Dans un problème concret, on conclut toujours par une phrase avec les unités.
---
