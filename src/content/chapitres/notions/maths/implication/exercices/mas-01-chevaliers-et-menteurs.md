---
titre: Chevaliers et menteurs
type: masochiste
difficulte: Très difficile
duree_estimee: 60
chapitres_mobilises:
  - implication
ordre: 1

enonce: |
  Sur une île vivent des **chevaliers**, qui disent toujours la vérité, et des **menteurs**, qui mentent toujours. Chaque habitant est soit un chevalier, soit un menteur. Pour un habitant $A$, on note $C_A$ la proposition « $A$ est un chevalier ».

  **Partie A. Le principe**

  1. Un habitant $A$ affirme une proposition $P$. Montrer que $C_A \iff P$ est vraie (on distinguera le cas où $A$ est un chevalier et celui où c’est un menteur).
  2. Montrer qu’aucun habitant ne peut dire « je suis un menteur ».
  3. Tout habitant peut dire « je suis un chevalier ». Pourquoi ? Que nous apprend cette phrase ?

  **Partie B. Énigmes**

  Dans chaque énigme, déterminer, si c’est possible, la nature de chaque habitant.

  4. $A$ dit : « $B$ est un menteur. » $B$ dit : « $A$ et moi sommes de la même espèce. »
  5. $A$ dit : « Si je suis un chevalier, alors $B$ est un chevalier. »
  6. $A$ dit : « Au moins l’un de nous deux est un menteur. »
  7. $A$ dit : « Je suis un chevalier si et seulement si $B$ est un chevalier. »
     - **a.** À l’aide d’un tableau de vérité, montrer que pour toutes propositions $P$ et $Q$, la proposition $\big(P \iff (P \iff Q)\big)$ a la même valeur de vérité que $Q$.
     - **b.** Résoudre l’énigme.

  **Partie C. Le bon chemin**

  8. Tu arrives à un carrefour : un seul des deux chemins mène au village. Un habitant est là, mais tu ne sais pas s’il est chevalier ou menteur. Tu lui demandes : « Si je te demandais si le chemin de gauche mène au village, répondrais-tu oui ? » Montrer que sa réponse est « oui » si et seulement si le chemin de gauche mène au village.

indices:
  - |
    Question 1 : un chevalier n’affirme que des propositions vraies, un menteur que des fausses ; dans les deux cas, $C_A$ et $P$ ont la même valeur de vérité. Ensuite, chaque énigme se traduit par une ou deux équivalences, qu’on teste avec les cas possibles.
  - |
    Question 5 : si $A$ est un menteur, l’implication « $C_A \Rightarrow C_B$ » est vraie. Question 8 : note $G$ la proposition « le chemin de gauche mène au village » ; l’habitant répondrait oui à « $G$ ? » si et seulement si $C_A \iff G$, puis utilise la question 7.a.

