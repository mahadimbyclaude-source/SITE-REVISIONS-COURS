---
titre: Une fonction avec une asymptote oblique
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - logarithme
  - limites-fonctions
  - derivation-convexite
ordre: 3

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \ln\left(1 + \mathrm{e}^x\right)$, et $\mathcal{C}$ sa courbe dans un repère orthonormé.

  1. Justifier que $f$ est définie sur $\R$. Déterminer la limite de $f$ en $-\infty$ et interpréter graphiquement.
  2. Montrer que, pour tout réel $x$, $f(x) = x + \ln\left(1 + \mathrm{e}^{-x}\right)$.
  3. En déduire la limite de $f$ en $+\infty$, puis montrer que la droite $\Delta$ d’équation $y = x$ est asymptote à $\mathcal{C}$ en $+\infty$. Étudier la position de $\mathcal{C}$ par rapport à $\Delta$.
  4. Calculer $f'(x)$ et étudier les variations de $f$.
  5. Montrer que $f''(x) = \dfrac{\mathrm{e}^x}{\left(1 + \mathrm{e}^x\right)^2}$. En déduire que, pour tout réel $x$, $\ln\left(1 + \mathrm{e}^x\right) \geq \dfrac{x}{2} + \ln 2$.
  6. Montrer que, pour tout réel $x$, $f(x) - f(-x) = x$.
  7. Résoudre l’équation $f(x) = 2$.

indices:
  - |
    Question 2 : factorise $1 + \mathrm{e}^x$ par $\mathrm{e}^x$. Question 3 : une droite $y = ax + b$ est asymptote en $+\infty$ si $f(x) - (ax + b) \to 0$ ; la position se lit sur le signe de cette différence.
  - |
    Question 5 : $f$ est convexe si $f'' \geq 0$, et la courbe d’une fonction convexe est au-dessus de ses tangentes. Calcule la tangente au point d’abscisse $0$.
  - |
    Question 6 : utilise $\ln a - \ln b = \ln\dfrac{a}{b}$, puis simplifie $\dfrac{1 + \mathrm{e}^x}{1 + \mathrm{e}^{-x}}$ en multipliant numérateur et dénominateur par $\mathrm{e}^x$.

