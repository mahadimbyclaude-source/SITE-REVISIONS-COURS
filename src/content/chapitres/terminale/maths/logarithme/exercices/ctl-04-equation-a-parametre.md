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

  En $0$ : $\ln x \to -\infty$ et $kx \to 0$, donc $\lim\limits_{x \to 0^+} f_k(x) = -\infty$.

  En $+\infty$ : pour $x > 0$, $f_k(x) = x\left(\dfrac{\ln x}{x} - k\right)$. La parenthèse tend vers $-k < 0$ par croissances comparées, donc par produit $\lim\limits_{x \to +\infty} f_k(x) = -\infty$.

  > **2. Démarche.** On dérive, on réduit au même dénominateur, et on étudie le signe du numérateur $1 - kx$ (le dénominateur $x$ est positif).

  $$
  f_k'(x) = \frac{1}{x} - k = \frac{1 - kx}{x}.
  $$

  Comme $x > 0$ et $k > 0$, $f_k'(x) > 0 \iff x < \dfrac{1}{k}$. La fonction $f_k$ est strictement croissante sur $\interof{0}{\frac{1}{k}}$ et strictement décroissante sur $\interfo{\frac{1}{k}}{+\infty}$. Son maximum est :

  $$
  M_k = f_k\left(\frac{1}{k}\right) = \ln\left(\frac{1}{k}\right) - k \times \frac{1}{k} = -\ln k - 1.
  $$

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

  $M_k > 0 \iff \ln k < -1 \iff k < \mathrm{e}^{-1}$. De même, $M_k = 0 \iff k = \mathrm{e}^{-1}$ et $M_k < 0 \iff k > \mathrm{e}^{-1}$.

  > **4. Démarche.** Résoudre $(E_k)$, c’est résoudre $f_k(x) = 0$. On applique le corollaire du théorème des valeurs intermédiaires sur chacun des deux intervalles de monotonie, selon le signe du maximum.

  - Si $k < \dfrac{1}{\mathrm{e}}$ : $M_k > 0$. Sur $\interof{0}{\frac{1}{k}}$, $f_k$ est continue, strictement croissante, de $-\infty$ à $M_k > 0$ : l’équation $f_k(x) = 0$ y a une unique solution. De même sur $\interfo{\frac{1}{k}}{+\infty}$, où $f_k$ décroît de $M_k$ à $-\infty$. L’équation $(E_k)$ a **deux solutions**.
  - Si $k = \dfrac{1}{\mathrm{e}}$ : $M_k = 0$, et $f_k(x) < 0$ pour tout $x \neq \mathrm{e}$. L’équation a **une seule solution**, $x = \mathrm{e}$.
  - Si $k > \dfrac{1}{\mathrm{e}}$ : $M_k < 0$, donc $f_k(x) < 0$ pour tout $x$. L’équation n’a **aucune solution**.

  > **5. Démarche.** Résoudre $\ln x = kx$, c’est chercher les points d’intersection de la courbe de $\ln$ avec la droite d’équation $y = kx$, qui passe par l’origine.

  Pour $k = \dfrac{1}{\mathrm{e}}$, il y a un seul point commun, d’abscisse $\mathrm{e}$, et en ce point la courbe reste en dessous de la droite. La droite d’équation $y = \dfrac{x}{\mathrm{e}}$ est la tangente à la courbe de $\ln$ au point $(\mathrm{e}\,;\,1)$ : en effet $\ln'(\mathrm{e}) = \dfrac{1}{\mathrm{e}}$, et la tangente $y = \dfrac{1}{\mathrm{e}}(x - \mathrm{e}) + 1$ se simplifie en $y = \dfrac{x}{\mathrm{e}}$. Une droite passant par l’origine plus « pentue » ne coupe pas la courbe ; une droite moins pentue la coupe deux fois.

  > **6.a. Démarche.** On transforme l’équation avec $\ln$ (les deux membres sont strictement positifs) pour se ramener à une équation $(E_k)$, puis on applique la question 4.

  Pour $x > 0$, les deux membres sont strictement positifs et $\ln$ est strictement croissante, donc $\mathrm{e}^x = x^2 \iff x = 2\ln x \iff \ln x = \dfrac{x}{2}$.

  C’est l’équation $(E_k)$ avec $k = \dfrac{1}{2}$. Comme $\dfrac{1}{2} > \dfrac{1}{\mathrm{e}} \approx 0,368$, elle n’a pas de solution sur $\interoo{0}{+\infty}$.

  > **6.b. Démarche.** Même transformation, avec $k = \dfrac{1}{4}$. Pour localiser $\alpha$, on regarde le signe de $f_{\frac{1}{4}}$ aux bornes de $\interoo{1}{4}$ ; pour l’encadrer, on balaye à la calculatrice avec un pas de $0,01$.

  Pour $x > 0$, $\mathrm{e}^x = x^4 \iff \ln x = \dfrac{x}{4}$, c’est l’équation $(E_k)$ avec $k = \dfrac{1}{4} < \dfrac{1}{\mathrm{e}}$ : elle a exactement deux solutions $\alpha < \beta$, avec $\alpha < \dfrac{1}{k} = 4 < \beta$.

  De plus $f_{\frac{1}{4}}(1) = -\dfrac{1}{4} < 0$ et $f_{\frac{1}{4}}(4) = \ln 4 - 1 > 0$ : comme $f_{\frac{1}{4}}$ est strictement croissante sur $\interof{0}{4}$, on a $\alpha \in \interoo{1}{4}$.

  À la calculatrice, $f_{\frac{1}{4}}(1,42) \approx -0,004 < 0$ et $f_{\frac{1}{4}}(1,43) \approx 0,0002 > 0$, donc $1,42 < \alpha < 1,43$.

  **À retenir.** Pour discuter le nombre de solutions de $f(x) = 0$ selon un paramètre, on étudie la fonction, on calcule son extremum en fonction du paramètre, puis on discute selon le signe de cet extremum. Passer au logarithme transforme une équation avec des puissances, comme $\mathrm{e}^x = x^4$, en une équation plus simple.
---
