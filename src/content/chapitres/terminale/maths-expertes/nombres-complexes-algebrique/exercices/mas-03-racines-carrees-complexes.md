---
titre: Racines carrées d’un nombre complexe
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - nombres-complexes-algebrique
ordre: 3
enonce: |
  En cours, on résout les équations du second degré **à coefficients réels**. On va résoudre une équation à coefficients complexes, ce qui demande de savoir calculer les racines carrées d’un nombre complexe quelconque.

  Pour un nombre complexe $Z$, on appelle **racine carrée** de $Z$ tout nombre complexe $w$ tel que $w^2 = Z$.

  **Partie A. Une méthode algébrique**

  1. Soit $Z = A + B\mathrm{i}$ ($A$, $B$ réels) et $w = x + y\mathrm{i}$ ($x$, $y$ réels). Montrer que $w^2 = Z$ si et seulement si
     $$
     x^2 - y^2 = A, \qquad 2xy = B \qquad \text{et} \qquad x^2 + y^2 = |Z|.
     $$
     On pourra remarquer que, si $w^2 = Z$, alors $|w|^2 = |Z|$.
  2. Déterminer les racines carrées de $-15 + 8\mathrm{i}$.
  3. Déterminer de même les racines carrées de $-3 - 4\mathrm{i}$, puis celles de $\mathrm{i}$.

  **Partie B. Une équation du second degré à coefficients complexes**

  On considère l’équation $(E) : z^2 - (3 + 2\mathrm{i})z + 5 + \mathrm{i} = 0$.

  4. Montrer que, pour tout nombre complexe $z$,
     $$
     z^2 - (3 + 2\mathrm{i})z + 5 + \mathrm{i} = \left(z - \frac{3 + 2\mathrm{i}}{2}\right)^2 - \frac{\Delta}{4}, \qquad \text{avec} \qquad \Delta = -15 + 8\mathrm{i}.
     $$
  5. En déduire les solutions de $(E)$. Vérifier que leur somme vaut $3 + 2\mathrm{i}$ et leur produit $5 + \mathrm{i}$.
  6. Pourquoi les solutions de $(E)$ ne sont-elles pas conjuguées, contrairement à ce qui se passe pour une équation à coefficients réels de discriminant négatif ?

  **Partie C. Une équation de degré 4**

  7. Résoudre dans $\C$ l’équation $z^4 = -7 - 24\mathrm{i}$. On pourra commencer par chercher les valeurs possibles de $z^2$.
indices:
  - |
    Piste générale : deux nombres complexes sont égaux si et seulement s’ils ont mêmes parties réelles et mêmes parties imaginaires. La troisième équation donne $x^2 + y^2$ ; avec la première, on obtient $x^2$ et $y^2$, puis le signe de $xy$ est donné par celui de $B$.
  - |
    Plus précis : pour $-15 + 8\mathrm{i}$, on trouve $x^2 = 1$ et $y^2 = 16$, avec $xy > 0$. Pour la partie B, $\left(z - \dfrac{3 + 2\mathrm{i}}{2}\right)^2 = \left(\dfrac{1 + 4\mathrm{i}}{2}\right)^2$ ; utilise $a^2 - b^2 = (a - b)(a + b)$. Pour la partie C, $z^2$ est une racine carrée de $-7 - 24\mathrm{i}$.
