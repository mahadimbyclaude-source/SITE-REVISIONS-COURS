---
titre: La somme des inverses des carrés
type: llg
difficulte: Très difficile
duree_estimee: 75
chapitres_mobilises:
  - nombres-complexes-exponentielle
  - nombres-complexes-algebrique
  - Théorème des gendarmes (Terminale)
ordre: 1
enonce: |
  Le but de l’exercice est de déterminer la limite de la suite définie pour $m \geq 1$ par

  $$
  S_m = \sum_{k=1}^{m} \frac{1}{k^2} = 1 + \frac{1}{4} + \frac{1}{9} + \cdots + \frac{1}{m^2}.
  $$

  Pour $x \in \interoo{0}{\dfrac{\pi}{2}}$, on pose $\operatorname{cot} x = \dfrac{\cos x}{\sin x}$. Dans tout l’exercice, $m \geq 1$ est un entier et $N = 2m + 1$.

  On **admet** que, si un polynôme $\alpha X^m + \beta X^{m-1} + \cdots$ de degré $m$ a $m$ racines différentes, leur somme vaut $-\dfrac{\beta}{\alpha}$, et que $\sin x < x < \dfrac{\sin x}{\cos x}$ pour tout $x \in \interoo{0}{\dfrac{\pi}{2}}$.

  1. Montrer que $\operatorname{cot}^2 x < \dfrac{1}{x^2} < 1 + \operatorname{cot}^2 x$ pour tout $x \in \interoo{0}{\dfrac{\pi}{2}}$.
  2. Résoudre dans $\C$ l’équation $(z + 1)^N = (z - 1)^N$. Écrire les solutions sous forme algébrique.
  3. En déduire que

     $$
     \sum_{k=1}^{m} \operatorname{cot}^2\left(\frac{k\pi}{N}\right) = \frac{m(2m - 1)}{3}.
     $$
  4. Montrer que $(S_m)$ converge et déterminer sa limite.
indices:
  - |
    Piste générale : pour 2, fais apparaître une racine $N$-ième de l’unité. Pour 3, développe $(z + 1)^N - (z - 1)^N$ avec la formule du binôme : quelles puissances de $z$ restent ? Pour 4, applique la question 1 à des réels bien choisis et additionne.
  - |
    Plus précis : pour 2, on obtient $z = \dfrac{\omega + 1}{\omega - 1}$ avec $\omega = \mathrm{e}^{\frac{2\mathrm{i}k\pi}{N}}$ ; factorise par $\mathrm{e}^{\frac{\mathrm{i}k\pi}{N}}$ en haut et en bas. Pour 3, pose $X = z^2$.
  - |
    Encore plus précis : pour 3, le polynôme en $X$ est $\dbinom{N}{1}X^m + \dbinom{N}{3}X^{m-1} + \cdots$, et ses racines sont les nombres $-\operatorname{cot}^2\left(\dfrac{k\pi}{N}\right)$ pour $1 \leq k \leq m$.
