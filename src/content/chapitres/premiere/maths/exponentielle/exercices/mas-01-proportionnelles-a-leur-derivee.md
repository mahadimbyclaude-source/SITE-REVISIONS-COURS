---
titre: Les fonctions proportionnelles à leur dérivée
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - exponentielle
  - derivation
ordre: 1
enonce: |
  Le cours admet qu’il existe une unique fonction $f$ dérivable sur $\R$ telle que $f' = f$ et $f(0) = 1$. Dans cet exercice, on cherche **toutes** les fonctions dérivables vérifiant des relations du même type.

  **Partie A. Les fonctions telles que $f' = kf$**

  Soit $k$ un réel.

  1. Vérifier que, pour tout réel $C$, la fonction $x \mapsto C\mathrm{e}^{kx}$ vérifie $f' = kf$ sur $\R$.
  2. Réciproquement, soit $f$ une fonction dérivable sur $\R$ telle que $f'(x) = kf(x)$ pour tout réel $x$. On pose $g(x) = f(x)\,\mathrm{e}^{-kx}$.
     1. Montrer que $g'(x) = 0$ pour tout réel $x$.
     2. En déduire que, pour tout réel $x$, $f(x) = f(0)\,\mathrm{e}^{kx}$. Quel résultat du cours retrouve-t-on pour $k = 1$ ?
  3. Déterminer la fonction $f$ dérivable sur $\R$ telle que $f' = -2f$ et $f(1) = \mathrm{e}$. On l’écrira sous la forme $\mathrm{e}^{ax + b}$.

  **Partie B. Les fonctions telles que $f' = 2f + 6$**

  4. Déterminer la fonction constante qui vérifie $f' = 2f + 6$.
  5. Soit $f$ une fonction dérivable sur $\R$ telle que $f' = 2f + 6$. Montrer que la fonction $u = f + 3$ vérifie $u' = 2u$. En déduire toutes les fonctions $f$ possibles, puis celle qui vérifie $f(0) = 0$.

  **Partie C. Le café qui refroidit**

  Un café est servi à $90$ °C dans une pièce à $20$ °C. On note $\theta(t)$ sa température, en °C, au bout de $t$ minutes. D’après la loi de refroidissement de Newton, pour tout $t \geq 0$ :

  $$
  \theta'(t) = -0{,}1\,\bigl(\theta(t) - 20\bigr).
  $$

  On admet que les résultats de la partie A restent valables sur $\interfo{0}{+\infty}$.

  6. En posant $u(t) = \theta(t) - 20$, montrer que $\theta(t) = 20 + 70\,\mathrm{e}^{-0{,}1t}$.
  7. Étudier le sens de variation de $\theta$. La température du café peut-elle descendre sous $20$ °C ? Calculer sa température au bout de $10$ minutes (valeur exacte, puis arrondie au dixième).
  8. À l’aide de la calculatrice, déterminer au bout de combien de minutes (nombre entier) le café passe sous $40$ °C.

  **Partie D. Les fonctions telles que $f'(x) = f(x) + x$**

  9. Déterminer les réels $\alpha$ et $\beta$ tels que la fonction affine $p : x \mapsto \alpha x + \beta$ vérifie $p'(x) = p(x) + x$ pour tout réel $x$.
  10. En étudiant $g = f - p$, déterminer toutes les fonctions $f$ dérivables sur $\R$ telles que $f'(x) = f(x) + x$, puis celle qui vérifie $f(0) = 0$.
indices:
  - |
    Piste générale : pour dériver $g(x) = f(x)\,\mathrm{e}^{-kx}$, utilise la formule $(uv)' = u'v + uv'$ et la dérivée de $\mathrm{e}^{ax + b}$ avec $a = -k$. Une fonction dont la dérivée est nulle sur un intervalle est constante sur cet intervalle.
  - |
    Plus précis : dans les parties B, C et D, l’idée est toujours la même : on change de fonction ($f + 3$, $\theta - 20$, $f - p$) pour se ramener à une relation du type $u' = ku$, puis on applique la partie A. Pour la question 9, $p'(x) = \alpha$ : identifie les coefficients de $x$ et les termes constants.
