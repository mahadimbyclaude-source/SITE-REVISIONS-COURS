---
titre: Le filtre anti-spam
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - probabilites-conditionnelles
ordre: 7
enonce: |
  Une messagerie reçoit des courriels dont $40\ \%$ sont des spams. Un filtre analyse chaque courriel :

  - un spam est signalé par le filtre avec la probabilité $0{,}95$ ;
  - un courriel normal est signalé par erreur avec la probabilité $0{,}05$.

  On choisit un courriel au hasard. On note $S$ l’événement « c’est un spam » et $F$ l’événement « le filtre le signale ».

  **Partie A — Un seul filtre.**

  1. Construire l’arbre pondéré, puis montrer que $P(F) = 0{,}41$.
  2. Un courriel est signalé. Quelle est la probabilité que ce soit un spam ? Donner la valeur exacte sous forme de fraction irréductible, puis une valeur approchée à $10^{-3}$ près.
  3. Un courriel n’est pas signalé. Quelle est la probabilité que ce soit un courriel normal ?
  4. Sur $1\,000$ courriels signalés, combien de courriels normaux peut-on s’attendre à trouver ?

  **Partie B — Deux filtres.**

  Pour réduire les erreurs, on fait passer chaque courriel par deux filtres identiques au premier, qui fonctionnent indépendamment l’un de l’autre : un spam est signalé par chacun avec la probabilité $0{,}95$, et un courriel normal par chacun avec la probabilité $0{,}05$. Un courriel n’est rangé dans le dossier « Spams » que s’il est signalé par **les deux** filtres. On note $D$ cet événement.

  5. Montrer que $P_S(D) = 0{,}9025$ et que $P_{\overline{S}}(D) = 0{,}0025$.
  6. Calculer $P(D)$, puis la probabilité qu’un courriel rangé dans le dossier « Spams » soit vraiment un spam, arrondie à $10^{-4}$.
  7. Comparer la proportion de spams qui arrivent dans la boîte de réception avec un filtre et avec deux filtres. Quel est l’inconvénient du double filtre ?
indices:
  - |
    Partie A : premier niveau $S$ ou $\overline{S}$, deuxième niveau $F$ ou $\overline{F}$, puis formule des probabilités totales. Les questions 2 à 4 demandent des probabilités « inverses » : sachant ce que fait le filtre, on cherche la nature du courriel.
  - |
    Question 5 : pour un spam, les deux filtres le signalent indépendamment, donc on multiplie $0{,}95 \times 0{,}95$. Question 7 : un spam arrive dans la boîte de réception s’il n’est pas rangé dans les spams ; compare $P(S \cap \overline{F})$ et $P(S \cap \overline{D})$.
correction: |
  **Partie A.**

  > **1. Démarche.** On construit l’arbre $S$ puis $F$, puis on additionne les deux chemins qui mènent à $F$ (formule des probabilités totales).

  - Premier niveau : $S$ avec $0{,}4$, et $\overline{S}$ avec $0{,}6$.
  - Après $S$ : $F$ avec $0{,}95$, et $\overline{F}$ avec $0{,}05$.
  - Après $\overline{S}$ : $F$ avec $0{,}05$, et $\overline{F}$ avec $0{,}95$.

  $$
  P(F) = P(S \cap F) + P(\overline{S} \cap F) = 0{,}4 \times 0{,}95 + 0{,}6 \times 0{,}05 = 0{,}38 + 0{,}03 = 0{,}41.
  $$

  > **2. Démarche.** On sait que le courriel est signalé et on cherche s’il s’agit d’un spam : on remonte l’arbre.

  $$
  P_F(S) = \frac{P(S \cap F)}{P(F)} = \frac{0{,}38}{0{,}41} = \frac{38}{41} \approx 0{,}927.
  $$

  > **3. Démarche.** Même méthode, avec l’événement contraire : $P(\overline{F}) = 1 - 0{,}41 = 0{,}59$.

  $$
  P_{\overline{F}}(\overline{S}) = \frac{P(\overline{S} \cap \overline{F})}{P(\overline{F})} = \frac{0{,}6 \times 0{,}95}{0{,}59} = \frac{0{,}57}{0{,}59} = \frac{57}{59} \approx 0{,}966.
  $$

  > **4. Démarche.** Parmi les courriels signalés, la proportion de courriels normaux est $P_F(\overline{S}) = 1 - P_F(S)$. On la multiplie par $1\,000$.

  $P_F(\overline{S}) = 1 - \dfrac{38}{41} = \dfrac{3}{41}$, et $1\,000 \times \dfrac{3}{41} \approx 73$. On peut s’attendre à environ $73$ courriels normaux parmi $1\,000$ courriels signalés.

  **Partie B.**

  > **5. Démarche.** Pour un spam, $D$ signifie « signalé par le premier filtre **et** par le second ». Les deux filtres sont indépendants : on multiplie les probabilités. Même raisonnement pour un courriel normal.

  $$
  P_S(D) = 0{,}95 \times 0{,}95 = 0{,}9025
  \qquad\text{et}\qquad
  P_{\overline{S}}(D) = 0{,}05 \times 0{,}05 = 0{,}0025.
  $$

  > **6. Démarche.** On reprend la formule des probabilités totales avec ces nouvelles probabilités conditionnelles, puis on remonte l’arbre comme à la question 2.

  $$
  P(D) = 0{,}4 \times 0{,}9025 + 0{,}6 \times 0{,}0025 = 0{,}361 + 0{,}0015 = 0{,}3625.
  $$

  $$
  P_D(S) = \frac{P(S \cap D)}{P(D)} = \frac{0{,}361}{0{,}3625} = \frac{722}{725} \approx 0{,}9959.
  $$

  Un courriel rangé dans les spams en est un dans plus de $99{,}5\ \%$ des cas, contre $92{,}7\ \%$ avec un seul filtre.

  > **7. Démarche.** Un spam arrive dans la boîte de réception quand il n’est pas rangé dans les spams. On compare $P(S \cap \overline{F})$ et $P(S \cap \overline{D})$.

  - Avec un filtre : $P(S \cap \overline{F}) = 0{,}4 \times 0{,}05 = 0{,}02$, soit $2\ \%$ des courriels reçus.
  - Avec deux filtres : $P_S(\overline{D}) = 1 - 0{,}9025 = 0{,}0975$, donc $P(S \cap \overline{D}) = 0{,}4 \times 0{,}0975 = 0{,}039$, soit $3{,}9\ \%$ des courriels reçus.

  Le double filtre ne range presque plus de courriels normaux dans les spams, mais il laisse passer presque deux fois plus de spams dans la boîte de réception.

  **À retenir.** Quand on observe un résultat (ici « signalé ») et qu’on cherche sa cause, on calcule une probabilité inverse : $P_F(S) = \dfrac{P(S \cap F)}{P(F)}$. Ne pas confondre $P_S(F)$, l’efficacité du filtre sur les spams, avec $P_F(S)$, la fiabilité d’un signalement.
---
