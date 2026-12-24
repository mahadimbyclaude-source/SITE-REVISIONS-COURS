---
titre: Le paradoxe des deux enfants
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 1
enonce: |
  On s’intéresse aux familles de deux enfants. On suppose que chaque enfant est un garçon ou une fille avec la même probabilité, qu’il est né un jour quelconque de la semaine avec la même probabilité, et que les deux enfants d’une famille sont indépendants l’un de l’autre. On choisit une famille de deux enfants au hasard.

  **Partie A — Sans les jours de naissance.**

  1. Décrire l’univers, en notant par exemple $GF$ l’issue « l’aîné est un garçon et le cadet une fille ». Justifier que les issues sont équiprobables.
  2. On sait que l’aîné est un garçon. Quelle est la probabilité que les deux enfants soient des garçons ?
  3. On sait que la famille a au moins un garçon. Quelle est la probabilité que les deux enfants soient des garçons ? Expliquer pourquoi le résultat diffère de celui de la question 2.
  4. Les événements « l’aîné est un garçon » et « le cadet est un garçon » sont-ils indépendants ? Et les événements « la famille a au moins un garçon » et « la famille a au moins une fille » ?

  **Partie B — Le garçon né un mardi.**

  Chaque enfant est maintenant décrit par son sexe **et** son jour de naissance.

  5. Combien l’univers compte-t-il d’issues ? Justifier qu’elles sont équiprobables.
  6. On note $M$ l’événement « la famille a au moins un garçon né un mardi » et $D$ l’événement « les deux enfants sont des garçons ». Montrer que $P(M) = \dfrac{27}{196}$.
  7. Montrer que $P(D \cap M) = \dfrac{13}{196}$, puis calculer $P_M(D)$. Comparer avec la question 3.
  8. On remplace « né un mardi » par une caractéristique que possède une proportion $r$ des garçons ($0 < r \leq 1$), indépendamment de tout le reste. On note $M_r$ l’événement « la famille a au moins un garçon qui possède cette caractéristique ».
     1. Montrer que $P_{M_r}(D) = \dfrac{2 - r}{4 - r}$.
     2. Retrouver les résultats des questions 3 et 7, puis dire de quelle valeur $P_{M_r}(D)$ se rapproche quand $r$ est très proche de $0$. Interpréter.
indices:
  - |
    Piste générale : écris chaque issue comme un couple (aîné, cadet). Les issues étant équiprobables, $P_B(A) = \dfrac{\text{nombre d’issues de } A \cap B}{\text{nombre d’issues de } B}$. En partie B, chaque enfant a $2 \times 7 = 14$ « profils » possibles.
  - |
    Plus précis : pour $M$, passe par l’événement contraire « aucun enfant n’est un garçon né un mardi » : chaque enfant a alors $13$ profils possibles sur $14$. Pour $D \cap M$, enlève des $7 \times 7$ familles de deux garçons celles où aucun n’est né un mardi. Pour la question 8, chaque enfant est « un garçon avec la caractéristique » avec la probabilité $\dfrac{r}{2}$, indépendamment de l’autre.
