---
titre: Les intégrales de Wallis
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - calcul-integral
  - sinus-cosinus
  - suites
  - denombrement
ordre: 1
enonce: |
  Pour tout entier naturel $n$, on pose

  $$
  W_n = \int_0^{\frac{\pi}{2}} \cos^n(x)\,\mathrm{d}x,
  $$

  avec la convention $\cos^0(x) = 1$. On va calculer ces intégrales, puis montrer que $W_n$ est « à peu près $\sqrt{\dfrac{\pi}{2n}}$ » quand $n$ est grand.

  **Partie A. Une relation de récurrence**

  1. Calculer $W_0$ et $W_1$.
  2. Montrer que la suite $(W_n)$ est décroissante. Montrer aussi que $W_n \geq \dfrac{\pi}{3} \times \dfrac{1}{2^n}$ pour tout $n$, et en déduire que $W_n > 0$.
  3. À l’aide d’une intégration par parties, montrer que, pour tout $n \in \N$, $(n + 2)\,W_{n+2} = (n + 1)\,W_n$.
  4. En déduire $W_2$, $W_3$, $W_4$ et $W_5$.

  **Partie B. Le comportement de $W_n$**

  5. Pour $n \in \N$, on pose $a_n = (n + 1)\,W_{n+1}\,W_n$. Montrer que la suite $(a_n)$ est constante, et donner sa valeur.
  6. Montrer que, pour tout $n \in \N$, $\dfrac{n + 1}{n + 2} \leq \dfrac{W_{n+1}}{W_n} \leq 1$. En déduire la limite de $\dfrac{W_{n+1}}{W_n}$.
  7. Montrer que $n\,W_n^2$ tend vers $\dfrac{\pi}{2}$, puis que $\sqrt{n}\,W_n$ tend vers $\sqrt{\dfrac{\pi}{2}}$.

  **Partie C. Retour au dénombrement**

  8. Montrer par récurrence que, pour tout $p \in \N$, $W_{2p} = \dfrac{\pi}{2} \times \dfrac{1}{4^p}\dbinom{2p}{p}$.
  9. On lance $2p$ fois une pièce équilibrée. Exprimer la probabilité $c_p$ d’obtenir exactement $p$ fois « pile », puis montrer que $\sqrt{p}\,c_p$ tend vers $\dfrac{1}{\sqrt{\pi}}$. Pour $p = 50$, comparer $c_{50}$, calculé à la calculatrice, et $\dfrac{1}{\sqrt{50\pi}}$.
indices:
  - |
    Piste générale : comparer les fonctions intégrées donne la décroissance, et intégrer une minoration sur $\interff{0}{\frac{\pi}{3}}$ donne la positivité. Pour l’intégration par parties, écris $\cos^{n+2} = \cos^{n+1} \times \cos$ et utilise $\sin^2 = 1 - \cos^2$. En B, encadre $W_{n+1}$ entre $W_{n+2}$ et $W_n$.
  - |
    Plus précis : avec $u = \cos^{n+1}$ et $v' = \cos$, on a $u' = -(n + 1)\cos^n \sin$ et $v = \sin$, puis $W_{n+2} = (n + 1)(W_n - W_{n+2})$. Pour la question 7, écris $n\,W_n^2 = \dfrac{n}{n + 1} \times a_n \times \dfrac{W_n}{W_{n+1}}$.
