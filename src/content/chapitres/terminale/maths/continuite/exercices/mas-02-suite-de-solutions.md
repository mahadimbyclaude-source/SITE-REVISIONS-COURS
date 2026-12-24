---
titre: Une suite définie par des équations
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - continuite
  - suites
  - Fonction exponentielle (Première)
ordre: 2
enonce: |
  Pour tout entier $n \geq 1$, on note $f_n$ la fonction définie sur $\interff{0}{1}$ par $f_n(x) = x^n + x - 1$.

  **Partie A. Une solution pour chaque $n$**

  1. Montrer que l’équation $f_n(x) = 0$ admet une unique solution dans $\interff{0}{1}$, que l’on note $\alpha_n$, et que $0 < \alpha_n < 1$.
  2. Justifier que $f_n(x) < 0$ pour $x \in \interfo{0}{\alpha_n}$ et $f_n(x) > 0$ pour $x \in \interof{\alpha_n}{1}$.
  3. Calculer les valeurs exactes de $\alpha_1$ et $\alpha_2$. Encadrer $\alpha_{10}$ entre deux nombres décimaux d’amplitude $10^{-2}$.

  **Partie B. La suite $(\alpha_n)$**

  4. Montrer que $f_{n+1}(\alpha_n) = \alpha_n^n(\alpha_n - 1)$. En déduire que la suite $(\alpha_n)$ est strictement croissante.
  5. Montrer que la suite $(\alpha_n)$ converge vers un réel $\ell$ tel que $\dfrac{1}{2} \leq \ell \leq 1$.
  6. On suppose, par l’absurde, que $\ell < 1$.
     1. Montrer que $0 < \alpha_n^n \leq \ell^n$ pour tout entier $n \geq 1$, puis que $\lim\limits_{n \to +\infty} \alpha_n^n = 0$.
     2. En utilisant l’égalité $f_n(\alpha_n) = 0$, aboutir à une contradiction. Conclure.

  **Partie C. Une seconde démonstration, plus précise**

  7. Montrer que, pour tout réel $t$, $1 - t \leq \mathrm{e}^{-t}$.
  8. Soit $n \geq 1$ un entier.
     1. Montrer que $\left(1 - \dfrac{1}{\sqrt{n}}\right)^n \leq \mathrm{e}^{-\sqrt{n}}$.
     2. En déduire que $f_n\left(1 - \dfrac{1}{\sqrt{n}}\right) < 0$. On pourra utiliser l’inégalité $\mathrm{e}^y > y$, valable pour tout réel $y$.
     3. En déduire que $1 - \dfrac{1}{\sqrt{n}} < \alpha_n < 1$, puis retrouver la limite de $(\alpha_n)$. Vérifier cet encadrement pour $n = 100$, sachant que $\alpha_{100} \approx 0{,}9666$.
indices:
  - |
    Piste générale : pour comparer $\alpha_n$ et $\alpha_{n+1}$, calcule le signe de $f_{n+1}(\alpha_n)$. Comme $f_{n+1}$ est strictement croissante et s’annule en $\alpha_{n+1}$, ce signe dit de quel côté de $\alpha_{n+1}$ se trouve $\alpha_n$ (question 2 au rang $n + 1$).
  - |
    Plus précis : pour 4, $f_n(\alpha_n) = 0$ donne $\alpha_n - 1 = -\alpha_n^n$. Pour 6.a, une suite croissante qui converge vers $\ell$ vérifie $\alpha_n \leq \ell$ pour tout $n$. Pour 8.a, applique la question 7 à $t = \dfrac{1}{\sqrt{n}}$, puis élève à la puissance $n$.
