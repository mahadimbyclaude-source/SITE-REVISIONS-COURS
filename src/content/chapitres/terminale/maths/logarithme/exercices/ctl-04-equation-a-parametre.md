---
titre: Nombre de solutions d’une équation à paramètre
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - logarithme
  - continuite
ordre: 4

enonce: |
  Soit $k$ un réel strictement positif. On cherche le nombre de solutions de l’équation $(E_k) : \ln x = kx$ sur $\interoo{0}{+\infty}$. On considère la fonction $f_k$ définie sur $\interoo{0}{+\infty}$ par $f_k(x) = \ln x - kx$.

  1. Déterminer les limites de $f_k$ en $0$ et en $+\infty$.
  2. Calculer $f_k'(x)$ et dresser le tableau de variations de $f_k$. Montrer que son maximum vaut $M_k = -\ln k - 1$.
  3. Étudier le signe de $M_k$ selon les valeurs de $k$.
  4. En déduire, selon les valeurs de $k$, le nombre de solutions de l’équation $(E_k)$.
  5. Interpréter graphiquement le cas $k = \dfrac{1}{\mathrm{e}}$ à l’aide de la courbe de $\ln$ et de la droite d’équation $y = \dfrac{x}{\mathrm{e}}$.
  6. Applications.
     1. Montrer que, pour $x > 0$, l’équation $\mathrm{e}^x = x^2$ équivaut à $\ln x = \dfrac{x}{2}$. En déduire qu’elle n’a pas de solution sur $\interoo{0}{+\infty}$.
     2. Montrer que l’équation $\mathrm{e}^x = x^4$ a exactement deux solutions $\alpha < \beta$ sur $\interoo{0}{+\infty}$, que $\alpha \in \interoo{1}{4}$, et donner un encadrement de $\alpha$ d’amplitude $10^{-2}$.

indices:
  - |
    En $+\infty$, c’est une forme « $\infty - \infty$ » : factorise par $x$ et utilise $\dfrac{\ln x}{x} \to 0$. La dérivée $f_k'(x) = \dfrac{1}{x} - k = \dfrac{1 - kx}{x}$ s’annule en $\dfrac{1}{k}$.
  - |
    $M_k > 0 \iff \ln k < -1 \iff k < \mathrm{e}^{-1}$. Ensuite, applique le corollaire du théorème des valeurs intermédiaires sur $\interof{0}{\frac{1}{k}}$ et sur $\interfo{\frac{1}{k}}{+\infty}$.
  - |
    Question 6 : pour $x > 0$, $\mathrm{e}^x = x^n \iff x = n\ln x \iff \ln x = \dfrac{x}{n}$. Pour $n = 4$, on est dans le cas $k = \dfrac{1}{4}$ ; balaye ensuite l’intervalle à la calculatrice.