correction: |
  > **1. Démarche.** On dérive $x \mapsto C\mathrm{e}^{kx}$ avec la formule de la dérivée de $\mathrm{e}^{ax + b}$.

  Soit $f(x) = C\mathrm{e}^{kx}$. La dérivée de $x \mapsto \mathrm{e}^{kx}$ est $x \mapsto k\,\mathrm{e}^{kx}$, donc, pour tout réel $x$ :

  $$
  \begin{aligned}
  f'(x) &= C \times k\,\mathrm{e}^{kx} \\
  &= k \times C\mathrm{e}^{kx} \\
  &= kf(x).
  \end{aligned}
  $$

  **Conclusion.** Toutes les fonctions $x \mapsto C\mathrm{e}^{kx}$ vérifient $f' = kf$.

  > **2.a. Démarche.** On dérive le produit $g = f \times \bigl(x \mapsto \mathrm{e}^{-kx}\bigr)$, puis on remplace $f'(x)$ par $kf(x)$.

  $$
  \begin{aligned}
  g'(x) &= f'(x)\,\mathrm{e}^{-kx} + f(x) \times \left(-k\,\mathrm{e}^{-kx}\right) \\
  &= \bigl(f'(x) - kf(x)\bigr)\mathrm{e}^{-kx} \\
  &= 0 \times \mathrm{e}^{-kx} \\
  &= 0.
  \end{aligned}
  $$

  > **2.b. Démarche.** $g$ a une dérivée nulle sur l’intervalle $\R$ : elle est constante, égale à $g(0)$. On isole ensuite $f(x)$ en multipliant par $\mathrm{e}^{kx}$.

  $g$ est constante et $g(0) = f(0)\,\mathrm{e}^{0} = f(0)$. Donc, pour tout réel $x$, $f(x)\,\mathrm{e}^{-kx} = f(0)$. En multipliant par $\mathrm{e}^{kx}$, et comme $\mathrm{e}^{-kx}\,\mathrm{e}^{kx} = \mathrm{e}^{0} = 1$ :

  $$
  f(x) = f(0)\,\mathrm{e}^{kx}.
  $$

  Pour $k = 1$ : une fonction telle que $f' = f$ et $f(0) = 1$ vérifie $f(x) = \mathrm{e}^{x}$. On a démontré l’**unicité** de la fonction exponentielle (son existence reste admise).

  > **3. Démarche.** D’après la partie A avec $k = -2$, $f(x) = C\mathrm{e}^{-2x}$ ; la condition $f(1) = \mathrm{e}$ détermine $C$.

  $f(1) = C\mathrm{e}^{-2} = \mathrm{e}$ donne $C = \mathrm{e} \times \mathrm{e}^{2} = \mathrm{e}^{3}$. Donc $f(x) = \mathrm{e}^{3}\,\mathrm{e}^{-2x} = \mathrm{e}^{3 - 2x}$.

  > **4. Démarche.** Une fonction constante a une dérivée nulle.

  Si $f(x) = c$ pour tout $x$, la relation devient $0 = 2c + 6$, donc $c = -3$ : la fonction constante égale à $-3$ convient.

  > **5. Démarche.** On dérive $u = f + 3$ et on utilise la relation vérifiée par $f$ pour faire apparaître $u$.

  **Étape 1 : changement de fonction.** On pose $u = f + 3$. Comme $3$ est une constante, $u' = f'$. Donc

  $$
  \begin{aligned}
  u' &= f' \\
  &= 2f + 6 \\
  &= 2(f + 3) \\
  &= 2u.
  \end{aligned}
  $$

  **Étape 2 : partie A.** Avec $k = 2$, il existe un réel $C$ tel que $u(x) = C\mathrm{e}^{2x}$. Comme $f = u - 3$, on obtient $f(x) = C\mathrm{e}^{2x} - 3$.

  **Étape 3 : réciproque.** Si $f(x) = C\mathrm{e}^{2x} - 3$, alors $f'(x) = 2C\mathrm{e}^{2x}$ et

  $$
  2f(x) + 6 = 2C\mathrm{e}^{2x} - 6 + 6 = 2C\mathrm{e}^{2x}.
  $$

  Les deux expressions sont égales : ces fonctions conviennent toutes.

  **Étape 4 : condition $f(0) = 0$.** Elle s’écrit $C\mathrm{e}^0 - 3 = 0$, donc $C = 3$.

  **Conclusion.** Les solutions sont les fonctions $x \mapsto C\mathrm{e}^{2x} - 3$, avec $C$ réel. Celle qui s’annule en $0$ est $f(x) = 3\mathrm{e}^{2x} - 3$.

  > **6. Démarche.** On montre que $u = \theta - 20$ vérifie $u' = -0{,}1\,u$, puis on applique la partie A avec $k = -0{,}1$.

  **Étape 1 : changement de fonction.** On pose $u(t) = \theta(t) - 20$. Alors

  $$
  \begin{aligned}
  u'(t) &= \theta'(t) \\
  &= -0{,}1\,\bigl(\theta(t) - 20\bigr) \\
  &= -0{,}1\,u(t).
  \end{aligned}
  $$

  **Étape 2 : partie A.** Avec $k = -0{,}1$, $u(t) = u(0)\,\mathrm{e}^{-0{,}1t}$, où $u(0) = \theta(0) - 20 = 90 - 20 = 70$.

  **Conclusion.** Comme $\theta(t) = u(t) + 20$, on obtient $\theta(t) = 20 + 70\,\mathrm{e}^{-0{,}1t}$.

  > **7. Démarche.** On dérive avec la formule de $\mathrm{e}^{ax + b}$ et on utilise $\mathrm{e}^{X} > 0$.

  $\theta'(t) = 70 \times (-0{,}1)\,\mathrm{e}^{-0{,}1t} = -7\,\mathrm{e}^{-0{,}1t} < 0$ : la température est strictement décroissante.

  Mais $\theta(t) - 20 = 70\,\mathrm{e}^{-0{,}1t} > 0$ : le café reste toujours au-dessus de $20$ °C, il se rapproche de la température de la pièce sans l’atteindre.

  $\theta(10) = 20 + 70\,\mathrm{e}^{-1} = 20 + \dfrac{70}{\mathrm{e}} \approx 45{,}8$ °C.

  > **8. Démarche.** $\theta$ étant décroissante, on cherche le premier entier $t$ pour lequel $\theta(t) < 40$, avec un tableau de valeurs.

  $\theta(12) = 20 + 70\,\mathrm{e}^{-1{,}2} \approx 41{,}1$ et $\theta(13) = 20 + 70\,\mathrm{e}^{-1{,}3} \approx 39{,}1$. Comme $\theta$ est décroissante, le café passe sous $40$ °C au cours de la $13^{\text{e}}$ minute : au bout de $13$ minutes, il est à moins de $40$ °C.

  > **9. Démarche.** On écrit la relation pour $p$ et on identifie : les coefficients de $x$ doivent être égaux, ainsi que les termes constants.

  $p'(x) = \alpha$ et $p(x) + x = (\alpha + 1)x + \beta$. La relation $\alpha = (\alpha + 1)x + \beta$ est vraie pour tout $x$ si et seulement si les coefficients de $x$ et les termes constants sont égaux, ce qui donne un système :

  $$
  \begin{cases} \alpha + 1 = 0 \\ \beta = \alpha \end{cases}
  \iff
  \begin{cases} \alpha = -1 \\ \beta = -1 \end{cases}
  $$

  Donc $p(x) = -x - 1$.

  > **10. Démarche.** On montre que $g = f - p$ vérifie $g' = g$, puis on applique la partie A avec $k = 1$.

  **Étape 1 : $g = f - p$ vérifie $g' = g$.** On utilise $f'(x) = f(x) + x$ et $p'(x) = p(x) + x$ :

  $$
  \begin{aligned}
  g'(x) &= f'(x) - p'(x) \\
  &= \bigl(f(x) + x\bigr) - \bigl(p(x) + x\bigr) \\
  &= f(x) - p(x) \\
  &= g(x).
  \end{aligned}
  $$

  **Étape 2 : partie A.** Avec $k = 1$, il existe un réel $C$ tel que $g(x) = C\mathrm{e}^{x}$. Comme $f = g + p$ :

  $$
  f(x) = C\mathrm{e}^{x} - x - 1, \quad C \in \R.
  $$

  **Étape 3 : réciproque.** Pour une telle fonction, $f'(x) = C\mathrm{e}^{x} - 1$ et $f(x) + x = C\mathrm{e}^{x} - 1$ : elle convient.

  **Étape 4 : condition $f(0) = 0$.** Elle s’écrit $C - 0 - 1 = 0$, donc $C = 1$.

  **Conclusion.** Les solutions sont les fonctions $x \mapsto C\mathrm{e}^{x} - x - 1$, et celle qui s’annule en $0$ est $f(x) = \mathrm{e}^{x} - x - 1$.

  **À retenir.** Pour montrer qu’une fonction est constante, on montre que sa dérivée est **nulle sur un intervalle**. L’astuce « multiplier par $\mathrm{e}^{-kx}$ » ramène toute relation $f' = kf$ à $g' = 0$, et un changement de fonction bien choisi ($f + 3$, $\theta - 20$, $f - p$) ramène les autres relations à ce cas.
---
