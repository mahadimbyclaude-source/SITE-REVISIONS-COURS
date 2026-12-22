---
titre: Par quel chiffre commencent les puissances de 2 ?
type: llg
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - logarithme
  - suites
ordre: 1
enonce: |
  $1$, $2$, $4$, $8$, $16$, $32$, $64$, $128$, $256$, … Dans cette liste infinie, quelle est la proportion des nombres qui commencent par le chiffre $1$ ?

  On note $\log$ le logarithme décimal, et $E(x)$ la partie entière de $x$ : c’est l’entier tel que $E(x) \leq x < E(x) + 1$.

  1. Montrer qu’un entier $N \geq 1$ s’écrit avec $E(\log N) + 1$ chiffres. Combien de chiffres a le nombre $2^{100}$ ?
  2. Montrer que $\log 2$ est irrationnel.
  3. Soit $k \geq 1$ un entier. Montrer que, parmi les puissances de $2$ qui s’écrivent avec $k$ chiffres, il y en a **exactement une** qui commence par $1$.
  4. Pour tout entier $n \geq 1$, on note $a_n$ le nombre de puissances de $2$ qui commencent par $1$ parmi $2^0$, $2^1$, …, $2^n$. Exprimer $a_n$ en fonction de $n$, puis répondre à la question posée au début de l’énoncé.
  5. Montrer que, pour tout $k \geq 1$, il y a trois ou quatre puissances de $2$ à $k$ chiffres. Pour quelle proportion des entiers $k$ y en a-t-il quatre ?
indices:
  - |
    Piste générale : un nombre à $k$ chiffres est compris entre $10^{k-1}$ et $10^k$. Commencer par $1$, c’est être dans la première partie de cet intervalle : laquelle ? Que devient un tel nombre quand on le double ?
  - |
    Plus précis : pour 3, considère la **plus petite** puissance de $2$ supérieure ou égale à $10^{k-1}$. Pour 4, chaque nombre de chiffres fournit exactement une puissance qui commence par $1$. Pour 5, compte de deux façons les puissances de $2$ qui ont au plus $K$ chiffres.
