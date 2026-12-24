---
titre: Un produit qui tend vers la racine carrée de e
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - limites-fonctions
  - suites
  - Fonction exponentielle (Première)
ordre: 2
enonce: |
  Pour tout entier $n \geq 1$, on pose

  $$
  P_n = \left(1 + \frac{1}{n^2}\right)\left(1 + \frac{2}{n^2}\right)\left(1 + \frac{3}{n^2}\right)\cdots\left(1 + \frac{n}{n^2}\right).
  $$

  Chaque facteur se rapproche de $1$ quand $n$ grandit, mais il y a de plus en plus de facteurs : on ne peut pas conclure directement.

  1. Calculer $P_1$ et $P_2$, puis, à la calculatrice, une valeur approchée de $P_{10}$ à $10^{-4}$ près.

  **Partie A. Encadrer $1 + t$ par deux exponentielles**

  2. Montrer que, pour tout réel $t$, $\mathrm{e}^t \geq 1 + t$.
  3. Soit $t \geq 0$. En appliquant la question 2 au réel $-\dfrac{t}{1 + t}$, montrer que $\mathrm{e}^{\frac{t}{1 + t}} \leq 1 + t$.

  **Partie B. Encadrer $P_n$**

  Soit $n \geq 1$. Pour tout entier $k$ compris entre $1$ et $n$, on note $x_k = \dfrac{k}{n^2}$.

  4. Montrer que $x_1 + x_2 + \cdots + x_n = \dfrac{n + 1}{2n}$.
  5. Montrer que $P_n \leq \mathrm{e}^{\frac{n + 1}{2n}}$.
  6. Montrer que, pour tout entier $k$ compris entre $1$ et $n$, $\dfrac{x_k}{1 + x_k} \geq \dfrac{n}{n + 1}\,x_k$. En déduire que $P_n \geq \sqrt{\mathrm{e}}$.
  7. Déterminer la limite de la suite $(P_n)$. Vérifier l’encadrement obtenu pour $n = 10$.

  **Partie C. Généralisation**

  8. Soit $a > 0$. Pour tout entier $n \geq 1$, on pose
     $$
     Q_n = \left(1 + \frac{a}{n^2}\right)\left(1 + \frac{2a}{n^2}\right)\cdots\left(1 + \frac{na}{n^2}\right).
     $$
     Montrer que la suite $(Q_n)$ converge vers $\mathrm{e}^{\frac{a}{2}}$.
indices:
  - |
    Piste générale : on encadre chaque facteur $1 + x_k$ entre deux exponentielles, puis on multiplie les encadrements. Comme $\mathrm{e}^{u} \times \mathrm{e}^{v} = \mathrm{e}^{u + v}$, le produit devient l’exponentielle d’une somme, que l’on sait calculer.
  - |
    Plus précis : pour 3, on obtient $\mathrm{e}^{-\frac{t}{1 + t}} \geq \dfrac{1}{1 + t}$, puis on passe aux inverses. Pour 6, utilise $x_k \leq \dfrac{n}{n^2} = \dfrac{1}{n}$, donc $1 + x_k \leq \dfrac{n + 1}{n}$.