correction: |
  > **1. Démarche.** En $0$ il n’y a pas de forme indéterminée. En $+\infty$, on a « $\infty - \infty$ » : on factorise par $x$, qui l’emporte sur $\ln x$.

  **En $0$.** $\ln x$ tend vers $-\infty$ et $kx$ tend vers $0$. Par somme, $\lim\limits_{x \to 0^+} f_k(x) = -\infty$.

  **En $+\infty$.** On factorise par $x$ :

  $$
  f_k(x) = x\left(\frac{\ln x}{x} - k\right).
  $$

  $\dfrac{\ln x}{x}$ tend vers $0$ (croissances comparées), donc la parenthèse tend vers $-k < 0$. Et $x$ tend vers $+\infty$. Par produit, $\lim\limits_{x \to +\infty} f_k(x) = -\infty$.

  **Conclusion.** $f_k$ tend vers $-\infty$ en $0$ et en $+\infty$.

  > **2. Démarche.** On dérive, on réduit au même dénominateur, et on étudie le signe du numérateur $1 - kx$ (le dénominateur $x$ est positif).

  **Étape 1 : dérivée.**

  $$
  f_k'(x) = \frac{1}{x} - k = \frac{1 - kx}{x}.
  $$

  **Étape 2 : signe.** $x > 0$, donc $f_k'(x)$ a le signe de $1 - kx$. Comme $k > 0$ :

  $$
  \begin{aligned}
  1 - kx > 0 &\iff kx < 1 \\
  &\iff x < \frac{1}{k}.
  \end{aligned}
  $$

  **Étape 3 : maximum.**

  $$
  \begin{aligned}
  M_k = f_k\left(\frac{1}{k}\right) &= \ln\left(\frac{1}{k}\right) - k \times \frac{1}{k} \\
  &= -\ln k - 1.
  \end{aligned}
  $$

  **Conclusion.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \frac{1}{k} & & +\infty \\
  \hline
  f_k'(x) & \| & + & 0 & - & \\
  \hline
   & \| & & M_k & & \\
  f_k & \| & \nearrow & & \searrow & \\
   & \|\;-\infty & & & & -\infty \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On résout une inéquation avec $\ln$, en utilisant que $\ln$ est strictement croissante.

  $$
  \begin{aligned}
  M_k > 0 &\iff -\ln k - 1 > 0 \\
  &\iff \ln k < -1 \\
  &\iff k < \mathrm{e}^{-1}.
  \end{aligned}
  $$

  De même, $M_k = 0 \iff k = \mathrm{e}^{-1}$.

  **Conclusion.** $M_k$ est positif si $k < \dfrac{1}{\mathrm{e}}$, nul si $k = \dfrac{1}{\mathrm{e}}$ et négatif si $k > \dfrac{1}{\mathrm{e}}$.

  > **4. Démarche.** Résoudre $(E_k)$, c’est résoudre $f_k(x) = 0$. On applique le corollaire du théorème des valeurs intermédiaires sur chacun des deux intervalles de monotonie, selon le signe du maximum.

  **Cas $k < \dfrac{1}{\mathrm{e}}$ :** $M_k > 0$.

  - Sur $\interof{0}{\frac{1}{k}}$, $f_k$ est continue et strictement croissante, de $-\infty$ à $M_k > 0$ : l’équation $f_k(x) = 0$ a une unique solution.
  - Sur $\interfo{\frac{1}{k}}{+\infty}$, $f_k$ est continue et strictement décroissante, de $M_k > 0$ à $-\infty$ : l’équation a une unique solution.

  **Cas $k = \dfrac{1}{\mathrm{e}}$ :** $M_k = 0$. Le maximum est atteint seulement en $\dfrac{1}{k} = \mathrm{e}$, et $f_k(x) < 0$ pour tout $x \neq \mathrm{e}$.

  **Cas $k > \dfrac{1}{\mathrm{e}}$ :** $M_k < 0$, donc $f_k(x) < 0$ pour tout $x > 0$.

  **Conclusion.**

  | Valeur de $k$ | Nombre de solutions de $(E_k)$ |
  | --- | --- |
  | $0 < k < \dfrac{1}{\mathrm{e}}$ | $2$ |
  | $k = \dfrac{1}{\mathrm{e}}$ | $1$ (c’est $x = \mathrm{e}$) |
  | $k > \dfrac{1}{\mathrm{e}}$ | $0$ |

  > **5. Démarche.** Résoudre $\ln x = kx$, c’est chercher les points d’intersection de la courbe de $\ln$ avec la droite d’équation $y = kx$, qui passe par l’origine.

  **Étape 1 : un seul point commun.** Pour $k = \dfrac{1}{\mathrm{e}}$, la courbe de $\ln$ et la droite ont un seul point commun, d’abscisse $\mathrm{e}$ et d’ordonnée $\ln \mathrm{e} = 1$. Ailleurs, la courbe est en dessous de la droite.

  **Étape 2 : tangente à la courbe de $\ln$ en $\mathrm{e}$.** $\ln'(\mathrm{e}) = \dfrac{1}{\mathrm{e}}$, donc :

  $$
  \begin{aligned}
  y &= \frac{1}{\mathrm{e}}(x - \mathrm{e}) + 1 \\
  &= \frac{x}{\mathrm{e}} - 1 + 1 \\
  &= \frac{x}{\mathrm{e}}.
  \end{aligned}
  $$

  **Conclusion.** La droite d’équation $y = \dfrac{x}{\mathrm{e}}$ est la tangente à la courbe de $\ln$ au point $(\mathrm{e}\,;\,1)$. Une droite plus « pentue » passant par l’origine ne coupe pas la courbe ; une droite moins pentue (de pente positive) la coupe deux fois.

  > **6.a. Démarche.** On transforme l’équation avec $\ln$ (les deux membres sont strictement positifs) pour se ramener à une équation $(E_k)$, puis on applique la question 4.

  **Étape 1 : transformation.** Pour $x > 0$, les deux membres sont strictement positifs, donc on peut appliquer $\ln$ :

  $$
  \begin{aligned}
  \mathrm{e}^x = x^2 &\iff x = \ln\left(x^2\right) \\
  &\iff x = 2\ln x \\
  &\iff \ln x = \frac{x}{2}.
  \end{aligned}
  $$

  **Étape 2 : comparaison.** C’est l’équation $(E_k)$ avec $k = \dfrac{1}{2}$. Or $\dfrac{1}{\mathrm{e}} \approx 0{,}368 < \dfrac{1}{2}$.

  **Conclusion.** D’après la question 4, l’équation $\mathrm{e}^x = x^2$ n’a pas de solution sur $\interoo{0}{+\infty}$.

  > **6.b. Démarche.** Même transformation, avec $k = \dfrac{1}{4}$. Pour localiser $\alpha$, on regarde le signe de $f_{\frac{1}{4}}$ aux bornes de $\interoo{1}{4}$ ; pour l’encadrer, on balaye à la calculatrice avec un pas de $0{,}01$.

  **Étape 1 : transformation.** De la même façon, $\mathrm{e}^x = x^4 \iff x = 4\ln x \iff \ln x = \dfrac{x}{4}$. C’est $(E_k)$ avec $k = \dfrac{1}{4}$.

  **Étape 2 : nombre de solutions.** $\dfrac{1}{4} < \dfrac{1}{\mathrm{e}}$, donc il y a exactement deux solutions, de part et d’autre de $\dfrac{1}{k} = 4$ : $\alpha < 4 < \beta$.

  **Étape 3 : localisation de $\alpha$.** On note $f = f_{\frac{1}{4}}$ :

  $$
  \begin{aligned}
  f(1) &= \ln 1 - \frac{1}{4} = -\frac{1}{4} < 0 \\
  f(4) &= \ln 4 - 1 \approx 0{,}39 > 0
  \end{aligned}
  $$

  $f$ est strictement croissante sur $\interof{0}{4}$, donc $\alpha \in \interoo{1}{4}$.

  **Étape 4 : balayage.** À la calculatrice, $f(1{,}42) \approx -0{,}004 < 0$ et $f(1{,}43) \approx 0{,}0002 > 0$.

  **Conclusion.** L’équation $\mathrm{e}^x = x^4$ a exactement deux solutions sur $\interoo{0}{+\infty}$, et $1{,}42 < \alpha < 1{,}43$.

  **À retenir.** Pour discuter le nombre de solutions de $f(x) = 0$ selon un paramètre, on étudie la fonction, on calcule son extremum en fonction du paramètre, puis on discute selon le signe de cet extremum. Passer au logarithme transforme une équation avec des puissances, comme $\mathrm{e}^x = x^4$, en une équation plus simple.
---