correction: |
  > **1. Démarche.** Le logarithme existe si ce qui est dedans est strictement positif. Pour la limite, on compose : on cherche la limite de $1 + \mathrm{e}^x$, puis celle de $\ln$.

  Pour tout réel $x$, $1 + \mathrm{e}^x > 1 > 0$, donc $f$ est définie sur $\R$.

  En $-\infty$, $\mathrm{e}^x \to 0$, donc $1 + \mathrm{e}^x \to 1$ et, par composition, $f(x) \to \ln 1 = 0$. La droite d’équation $y = 0$ est asymptote horizontale à $\mathcal{C}$ en $-\infty$.

  > **2. Démarche.** On veut faire apparaître $x$ : on factorise par $\mathrm{e}^x$ à l’intérieur du logarithme, puis on utilise $\ln(ab) = \ln a + \ln b$ et $\ln\left(\mathrm{e}^x\right) = x$.

  Pour tout réel $x$, $1 + \mathrm{e}^x = \mathrm{e}^x\left(\mathrm{e}^{-x} + 1\right)$, et ces deux facteurs sont strictement positifs :

  $$
  f(x) = \ln\left(\mathrm{e}^x\right) + \ln\left(1 + \mathrm{e}^{-x}\right) = x + \ln\left(1 + \mathrm{e}^{-x}\right).
  $$

  > **3. Démarche.** La nouvelle écriture n’a plus de forme indéterminée en $+\infty$. Pour l’asymptote, on étudie la différence $f(x) - x$ : sa limite dit si $\Delta$ est asymptote, son signe donne la position.

  En $+\infty$, $\mathrm{e}^{-x} \to 0$, donc $\ln\left(1 + \mathrm{e}^{-x}\right) \to \ln 1 = 0$, et $f(x) \to +\infty$ par somme.

  De plus $f(x) - x = \ln\left(1 + \mathrm{e}^{-x}\right) \to 0$ : la droite $\Delta$ est asymptote à $\mathcal{C}$ en $+\infty$.

  Comme $1 + \mathrm{e}^{-x} > 1$, on a $\ln\left(1 + \mathrm{e}^{-x}\right) > 0$ pour tout $x$ : la courbe $\mathcal{C}$ est **strictement au-dessus** de $\Delta$.

  > **4. Démarche.** $f = \ln(u)$ avec $u(x) = 1 + \mathrm{e}^x > 0$ : on applique $\big(\ln(u)\big)' = \dfrac{u'}{u}$.

  $$
  f'(x) = \frac{\mathrm{e}^x}{1 + \mathrm{e}^x}.
  $$

  Numérateur et dénominateur sont strictement positifs, donc $f'(x) > 0$ : $f$ est strictement croissante sur $\R$, de $0$ (limite en $-\infty$) à $+\infty$, avec $f(0) = \ln 2$.

  > **5. Démarche.** On dérive $f'$ comme un quotient. Le signe de $f''$ donne la convexité. Une fonction convexe a sa courbe au-dessus de ses tangentes : on choisit la tangente en $0$, dont l’équation fait apparaître $\dfrac{x}{2} + \ln 2$.

  Avec $u(x) = \mathrm{e}^x$ et $v(x) = 1 + \mathrm{e}^x$, qui ont tous deux pour dérivée $\mathrm{e}^x$ :

  $$
  f''(x) = \frac{\mathrm{e}^x\left(1 + \mathrm{e}^x\right) - \mathrm{e}^x \times \mathrm{e}^x}{\left(1 + \mathrm{e}^x\right)^2} = \frac{\mathrm{e}^x}{\left(1 + \mathrm{e}^x\right)^2} > 0.
  $$

  La fonction $f$ est donc convexe sur $\R$. Sa tangente au point d’abscisse $0$ a pour équation $y = f'(0)(x - 0) + f(0)$, avec $f'(0) = \dfrac{1}{2}$ et $f(0) = \ln 2$ : c’est $y = \dfrac{x}{2} + \ln 2$. La courbe est au-dessus de cette tangente, d’où $\ln\left(1 + \mathrm{e}^x\right) \geq \dfrac{x}{2} + \ln 2$ pour tout réel $x$.

  > **6. Démarche.** On regroupe la différence en un seul logarithme, et on simplifie la fraction obtenue.

  $$
  f(x) - f(-x) = \ln\left(\frac{1 + \mathrm{e}^x}{1 + \mathrm{e}^{-x}}\right) = \ln\left(\frac{\mathrm{e}^x\left(1 + \mathrm{e}^x\right)}{\mathrm{e}^x + 1}\right) = \ln\left(\mathrm{e}^x\right) = x.
  $$

  On a multiplié le numérateur et le dénominateur par $\mathrm{e}^x$.

  > **7. Démarche.** On supprime le logarithme en appliquant l’exponentielle, puis on isole $\mathrm{e}^x$ et on applique $\ln$.

  $$
  \ln\left(1 + \mathrm{e}^x\right) = 2 \iff 1 + \mathrm{e}^x = \mathrm{e}^2 \iff \mathrm{e}^x = \mathrm{e}^2 - 1 \iff x = \ln\left(\mathrm{e}^2 - 1\right),
  $$

  ce qui a un sens car $\mathrm{e}^2 - 1 > 0$. La solution est $\ln\left(\mathrm{e}^2 - 1\right) \approx 1,85$. Elle est un peu inférieure à $2$, ce qui est cohérent avec la position de $\mathcal{C}$ au-dessus de $\Delta$.

  **À retenir.** Pour trouver une asymptote oblique, on cherche une écriture $f(x) = ax + b + \varepsilon(x)$ avec $\varepsilon(x) \to 0$ ; le signe de $\varepsilon(x)$ donne la position. Factoriser par le terme dominant à l’intérieur d’un logarithme est souvent la clé.
---