correction: |
  > **1. Démarche.** $f_n$ est continue et strictement croissante sur $\interff{0}{1}$, et change de signe entre $0$ et $1$ : on applique le corollaire du théorème des valeurs intermédiaires.

  **Étape 1 : variations.** $f_n$ est une fonction polynôme : elle est continue et dérivable. Pour $x \in \interff{0}{1}$ :

  $$
  f_n'(x) = nx^{n-1} + 1 \geq 1 > 0,
  $$

  donc $f_n$ est strictement croissante sur $\interff{0}{1}$.

  **Étape 2 : valeurs aux bornes.** $f_n(0) = -1 < 0$ et $f_n(1) = 1 + 1 - 1 = 1 > 0$.

  **Étape 3 : corollaire du théorème des valeurs intermédiaires.** $f_n$ est continue et strictement croissante sur $\interff{0}{1}$, et $0$ est compris entre $f_n(0)$ et $f_n(1)$. L’équation $f_n(x) = 0$ a donc une unique solution $\alpha_n$ dans $\interff{0}{1}$.

  **Conclusion.** Cette solution n’est ni $0$ ni $1$, car $f_n(0) \neq 0$ et $f_n(1) \neq 0$ : on a $0 < \alpha_n < 1$.

  > **2. Démarche.** Une fonction strictement croissante qui s’annule en $\alpha_n$ est négative avant et positive après.

  Si $0 \leq x < \alpha_n$, alors $f_n(x) < f_n(\alpha_n) = 0$ ; si $\alpha_n < x \leq 1$, alors $f_n(x) > f_n(\alpha_n) = 0$.

  > **3. Démarche.** Pour $n = 1$ et $n = 2$, on sait résoudre ; pour $n = 10$, on encadre par balayage.

  $f_1(x) = 2x - 1$, donc $\alpha_1 = \dfrac{1}{2}$. $f_2(x) = x^2 + x - 1$ a pour discriminant $5$ et pour racine positive $\alpha_2 = \dfrac{\sqrt{5} - 1}{2} \approx 0{,}618$.

  À la calculatrice, $f_{10}(0{,}83) \approx -0{,}015 < 0$ et $f_{10}(0{,}84) \approx 0{,}015 > 0$. D’après la question 2, $0{,}83 < \alpha_{10} < 0{,}84$.

  > **4. Démarche.** On calcule $f_{n+1}(\alpha_n)$ en remplaçant $\alpha_n - 1$ par $-\alpha_n^n$, puis on lit son signe avec la question 2 au rang $n + 1$.

  Comme $f_n(\alpha_n) = 0$, $\alpha_n - 1 = -\alpha_n^n$. Donc :

  $$
  \begin{aligned}
  f_{n+1}(\alpha_n) &= \alpha_n^{n+1} + \alpha_n - 1 \\
  &= \alpha_n^{n+1} - \alpha_n^n \\
  &= \alpha_n^n(\alpha_n - 1).
  \end{aligned}
  $$

  Comme $0 < \alpha_n < 1$, $\alpha_n^n > 0$ et $\alpha_n - 1 < 0$ : $f_{n+1}(\alpha_n) < 0$. D’après la question 2 appliquée à $f_{n+1}$, cela signifie que $\alpha_n < \alpha_{n+1}$. La suite $(\alpha_n)$ est strictement croissante.

  > **5. Démarche.** Croissante et majorée, donc convergente ; on encadre la limite par passage à la limite dans les inégalités.

  $(\alpha_n)$ est croissante et majorée par $1$ : elle converge vers un réel $\ell$. Pour tout $n \geq 1$, $\alpha_1 \leq \alpha_n \leq 1$, donc, par passage à la limite, $\dfrac{1}{2} \leq \ell \leq 1$.

  > **6.a. Démarche.** On utilise $\alpha_n \leq \ell$, puis la croissance de $y \mapsto y^n$ et la limite d’une suite géométrique.

  $(\alpha_n)$ est croissante et converge vers $\ell$, donc $\alpha_n \leq \ell$ pour tout $n$ (propriété du cours). Comme $0 < \alpha_n \leq \ell$ et que $y \mapsto y^n$ est croissante sur $\interfo{0}{+\infty}$, $0 < \alpha_n^n \leq \ell^n$.

  Si $\ell < 1$, alors $0 < \ell < 1$, donc $\lim\limits_{n \to +\infty} \ell^n = 0$. D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} \alpha_n^n = 0$.

  > **6.b. Démarche.** On exprime $\alpha_n^n$ autrement et on obtient une seconde limite.

  $f_n(\alpha_n) = 0$ donne $\alpha_n^n = 1 - \alpha_n$, qui tend vers $1 - \ell > 0$. La suite $(\alpha_n^n)$ aurait deux limites différentes, $0$ et $1 - \ell$ : c’est impossible. L’hypothèse $\ell < 1$ est donc fausse, et comme $\ell \leq 1$, on obtient $\ell = 1$.

  > **7. Démarche.** On applique l’inégalité $\mathrm{e}^u \geq 1 + u$ à $u = -t$.

  La fonction $u \mapsto \mathrm{e}^u - 1 - u$ a pour dérivée $u \mapsto \mathrm{e}^u - 1$, négative pour $u \leq 0$ et positive pour $u \geq 0$ : son minimum est atteint en $0$ et vaut $0$. Donc $\mathrm{e}^u \geq 1 + u$ pour tout réel $u$, et avec $u = -t$ : $\mathrm{e}^{-t} \geq 1 - t$.

  > **8.a. Démarche.** On élève à la puissance $n$ une inégalité entre nombres positifs.

  Avec $t = \dfrac{1}{\sqrt{n}}$ : $0 \leq 1 - \dfrac{1}{\sqrt{n}} \leq \mathrm{e}^{-\frac{1}{\sqrt{n}}}$ (le membre de gauche est positif car $\sqrt{n} \geq 1$). La fonction $y \mapsto y^n$ est croissante sur $\interfo{0}{+\infty}$, donc :

  $$
  \left(1 - \frac{1}{\sqrt{n}}\right)^n \leq \mathrm{e}^{-\frac{n}{\sqrt{n}}} = \mathrm{e}^{-\sqrt{n}}.
  $$

  > **8.b. Démarche.** On calcule $f_n$ en ce point et on compare $\mathrm{e}^{-\sqrt{n}}$ à $\dfrac{1}{\sqrt{n}}$.

  $$
  \begin{aligned}
  f_n\left(1 - \frac{1}{\sqrt{n}}\right) &= \left(1 - \frac{1}{\sqrt{n}}\right)^n + 1 - \frac{1}{\sqrt{n}} - 1 \\
  &\leq \mathrm{e}^{-\sqrt{n}} - \frac{1}{\sqrt{n}}.
  \end{aligned}
  $$

  Avec $y = \sqrt{n}$ : $\mathrm{e}^{\sqrt{n}} > \sqrt{n} > 0$, donc, en passant aux inverses, $\mathrm{e}^{-\sqrt{n}} < \dfrac{1}{\sqrt{n}}$. Ainsi $f_n\left(1 - \dfrac{1}{\sqrt{n}}\right) < 0$.

  > **8.c. Démarche.** La question 2 traduit le signe de $f_n$ en position par rapport à $\alpha_n$ ; on conclut avec les gendarmes.

  **Étape 1 : position de $1 - \dfrac{1}{\sqrt{n}}$.** Ce réel est dans $\interff{0}{1}$, et $f_n$ y est strictement négative d’après 8.b. D’après la question 2, il est donc strictement inférieur à $\alpha_n$ :

  $$
  1 - \frac{1}{\sqrt{n}} < \alpha_n < 1.
  $$

  **Étape 2 : limite.** Quand $n$ tend vers $+\infty$, $\dfrac{1}{\sqrt{n}}$ tend vers $0$, donc $1 - \dfrac{1}{\sqrt{n}}$ tend vers $1$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} \alpha_n = 1$. On n’a pas eu besoin d’un raisonnement par l’absurde.

  *Vérification pour $n = 100$ :* $1 - \dfrac{1}{10} = 0{,}9 < \alpha_{100} \approx 0{,}9666 < 1$.

  *Remarque :* l’encadrement montre aussi que l’écart $1 - \alpha_n$ est au plus $\dfrac{1}{\sqrt{n}}$.

  **À retenir.** Quand une suite est définie par des solutions d’équations ($\alpha_n$ solution de $f_n(x) = 0$), on la compare à elle-même en calculant le **signe de $f_{n+1}(\alpha_n)$**. Pour encadrer $\alpha_n$, il suffit de trouver un point où $f_n$ est négative et un point où elle est positive : avec la monotonie de $f_n$, on sait de quel côté de $\alpha_n$ chacun se trouve.
---