correction: |
  > **1. Démarche.** On traite les deux natures possibles de $A$.

  Si $A$ est un chevalier, $C_A$ est vraie et $P$ est vraie (il dit la vérité). Si $A$ est un menteur, $C_A$ est fausse et $P$ est fausse (il ment). Dans les deux cas, $C_A$ et $P$ ont la même valeur de vérité : $C_A \iff P$ est vraie.

  > **2. Démarche.** On applique le principe avec $P = \text{non}(C_A)$.

  Si $A$ disait « je suis un menteur », on aurait $C_A \iff \text{non}(C_A)$, ce qui est impossible : une proposition n’a jamais la même valeur de vérité que sa négation.

  > **3. Démarche.** Même principe avec $P = C_A$.

  Le principe donne $C_A \iff C_A$, qui est toujours vraie : un chevalier le dit sincèrement, un menteur le dit en mentant. Cette phrase ne nous apprend donc rien.

  > **4. Démarche.** On traduit les deux phrases, puis on teste les deux possibilités pour $B$.

  On a $C_A \iff \text{non}(C_B)$ et $C_B \iff (C_A \iff C_B)$.

  - Si $B$ est un chevalier : la seconde donne $C_A \iff C_B$ vraie, donc $A$ est un chevalier ; mais la première donne alors $C_A$ fausse. Contradiction.
  - Si $B$ est un menteur : la seconde donne $C_A \iff C_B$ fausse, donc $A$ est un chevalier ; la première est bien vérifiée ($C_A$ vraie et $\text{non}(C_B)$ vraie).

  $A$ est un chevalier et $B$ est un menteur.

  > **5. Démarche.** On traduit : $C_A \iff (C_A \Rightarrow C_B)$, puis on teste les deux possibilités pour $A$.

  Si $A$ était un menteur, $C_A$ serait fausse, donc l’implication $C_A \Rightarrow C_B$ serait vraie : on aurait « faux $\iff$ vrai », impossible. Donc $A$ est un chevalier, et l’implication $C_A \Rightarrow C_B$ est vraie avec $C_A$ vraie : $C_B$ est vraie. $A$ et $B$ sont deux chevaliers.

  > **6. Démarche.** On traduit : $C_A \iff \big(\text{non}(C_A) \text{ ou } \text{non}(C_B)\big)$.

  Si $A$ était un menteur, « $\text{non}(C_A)$ ou $\text{non}(C_B)$ » serait vraie, alors que $C_A$ est fausse : impossible. Donc $A$ est un chevalier, et « $\text{non}(C_A)$ ou $\text{non}(C_B)$ » est vraie avec $\text{non}(C_A)$ fausse : $\text{non}(C_B)$ est vraie. $A$ est un chevalier, $B$ un menteur.

  > **7.a. Démarche.** On calcule ligne par ligne.

  | $P$ | $Q$ | $P \iff Q$ | $P \iff (P \iff Q)$ |
  | --- | --- | --- | --- |
  | vraie | vraie | vraie | vraie |
  | vraie | fausse | fausse | fausse |
  | fausse | vraie | fausse | vraie |
  | fausse | fausse | vraie | fausse |

  La dernière colonne est identique à celle de $Q$.

  > **7.b. Démarche.** Le principe donne $C_A \iff (C_A \iff C_B)$, qu’on simplifie avec la question 7.a.

  D’après la question 7.a, $C_A \iff (C_A \iff C_B)$ a la même valeur que $C_B$ : donc $C_B$ est vraie, et $B$ est un chevalier. En revanche, on ne peut rien dire de $A$ : si $A$ est un chevalier, sa phrase « vrai $\iff$ vrai » est vraie ; si c’est un menteur, sa phrase « faux $\iff$ vrai » est fausse. Les deux cas sont possibles.

  > **8. Démarche.** On applique deux fois le principe de la question 1.

  **Étape 1 : ce que l’habitant répondrait à la question simple.** Notons $G$ la proposition « le chemin de gauche mène au village ». D’après la question 1, l’habitant $A$ répondrait « oui » à la question « $G$ ? » si et seulement si $C_A \iff G$ est vraie. Notons $R$ cette proposition : « il répondrait oui à la question $G$ ».

  **Étape 2 : ce qu’il répond à la vraie question.** On lui demande en fait « $R$ ? ». Toujours d’après la question 1, il répond « oui » si et seulement si $C_A \iff R$ est vraie, c’est-à-dire

  $$
  C_A \iff (C_A \iff G).
  $$

  **Étape 3 : simplification.** D’après la question 7.a, cette proposition a la même valeur que $G$.

  **Conclusion.** Il répond « oui » exactement quand le chemin de gauche mène au village, qu’il soit chevalier ou menteur. S’il répond « oui », on prend à gauche ; s’il répond « non », on prend l’autre chemin.

  **À retenir.** Traduire un problème en propositions et en équivalences le transforme en calcul. Pour un chevalier comme pour un menteur, « $A$ affirme $P$ » se traduit par $C_A \iff P$.
---
