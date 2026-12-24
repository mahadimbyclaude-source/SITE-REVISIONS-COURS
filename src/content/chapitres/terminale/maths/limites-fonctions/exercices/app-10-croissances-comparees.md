---
titre: Utiliser les croissances comparées
type: application
notion: Exponentielle et croissances comparées
difficulte: Moyen
ordre: 10

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = x\,\mathrm{e}^{-x} + 1$, en $+\infty$.
  2. $g(x) = \mathrm{e}^x - x^3$, en $+\infty$.
  3. $h(x) = (x^2 + x)\,\mathrm{e}^x$, en $-\infty$.
  4. $k(x) = \dfrac{\mathrm{e}^{2x}}{x}$, en $+\infty$.

indices:
  - |
    Chaque fonction contient une forme indéterminée qui mélange une exponentielle et une puissance de $x$ : utilise les croissances comparées, après avoir factorisé ou développé si besoin.
  - |
    Pour $g$, factorise par $x^3$ : $g(x) = x^3\left(\dfrac{\mathrm{e}^x}{x^3} - 1\right)$. Pour $k$, pose $X = 2x$ : $\dfrac{\mathrm{e}^{2x}}{x} = 2 \times \dfrac{\mathrm{e}^X}{X}$.

correction: |
  > **1. Démarche.** $x$ tend vers $+\infty$ et $\mathrm{e}^{-x}$ vers $0$ : forme « $0 \times \infty$ ». C’est une limite de croissances comparées.

  **Étape 1 : croissances comparées.** $x\,\mathrm{e}^{-x} = \dfrac{x}{\mathrm{e}^x}$, et $\lim\limits_{x \to +\infty} \dfrac{x}{\mathrm{e}^x} = 0$.

  **Conclusion.** Par somme, $\lim\limits_{x \to +\infty} f(x) = 0 + 1 = 1$. La droite d’équation $y = 1$ est asymptote horizontale en $+\infty$.

  > **2. Démarche.** Forme « $\infty - \infty$ ». L’exponentielle l’emporte sur les puissances : on factorise de façon à faire apparaître $\dfrac{\mathrm{e}^x}{x^3}$.

  **Étape 1 : factorisation.** Pour $x > 0$ :

  $$
  g(x) = x^3\left(\frac{\mathrm{e}^x}{x^3} - 1\right).
  $$

  **Étape 2 : limites.** Par croissances comparées, $\dfrac{\mathrm{e}^x}{x^3}$ tend vers $+\infty$, donc la parenthèse aussi. De plus, $x^3$ tend vers $+\infty$.

  **Conclusion.** Par produit, $\lim\limits_{x \to +\infty} g(x) = +\infty$.

  > **3. Démarche.** En $-\infty$, $x^2 + x$ tend vers $+\infty$ et $\mathrm{e}^x$ vers $0$ : forme « $0 \times \infty$ ». On développe pour retrouver deux limites du cours.

  **Étape 1 : développement.** $h(x) = x^2\,\mathrm{e}^x + x\,\mathrm{e}^x$.

  **Étape 2 : croissances comparées.** En $-\infty$, $x^2\,\mathrm{e}^x$ tend vers $0$ et $x\,\mathrm{e}^x$ tend vers $0$.

  **Conclusion.** Par somme, $\lim\limits_{x \to -\infty} h(x) = 0$. La droite d’équation $y = 0$ est asymptote horizontale en $-\infty$.

  > **4. Démarche.** La limite du cours est $\dfrac{\mathrm{e}^X}{X}$, avec le **même** nombre en exposant et au dénominateur. On fait donc apparaître $2x$ en bas.

  **Étape 1 : transformation.** Pour $x > 0$, on multiplie le numérateur et le dénominateur par $2$ :

  $$
  k(x) = \frac{2\,\mathrm{e}^{2x}}{2x} = 2 \times \frac{\mathrm{e}^{2x}}{2x}.
  $$

  **Étape 2 : changement de variable.** On pose $X = 2x$. Quand $x$ tend vers $+\infty$, $X$ aussi, et $\dfrac{\mathrm{e}^X}{X}$ tend vers $+\infty$ par croissances comparées.

  **Conclusion.** Par produit avec $2 > 0$, $\lim\limits_{x \to +\infty} k(x) = +\infty$.

  **À retenir.** « Devant une puissance de $x$, l’exponentielle l’emporte. » Pour utiliser les croissances comparées, on transforme toujours l’expression jusqu’à reconnaître **exactement** une limite du cours.
---
