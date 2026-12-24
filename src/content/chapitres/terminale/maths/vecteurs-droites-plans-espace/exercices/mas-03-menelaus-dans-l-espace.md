---
titre: Quatre points sur les arêtes d’un tétraèdre
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - vecteurs-droites-plans-espace
ordre: 3
enonce: |
  $ABCD$ est un tétraèdre. Soit $\alpha$, $\beta$, $\gamma$, $\delta$ quatre réels. On définit les points $M$, $N$, $P$, $Q$ par

  $$
  \overrightarrow{AM} = \alpha\,\overrightarrow{AB}, \qquad \overrightarrow{BN} = \beta\,\overrightarrow{BC}, \qquad \overrightarrow{CP} = \gamma\,\overrightarrow{CD}, \qquad \overrightarrow{DQ} = \delta\,\overrightarrow{DA}.
  $$

  Ils sont sur les droites $(AB)$, $(BC)$, $(CD)$ et $(DA)$, qui forment un « quadrilatère gauche ». On suppose que $\beta \neq 0$ et $\delta \neq 1$, c’est-à-dire $N \neq B$ et $Q \neq A$. On veut montrer :

  $$
  M, N, P, Q \text{ sont coplanaires} \iff \alpha\beta\gamma\delta = (1 - \alpha)(1 - \beta)(1 - \gamma)(1 - \delta).
  $$

  **Partie A. Démonstration**

  On se place dans le repère $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$.

  1. Justifier qu’il s’agit bien d’un repère de l’espace. Montrer que $M(\alpha\,;\,0\,;\,0)$, $N(1 - \beta\,;\,\beta\,;\,0)$, $P(0\,;\,1 - \gamma\,;\,\gamma)$ et $Q(0\,;\,0\,;\,1 - \delta)$.
  2. Montrer que les vecteurs $\overrightarrow{MN}$ et $\overrightarrow{MQ}$ ne sont pas colinéaires.
  3. Montrer que $M$, $N$, $P$, $Q$ sont coplanaires si et seulement si
     $$
     -\alpha = \frac{1 - \gamma}{\beta}\,(1 - \alpha - \beta) - \frac{\gamma}{1 - \delta}\,\alpha.
     $$
  4. En multipliant par $\beta(1 - \delta)$ et en utilisant $1 - \alpha - \beta = (1 - \alpha)(1 - \beta) - \alpha\beta$, en déduire l’équivalence annoncée.

  **Partie B. Applications**

  5. Retrouver que les milieux des arêtes $[AB]$, $[BC]$, $[CD]$ et $[DA]$ sont coplanaires. Montrer que ce sont les sommets d’un parallélogramme.
  6. On prend $\alpha = \dfrac{1}{4}$, $\beta = \dfrac{1}{3}$ et $\gamma = \dfrac{1}{2}$. Déterminer $\delta$ pour que $M$, $N$, $P$, $Q$ soient coplanaires, puis placer $Q$ sur l’arête $[DA]$.
  7. On suppose $\alpha = \beta = \gamma = \delta = \lambda$, avec $\lambda \neq 0$ et $\lambda \neq 1$. Pour quelles valeurs de $\lambda$ les points $M$, $N$, $P$, $Q$ sont-ils coplanaires ?
indices:
  - |
    Piste générale : $\overrightarrow{AN} = \overrightarrow{AB} + \beta\,\overrightarrow{BC} = (1 - \beta)\overrightarrow{AB} + \beta\,\overrightarrow{AC}$. Les quatre points sont coplanaires si et seulement si $\overrightarrow{MP}$ s’écrit $s\,\overrightarrow{MN} + t\,\overrightarrow{MQ}$ (car $\overrightarrow{MN}$ et $\overrightarrow{MQ}$ ne sont pas colinéaires). Écris le système et résous-le avec les deuxième et troisième lignes.
  - |
    Plus précis : $\overrightarrow{MN}(1 - \alpha - \beta\,;\,\beta\,;\,0)$, $\overrightarrow{MQ}(-\alpha\,;\,0\,;\,1 - \delta)$, $\overrightarrow{MP}(-\alpha\,;\,1 - \gamma\,;\,\gamma)$. La deuxième ligne donne $s = \dfrac{1 - \gamma}{\beta}$ et la troisième $t = \dfrac{\gamma}{1 - \delta}$ ; la première doit alors être vérifiée.
