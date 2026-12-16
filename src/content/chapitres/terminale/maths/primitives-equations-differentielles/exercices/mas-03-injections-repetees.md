---
titre: Injections répétées ou perfusion
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - primitives-equations-differentielles
  - suites
  - logarithme
  - derivation-convexite
ordre: 3
enonce: |
  Un médicament est administré par injections intraveineuses. On note $C(t)$ sa concentration dans le sang, en mg/L, à l’instant $t$, en heures. Entre deux injections, l’organisme élimine le médicament et $C$ vérifie l’équation différentielle $C' = -kC$, où $k$ est un réel strictement positif. Chaque injection, considérée comme instantanée, fait augmenter la concentration de $D$ mg/L.

  On injecte aux instants $0$, $T$, $2T$, $3T$, etc., avec $T > 0$. Avant la première injection, la concentration est nulle. On pose $q = \mathrm{e}^{-kT}$.

  **Partie A. Le régime des injections**

  Pour tout entier naturel $n$, on note $u_n$ la concentration juste après l’injection faite à l’instant $nT$. Ainsi $u_0 = D$.

  1. Soit $n \in \N$. Montrer que, pour $t \in \interfo{nT}{(n + 1)T}$, $C(t) = u_n\,\mathrm{e}^{-k(t - nT)}$. En déduire que $u_{n+1} = q\,u_n + D$.
  2. On pose $L = \dfrac{D}{1 - q}$. Montrer que, pour tout $n \in \N$, $u_n = L\left(1 - q^{n+1}\right)$. En déduire la limite de $(u_n)$, ainsi que celle de la concentration $q\,u_n$ juste avant l’injection suivante.
  3. **Application.** La demi-vie du médicament est de $6$ heures : la concentration est divisée par $2$ en $6$ heures sans injection. On injecte $D = 4$ mg/L toutes les $6$ heures.
     1. Déterminer $k$, puis $q$ et $L$.
     2. À partir de quelle injection la concentration juste après injection dépasse-t-elle $95\,\%$ de $L$ ?

  **Partie B. Rester dans la fenêtre thérapeutique**

  Le médicament n’est efficace qu’au-dessus d’une concentration $m$, et il devient toxique au-dessus d’une concentration $M$, avec $0 < m < M$. Au bout d’un grand nombre d’injections, on considère que la concentration oscille entre $qL$ et $L$.

  4. Montrer que l’on peut choisir une dose $D$ telle que $m \leq qL$ et $L \leq M$ si et seulement si $\mathrm{e}^{kT} \leq \dfrac{M}{m}$. Exprimer la durée maximale $T_{\max}$ entre deux injections en fonction de $k$, $m$ et $M$.
  5. Avec la demi-vie de $6$ heures, $m = 2$ mg/L et $M = 6$ mg/L : calculer $T_{\max}$ à la minute près. On choisit $T = 8$ heures : entre quelles valeurs choisir $D$ ? Arrondir au centième.

  **Partie C. Comparaison avec une perfusion**

  On remplace les injections par une perfusion continue qui apporte la même quantité de médicament : la concentration vérifie $C' = -kC + r$, avec $r = \dfrac{D}{T}$, et $C(0) = 0$.

  6. Résoudre cette équation et déterminer la limite de $C(t)$ quand $t$ tend vers $+\infty$.
  7. Montrer que cette limite est comprise entre $qL$ et $L$. On pourra poser $x = kT$ et utiliser l’inégalité $\mathrm{e}^{t} \geq 1 + t$, valable pour tout réel $t$.
indices:
  - |
    Piste générale : sur chaque intervalle entre deux injections, $C$ est solution de $y' = -ky$, donc de la forme $K\,\mathrm{e}^{-kt}$. La suite $(u_n)$ est arithmético-géométrique : la suite $(u_n - L)$ est géométrique. En partie B, le rapport entre le maximum $L$ et le minimum $qL$ ne dépend pas de $D$.
  - |
    Plus précis : $u_{n+1}$ est la concentration juste avant l’instant $(n + 1)T$, soit $u_n\,\mathrm{e}^{-kT}$, plus $D$. En B, $m \leq qL$ et $L \leq M$ s’écrivent $\dfrac{m(1 - q)}{q} \leq D \leq M(1 - q)$. En C, les deux inégalités à montrer se ramènent à $1 - \mathrm{e}^{-x} \leq x$ et à $x \leq \mathrm{e}^{x} - 1$.
