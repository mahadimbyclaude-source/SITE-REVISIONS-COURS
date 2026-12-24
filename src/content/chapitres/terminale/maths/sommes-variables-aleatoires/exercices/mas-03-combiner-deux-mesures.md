---
titre: Combiner deux mesures
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - sommes-variables-aleatoires
  - Second degré (Première)
ordre: 3
enonce: |
  Deux instruments mesurent une même longueur $\ell$, inconnue, en millimètres. Le premier donne une mesure aléatoire $M_1$ d’espérance $\ell$ et d’écart type $\sigma_1 > 0$ ; le second donne une mesure $M_2$ d’espérance $\ell$ et d’écart type $\sigma_2 > 0$. Les deux mesures sont indépendantes. Pour tout réel $t$, on considère la mesure combinée

  $$
  M_t = t\,M_1 + (1 - t)\,M_2.
  $$

  **Partie A. La meilleure combinaison**

  1. Montrer que $E(M_t) = \ell$ pour tout réel $t$.
  2. Montrer que $V(M_t) = \left(\sigma_1^2 + \sigma_2^2\right)t^2 - 2\sigma_2^2\,t + \sigma_2^2$.
  3. En déduire que $V(M_t)$ est minimale pour $t^* = \dfrac{\sigma_2^2}{\sigma_1^2 + \sigma_2^2}$, et que cette variance minimale $V^*$ vérifie
     $$
     \frac{1}{V^*} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}.
     $$
  4. Montrer que $V^* < \sigma_1^2$ et $V^* < \sigma_2^2$. Interpréter. Quel instrument reçoit le plus grand poids dans $M_{t^*}$ ?

  **Partie B. Application**

  Dans cette partie, $\sigma_1 = 0{,}3$ mm et $\sigma_2 = 0{,}4$ mm.

  5. Calculer $t^*$, $V^*$ et l’écart type de $M_{t^*}$. Comparer avec la moyenne simple $M_{\frac{1}{2}}$.
  6. À l’aide de l’inégalité de Bienaymé-Tchebychev, majorer la probabilité que $M_{t^*}$ s’écarte de $\ell$ d’au moins $0{,}5$ mm. Faire de même pour $M_1$ seule.
  7. Avec le premier instrument seul, on fait $n$ mesures indépendantes et on calcule leur moyenne $\overline{M}_n$.
     1. Combien de mesures faut-il pour que $\overline{M}_n$ ait une variance inférieure ou égale à $V^*$ ?
     2. Déterminer un nombre de mesures $n$ qui garantit, par l’inégalité de Bienaymé-Tchebychev, que $P\left(\left|\overline{M}_n - \ell\right| \geq 0{,}1\right) \leq 0{,}05$.
  8. Un laboratoire A a fait $4$ mesures avec le premier instrument et donne leur moyenne $A$ ; un laboratoire B a fait $9$ mesures avec le second et donne leur moyenne $B$. Comment combiner au mieux $A$ et $B$ ? Donner le poids de $A$ au centième et l’écart type obtenu au centième de millimètre.
indices:
  - |
    Piste générale : linéarité de l’espérance, puis variance d’une somme de variables indépendantes avec $V(aX) = a^2V(X)$. La variance est un trinôme du second degré en $t$, de coefficient dominant positif : son minimum est atteint en $-\dfrac{b}{2a}$.
  - |
    Plus précis : $V^* = \dfrac{\sigma_1^2\,\sigma_2^2}{\sigma_1^2 + \sigma_2^2}$. La moyenne de $n$ mesures indépendantes de variance $\sigma^2$ a pour variance $\dfrac{\sigma^2}{n}$. En 8, $A$ et $B$ jouent le rôle de deux instruments, de variances $\dfrac{0{,}3^2}{4}$ et $\dfrac{0{,}4^2}{9}$.