correction: |
  > **1. Démarche.** Les quatre sommets d’un tétraèdre ne sont pas coplanaires, donc les trois vecteurs ne le sont pas. On exprime ensuite chaque point à partir de $A$ avec la relation de Chasles.

  **Étape 1 : un repère.** $A$, $B$, $C$, $D$ ne sont pas coplanaires, donc $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ ne sont pas coplanaires : $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$ est un repère de l’espace.

  **Étape 2 : coordonnées des quatre points.**

  - $\overrightarrow{AM} = \alpha\,\overrightarrow{AB}$, donc $M(\alpha\,;\,0\,;\,0)$.
  - $\overrightarrow{AN} = \overrightarrow{AB} + \beta\left(\overrightarrow{AC} - \overrightarrow{AB}\right) = (1 - \beta)\overrightarrow{AB} + \beta\,\overrightarrow{AC}$, donc $N(1 - \beta\,;\,\beta\,;\,0)$.
  - $\overrightarrow{AP} = \overrightarrow{AC} + \gamma\left(\overrightarrow{AD} - \overrightarrow{AC}\right) = (1 - \gamma)\overrightarrow{AC} + \gamma\,\overrightarrow{AD}$, donc $P(0\,;\,1 - \gamma\,;\,\gamma)$.
  - $\overrightarrow{AQ} = \overrightarrow{AD} + \delta\,\overrightarrow{DA} = (1 - \delta)\overrightarrow{AD}$, donc $Q(0\,;\,0\,;\,1 - \delta)$.

  > **2. Démarche.** On compare des coordonnées nulles et non nulles.

  **Étape 1 : coordonnées.** On a $\overrightarrow{MN}(1 - \alpha - \beta\,;\,\beta\,;\,0)$ et $\overrightarrow{MQ}(-\alpha\,;\,0\,;\,1 - \delta)$.

  **Étape 2 : $\overrightarrow{MQ}$ n’est pas nul.** En effet, $1 - \delta \neq 0$.

  **Étape 3 : pas de colinéarité.** Si l’on avait $\overrightarrow{MN} = k\,\overrightarrow{MQ}$ pour un réel $k$, la deuxième coordonnée donnerait $\beta = k \times 0 = 0$ : c’est exclu par l’énoncé.

  **Conclusion.** Les vecteurs $\overrightarrow{MN}$ et $\overrightarrow{MQ}$ ne sont pas colinéaires.

  > **3. Démarche.** Comme $\overrightarrow{MN}$ et $\overrightarrow{MQ}$ ne sont pas colinéaires, $P$ est dans le plan $(MNQ)$ si et seulement si $\overrightarrow{MP}$ est une combinaison linéaire de ces deux vecteurs.

  **Étape 1 : traduire la coplanarité par un système.** $M$, $N$, $P$, $Q$ sont coplanaires si et seulement si $P \in (MNQ)$, c’est-à-dire s’il existe $s$, $t$ réels tels que $\overrightarrow{MP} = s\,\overrightarrow{MN} + t\,\overrightarrow{MQ}$, avec $\overrightarrow{MP}(-\alpha\,;\,1 - \gamma\,;\,\gamma)$ :

  $$
  \begin{aligned}
  & \begin{cases} -\alpha = s(1 - \alpha - \beta) - t\alpha \\ 1 - \gamma = s\beta \\ \gamma = t(1 - \delta) \end{cases} \\[6pt]
  \iff\ & \begin{cases} s = \dfrac{1 - \gamma}{\beta} \\[4pt] t = \dfrac{\gamma}{1 - \delta} \\[4pt] -\alpha = \dfrac{1 - \gamma}{\beta}(1 - \alpha - \beta) - \dfrac{\gamma}{1 - \delta}\,\alpha. \end{cases}
  \end{aligned}
  $$

  **Étape 2 : à quelle condition le système a-t-il une solution ?** Les deux dernières lignes déterminent $s$ et $t$ de façon unique ; il existe donc une solution si et seulement si la première ligne est vérifiée par ces valeurs.

  > **4. Démarche.** On chasse les dénominateurs, on remplace $1 - \alpha - \beta$, et les termes en $\alpha\beta$ se regroupent.

  **Étape 1 : supprimer les quotients.** En multipliant par $\beta(1 - \delta) \neq 0$, la condition équivaut à :

  $$
  -\alpha\beta(1 - \delta) = (1 - \gamma)(1 - \delta)(1 - \alpha - \beta) - \alpha\beta\gamma.
  $$

  **Étape 2 : transformer le membre de droite.** Avec $1 - \alpha - \beta = (1 - \alpha)(1 - \beta) - \alpha\beta$, le membre de droite vaut

  $$
  (1 - \alpha)(1 - \beta)(1 - \gamma)(1 - \delta) - \alpha\beta(1 - \gamma)(1 - \delta) - \alpha\beta\gamma.
  $$

  **Étape 3 : simplifier.** La condition s’écrit donc $(1 - \alpha)(1 - \beta)(1 - \gamma)(1 - \delta) = \alpha\beta(1 - \gamma)(1 - \delta) - \alpha\beta(1 - \delta) + \alpha\beta\gamma$. Or

  $$
  \begin{aligned}
  & \alpha\beta(1 - \delta)\big[(1 - \gamma) - 1\big] + \alpha\beta\gamma \\
  =\ & -\alpha\beta\gamma(1 - \delta) + \alpha\beta\gamma \\
  =\ & \alpha\beta\gamma\delta.
  \end{aligned}
  $$

  **Conclusion.** : $M$, $N$, $P$, $Q$ coplanaires $\iff \alpha\beta\gamma\delta = (1 - \alpha)(1 - \beta)(1 - \gamma)(1 - \delta)$.

  > **5. Démarche.** Les milieux correspondent à $\alpha = \beta = \gamma = \delta = \dfrac{1}{2}$ ; pour le parallélogramme, on compare $\overrightarrow{MN}$ et $\overrightarrow{QP}$.

  **Étape 1 : les milieux sont coplanaires.** Ils correspondent à $\alpha = \beta = \gamma = \delta = \dfrac{1}{2}$. Les deux produits de la question 4 valent alors $\left(\dfrac{1}{2}\right)^4 = \dfrac{1}{16}$ : ils sont égaux, donc les quatre points sont coplanaires.

  **Étape 2 : nature de $MNPQ$.** On compare deux côtés opposés :

  - $\overrightarrow{MN}\left(0\,;\,\dfrac{1}{2}\,;\,0\right)$ ;
  - $\overrightarrow{QP} = \overrightarrow{AP} - \overrightarrow{AQ}$ a pour coordonnées $\left(0\,;\,\dfrac{1}{2}\,;\,\dfrac{1}{2} - \dfrac{1}{2}\right) = \left(0\,;\,\dfrac{1}{2}\,;\,0\right)$.

  Donc $\overrightarrow{MN} = \overrightarrow{QP} = \dfrac{1}{2}\overrightarrow{AC}$.

  **Conclusion.** $MNPQ$ est un parallélogramme. On retrouve le théorème des milieux dans les triangles $ABC$ et $ADC$.

  > **6. Démarche.** On résout l’équation de la partie A, d’inconnue $\delta$.

  **Étape 1 : écrire la condition de coplanarité.** $\alpha\beta\gamma = \dfrac{1}{4} \times \dfrac{1}{3} \times \dfrac{1}{2} = \dfrac{1}{24}$ et $(1 - \alpha)(1 - \beta)(1 - \gamma) = \dfrac{3}{4} \times \dfrac{2}{3} \times \dfrac{1}{2} = \dfrac{1}{4}$. La condition s’écrit

  $$
  \begin{aligned}
  \frac{\delta}{24} = \frac{1 - \delta}{4} &\iff \delta = 6 - 6\delta \\
  &\iff \delta = \frac{6}{7}.
  \end{aligned}
  $$

  **Conclusion.** Alors $\overrightarrow{DQ} = \dfrac{6}{7}\overrightarrow{DA}$ : $Q$ est sur l’arête $[DA]$, aux six septièmes de $[DA]$ en partant de $D$ (et $AQ = \dfrac{1}{7}AD$).

  > **7. Démarche.** On résout $\lambda^4 = (1 - \lambda)^4$ : deux nombres réels ont la même puissance quatrième si et seulement s’ils sont égaux ou opposés.

  **Étape 1 : passer aux carrés.** La condition s’écrit $\lambda^4 = (1 - \lambda)^4$, c’est-à-dire $\left(\lambda^2\right)^2 = \left((1 - \lambda)^2\right)^2$. Comme $\lambda^2$ et $(1 - \lambda)^2$ sont positifs, cela équivaut à $\lambda^2 = (1 - \lambda)^2$.

  **Étape 2 : résoudre.** Deux nombres ont le même carré si et seulement s’ils sont égaux ou opposés :

  - $\lambda = 1 - \lambda$ donne $2\lambda = 1$, donc $\lambda = \dfrac{1}{2}$ ;
  - $\lambda = -(1 - \lambda)$ donne $\lambda = \lambda - 1$, donc $0 = -1$ : c’est impossible.

  **Conclusion.** Les points sont coplanaires seulement pour $\lambda = \dfrac{1}{2}$, c’est-à-dire quand ce sont les milieux.

  **À retenir.** Dans un tétraèdre $ABCD$, le repère $\left(A\,;\,\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right)$ donne des coordonnées très simples aux points des arêtes. Pour montrer que quatre points sont coplanaires, on écrit un vecteur comme combinaison linéaire de deux vecteurs non colinéaires, et on résout le système en commençant par les lignes les plus simples.
---