correction: |
  > **1. Démarche.** Sur l’intervalle entre deux injections, on résout $y' = -ky$ avec la valeur connue au début de l’intervalle.

  Sur $\interfo{nT}{(n + 1)T}$, $C$ vérifie $C' = -kC$, donc il existe un réel $K$ tel que $C(t) = K\,\mathrm{e}^{-kt}$. En $t = nT$, $C(nT) = u_n$, donc $K = u_n\,\mathrm{e}^{knT}$ et :

  $$
  C(t) = u_n\,\mathrm{e}^{-kt + knT} = u_n\,\mathrm{e}^{-k(t - nT)}.
  $$

  Juste avant l’instant $(n + 1)T$, la concentration vaut donc $u_n\,\mathrm{e}^{-kT} = q\,u_n$. L’injection ajoute $D$ : $u_{n+1} = q\,u_n + D$.

  > **2. Démarche.** $L$ est le point fixe de la relation ($L = qL + D$). La suite $(u_n - L)$ est géométrique de raison $q$.

  On a $qL + D = \dfrac{qD + D - qD}{1 - q} = L$. Donc, pour tout $n$ :

  $$
  u_{n+1} - L = q\,u_n + D - (qL + D) = q\,(u_n - L).
  $$

  La suite $(u_n - L)$ est géométrique de raison $q$ et de premier terme $u_0 - L = D - \dfrac{D}{1 - q} = -\dfrac{qD}{1 - q} = -qL$. Donc $u_n - L = -qL \times q^n = -L\,q^{n+1}$, c’est-à-dire :

  $$
  u_n = L\left(1 - q^{n+1}\right).
  $$

  Comme $k > 0$ et $T > 0$, $0 < q < 1$, donc $q^{n+1} \to 0$ et $u_n \to L$. La concentration juste avant l’injection suivante, $q\,u_n$, tend vers $qL$.

  > **3.a. Démarche.** On traduit la demi-vie : sans injection, $C(t + 6) = \dfrac{C(t)}{2}$.

  Sans injection, $C(t) = C(0)\,\mathrm{e}^{-kt}$, donc $\mathrm{e}^{-6k} = \dfrac{1}{2}$, soit $-6k = -\ln 2$ et $k = \dfrac{\ln 2}{6} \approx 0{,}116$ par heure.

  Avec $T = 6$ : $q = \mathrm{e}^{-6k} = \dfrac{1}{2}$ et $L = \dfrac{4}{1 - \frac{1}{2}} = 8$ mg/L.

  > **3.b. Démarche.** On résout $u_n \geq 0{,}95\,L$ avec le logarithme, en faisant attention au sens de l’inégalité.

  $$
  u_n \geq 0{,}95\,L \iff 1 - \left(\frac{1}{2}\right)^{n+1} \geq 0{,}95 \iff \left(\frac{1}{2}\right)^{n+1} \leq 0{,}05 \iff 2^{n+1} \geq 20 \iff n + 1 \geq \frac{\ln 20}{\ln 2}.
  $$

  Or $\dfrac{\ln 20}{\ln 2} \approx 4{,}32$, donc il faut $n \geq 4$. Vérification : $u_3 = 8 \times \dfrac{15}{16} = 7{,}5 < 7{,}6$ et $u_4 = 8 \times \dfrac{31}{32} = 7{,}75 \geq 7{,}6$. C’est à partir de la **cinquième** injection, à l’instant $t = 24$ h, que l’on dépasse $95\,\%$ de $L$.

  > **4. Démarche.** On écrit les deux conditions comme un encadrement de $D$ ; il existe un $D$ convenable si et seulement si la borne inférieure ne dépasse pas la borne supérieure.

  Comme $qL = \dfrac{qD}{1 - q}$ et $L = \dfrac{D}{1 - q}$, avec $0 < q < 1$ :

  $$
  m \leq qL \text{ et } L \leq M \iff \frac{m(1 - q)}{q} \leq D \leq M(1 - q).
  $$

  Un tel $D$ existe si et seulement si $\dfrac{m(1 - q)}{q} \leq M(1 - q)$, c’est-à-dire, en divisant par $1 - q > 0$ : $\dfrac{m}{q} \leq M$, soit $\dfrac{1}{q} \leq \dfrac{M}{m}$. Or $\dfrac{1}{q} = \mathrm{e}^{kT}$ : la condition est $\mathrm{e}^{kT} \leq \dfrac{M}{m}$.

  Par croissance de $\ln$ : $kT \leq \ln\dfrac{M}{m}$, soit $T \leq T_{\max} = \dfrac{1}{k}\ln\dfrac{M}{m}$. Le rapport entre la concentration la plus haute et la plus basse vaut toujours $\mathrm{e}^{kT}$, quelle que soit la dose : seule la durée entre deux injections le règle.

  > **5. Démarche.** Application numérique, puis encadrement de $D$ de la question 4.

  $T_{\max} = \dfrac{6}{\ln 2}\ln 3 = \dfrac{6\ln 3}{\ln 2} \approx 9{,}51$ h, soit environ $9$ h $31$ min.

  Avec $T = 8$ : $q = \mathrm{e}^{-8k} = 2^{-\frac{8}{6}} = 2^{-\frac{4}{3}} \approx 0{,}3969$. L’encadrement devient :

  $$
  \frac{2(1 - q)}{q} \leq D \leq 6(1 - q), \qquad \text{soit environ} \qquad 3{,}04 \leq D \leq 3{,}61.
  $$

  Précisément, $\dfrac{2(1 - q)}{q} = 2\left(2^{\frac{4}{3}} - 1\right) \approx 3{,}0397$ et $6(1 - q) \approx 3{,}6189$ : en arrondissant vers l’intérieur de l’intervalle, il faut choisir $D$ entre $3{,}04$ et $3{,}61$ mg/L.

  > **6. Démarche.** Équation $y' = ay + b$ du cours, avec $a = -k$ et $b = r$ : la solution constante est $\dfrac{r}{k}$.

  Les solutions de $C' = -kC + r$ sont les fonctions $t \mapsto K\,\mathrm{e}^{-kt} + \dfrac{r}{k}$, avec $K \in \R$. $C(0) = 0$ donne $K = -\dfrac{r}{k}$, donc :

  $$
  C(t) = \frac{r}{k}\left(1 - \mathrm{e}^{-kt}\right) = \frac{D}{kT}\left(1 - \mathrm{e}^{-kt}\right).
  $$

  Comme $k > 0$, $\mathrm{e}^{-kt} \to 0$ et $C(t) \to \dfrac{D}{kT}$.

  > **7. Démarche.** Avec $x = kT > 0$, on a $q = \mathrm{e}^{-x}$ ; on divise par $D > 0$ et on se ramène à deux inégalités du type $\mathrm{e}^{t} \geq 1 + t$.

  Il s’agit de montrer :

  $$
  \frac{\mathrm{e}^{-x}}{1 - \mathrm{e}^{-x}} \leq \frac{1}{x} \leq \frac{1}{1 - \mathrm{e}^{-x}}.
  $$

  Comme $x > 0$, $1 - \mathrm{e}^{-x} > 0$ : on peut multiplier par $x\left(1 - \mathrm{e}^{-x}\right) > 0$ sans changer le sens.

  - Inégalité de droite : elle équivaut à $1 - \mathrm{e}^{-x} \leq x$, soit $\mathrm{e}^{-x} \geq 1 - x$. C’est $\mathrm{e}^{t} \geq 1 + t$ avec $t = -x$.
  - Inégalité de gauche : elle équivaut à $x\,\mathrm{e}^{-x} \leq 1 - \mathrm{e}^{-x}$, soit, en multipliant par $\mathrm{e}^{x} > 0$ : $x \leq \mathrm{e}^{x} - 1$. C’est $\mathrm{e}^{t} \geq 1 + t$ avec $t = x$.

  (L’inégalité $\mathrm{e}^{t} \geq 1 + t$ traduit que la courbe de la fonction exponentielle, convexe, est au-dessus de sa tangente en $0$.)

  Donc $qL \leq \dfrac{D}{kT} \leq L$ : la perfusion stabilise la concentration à un niveau compris entre le creux et le pic du régime des injections. Avec les valeurs de la question 3 ($q = \dfrac{1}{2}$, $L = 8$, $kT = \ln 2$) : $4 \leq \dfrac{4}{\ln 2} \approx 5{,}77 \leq 8$.

  **À retenir.** Une équation différentielle se résout morceau par morceau quand le phénomène est interrompu à intervalles réguliers : les valeurs au début de chaque morceau forment une suite, ici arithmético-géométrique. Pour comparer des expressions avec des exponentielles, on se ramène souvent à $\mathrm{e}^{t} \geq 1 + t$.
---