correction: |
  > **1. Démarche.** Tous les nombres sont strictement positifs : on prend les inverses, ce qui change le sens des inégalités, puis on élève au carré.

  Soit $x \in \interoo{0}{\dfrac{\pi}{2}}$. Les trois membres de $\sin x < x < \dfrac{\sin x}{\cos x}$ sont strictement positifs, donc

  $$
  \frac{\cos x}{\sin x} < \frac{1}{x} < \frac{1}{\sin x}.
  $$

  En élevant au carré des nombres positifs, $\operatorname{cot}^2 x < \dfrac{1}{x^2} < \dfrac{1}{\sin^2 x}$. Or

  $$
  \frac{1}{\sin^2 x} = \frac{\cos^2 x + \sin^2 x}{\sin^2 x} = \operatorname{cot}^2 x + 1.
  $$

  > **2. Démarche.** On divise par $(z - 1)^N$ pour obtenir l’équation $\omega^N = 1$, que l’on sait résoudre. On revient ensuite à $z$ avec la technique de l’angle moitié.

  $z = 1$ n’est pas solution, car $2^N \neq 0$. Pour $z \neq 1$, l’équation équivaut à

  $$
  \left(\frac{z + 1}{z - 1}\right)^N = 1,
  $$

  c’est-à-dire $\dfrac{z + 1}{z - 1} = \omega_k$ avec $\omega_k = \mathrm{e}^{\frac{2\mathrm{i}k\pi}{N}}$ et $0 \leq k \leq N - 1$.

  - Pour $k = 0$, $\omega_0 = 1$ et $z + 1 = z - 1$ : c’est impossible.
  - Pour $1 \leq k \leq N - 1$, $\omega_k \neq 1$ et $z + 1 = \omega_k(z - 1)$ équivaut à $z = \dfrac{\omega_k + 1}{\omega_k - 1}$.

  On factorise par $\mathrm{e}^{\frac{\mathrm{i}k\pi}{N}}$ au numérateur et au dénominateur, puis on utilise les formules d’Euler :

  $$
  z_k = \frac{\mathrm{e}^{\frac{\mathrm{i}k\pi}{N}} + \mathrm{e}^{-\frac{\mathrm{i}k\pi}{N}}}{\mathrm{e}^{\frac{\mathrm{i}k\pi}{N}} - \mathrm{e}^{-\frac{\mathrm{i}k\pi}{N}}} = \frac{2\cos\left(\dfrac{k\pi}{N}\right)}{2\mathrm{i}\sin\left(\dfrac{k\pi}{N}\right)} = -\mathrm{i}\,\frac{\cos\left(\dfrac{k\pi}{N}\right)}{\sin\left(\dfrac{k\pi}{N}\right)}.
  $$

  Les solutions sont les $N - 1 = 2m$ nombres $z_k$, pour $1 \leq k \leq 2m$. Ce sont des imaginaires purs.

  > **3. Démarche.** En développant, seules les puissances paires de $z$ restent : on obtient un polynôme en $X = z^2$, dont on connaît les racines grâce à la question 2. La somme des racines se lit alors sur les coefficients.

  D’après la formule du binôme, dans $(z + 1)^N - (z - 1)^N$, les termes en $z^{N-j}$ s’annulent si $j$ est pair et doublent si $j$ est impair :

  $$
  (z + 1)^N - (z - 1)^N = 2\left[\binom{N}{1}z^{N-1} + \binom{N}{3}z^{N-3} + \cdots + \binom{N}{N}\right].
  $$

  Comme $N - 1 = 2m$, les exposants $2m$, $2m - 2$, …, $0$ sont pairs. En posant $X = z^2$, le crochet est égal à $Q(X)$, où

  $$
  Q(X) = \binom{N}{1}X^m + \binom{N}{3}X^{m-1} + \cdots + 1.
  $$

  Pour $1 \leq k \leq m$, $z_k$ est solution de l’équation de la question 2, donc $Q(z_k^2) = 0$, avec $z_k^2 = -\operatorname{cot}^2\left(\dfrac{k\pi}{N}\right)$ (on a bien $0 < \dfrac{k\pi}{N} < \dfrac{\pi}{2}$, car $2k < N$).

  Ces $m$ nombres sont différents : sur $\interoo{0}{\dfrac{\pi}{2}}$, le cosinus est strictement décroissant et le sinus strictement croissant, tous deux strictement positifs, donc $\operatorname{cot}$ est strictement décroissante et positive. Ce sont donc les $m$ racines de $Q$. D’après le résultat admis, leur somme est l’opposé du quotient de $\dbinom{N}{3}$ par $\dbinom{N}{1}$. En changeant tous les signes :

  $$
  \sum_{k=1}^{m} \operatorname{cot}^2\left(\frac{k\pi}{N}\right) = \frac{\dbinom{N}{3}}{\dbinom{N}{1}} = \frac{N(N - 1)(N - 2)}{6N} = \frac{2m(2m - 1)}{6} = \frac{m(2m - 1)}{3}.
  $$

  Vérification pour $m = 1$ : $\operatorname{cot}^2\dfrac{\pi}{3} = \left(\dfrac{1}{\sqrt{3}}\right)^2 = \dfrac{1}{3}$, et la formule donne $\dfrac{1 \times 1}{3} = \dfrac{1}{3}$.

  > **4. Démarche.** On applique l’encadrement de la question 1 aux réels $\dfrac{k\pi}{N}$, dont l’inverse du carré est proportionnel à $\dfrac{1}{k^2}$. En additionnant, $S_m$ apparaît entre deux expressions connues.

  Pour $1 \leq k \leq m$, avec $x = \dfrac{k\pi}{N} \in \interoo{0}{\dfrac{\pi}{2}}$ :

  $$
  \operatorname{cot}^2\left(\frac{k\pi}{N}\right) < \frac{N^2}{k^2\pi^2} < 1 + \operatorname{cot}^2\left(\frac{k\pi}{N}\right).
  $$

  En additionnant ces $m$ encadrements et en utilisant la question 3 :

  $$
  \frac{m(2m - 1)}{3} < \frac{N^2}{\pi^2}\,S_m < m + \frac{m(2m - 1)}{3} = \frac{2m(m + 1)}{3}.
  $$

  On multiplie par $\dfrac{\pi^2}{N^2} > 0$, avec $N = 2m + 1$ :

  $$
  \frac{\pi^2}{3} \times \frac{m(2m - 1)}{(2m + 1)^2} < S_m < \frac{\pi^2}{3} \times \frac{2m(m + 1)}{(2m + 1)^2}.
  $$

  En factorisant par $m^2$ :

  $$
  \frac{m(2m - 1)}{(2m + 1)^2} = \frac{2 - \dfrac{1}{m}}{\left(2 + \dfrac{1}{m}\right)^2} \qquad \text{et} \qquad \frac{2m(m + 1)}{(2m + 1)^2} = \frac{2\left(1 + \dfrac{1}{m}\right)}{\left(2 + \dfrac{1}{m}\right)^2}.
  $$

  Ces deux expressions tendent vers $\dfrac{2}{4} = \dfrac{1}{2}$ quand $m$ tend vers $+\infty$. D’après le théorème des gendarmes, $(S_m)$ converge et

  $$
  \lim_{m \to +\infty} S_m = \frac{\pi^2}{3} \times \frac{1}{2} = \frac{\pi^2}{6} \approx 1{,}645.
  $$

  Ce résultat a été découvert par Euler ; la démonstration par les cotangentes est attribuée à Cauchy.

  **À retenir.** Une équation dont on connaît toutes les solutions donne, par ses coefficients, des sommes exactes sur ces solutions. Pour passer d’une somme exacte à une limite, on encadre terme à terme, on additionne, puis on applique le théorème des gendarmes.
---
