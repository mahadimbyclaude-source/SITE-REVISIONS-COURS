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

  $E(T) = 12 \times 250 = 3\,000$ g et $V(T) = 12 \times 9 = 108$, donc $\sigma(T) = \sqrt{108} \approx 10,4$ g.

  > **2. Démarche.** Inégalité de Bienaymé-Tchebychev appliquée à $T$, avec $\delta = 30$.

  $P\big(|T - 3\,000| \geq 30\big) \leq \dfrac{108}{900} = 0,12$.

  > **3. Démarche.** Une fausse alerte se produit si la machine est bien réglée et si $|M_n - 250| \geq 1$. On applique l’inégalité de concentration avec $\mu = 250$, $V = 9$, $\delta = 1$.

  $P\big(|M_n - 250| \geq 1\big) \leq \dfrac{9}{n \times 1^2} = \dfrac{9}{n}$.

  > **4. Démarche.** On résout $\dfrac{9}{n} \leq 0,05$.

  $n \geq \dfrac{9}{0,05} = 180$ paquets.

  > **5.a. Démarche.** On traduit la valeur absolue par un encadrement.

  $|M_n - 250| < 1 \iff 249 < M_n < 251$. Alors $M_n - 248 > 1$, donc $|M_n - 248| > 1$.

  > **5.b. Démarche.** Le dérèglement n’est pas détecté si $|M_n - 250| < 1$. Cet événement est inclus dans $\big\{|M_n - 248| \geq 1\big\}$, dont on majore la probabilité avec la nouvelle espérance $248$.

  La machine déréglée donne $E(M_n) = 248$ et $V(M_n) = \dfrac{9}{180} = 0,05$. Donc

  $$
  P\big(|M_n - 250| < 1\big) \leq P\big(|M_n - 248| \geq 1\big) \leq \frac{0,05}{1^2} = 0,05.
  $$

  Le dérèglement est détecté avec une probabilité d’au moins $0,95$.

  > **6. Démarche.** On mesure l’écart en nombre d’écarts-types et on applique la règle $\dfrac{1}{k^2}$.

  $250 - 244 = 6 = 2\sigma$. L’inégalité donne seulement $P\big(|X - 250| \geq 6\big) \leq \dfrac{1}{4}$ : elle ne permet pas d’affirmer qu’un tel paquet est rare (jusqu’à $25$ % des paquets pourraient s’écarter autant). Pour conclure, il faudrait connaître la loi de $X$.

  **À retenir.** La moyenne de $n$ mesures indépendantes fluctue beaucoup moins qu’une mesure isolée : c’est ce qui permet de surveiller une machine à partir d’un échantillon. L’inégalité de concentration permet de choisir la taille de l’échantillon pour limiter à la fois les fausses alertes et les dérèglements non détectés.
---