correction: |
  > **1. Démarche.** Calcul direct, puis calculatrice.

  **Étape 1 : $P_1$.** Il n’y a qu’un facteur, avec $k = n = 1$ : $P_1 = 1 + 1 = 2$.

  **Étape 2 : $P_2$.** Il y a deux facteurs, avec $n^2 = 4$ :

  $$
  \begin{aligned}
  P_2 &= \left(1 + \frac{1}{4}\right)\left(1 + \frac{2}{4}\right) \\
  &= \frac{5}{4} \times \frac{3}{2} \\
  &= \frac{15}{8}.
  \end{aligned}
  $$

  **Étape 3 : $P_{10}$.** À la calculatrice, $P_{10} \approx 1{,}7018$.

  > **2. Démarche.** On étudie la différence $g(t) = \mathrm{e}^t - 1 - t$.

  $g'(t) = \mathrm{e}^t - 1$ est négatif sur $\interof{-\infty}{0}$ et positif sur $\interfo{0}{+\infty}$ : $g$ admet un minimum en $0$, égal à $0$. Donc $g(t) \geq 0$, c’est-à-dire $\mathrm{e}^t \geq 1 + t$, pour tout réel $t$.

  > **3. Démarche.** On applique l’inégalité précédente, on simplifie, puis on passe aux inverses (ce qui change le sens).

  Comme $t \geq 0$, $1 + t > 0$. Avec la question 2 :

  $$
  \mathrm{e}^{-\frac{t}{1 + t}} \geq 1 - \frac{t}{1 + t} = \frac{1}{1 + t} > 0.
  $$

  La fonction inverse est décroissante sur $\interoo{0}{+\infty}$, et l’inverse de $\mathrm{e}^{-u}$ est $\mathrm{e}^{u}$ : $\mathrm{e}^{\frac{t}{1 + t}} \leq 1 + t$.

  > **4. Démarche.** On factorise par $\dfrac{1}{n^2}$ et on utilise la somme des entiers de $1$ à $n$.

  $$
  \begin{aligned}
  x_1 + \cdots + x_n &= \frac{1 + 2 + \cdots + n}{n^2} \\
  &= \frac{n(n + 1)}{2n^2} \\
  &= \frac{n + 1}{2n}.
  \end{aligned}
  $$

  > **5. Démarche.** On majore chaque facteur par une exponentielle, puis on multiplie des inégalités entre nombres positifs.

  D’après la question 2, $0 < 1 + x_k \leq \mathrm{e}^{x_k}$ pour chaque $k$. Si $0 < a \leq b$ et $0 < c \leq d$, alors $ac \leq bd$ : on peut multiplier ces $n$ inégalités membre à membre. Donc

  $$
  \begin{aligned}
  P_n \leq \mathrm{e}^{x_1} \times \mathrm{e}^{x_2} \times \cdots \times \mathrm{e}^{x_n} &= \mathrm{e}^{x_1 + x_2 + \cdots + x_n} \\
  &= \mathrm{e}^{\frac{n + 1}{2n}}.
  \end{aligned}
  $$

  > **6. Démarche.** On minore $\dfrac{x_k}{1 + x_k}$ en majorant son dénominateur, puis on minore chaque facteur avec la question 3.

  **Étape 1 : minorer $\dfrac{x_k}{1 + x_k}$.** Pour $1 \leq k \leq n$, $x_k \leq \dfrac{n}{n^2} = \dfrac{1}{n}$, donc $0 < 1 + x_k \leq 1 + \dfrac{1}{n} = \dfrac{n + 1}{n}$. Comme $x_k > 0$ :

  $$
  \frac{x_k}{1 + x_k} \geq \frac{x_k}{\frac{n + 1}{n}} = \frac{n}{n + 1}\,x_k.
  $$

  **Étape 2 : minorer chaque facteur, puis le produit.** Avec la question 3 ($t = x_k \geq 0$) et la croissance de l’exponentielle : $1 + x_k \geq \mathrm{e}^{\frac{x_k}{1 + x_k}} \geq \mathrm{e}^{\frac{n}{n + 1}x_k}$. En multipliant ces inégalités entre nombres positifs :

  $$
  \begin{aligned}
  P_n \geq \mathrm{e}^{\frac{n}{n + 1}\left(x_1 + \cdots + x_n\right)} &= \mathrm{e}^{\frac{n}{n + 1} \times \frac{n + 1}{2n}} \\
  &= \mathrm{e}^{\frac{1}{2}} \\
  &= \sqrt{\mathrm{e}}.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $n \geq 1$, $P_n \geq \mathrm{e}^{\frac{n}{n + 1}\left(x_1 + \cdots + x_n\right)} = \sqrt{\mathrm{e}}$.

  > **7. Démarche.** On a un encadrement : il reste à montrer que le majorant tend vers $\sqrt{\mathrm{e}}$, avec la limite d’une suite de la forme $f(u_n)$.

  **Étape 1 : encadrement.** Pour tout $n \geq 1$ :

  $$
  \sqrt{\mathrm{e}} \leq P_n \leq \mathrm{e}^{\frac{n + 1}{2n}}.
  $$

  **Étape 2 : limite de l’exposant.** $\dfrac{n + 1}{2n} = \dfrac{1}{2} + \dfrac{1}{2n}$, donc il tend vers $\dfrac{1}{2}$.

  **Étape 3 : limite du majorant.** Comme $\lim\limits_{x \to \frac{1}{2}} \mathrm{e}^x = \mathrm{e}^{\frac{1}{2}} = \sqrt{\mathrm{e}}$, $\mathrm{e}^{\frac{n + 1}{2n}}$ tend vers $\sqrt{\mathrm{e}}$ (suite définie par une fonction).

  **Conclusion.** Les deux membres extrêmes tendent vers $\sqrt{\mathrm{e}}$. D’après le théorème des gendarmes :

  $$
  \lim_{n \to +\infty} P_n = \sqrt{\mathrm{e}} \approx 1{,}6487.
  $$

  *Vérification pour $n = 10$ :* $\sqrt{\mathrm{e}} \approx 1{,}6487 \leq P_{10} \approx 1{,}7018 \leq \mathrm{e}^{0{,}55} \approx 1{,}7333$.

  > **8. Démarche.** On refait exactement les mêmes étapes avec $y_k = \dfrac{ka}{n^2}$.

  **Étape 1 : notations.** Pour $1 \leq k \leq n$, on pose $y_k = \dfrac{ka}{n^2} > 0$. Comme $1 + 2 + \cdots + n = \dfrac{n(n + 1)}{2}$ :

  $$
  \begin{aligned}
  y_1 + \cdots + y_n &= \frac{a}{n^2} \times \frac{n(n + 1)}{2} \\
  &= \frac{a(n + 1)}{2n}.
  \end{aligned}
  $$

  **Étape 2 : majoration.** Comme à la question 5, $1 + y_k \leq \mathrm{e}^{y_k}$ pour chaque $k$. En multipliant ces inégalités :

  $$
  Q_n \leq \mathrm{e}^{y_1 + \cdots + y_n} = \mathrm{e}^{\frac{a(n + 1)}{2n}}.
  $$

  **Étape 3 : minoration.** Comme $k \leq n$, $y_k \leq \dfrac{a}{n}$, donc $1 + y_k \leq \dfrac{n + a}{n}$ et

  $$
  \frac{y_k}{1 + y_k} \geq \frac{n}{n + a}\,y_k.
  $$

  Comme à la question 6, on en déduit

  $$
  \begin{aligned}
  Q_n &\geq \mathrm{e}^{\frac{n}{n + a} \times \frac{a(n + 1)}{2n}} \\
  &= \mathrm{e}^{\frac{a(n + 1)}{2(n + a)}}.
  \end{aligned}
  $$

  **Étape 4 : limites des exposants.** On divise le numérateur et le dénominateur par $n$ :

  $$
  \frac{a(n + 1)}{2n} = \frac{a\left(1 + \frac{1}{n}\right)}{2}
  $$

  et

  $$
  \frac{a(n + 1)}{2(n + a)} = \frac{a\left(1 + \frac{1}{n}\right)}{2\left(1 + \frac{a}{n}\right)}.
  $$

  Les deux tendent vers $\dfrac{a}{2}$. Comme à la question 7, les deux exponentielles tendent vers $\mathrm{e}^{\frac{a}{2}}$.

  **Conclusion.** D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} Q_n = \mathrm{e}^{\frac{a}{2}}$. Pour $a = 2$, par exemple, on obtient une suite qui tend vers $\mathrm{e}$.

  **À retenir.** Pour étudier un produit de nombreux facteurs proches de $1$, on encadre chaque facteur $1 + t$ entre $\mathrm{e}^{\frac{t}{1 + t}}$ et $\mathrm{e}^t$ : le produit est alors encadré par des exponentielles de sommes, que l’on sait calculer. On conclut avec la limite d’une composée et le théorème des gendarmes.
---