correction: |
  **Partie A.**

  > **1. Démarche.** On liste les couples (aîné, cadet). Chaque enfant est un garçon ou une fille avec la probabilité $\dfrac{1}{2}$, indépendamment de l’autre : la probabilité d’un couple est le produit des probabilités.

  $\Omega = \{GG \,;\, GF \,;\, FG \,;\, FF\}$. Chaque issue a pour probabilité $\dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$ : les issues sont équiprobables.

  > **2. Démarche.** On note $A$ « l’aîné est un garçon » et $D$ « deux garçons ». En situation d’équiprobabilité, une probabilité conditionnelle se calcule en se restreignant aux issues de l’événement connu.

  $A = \{GG \,;\, GF\}$ et $A \cap D = \{GG\}$, donc $P_A(D) = \dfrac{1}{2}$.

  > **3. Démarche.** Même méthode avec $B$ « au moins un garçon ». Pour comprendre la différence, on compare les issues qui restent possibles dans chaque cas.

  $B = \{GG \,;\, GF \,;\, FG\}$ et $B \cap D = \{GG\}$, donc $P_B(D) = \dfrac{1}{3}$.

  Dans la question 2, l’information porte sur un enfant **précis** (l’aîné) : seul le sexe du cadet reste inconnu, d’où $\dfrac{1}{2}$. Ici, l’information « au moins un garçon » élimine seulement l’issue $FF$ : il reste trois issues équiprobables, dont une seule donne deux garçons.

  > **4. Démarche.** On applique la méthode du cours : on compare $P(E \cap F)$ et $P(E) \times P(F)$.

  **Étape 1 : « l’aîné est un garçon » et « le cadet est un garçon ».** Ce sont les événements $\{GG \,;\, GF\}$ et $\{GG \,;\, FG\}$. Chacun a pour probabilité $\dfrac{2}{4} = \dfrac{1}{2}$, et leur intersection $\{GG\}$ a pour probabilité $\dfrac{1}{4}$. Or

  $$
  \frac{1}{2} \times \frac{1}{2} = \frac{1}{4} :
  $$

  ces deux événements sont **indépendants**. C’est l’hypothèse de l’énoncé.

  **Étape 2 : « au moins un garçon » et « au moins une fille ».** Chacun contient $3$ issues sur $4$, donc a pour probabilité $\dfrac{3}{4}$. Leur intersection $\{GF \,;\, FG\}$ a pour probabilité $\dfrac{2}{4} = \dfrac{8}{16}$. Or

  $$
  \frac{3}{4} \times \frac{3}{4} = \frac{9}{16} \neq \frac{8}{16} :
  $$

  ces deux événements ne sont **pas indépendants**.

  **Partie B.**

  > **5. Démarche.** On compte les profils possibles d’un enfant (sexe et jour), puis les couples de profils.

  Un enfant a $2 \times 7 = 14$ profils possibles, chacun de probabilité $\dfrac{1}{2} \times \dfrac{1}{7} = \dfrac{1}{14}$. Les deux enfants étant indépendants, l’univers compte $14 \times 14 = 196$ couples, chacun de probabilité $\dfrac{1}{14} \times \dfrac{1}{14} = \dfrac{1}{196}$ : les issues sont équiprobables.

  > **6. Démarche.** « Au moins un » se traite par l’événement contraire : $\overline{M}$ signifie « aucun des deux enfants n’est un garçon né un mardi ».

  Pour un enfant, $13$ profils sur $14$ ne sont pas « garçon né un mardi ». L’événement $\overline{M}$ compte donc $13 \times 13 = 169$ issues, et

  $$
  P(M) = 1 - \frac{169}{196} = \frac{27}{196}.
  $$

  > **7. Démarche.** $D \cap M$ : deux garçons, dont au moins un né un mardi. On compte les familles de deux garçons, puis on retire celles où aucun garçon n’est né un mardi.

  **Étape 1 : compter les familles.** Il y a $7 \times 7 = 49$ familles de deux garçons, dont $6 \times 6 = 36$ sans garçon né un mardi. Donc $D \cap M$ compte $49 - 36 = 13$ issues, et $P(D \cap M) = \dfrac{13}{196}$.

  **Étape 2 : probabilité conditionnelle.**

  $$
  \begin{aligned}
  P_M(D) &= \frac{P(D \cap M)}{P(M)} \\
  &= \frac{\frac{13}{196}}{\frac{27}{196}} \\
  &= \frac{13}{27} \approx 0{,}48.
  \end{aligned}
  $$

  **Étape 3 : comparer.** C’est nettement plus que $\dfrac{1}{3}$ (question 3), et presque $\dfrac{1}{2}$. Explication : une famille de deux garçons a deux « chances » d’avoir un garçon né un mardi, alors qu’une famille d’un seul garçon n’en a qu’une. Parmi les familles de $M$, celles de deux garçons sont donc plus représentées.

  > **8.a. Démarche.** On reprend le raisonnement de la partie B avec des probabilités au lieu de dénombrements : chaque enfant est « un garçon avec la caractéristique » avec la probabilité $\dfrac{1}{2} \times r = \dfrac{r}{2}$, et les enfants sont indépendants, donc on multiplie.

  **Étape 1 : calcul de $P(M_r)$.** L’événement contraire $\overline{M_r}$ est « aucun des deux enfants n’est un garçon avec la caractéristique ». Pour chaque enfant, cela arrive avec la probabilité $1 - \dfrac{r}{2}$, et les enfants sont indépendants :

  $$
  \begin{aligned}
  P(M_r) &= 1 - \left(1 - \frac{r}{2}\right)^2 \\
  &= 1 - 1 + r - \frac{r^2}{4} \\
  &= r - \frac{r^2}{4} \\
  &= \frac{r(4 - r)}{4}.
  \end{aligned}
  $$

  **Étape 2 : deux garçons sans la caractéristique.** Chaque enfant est un garçon sans la caractéristique avec la probabilité $\dfrac{1}{2}(1 - r) = \dfrac{1 - r}{2}$, donc

  $$
  P(D \cap \overline{M_r}) = \left(\frac{1 - r}{2}\right)^2 = \frac{(1 - r)^2}{4}.
  $$

  **Étape 3 : calcul de $P(D \cap M_r)$.** Comme $P(D) = \dfrac{1}{4}$ :

  $$
  \begin{aligned}
  P(D \cap M_r) &= P(D) - P(D \cap \overline{M_r}) \\
  &= \frac{1 - (1 - r)^2}{4} \\
  &= \frac{2r - r^2}{4} \\
  &= \frac{r(2 - r)}{4}.
  \end{aligned}
  $$

  **Étape 4 : probabilité conditionnelle.** Les dénominateurs $4$ et le facteur $r$ se simplifient :

  $$
  \begin{aligned}
  P_{M_r}(D) &= \frac{P(D \cap M_r)}{P(M_r)} \\
  &= \frac{r(2 - r)}{r(4 - r)} \\
  &= \frac{2 - r}{4 - r}.
  \end{aligned}
  $$

  > **8.b. Démarche.** On remplace $r$ par les valeurs des situations précédentes, puis on regarde ce que devient la formule quand $r$ est très petit.

  **Étape 1 : trois valeurs de $r$.**

  - Pour $r = 1$, tous les garçons ont la caractéristique : $M_1$ = « au moins un garçon », et $\dfrac{2 - 1}{4 - 1} = \dfrac{1}{3}$ (question 3).
  - Pour $r = \dfrac{1}{7}$ (né un mardi) : $\dfrac{2 - \frac{1}{7}}{4 - \frac{1}{7}} = \dfrac{\frac{13}{7}}{\frac{27}{7}} = \dfrac{13}{27}$ (question 7).
  - Quand $r$ est très proche de $0$, $\dfrac{2 - r}{4 - r}$ se rapproche de $\dfrac{2}{4} = \dfrac{1}{2}$.

  Interprétation : une caractéristique très rare désigne, en pratique, **un enfant précis** ; on se retrouve dans la situation de la question 2, où l’on connaît le sexe d’un enfant identifié.

  **À retenir.** Une probabilité conditionnelle dépend de l’information exacte dont on dispose, pas seulement de son « allure » : « l’aîné est un garçon », « au moins un garçon » et « au moins un garçon né un mardi » donnent trois réponses différentes. En situation d’équiprobabilité, on calcule $P_B(A)$ en comptant les issues de $A \cap B$ parmi celles de $B$, et « au moins un » se traite par l’événement contraire.
---
