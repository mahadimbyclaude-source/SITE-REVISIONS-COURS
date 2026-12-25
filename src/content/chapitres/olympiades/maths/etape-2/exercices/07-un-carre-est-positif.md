---
titre: Un carré est toujours positif
type: olympiade
theme: Algèbre
difficulte: Moyen
duree_estimee: 20
ordre: 7
enonce: |
  Dans tout l’exercice, $a$ et $b$ sont des nombres strictement positifs.

  1. Montrer que $a^2 + b^2 \geq 2ab$. Quand a-t-on l’égalité ?
  2. En déduire que $\dfrac{a}{b} + \dfrac{b}{a} \geq 2$.
  3. Montrer que $(a + b)\left(\dfrac{1}{a} + \dfrac{1}{b}\right) \geq 4$.
  4. Un rectangle a une aire de $36$. Montrer que son périmètre est supérieur ou égal à $24$. Quel est le rectangle de périmètre minimal ?
indices:
  - |
    Piste générale : pour montrer qu’une expression est plus grande qu’une autre, étudie leur différence. Ici, la différence est un carré.
  - |
    Plus précis : pour la question 2, divise l’inégalité de la question 1 par $ab$. Pour la question 3, développe et retrouve $\dfrac{a}{b} + \dfrac{b}{a}$. Pour la question 4, compare $(a + b)^2$ et $4ab$.
correction: |
  > **1. Démarche.** On calcule la différence des deux membres et on montre qu’elle est positive.

  $$
  \begin{aligned}
  a^2 + b^2 - 2ab &= (a - b)^2 \\
  &\geq 0
  \end{aligned}
  $$

  **Conclusion.** $a^2 + b^2 \geq 2ab$. Il y a égalité quand $(a - b)^2 = 0$, c’est-à-dire quand $a = b$.

  > **2. Démarche.** On divise l’inégalité précédente par $ab$, qui est strictement positif : le sens ne change pas.

  $$
  \begin{aligned}
  & \frac{a^2 + b^2}{ab} \geq 2 \\
  \iff\ & \frac{a^2}{ab} + \frac{b^2}{ab} \geq 2 \\
  \iff\ & \frac{a}{b} + \frac{b}{a} \geq 2
  \end{aligned}
  $$

  **Conclusion.** Pour tous $a$ et $b$ strictement positifs, $\dfrac{a}{b} + \dfrac{b}{a} \geq 2$.

  > **3. Démarche.** On développe le produit pour faire apparaître l’expression de la question 2.

  $$
  \begin{aligned}
  (a + b)\left(\frac{1}{a} + \frac{1}{b}\right) &= 1 + \frac{a}{b} + \frac{b}{a} + 1 \\
  &= 2 + \left(\frac{a}{b} + \frac{b}{a}\right) \\
  &\geq 2 + 2
  \end{aligned}
  $$

  **Conclusion.** $(a + b)\left(\dfrac{1}{a} + \dfrac{1}{b}\right) \geq 4$.

  > **4. Démarche.** On note $a$ et $b$ les côtés : on connaît $ab = 36$, et on veut minorer $2(a + b)$. On cherche un lien entre $a + b$ et $ab$.

  **Étape 1 : le lien.** On développe et on utilise la question 1 :

  $$
  \begin{aligned}
  (a + b)^2 &= a^2 + b^2 + 2ab \\
  &\geq 2ab + 2ab \\
  &= 4ab
  \end{aligned}
  $$

  **Étape 2 : l’application.** Ici, $4ab = 4 \times 36 = 144$, donc $(a + b)^2 \geq 144$. Comme $a + b > 0$, on obtient $a + b \geq 12$.

  **Étape 3 : le périmètre.** $2(a + b) \geq 24$. Il y a égalité quand $a = b$, donc $a^2 = 36$ et $a = b = 6$.

  **Conclusion.** Le périmètre est au moins $24$, et le rectangle de périmètre minimal est le **carré** de côté $6$.

  **À retenir.** Presque toutes les inégalités d’olympiades viennent de $(a - b)^2 \geq 0$. Pense aussi à chercher le cas d’égalité : il donne souvent la meilleure figure.
---