correction: |
  > **1. Démarche.** On identifie parties réelles et imaginaires de $w^2$ et $Z$ ; la troisième équation vient des modules. Pour la réciproque, les deux premières suffisent.

  **Étape 1 : identifier.** $w^2 = x^2 - y^2 + 2xy\,\mathrm{i}$. Par identification des parties réelles et imaginaires :

  $$
  w^2 = Z \iff \begin{cases} x^2 - y^2 = A \\ 2xy = B \end{cases}
  $$

  **Étape 2 : ajouter l’équation des modules.** Si $w^2 = Z$, alors $|w|^2 = \left|w^2\right| = |Z|$, c’est-à-dire $x^2 + y^2 = |Z|$ : les trois équations sont vérifiées. Réciproquement, si les trois équations sont vérifiées, les deux premières donnent $w^2 = Z$. Ainsi

  $$
  w^2 = Z \iff \begin{cases} x^2 - y^2 = A \\ 2xy = B \\ x^2 + y^2 = |Z| \end{cases}
  $$

  **Conclusion.** L’équivalence est démontrée ; la troisième équation est redondante, mais elle simplifie beaucoup les calculs.

  > **2. Démarche.** On écrit le système, on obtient $x^2$ et $y^2$ en combinant la première et la troisième équation, puis on choisit les signes avec $2xy = 8$.

  **Étape 1 : le système.** On a $|-15 + 8\mathrm{i}| = \sqrt{225 + 64} = \sqrt{289} = 17$. D’après la question 1, $x + \mathrm{i}y$ est une racine carrée de $-15 + 8\mathrm{i}$ si et seulement si

  $$
  \begin{cases} x^2 - y^2 = -15 \\ 2xy = 8 \\ x^2 + y^2 = 17 \end{cases}
  $$

  **Étape 2 : résolution.** On remplace la première équation par $L_1 + L_3$ et la troisième par $L_3 - L_1$ :

  $$
  \begin{aligned}
  & \begin{cases} x^2 - y^2 = -15 \\ 2xy = 8 \\ x^2 + y^2 = 17 \end{cases} \\
  \iff\ & \begin{cases} 2x^2 = 2 \\ xy = 4 \\ 2y^2 = 32 \end{cases} \\
  \iff\ & \begin{cases} x = \pm 1 \\ xy = 4 \\ y = \pm 4 \end{cases}
  \end{aligned}
  $$

  **Étape 3 : choix des signes.** Comme $xy = 4 > 0$, $x$ et $y$ ont le même signe :

  $$
  \begin{cases} x = 1 \\ y = 4 \end{cases}
  \ \text{ou}\
  \begin{cases} x = -1 \\ y = -4 \end{cases}
  $$

  **Conclusion.** Les racines carrées de $-15 + 8\mathrm{i}$ sont $1 + 4\mathrm{i}$ et $-1 - 4\mathrm{i}$.

  *Vérification :* $(1 + 4\mathrm{i})^2 = 1 + 8\mathrm{i} - 16 = -15 + 8\mathrm{i}$.

  > **3. Démarche.** Même méthode ; le signe de $B$ décide si $x$ et $y$ ont le même signe ou des signes contraires.

  **Étape 1 : racines carrées de $-3 - 4\mathrm{i}$.** Pour $-3 - 4\mathrm{i}$, de module $5$ :

  $$
  \begin{cases} x^2 - y^2 = -3 \\ 2xy = -4 \\ x^2 + y^2 = 5 \end{cases}
  \iff
  \begin{cases} x^2 = 1 \\ xy = -2 \\ y^2 = 4 \end{cases}
  $$

  Comme $xy < 0$, $x$ et $y$ sont de signes contraires. Les racines carrées sont $1 - 2\mathrm{i}$ et $-1 + 2\mathrm{i}$.

  **Étape 2 : racines carrées de $\mathrm{i}$.** Pour $\mathrm{i}$, de module $1$ :

  $$
  \begin{cases} x^2 - y^2 = 0 \\ 2xy = 1 \\ x^2 + y^2 = 1 \end{cases}
  \iff
  \begin{cases} x^2 = \dfrac{1}{2} \\[4pt] xy = \dfrac{1}{2} \\[4pt] y^2 = \dfrac{1}{2} \end{cases}
  $$

  Comme $xy > 0$, $x$ et $y$ ont le même signe. Les racines carrées sont $\dfrac{\sqrt{2}}{2}(1 + \mathrm{i})$ et $-\dfrac{\sqrt{2}}{2}(1 + \mathrm{i})$.

  > **4. Démarche.** On développe le membre de droite et on compare.

  **Étape 1 : développer le carré.** On a $(3 + 2\mathrm{i})^2 = 9 + 12\mathrm{i} - 4 = 5 + 12\mathrm{i}$, donc

  $$
  \begin{aligned}
  \left(z - \frac{3 + 2\mathrm{i}}{2}\right)^2 &= z^2 - (3 + 2\mathrm{i})z + \frac{(3 + 2\mathrm{i})^2}{4} \\
  &= z^2 - (3 + 2\mathrm{i})z + \frac{5 + 12\mathrm{i}}{4}.
  \end{aligned}
  $$

  **Étape 2 : retrancher $\dfrac{\Delta}{4}$.** Avec $\Delta = -15 + 8\mathrm{i}$ :

  $$
  \begin{aligned}
  \frac{5 + 12\mathrm{i}}{4} - \frac{\Delta}{4} &= \frac{5 + 12\mathrm{i} + 15 - 8\mathrm{i}}{4} \\
  &= \frac{20 + 4\mathrm{i}}{4} \\
  &= 5 + \mathrm{i}.
  \end{aligned}
  $$

  **Conclusion.** Pour tout complexe $z$ :

  $$
  \begin{aligned}
  & z^2 - (3 + 2\mathrm{i})z + 5 + \mathrm{i} \\
  =\ & \left(z - \frac{3 + 2\mathrm{i}}{2}\right)^2 - \frac{\Delta}{4}.
  \end{aligned}
  $$

  *Remarque :* c’est la forme canonique, avec $\Delta = (3 + 2\mathrm{i})^2 - 4(5 + \mathrm{i})$, comme dans le cas réel.

  > **5. Démarche.** On écrit $\dfrac{\Delta}{4}$ comme un carré grâce à la question 2, puis on factorise une différence de deux carrés.

  **Étape 1 : factoriser.** D’après la question 2, $\Delta = (1 + 4\mathrm{i})^2$, donc $\dfrac{\Delta}{4} = \left(\dfrac{1 + 4\mathrm{i}}{2}\right)^2$ et

  $$
  \begin{aligned}
  & (E) \\
  \iff\ & \left(z - \frac{3 + 2\mathrm{i}}{2} - \frac{1 + 4\mathrm{i}}{2}\right)\left(z - \frac{3 + 2\mathrm{i}}{2} + \frac{1 + 4\mathrm{i}}{2}\right) = 0 \\
  \iff\ & (z - 2 - 3\mathrm{i})(z - 1 + \mathrm{i}) = 0.
  \end{aligned}
  $$

  **Conclusion.** Un produit est nul si et seulement si l’un des facteurs est nul : les solutions sont $z_1 = 2 + 3\mathrm{i}$ et $z_2 = 1 - \mathrm{i}$.

  Vérification : $z_1 + z_2 = 3 + 2\mathrm{i}$ et $z_1z_2 = 2 - 2\mathrm{i} + 3\mathrm{i} - 3\mathrm{i}^2 = 5 + \mathrm{i}$.

  > **6. Démarche.** On regarde d’où vient la propriété dans le cas réel : si $P$ est à coefficients réels, $\overline{P(z)} = P(\overline{z})$.

  **Étape 1 : d’où vient la propriété dans le cas réel ?** Si $P$ est un polynôme à coefficients réels, alors $\overline{P(z)} = P\left(\overline{z}\right)$. Donc, si $P(z) = 0$, on a aussi $P\left(\overline{z}\right) = 0$ : le conjugué d’une solution est une solution.

  **Étape 2 : pourquoi elle ne s’applique pas ici.** Les coefficients $-(3 + 2\mathrm{i})$ et $5 + \mathrm{i}$ ne sont pas réels : l’égalité $\overline{P(z)} = P\left(\overline{z}\right)$ n’est plus vraie.

  **Conclusion.** Il n’y a pas de contradiction : $\overline{z_1} = 2 - 3\mathrm{i}$ n’est pas solution.

  *Vérification :* si $z_1$ et $z_2$ étaient conjugués, leur produit serait réel. Or $z_1z_2 = 5 + \mathrm{i}$ ne l’est pas.

  > **7. Démarche.** $z^4 = \left(z^2\right)^2$ : $z^2$ est une racine carrée de $-7 - 24\mathrm{i}$, et $z$ une racine carrée de $z^2$. On applique deux fois la méthode de la partie A.

  **Étape 1 : racines carrées de $-7 - 24\mathrm{i}$.** Son module est $\sqrt{49 + 576} = 25$ :

  $$
  \begin{cases} x^2 - y^2 = -7 \\ 2xy = -24 \\ x^2 + y^2 = 25 \end{cases}
  \iff
  \begin{cases} x^2 = 9 \\ xy = -12 \\ y^2 = 16 \end{cases}
  $$

  Comme $xy < 0$, $x$ et $y$ sont de signes contraires : ce sont $3 - 4\mathrm{i}$ et $-3 + 4\mathrm{i}$.

  **Étape 2 : se ramener à deux équations.** Comme $z^4 = \left(z^2\right)^2$, on a $z^4 = -7 - 24\mathrm{i}$ si et seulement si $z^2 = 3 - 4\mathrm{i}$ ou $z^2 = -3 + 4\mathrm{i}$.

  **Étape 3 : résoudre $z^2 = 3 - 4\mathrm{i}$.** Le module de $3 - 4\mathrm{i}$ est $5$ :

  $$
  \begin{cases} x^2 - y^2 = 3 \\ 2xy = -4 \\ x^2 + y^2 = 5 \end{cases}
  \iff
  \begin{cases} x^2 = 4 \\ xy = -2 \\ y^2 = 1 \end{cases}
  $$

  Comme $xy < 0$, $z = 2 - \mathrm{i}$ ou $z = -2 + \mathrm{i}$.

  **Étape 4 : résoudre $z^2 = -3 + 4\mathrm{i}$.** Le module est encore $5$ :

  $$
  \begin{cases} x^2 - y^2 = -3 \\ 2xy = 4 \\ x^2 + y^2 = 5 \end{cases}
  \iff
  \begin{cases} x^2 = 1 \\ xy = 2 \\ y^2 = 4 \end{cases}
  $$

  Comme $xy > 0$, $z = 1 + 2\mathrm{i}$ ou $z = -1 - 2\mathrm{i}$.

  **Conclusion.** L’équation a quatre solutions : $2 - \mathrm{i}$, $-2 + \mathrm{i}$, $1 + 2\mathrm{i}$ et $-1 - 2\mathrm{i}$. Vérification : $(1 + 2\mathrm{i})^2 = -3 + 4\mathrm{i}$ et $(-3 + 4\mathrm{i})^2 = 9 - 24\mathrm{i} - 16 = -7 - 24\mathrm{i}$.

  **À retenir.** Pour trouver les racines carrées de $Z$, on pose $w = x + y\mathrm{i}$ et on utilise $x^2 - y^2 = \operatorname{Re}(Z)$, $x^2 + y^2 = |Z|$, puis le signe de $2xy = \operatorname{Im}(Z)$. Un nombre complexe non nul a exactement deux racines carrées, opposées.
---
