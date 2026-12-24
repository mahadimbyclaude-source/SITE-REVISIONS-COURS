---
titre: Une fonction avec une racine carrée et son asymptote
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - limites-fonctions
ordre: 3

enonce: |
  Soit $f$ la fonction définie par $f(x) = \sqrt{x^2 + x} - x$.

  1. Justifier que $f$ est définie sur $\interof{-\infty}{-1} \cup \interfo{0}{+\infty}$.
  2. Déterminer la limite de $f$ en $-\infty$.
  3. Déterminer la limite de $f$ en $+\infty$. Interpréter graphiquement.
  4. Montrer que, pour tout $x \geq 0$, $f(x) < \dfrac{1}{2}$. Que peut-on en déduire pour la courbe de $f$ ?
  5. Soit $g$ la fonction définie sur le même ensemble par $g(x) = \mathrm{e}^{f(x)}$. Déterminer les limites de $g$ en $-\infty$ et en $+\infty$.

indices:
  - |
    Question 1 : étudie le signe de $x^2 + x = x(x + 1)$. Question 2 : en $-\infty$, $-x$ tend vers $+\infty$ ; y a-t-il une indétermination ?
  - |
    Question 3 : quantité conjuguée, puis $\sqrt{x^2 + x} = x\sqrt{1 + \frac{1}{x}}$ pour $x > 0$. Tu dois trouver $\dfrac{1}{2}$.
  - |
    Question 4 : avec l’écriture de la question 3, $f(x) < \dfrac{1}{2}$ équivaut à $x < \sqrt{x^2 + x}$. Les deux membres sont positifs : compare leurs carrés.

correction: |
  > **1. Démarche.** Une racine carrée existe si et seulement si ce qu’elle contient est positif ou nul. On étudie donc le signe de $x^2 + x$.

  **Étape 1 : factorisation.** $x^2 + x = x(x + 1)$. Les racines sont $-1$ et $0$.

  **Étape 2 : signe.** Le coefficient de $x^2$ est $1 > 0$ : le trinôme est positif à l’extérieur des racines.

  **Conclusion.** $f$ est définie sur $\interof{-\infty}{-1} \cup \interfo{0}{+\infty}$.

  > **2. Démarche.** On cherche la limite de $\sqrt{x^2 + x}$ par composition, puis celle de $-x$.

  **Étape 1 : sous la racine.** $x^2 + x = x^2\left(1 + \dfrac{1}{x}\right)$ tend vers $+\infty$ en $-\infty$. Par composition, $\sqrt{x^2 + x}$ tend vers $+\infty$.

  **Étape 2 : l’autre terme.** $-x$ tend vers $+\infty$.

  **Conclusion.** Par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$ (pas d’indétermination).

  > **3. Démarche.** Forme « $\infty - \infty$ » avec une racine : quantité conjuguée, puis factorisation par $x$.

  **Étape 1 : quantité conjuguée.** Pour $x > 0$ :

  $$
  \begin{aligned}
  f(x) &= \frac{\left(\sqrt{x^2 + x} - x\right)\left(\sqrt{x^2 + x} + x\right)}{\sqrt{x^2 + x} + x} \\
  &= \frac{(x^2 + x) - x^2}{\sqrt{x^2 + x} + x} \\
  &= \frac{x}{\sqrt{x^2 + x} + x}.
  \end{aligned}
  $$

  **Étape 2 : factorisation par $x$.** Comme $x > 0$, $\sqrt{x^2 + x} = x\sqrt{1 + \dfrac{1}{x}}$ :

  $$
  \begin{aligned}
  f(x) &= \frac{x}{x\left(\sqrt{1 + \frac{1}{x}} + 1\right)} \\
  &= \frac{1}{\sqrt{1 + \frac{1}{x}} + 1}.
  \end{aligned}
  $$

  **Étape 3 : limite.** $1 + \dfrac{1}{x}$ tend vers $1$, donc la racine tend vers $1$ par composition.

  **Conclusion.** $\lim\limits_{x \to +\infty} f(x) = \dfrac{1}{2}$ : la droite d’équation $y = \dfrac{1}{2}$ est asymptote horizontale à la courbe en $+\infty$.

  > **4. Démarche.** On traite $x = 0$ à part. Pour $x > 0$, on transforme l’inégalité en une inégalité équivalente plus simple, jusqu’à une évidence.

  **Étape 1 : cas $x = 0$.** $f(0) = 0 < \dfrac{1}{2}$.

  **Étape 2 : cas $x > 0$.** On utilise $f(x) = \dfrac{x}{\sqrt{x^2 + x} + x}$, avec un dénominateur strictement positif :

  $$
  \begin{aligned}
  f(x) < \frac{1}{2} &\iff 2x < \sqrt{x^2 + x} + x \\
  &\iff x < \sqrt{x^2 + x} \\
  &\iff x^2 < x^2 + x \\
  &\iff 0 < x.
  \end{aligned}
  $$

  Pour passer à la troisième ligne, on a élevé au carré deux nombres positifs, ce qui conserve l’ordre. La dernière inégalité est vraie.

  **Conclusion.** Pour tout $x \geq 0$, $f(x) < \dfrac{1}{2}$ : sur $\interfo{0}{+\infty}$, la courbe est en dessous de son asymptote.

  > **5. Démarche.** $g$ est la composée de $f$ et de l’exponentielle. On pose $X = f(x)$ et on réutilise les limites déjà trouvées.

  - **En $-\infty$ :** $X$ tend vers $+\infty$ (question 2) et $\mathrm{e}^X$ tend vers $+\infty$. Donc $\lim\limits_{x \to -\infty} g(x) = +\infty$.
  - **En $+\infty$ :** $X$ tend vers $\dfrac{1}{2}$ (question 3) et $\mathrm{e}^X$ tend vers $\mathrm{e}^{\frac{1}{2}} = \sqrt{\mathrm{e}}$. Donc $\lim\limits_{x \to +\infty} g(x) = \sqrt{\mathrm{e}}$.

  **À retenir.** La quantité conjuguée est utile deux fois : pour calculer la limite, puis pour comparer la fonction à sa limite. Attention, $\sqrt{x^2} = x$ n’est vrai que pour $x \geq 0$.
---