correction: |
  > **1. Démarche.** Linéarité de l’espérance.

  Les deux mesures ont pour espérance $\ell$. Par linéarité de l’espérance :

  $$
  \begin{aligned}
  E(M_t) &= t\,E(M_1) + (1 - t)\,E(M_2) \\
  &= t\ell + (1 - t)\ell \\
  &= \ell.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $t$, $E(M_t) = \ell$ : toutes ces combinaisons sont « justes en moyenne ». Elles ne se trompent pas systématiquement dans un sens.

  > **2. Démarche.** $M_1$ et $M_2$ sont indépendantes, donc $t\,M_1$ et $(1 - t)\,M_2$ aussi : les variances s’additionnent.

  $$
  \begin{aligned}
  V(M_t) &= t^2\,\sigma_1^2 + (1 - t)^2\,\sigma_2^2 \\
  &= t^2\sigma_1^2 + \left(1 - 2t + t^2\right)\sigma_2^2 \\
  &= \left(\sigma_1^2 + \sigma_2^2\right)t^2 - 2\sigma_2^2\,t + \sigma_2^2.
  \end{aligned}
  $$

  > **3. Démarche.** Trinôme de coefficient dominant positif : minimum en $t^* = -\dfrac{b}{2a}$. On calcule la valeur du minimum, puis son inverse.

  **Étape 1 : minimum du trinôme.** Le coefficient de $t^2$ est $\sigma_1^2 + \sigma_2^2 > 0$ : le trinôme est minimal en

  $$
  \begin{aligned}
  t^* &= \frac{2\sigma_2^2}{2\left(\sigma_1^2 + \sigma_2^2\right)} \\
  &= \frac{\sigma_2^2}{\sigma_1^2 + \sigma_2^2},
  \end{aligned}
  $$

  et alors

  $$
  1 - t^* = \frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2}.
  $$

  **Étape 2 : variance minimale.**

  $$
  \begin{aligned}
  V^* &= (t^*)^2\sigma_1^2 + (1 - t^*)^2\sigma_2^2 \\
  &= \frac{\sigma_2^4\,\sigma_1^2 + \sigma_1^4\,\sigma_2^2}{\left(\sigma_1^2 + \sigma_2^2\right)^2} \\
  &= \frac{\sigma_1^2\,\sigma_2^2\left(\sigma_1^2 + \sigma_2^2\right)}{\left(\sigma_1^2 + \sigma_2^2\right)^2} \\
  &= \frac{\sigma_1^2\,\sigma_2^2}{\sigma_1^2 + \sigma_2^2}.
  \end{aligned}
  $$

  **Étape 3 : passer à l’inverse.** On obtient $\dfrac{1}{V^*} = \dfrac{\sigma_1^2 + \sigma_2^2}{\sigma_1^2\,\sigma_2^2} = \dfrac{1}{\sigma_2^2} + \dfrac{1}{\sigma_1^2}$.

  > **4. Démarche.** $\dfrac{1}{V^*}$ est la somme de $\dfrac{1}{\sigma_1^2}$ et d’un nombre strictement positif.

  **Étape 1 : comparaison avec $\sigma_1^2$.** On ajoute un nombre strictement positif :

  $$
  \frac{1}{V^*} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2} > \frac{1}{\sigma_1^2}.
  $$

  La fonction inverse est strictement décroissante sur $\interoo{0}{+\infty}$, donc $V^* < \sigma_1^2$.

  **Étape 2 : comparaison avec $\sigma_2^2$.** Le même raisonnement donne $V^* < \sigma_2^2$.

  **Étape 3 : interprétation.** La mesure combinée est plus précise que la meilleure des deux mesures : même un instrument moins précis apporte de l’information. Les **précisions** $\dfrac{1}{\sigma^2}$ s’additionnent.

  **Conclusion.** $V^*$ est strictement inférieure à chacune des deux variances. Le poids de $M_1$ est $t^* = \dfrac{\sigma_2^2}{\sigma_1^2 + \sigma_2^2}$. Il est d’autant plus grand que $\sigma_1$ est petit : l’instrument le plus précis reçoit le plus grand poids.

  > **5. Démarche.** Application numérique, puis comparaison avec $t = \dfrac{1}{2}$ dans la formule de la question 2.

  $\sigma_1^2 = 0{,}09$ et $\sigma_2^2 = 0{,}16$. $t^* = \dfrac{0{,}16}{0{,}25} = 0{,}64$, $V^* = \dfrac{0{,}09 \times 0{,}16}{0{,}25} = 0{,}057\,6$, et l’écart type vaut $\sqrt{0{,}057\,6} = 0{,}24$ mm.

  Pour la moyenne simple : $V\left(M_{\frac{1}{2}}\right) = \dfrac{0{,}09 + 0{,}16}{4} = 0{,}062\,5$, soit un écart type de $0{,}25$ mm. La combinaison optimale est un peu meilleure, et les deux sont meilleures que $M_1$ seule ($0{,}3$ mm).

  > **6. Démarche.** Inégalité de Bienaymé-Tchebychev avec $\delta = 0{,}5$, l’espérance étant $\ell$.

  On applique l’inégalité de Bienaymé-Tchebychev avec $\delta = 0{,}5$, donc $\delta^2 = 0{,}25$. L’espérance des deux variables est $\ell$.

  **Étape 1 : mesure combinée.**

  $$
  P\big(|M_{t^*} - \ell| \geq 0{,}5\big) \leq \frac{0{,}057\,6}{0{,}25} = 0{,}230\,4.
  $$

  **Étape 2 : premier instrument seul.**

  $$
  P\big(|M_1 - \ell| \geq 0{,}5\big) \leq \frac{0{,}09}{0{,}25} = 0{,}36.
  $$

  **Conclusion.** Le majorant est plus petit pour la mesure combinée.

  > **7.a. Démarche.** La moyenne de $n$ mesures indépendantes de variance $\sigma_1^2$ a pour variance $\dfrac{\sigma_1^2}{n}$.

  **Étape 1 : variance de la moyenne.** La moyenne de $n$ mesures indépendantes de variance $\sigma_1^2 = 0{,}09$ a pour variance

  $$
  V\left(\overline{M}_n\right) = \frac{0{,}09}{n}.
  $$

  **Étape 2 : inéquation.**

  $$
  \begin{aligned}
  \frac{0{,}09}{n} \leq 0{,}057\,6 &\iff n \geq \frac{0{,}09}{0{,}057\,6} \\
  &\iff n \geq 1{,}562\,5.
  \end{aligned}
  $$

  **Conclusion.** Il faut $n \geq 2$ : deux mesures avec le premier instrument valent mieux que la combinaison optimale des deux instruments.

  > **7.b. Démarche.** On écrit l’inégalité avec $\delta = 0{,}1$ et on choisit $n$ pour que la majoration soit inférieure à $0{,}05$.

  $$
  \begin{aligned}
  & P\left(\left|\overline{M}_n - \ell\right| \geq 0{,}1\right) \leq \frac{0{,}09}{n \times 0{,}01} = \frac{9}{n} \leq 0{,}05 \\
  \iff\ & n \geq 180.
  \end{aligned}
  $$

  Avec $180$ mesures, l’inégalité garantit le résultat.

  > **8. Démarche.** $A$ et $B$ sont deux mesures indépendantes d’espérance $\ell$, de variances connues : on applique la partie A.

  **Étape 1 : les variances et le meilleur poids.** $V(A) = \dfrac{0{,}09}{4} = 0{,}022\,5$ et $V(B) = \dfrac{0{,}16}{9} \approx 0{,}017\,8$. La meilleure combinaison est $t\,A + (1 - t)\,B$ avec

  $$
  \begin{aligned}
  t &= \frac{V(B)}{V(A) + V(B)} \\
  &= \frac{\frac{0{,}16}{9}}{0{,}022\,5 + \frac{0{,}16}{9}} \approx 0{,}44.
  \end{aligned}
  $$

  **Étape 2 : variance du résultat.** La variance de cette combinaison vaut $\dfrac{V(A)\,V(B)}{V(A) + V(B)} \approx 0{,}009\,93$, soit un écart type d’environ $0{,}10$ mm. Le laboratoire B, avec un instrument moins précis mais plus de mesures, reçoit le plus grand poids ($0{,}56$) : ce qui compte est la variance du résultat fourni, pas la précision de l’instrument seul.

  **À retenir.** Pour combiner des mesures indépendantes et justes en moyenne, on choisit les poids qui minimisent la variance : ils sont proportionnels aux précisions $\dfrac{1}{\sigma^2}$, et les précisions s’additionnent. Moyenner $n$ mesures indépendantes divise la variance par $n$.
---