correction: |
  > **1. Démarche.** Calcul direct avec une primitive.

  **Étape 1 : $W_0$.** Pour $n = 0$, $\cos^0(x) = 1$ :

  $$
  \begin{aligned}
  W_0 &= \int_0^{\frac{\pi}{2}} 1\,\mathrm{d}x \\
  &= \frac{\pi}{2} - 0 \\
  &= \frac{\pi}{2}.
  \end{aligned}
  $$

  **Étape 2 : $W_1$.** Une primitive de $\cos$ est $\sin$ :

  $$
  \begin{aligned}
  W_1 &= \int_0^{\frac{\pi}{2}} \cos x\,\mathrm{d}x \\
  &= \big[\sin x\big]_0^{\frac{\pi}{2}} \\
  &= \sin\frac{\pi}{2} - \sin 0 \\
  &= 1.
  \end{aligned}
  $$

  **Conclusion.** $W_0 = \dfrac{\pi}{2}$ et $W_1 = 1$.

  > **2. Démarche.** On compare les fonctions intégrées sur $\interff{0}{\frac{\pi}{2}}$, où $0 \leq \cos x \leq 1$ ; pour la minoration, on se restreint à $\interff{0}{\frac{\pi}{3}}$, où $\cos x \geq \dfrac{1}{2}$.

  **Étape 1 : comparer les fonctions intégrées.** Pour $x \in \interff{0}{\frac{\pi}{2}}$, on a $0 \leq \cos x \leq 1$. On multiplie par $\cos^n(x) \geq 0$ :

  $$
  0 \leq \cos^{n+1}(x) \leq \cos^n(x).
  $$

  **Étape 2 : intégrer.** Les bornes sont dans le bon ordre ($0 < \frac{\pi}{2}$), donc, par croissance de l’intégrale, $W_{n+1} \leq W_n$. La suite $(W_n)$ est décroissante.

  **Étape 3 : réduire l’intervalle.** La relation de Chasles donne

  $$
  W_n = \int_0^{\frac{\pi}{3}} \cos^n(x)\,\mathrm{d}x + \int_{\frac{\pi}{3}}^{\frac{\pi}{2}} \cos^n(x)\,\mathrm{d}x.
  $$

  La seconde intégrale est positive, car $\cos^n \geq 0$ sur $\interff{\frac{\pi}{3}}{\frac{\pi}{2}}$. Donc $W_n \geq \displaystyle\int_0^{\frac{\pi}{3}} \cos^n(x)\,\mathrm{d}x$.

  **Étape 4 : minorer.** Sur $\interff{0}{\frac{\pi}{3}}$, la fonction cosinus est décroissante, donc $\cos x \geq \cos\dfrac{\pi}{3} = \dfrac{1}{2}$, puis $\cos^n(x) \geq \dfrac{1}{2^n}$. Par croissance de l’intégrale :

  $$
  \begin{aligned}
  W_n &\geq \int_0^{\frac{\pi}{3}} \frac{1}{2^n}\,\mathrm{d}x \\
  &= \frac{\pi}{3} \times \frac{1}{2^n} > 0.
  \end{aligned}
  $$

  **Conclusion.** La suite $(W_n)$ est décroissante et, pour tout $n$, $W_n > 0$.

  > **3. Démarche.** On écrit $\cos^{n+2} = \cos^{n+1} \times \cos$, on intègre par parties, puis on remplace $\sin^2$ par $1 - \cos^2$ pour retrouver $W_n$ et $W_{n+2}$.

  **Étape 1 : intégration par parties.** On pose $u(x) = \cos^{n+1}(x)$ et $v(x) = \sin x$ : $u$ et $v$ sont dérivables, à dérivées continues, avec $u'(x) = -(n + 1)\cos^n(x)\sin x$ et $v'(x) = \cos x$. Par intégration par parties :

  $$
  \begin{aligned}
  W_{n+2} &= \int_0^{\frac{\pi}{2}} \cos^{n+1}(x)\cos x\,\mathrm{d}x \\
  &= \Big[\cos^{n+1}(x)\sin x\Big]_0^{\frac{\pi}{2}} + (n + 1)\int_0^{\frac{\pi}{2}} \cos^n(x)\sin^2 x\,\mathrm{d}x \\
  &= 0 + (n + 1)\int_0^{\frac{\pi}{2}} \cos^n(x)\big(1 - \cos^2 x\big)\,\mathrm{d}x \\
  &= (n + 1)\big(W_n - W_{n+2}\big).
  \end{aligned}
  $$

  **Étape 2 : isoler $W_{n+2}$.** Le crochet est nul car $\cos\dfrac{\pi}{2} = 0$ et $\sin 0 = 0$ (pour $n + 1 \geq 1$). Donc $W_{n+2} + (n + 1)W_{n+2} = (n + 1)W_n$, soit $(n + 2)\,W_{n+2} = (n + 1)\,W_n$.

  **Conclusion.** Pour tout entier naturel $n$, $(n + 2)\,W_{n+2} = (n + 1)\,W_n$.

  > **4. Démarche.** On applique $W_{n+2} = \dfrac{n + 1}{n + 2}\,W_n$ à partir de $W_0$ (indices pairs) et de $W_1$ (indices impairs).

  $W_2 = \dfrac{1}{2}W_0 = \dfrac{\pi}{4}$, $W_3 = \dfrac{2}{3}W_1 = \dfrac{2}{3}$, $W_4 = \dfrac{3}{4}W_2 = \dfrac{3\pi}{16}$, $W_5 = \dfrac{4}{5}W_3 = \dfrac{8}{15}$.

  > **5. Démarche.** On calcule $a_{n+1}$ et on utilise la relation de la question 3 pour faire apparaître $a_n$.

  $$
  \begin{aligned}
  a_{n+1} &= (n + 2)\,W_{n+2}\,W_{n+1} \\
  &= (n + 1)\,W_n\,W_{n+1} \\
  &= a_n.
  \end{aligned}
  $$

  La suite $(a_n)$ est constante, égale à $a_0 = 1 \times W_1 \times W_0 = \dfrac{\pi}{2}$. Ainsi, pour tout $n$ : $W_n\,W_{n+1} = \dfrac{\pi}{2(n + 1)}$.

  > **6. Démarche.** La décroissance donne $W_{n+2} \leq W_{n+1} \leq W_n$ ; on divise par $W_n > 0$, et la question 3 donne $\dfrac{W_{n+2}}{W_n}$.

  $W_{n+2} \leq W_{n+1} \leq W_n$ et $W_n > 0$, donc :

  $$
  \frac{n + 1}{n + 2} = \frac{W_{n+2}}{W_n} \leq \frac{W_{n+1}}{W_n} \leq 1.
  $$

  Comme $\dfrac{n + 1}{n + 2} = \dfrac{1 + \frac{1}{n}}{1 + \frac{2}{n}} \to 1$ (pour $n \geq 1$), le théorème des gendarmes donne $\dfrac{W_{n+1}}{W_n} \to 1$.

  > **7. Démarche.** On fait apparaître $a_n$ dans $n\,W_n^2$, puis on passe à la racine carrée.

  **Étape 1 : transformer $n\,W_n^2$.**

  $$
  \begin{aligned}
  n\,W_n^2 &= \frac{n}{n + 1} \times (n + 1)\,W_{n+1}\,W_n \times \frac{W_n}{W_{n+1}} \\
  &= \frac{n}{n + 1} \times \frac{\pi}{2} \times \frac{W_n}{W_{n+1}}.
  \end{aligned}
  $$

  **Étape 2 : passer à la limite.** Or $\dfrac{n}{n + 1} \to 1$ et $\dfrac{W_n}{W_{n+1}} \to 1$ (inverse d’une suite qui tend vers $1$). Donc $n\,W_n^2 \to \dfrac{\pi}{2}$. Comme $W_n > 0$, $\sqrt{n}\,W_n = \sqrt{n\,W_n^2}$, et par continuité de la racine carrée en $\dfrac{\pi}{2}$ : $\sqrt{n}\,W_n \to \sqrt{\dfrac{\pi}{2}}$.

  > **8. Démarche.** Récurrence sur $p$ : on compare la relation $W_{2p+2} = \dfrac{2p + 1}{2p + 2}\,W_{2p}$ avec le rapport de deux coefficients binomiaux consécutifs.

  On note $\mathcal{P}(p)$ : « $W_{2p} = \dfrac{\pi}{2} \times \dfrac{1}{4^p}\dbinom{2p}{p}$ ».

  - Initialisation : $\dfrac{\pi}{2} \times \dfrac{1}{4^0}\dbinom{0}{0} = \dfrac{\pi}{2} = W_0$.
  - Hérédité : supposons $\mathcal{P}(p)$ vraie. Avec les factorielles :
    $$
    \begin{aligned}
    & \frac{1}{4^{p+1}}\binom{2p + 2}{p + 1} \\
    =\ & \frac{1}{4} \times \frac{(2p + 2)(2p + 1)}{(p + 1)^2} \times \frac{1}{4^p}\binom{2p}{p} \\
    =\ & \frac{2p + 1}{2p + 2} \times \frac{1}{4^p}\binom{2p}{p}.
    \end{aligned}
    $$
    En multipliant par $\dfrac{\pi}{2}$ et en utilisant $\mathcal{P}(p)$ : $\dfrac{\pi}{2} \times \dfrac{1}{4^{p+1}}\dbinom{2p + 2}{p + 1} = \dfrac{2p + 1}{2p + 2}\,W_{2p} = W_{2p+2}$, d’après la question 3 avec $n = 2p$.

  La propriété est vraie pour tout $p \in \N$.

  > **9. Démarche.** Le nombre de « pile » suit une loi binomiale ; $c_p$ s’exprime avec $W_{2p}$, et on applique la question 7 à $n = 2p$.

  **Étape 1 : exprimer $c_p$ avec une intégrale de Wallis.** Le nombre de « pile » suit la loi binomiale $\mathcal{B}\left(2p\,;\dfrac{1}{2}\right)$, donc :

  $$
  \begin{aligned}
  c_p &= \binom{2p}{p}\left(\frac{1}{2}\right)^p\left(\frac{1}{2}\right)^p \\
  &= \frac{1}{4^p}\binom{2p}{p} \\
  &= \frac{2}{\pi}\,W_{2p}.
  \end{aligned}
  $$

  **Étape 2 : limite de $\sqrt{p}\,c_p$.** D’après la question 7, la suite $\left(\sqrt{2p}\,W_{2p}\right)$, extraite de $\left(\sqrt{n}\,W_n\right)$, tend vers $\sqrt{\dfrac{\pi}{2}}$. Donc :

  $$
  \sqrt{p}\,c_p = \frac{2}{\pi} \times \frac{1}{\sqrt{2}} \times \sqrt{2p}\,W_{2p}.
  $$

  La limite est donc

  $$
  \begin{aligned}
  \frac{2}{\pi\sqrt{2}} \times \frac{\sqrt{\pi}}{\sqrt{2}} &= \frac{\sqrt{\pi}}{\pi} \\
  &= \frac{1}{\sqrt{\pi}}.
  \end{aligned}
  $$

  **Étape 3 : application à $100$ lancers.** Pour $p = 50$ : $c_{50} = \dfrac{1}{4^{50}}\dbinom{100}{50} \approx 0{,}0796$ et $\dfrac{1}{\sqrt{50\pi}} \approx 0{,}0798$. L’approximation $c_p \approx \dfrac{1}{\sqrt{\pi p}}$ est déjà très bonne : en $100$ lancers, on a moins de $8\,\%$ de chances d’obtenir exactement $50$ « pile ».

  **Conclusion.** $\sqrt{p}\,c_p$ tend vers $\dfrac{1}{\sqrt{\pi}}$.

  **À retenir.** Une intégration par parties sur une suite d’intégrales donne une relation de récurrence. Pour trouver la limite d’un produit comme $\sqrt{n}\,W_n$, on cherche une quantité exactement conservée (ici $a_n$) et un encadrement par les gendarmes du rapport de deux termes consécutifs.
---
