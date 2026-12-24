---
titre: Surveiller une machine d’emballage
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - sommes-variables-aleatoires
ordre: 4

enonce: |
  Une machine remplit des paquets de café. Quand elle est bien réglée, la masse $X$ (en grammes) d’un paquet est une variable aléatoire d’espérance $250$ et d’écart-type $3$ ; on ne connaît pas sa loi. Les masses des différents paquets sont indépendantes.

  **Partie A. Les cartons**

  Les paquets sont rangés par cartons de $12$. On note $T$ la masse totale de café d’un carton.

  1. Calculer $E(T)$ et $\sigma(T)$ (au dixième).
  2. Majorer la probabilité que la masse totale d’un carton s’écarte de $3$ kg d’au moins $30$ g.

  **Partie B. Le contrôle**

  Chaque heure, un contrôleur pèse $n$ paquets choisis au hasard et calcule la masse moyenne $M_n$. Il déclenche une alerte si $|M_n - 250| \geq 1$.

  3. On suppose la machine bien réglée. Montrer que la probabilité d’une **fausse alerte** est inférieure ou égale à $\dfrac{9}{n}$.
  4. Combien de paquets faut-il peser pour que la probabilité d’une fausse alerte soit au plus $0,05$ ?
  5. La machine se dérègle : la masse moyenne d’un paquet devient $248$ g, l’écart-type restant égal à $3$ g. On pèse $n = 180$ paquets.
     1. Montrer que si $|M_n - 250| < 1$, alors $|M_n - 248| > 1$.
     2. En déduire que la probabilité que le dérèglement ne soit **pas** détecté est inférieure ou égale à $0,05$.
  6. Un client se plaint d’un paquet de $244$ g. Avec seulement l’inégalité de Bienaymé-Tchebychev, peut-on dire qu’un tel paquet est rare quand la machine est bien réglée ?

indices:
  - |
    $T$ est la somme de $12$ variables indépendantes de même loi que $X$ : $E(T) = 12E(X)$ et $V(T) = 12V(X)$. Question 3 : $M_n$ a pour espérance $250$ et pour variance $\dfrac{9}{n}$ ; applique l’inégalité de concentration avec $\delta = 1$.
  - |
    Question 5.a : si $249 < M_n < 251$, alors $M_n - 248 > 1$. Question 5.b : avec la machine déréglée, $E(M_n) = 248$ et $V(M_n) = \dfrac{9}{n}$. Question 6 : $244$ g est à deux écarts-types de $250$ g.

correction: |
  > **1. Démarche.** Somme de $12$ variables indépendantes de même loi.

  $T$ est la somme des masses de $12$ paquets, indépendantes et de même loi que $X$, avec $V(X) = 3^2 = 9$ :

  $$
  \begin{aligned}
  E(T) &= 12 \times 250 = 3\,000 \\
  V(T) &= 12 \times 9 = 108 \\
  \sigma(T) &= \sqrt{108} \approx 10{,}4
  \end{aligned}
  $$

  **Conclusion.** Un carton contient en moyenne $3\,000$ g de café, avec un écart-type d’environ $10{,}4$ g.

  > **2. Démarche.** Inégalité de Bienaymé-Tchebychev appliquée à $T$, avec $\delta = 30$.

  $3$ kg $= 3\,000$ g, c’est l’espérance de $T$. Avec $\delta = 30$ :

  $$
  \begin{aligned}
  P\big(|T - 3\,000| \geq 30\big) \leq \frac{108}{30^2} &= \frac{108}{900} \\
  &= 0{,}12.
  \end{aligned}
  $$

  **Conclusion.** La masse d’un carton s’écarte de $3$ kg d’au moins $30$ g avec une probabilité d’au plus $0{,}12$.

  > **3. Démarche.** Une fausse alerte se produit si la machine est bien réglée et si $|M_n - 250| \geq 1$. On applique l’inégalité de concentration avec $\mu = 250$, $V = 9$, $\delta = 1$.

  **Étape 1 : traduction.** Une fausse alerte se produit quand la machine est bien réglée et que, pourtant, $|M_n - 250| \geq 1$.

  **Étape 2 : inégalité de concentration.** Avec $\mu = 250$, $V(X) = 9$ et $\delta = 1$ :

  $$
  P\big(|M_n - 250| \geq 1\big) \leq \frac{9}{n \times 1^2} = \frac{9}{n}.
  $$

  > **4. Démarche.** On résout $\dfrac{9}{n} \leq 0{,}05$.

  Il suffit que le majorant ne dépasse pas $0{,}05$ :

  $$
  \begin{aligned}
  \frac{9}{n} \leq 0{,}05 &\iff n \geq \frac{9}{0{,}05} \\
  &\iff n \geq 180.
  \end{aligned}
  $$

  **Conclusion.** Il suffit de peser $180$ paquets.

  > **5.a. Démarche.** On traduit la valeur absolue par un encadrement.

  **Étape 1 : encadrement.** $|M_n - 250| < 1$ signifie $249 < M_n < 251$.

  **Étape 2 : écart avec $248$.** Si $M_n > 249$, alors $M_n - 248 > 1$.

  **Conclusion.** Si $|M_n - 250| < 1$, alors $|M_n - 248| > 1$.

  > **5.b. Démarche.** Le dérèglement n’est pas détecté si $|M_n - 250| < 1$. Cet événement est inclus dans $\big\{|M_n - 248| \geq 1\big\}$, dont on majore la probabilité avec la nouvelle espérance $248$.

  **Étape 1 : inclusion.** Le dérèglement n’est pas détecté quand $|M_n - 250| < 1$. D’après la question précédente, cet événement est inclus dans $\big\{|M_n - 248| \geq 1\big\}$.

  **Étape 2 : machine déréglée.** L’espérance est maintenant $248$ : $E(M_n) = 248$ et $V(M_n) = \dfrac{9}{180} = 0{,}05$.

  **Étape 3 : majoration.**

  $$
  \begin{aligned}
  P\big(|M_n - 250| < 1\big) &\leq P\big(|M_n - 248| \geq 1\big) \\
  &\leq \frac{0{,}05}{1^2} \\
  &\leq 0{,}05.
  \end{aligned}
  $$

  **Conclusion.** Le risque de ne pas détecter le dérèglement est d’au plus $0{,}05$ : il est détecté avec une probabilité d’au moins $0{,}95$.

  > **6. Démarche.** On mesure l’écart en nombre d’écarts-types et on applique la règle $\dfrac{1}{k^2}$.

  **Étape 1 : écart en nombre d’écarts-types.** $250 - 244 = 6 = 2 \times 3 = 2\sigma$.

  **Étape 2 : inégalité avec $k = 2$.** $P\big(|X - 250| \geq 6\big) \leq \dfrac{1}{2^2} = \dfrac{1}{4}$.

  **Conclusion.** Non : l’inégalité dit seulement que cette probabilité ne dépasse pas $0{,}25$. Jusqu’à $25$ % des paquets pourraient s’écarter autant. Pour savoir si un tel paquet est rare, il faudrait connaître la loi de $X$.

  **À retenir.** La moyenne de $n$ mesures indépendantes fluctue beaucoup moins qu’une mesure isolée : c’est ce qui permet de surveiller une machine à partir d’un échantillon. L’inégalité de concentration permet de choisir la taille de l’échantillon pour limiter à la fois les fausses alertes et les dérèglements non détectés.
---
