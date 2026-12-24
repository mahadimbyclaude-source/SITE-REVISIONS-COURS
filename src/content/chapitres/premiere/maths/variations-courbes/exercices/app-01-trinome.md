---
titre: Dérivée et variations d’un trinôme
type: application
notion: Variations par la dérivée
difficulte: Facile
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = -2x^2 + 8x - 3$.

  1. Calculer $f'(x)$.
  2. Étudier le signe de $f'(x)$.
  3. Dresser le tableau de variations de $f$.
  4. Quel est le maximum de $f$ ?

indices:
  - |
    Piste générale : $f'(x)$ est une fonction affine, son signe change en sa racine.
  - |
    Plus précis : $f'(x) = -4x + 8$ s’annule en $x = 2$. Le coefficient directeur $-4$ est négatif.

correction: |
  > **1. Démarche.** $f$ est une fonction polynôme : on dérive terme à terme, avec $(x^2)' = 2x$.

  $f$ est dérivable sur $\R$ et, pour tout réel $x$ :

  $$
  f'(x) = -2 \times 2x + 8 - 0 = -4x + 8.
  $$

  > **2. Démarche.** $f'(x)$ est une expression affine : on cherche pour quelles valeurs de $x$ elle est positive.

  $$
  \begin{aligned}
  -4x + 8 > 0 &\iff -4x > -8 \\
  &\iff x < 2.
  \end{aligned}
  $$

  On divise par $-4$, nombre négatif : le sens de l’inégalité change.

  **Conclusion.** $f'(x)$ est positif sur $\interoo{-\infty}{2}$, nul en $2$ et négatif sur $\interoo{2}{+\infty}$.

  > **3. Démarche.** Quand $f'$ est positive, $f$ est croissante ; quand $f'$ est négative, $f$ est décroissante. On complète avec la valeur de $f$ en $2$.

  **Étape 1 : valeur en $2$.** $f(2) = -2 \times 2^2 + 8 \times 2 - 3 = -8 + 16 - 3 = 5$.

  **Étape 2 : tableau.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 2 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & \\
  \hline
   & & & 5 & & \\
  f & & \nearrow & & \searrow & \\
   & & & & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est croissante sur $\interof{-\infty}{2}$ et décroissante sur $\interfo{2}{+\infty}$.

  > **4. Démarche.** On lit le maximum dans le tableau.

  **Conclusion.** Le maximum de $f$ est $5$, atteint en $x = 2$.

  *Vérification avec le chapitre sur le second degré :* $\alpha = -\dfrac{b}{2a} = -\dfrac{8}{-4} = 2$. On retrouve l’abscisse du sommet.

  **À retenir.** L’ordre des étapes est toujours le même : dérivée, signe de la dérivée, tableau de variations. La valeur $5$ se calcule avec $f$, et non avec $f'$ : $f'(2)$ vaut $0$.
---