correction: |
  > **1. Démarche.** On traduit « avoir $k$ chiffres » par un encadrement entre deux puissances de $10$, puis on prend le logarithme.

  Un entier $N \geq 1$ a $k$ chiffres si et seulement si $10^{k-1} \leq N < 10^k$. La fonction $\log$ est strictement croissante, donc cela équivaut à $k - 1 \leq \log N < k$, c’est-à-dire $E(\log N) = k - 1$. Le nombre de chiffres est donc $k = E(\log N) + 1$.

  Pour $2^{100}$ : $\log(2^{100}) = 100\log 2 \approx 30{,}10$. Il s’écrit avec $31$ chiffres.

  > **2. Démarche.** On raisonne par l’absurde : une fraction donnerait une égalité entre une puissance de $2$ et une puissance de $10$.

  Supposons $\log 2 = \dfrac{p}{q}$, avec $p$ et $q$ entiers et $q \geq 1$. Comme $\log 2 > 0$, $p \geq 1$. Alors $q\log 2 = p$, c’est-à-dire $\log(2^q) = \log(10^p)$, donc

  $$
  2^q = 10^p.
  $$

  Le nombre $10^p$ se termine par $0$, car $p \geq 1$. Mais une puissance de $2$ se termine par $1$, $2$, $4$, $6$ ou $8$, jamais par $0$ (elle n’est pas divisible par $5$). C’est une contradiction : $\log 2$ est irrationnel.

  > **3. Démarche.** Un nombre à $k$ chiffres commence par $1$ s’il appartient à $\interfo{10^{k-1}}{2 \times 10^{k-1}}$. On montre que la plus petite puissance de $2$ à $k$ chiffres est dans cet intervalle, puis que les suivantes n’y sont plus.

  **Existence.** Les puissances de $2$ tendent vers $+\infty$ : il existe une plus petite puissance de $2$ supérieure ou égale à $10^{k-1}$. On la note $P$.

  - Si $k = 1$, $P = 1$, qui commence par $1$.
  - Si $k \geq 2$, alors $P > 1$ et $\dfrac{P}{2}$ est une puissance de $2$ plus petite que $P$ : par définition de $P$, $\dfrac{P}{2} < 10^{k-1}$. Donc $10^{k-1} \leq P < 2 \times 10^{k-1}$.

  Dans les deux cas, $P$ a $k$ chiffres et commence par $1$.

  **Unicité.** Une autre puissance de $2$ à $k$ chiffres est plus grande que $P$, donc supérieure ou égale à $2P \geq 2 \times 10^{k-1}$ : elle ne commence pas par $1$.

  Il y a donc exactement une puissance de $2$ à $k$ chiffres qui commence par $1$.

  > **4. Démarche.** Compter les puissances qui commencent par $1$, c’est compter les nombres de chiffres rencontrés : un pour chaque valeur de $k$.

  Le nombre $2^n$ a $K = E(n\log 2) + 1$ chiffres. Parmi $2^0$, $2^1$, …, $2^n$, on rencontre toutes les longueurs $1$, $2$, …, $K$. Pour chacune, la puissance qui commence par $1$ est la plus petite de cette longueur (question 3) : elle est donc dans la liste. Ainsi

  $$
  a_n = E(n\log 2) + 1.
  $$

  La proportion cherchée est la limite de $\dfrac{a_n}{n + 1}$. Par définition de la partie entière, $n\log 2 < a_n \leq n\log 2 + 1$, donc

  $$
  \frac{n}{n + 1}\log 2 < \frac{a_n}{n + 1} \leq \frac{n\log 2 + 1}{n + 1}.
  $$

  Les deux membres extrêmes tendent vers $\log 2$. D’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} \dfrac{a_n}{n + 1} = \log 2 \approx 0{,}301$.

  Environ $30$ % des puissances de $2$ commencent par $1$, bien plus que la proportion $\dfrac{1}{9} \approx 11$ % que l’on aurait si les neuf chiffres étaient aussi fréquents.

  > **5. Démarche.** À partir de la plus petite puissance à $k$ chiffres, on double et on regarde quand on dépasse $10^k$. Pour la proportion, on compte de deux façons les puissances de $2$ ayant au plus $K$ chiffres.

  Soit $P$ la plus petite puissance de $2$ à $k$ chiffres : $10^{k-1} \leq P < 2 \times 10^{k-1}$. Alors :

  - $4P < 8 \times 10^{k-1} < 10^k$, donc $P$, $2P$ et $4P$ ont $k$ chiffres : il y en a au moins trois ;
  - $16P \geq 16 \times 10^{k-1} > 10^k$, donc $16P$ a plus de $k$ chiffres : il y en a au plus quatre.

  Pour $K \geq 1$, on note $q_K$ le nombre d’entiers $k$ entre $1$ et $K$ pour lesquels il y a quatre puissances de $2$ à $k$ chiffres. Pour les $K - q_K$ autres, il y en a trois. Le nombre de puissances de $2$ ayant au plus $K$ chiffres est donc

  $$
  4q_K + 3(K - q_K) = 3K + q_K.
  $$

  D’autre part, $2^i$ a au plus $K$ chiffres si et seulement si $2^i < 10^K$, c’est-à-dire $i < \dfrac{K}{\log 2}$. Le nombre $\dfrac{K}{\log 2}$ n’est pas entier, car $\log 2$ est irrationnel : les entiers $i$ possibles vont de $0$ à $E\left(\dfrac{K}{\log 2}\right)$. Donc

  $$
  3K + q_K = E\left(\frac{K}{\log 2}\right) + 1.
  $$

  Comme à la question 4, l’encadrement de la partie entière et le théorème des gendarmes montrent que le membre de droite, divisé par $K$, tend vers $\dfrac{1}{\log 2}$. Donc

  $$
  \lim_{K \to +\infty} \frac{q_K}{K} = \frac{1}{\log 2} - 3 \approx 0{,}322.
  $$

  Il y a quatre puissances de $2$ pour environ $32$ % des nombres de chiffres, et trois pour les autres.

  **À retenir.** Le logarithme décimal mesure le nombre de chiffres. Pour déterminer une proportion, on compte exactement, puis on encadre la partie entière et on conclut avec les gendarmes. Compter le même ensemble de deux façons donne une équation presque sans calcul.
---
