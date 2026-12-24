---
titre: Contrôle qualité dans une usine
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - loi-binomiale
  - logarithme
ordre: 1

enonce: |
  Une usine fabrique des composants électroniques ; $4$ % d’entre eux sont défectueux. On prélève au hasard un lot de $50$ composants dans la production. La production est assez importante pour assimiler ce prélèvement à $50$ tirages avec remise. On note $X$ le nombre de composants défectueux du lot.

  1. Justifier que $X$ suit une loi binomiale dont on précisera les paramètres.
  2. Calculer la probabilité qu’aucun composant du lot ne soit défectueux (au millième).
  3. On donne $P(X \leq 2) \approx 0,677$ et $P(X \leq 3) \approx 0,861$.
     1. Calculer la probabilité qu’au moins $3$ composants soient défectueux.
     2. Le client refuse le lot s’il contient $4$ composants défectueux ou plus. Quelle est la probabilité qu’un lot soit refusé ?
  4. Calculer $E(X)$ et interpréter.
  5. Chaque composant défectueux coûte $15$ € à l’usine (remplacement et frais d’envoi). Quelle est l’espérance du coût $C$ des défauts pour un lot ?
  6. On augmente la taille $n$ des lots. À partir de quelle taille la probabilité qu’un lot contienne au moins un composant défectueux dépasse-t-elle $0,95$ ?

indices:
  - |
    Chaque composant prélevé est une épreuve de Bernoulli de succès « défectueux », de probabilité $0,04$. « Au moins $3$ » est le contraire de « au plus $2$ ».
  - |
    $C = 15X$, donc $E(C) = 15E(X)$. Question 6 : résous $1 - 0,96^n \geq 0,95$ avec le logarithme.

correction: |
  > **1. Démarche.** On identifie le schéma de Bernoulli et le nombre de succès.

  **Étape 1 : épreuve.** On prélève un composant. Le succès est « le composant est défectueux », de probabilité $p = 0{,}04$.

  **Étape 2 : répétition.** On répète cette épreuve $50$ fois. Les tirages sont assimilés à des tirages avec remise : ils sont identiques et indépendants. $X$ compte les succès.

  **Conclusion.** $X$ suit la loi $\mathcal{B}(50\,;\,0{,}04)$.

  > **2. Démarche.** Formule de la loi binomiale pour $k = 0$.

  Aucun composant n’est défectueux : on obtient $50$ échecs, chacun de probabilité $1 - 0{,}04 = 0{,}96$.

  $$
  \begin{aligned}
  P(X = 0) &= \binom{50}{0} \times 0{,}04^0 \times 0{,}96^{50} \\
  &= 0{,}96^{50} \approx 0{,}130.
  \end{aligned}
  $$

  **Conclusion.** Environ $13$ % des lots n’ont aucun défaut.

  > **3. Démarche.** Complémentaires, en faisant attention aux bornes.

  **3.a.** Le contraire de « au moins $3$ » est « au plus $2$ » :

  $$
  \begin{aligned}
  P(X \geq 3) &= 1 - P(X \leq 2) \approx 1 - 0{,}677 \\
  &= 0{,}323.
  \end{aligned}
  $$

  **3.b.** Le lot est refusé si $X \geq 4$. Le contraire est $X \leq 3$ :

  $$
  \begin{aligned}
  P(X \geq 4) &= 1 - P(X \leq 3) \approx 1 - 0{,}861 \\
  &= 0{,}139.
  \end{aligned}
  $$

  **Conclusion.** Il y a au moins $3$ défauts dans environ $32$ % des lots, et environ $14$ % des lots sont refusés.

  > **4. Démarche.** $E(X) = np$.

  $$
  \begin{aligned}
  E(X) &= np \\
  &= 50 \times 0{,}04 \\
  &= 2.
  \end{aligned}
  $$

  **Conclusion.** Sur un grand nombre de lots, il y a en moyenne $2$ composants défectueux par lot.

  > **5. Démarche.** Le coût est proportionnel au nombre de défauts : linéarité de l’espérance.

  **Étape 1 : coût en fonction de $X$.** Chaque défaut coûte $15$ €, donc $C = 15X$.

  **Étape 2 : espérance.** $E(C) = 15E(X) = 15 \times 2 = 30$.

  **Conclusion.** Les défauts coûtent en moyenne $30$ € par lot.

  > **6. Démarche.** $X$ suit maintenant $\mathcal{B}(n\,;\,0{,}04)$ et $P(X \geq 1) = 1 - 0{,}96^n$. On résout l’inéquation avec le logarithme.

  **Étape 1 : inéquation.** On veut $P(X \geq 1) > 0{,}95$ :

  $$
  \begin{aligned}
  & 1 - 0{,}96^n > 0{,}95 \\
  \iff\ & 0{,}96^n < 0{,}05 \\
  \iff\ & n\ln 0{,}96 < \ln 0{,}05 \\
  \iff\ & n > \frac{\ln 0{,}05}{\ln 0{,}96}.
  \end{aligned}
  $$

  On a divisé par $\ln 0{,}96 < 0$ : le sens change.

  **Étape 2 : valeur approchée.** $\dfrac{\ln 0{,}05}{\ln 0{,}96} \approx 73{,}4$.

  **Conclusion.** À partir de $74$ composants, un lot contient au moins un défaut avec une probabilité supérieure à $0{,}95$.

  **À retenir.** Dans un contrôle de qualité, le nombre de défauts dans un échantillon prélevé dans une grande production suit une loi binomiale. On calcule les probabilités avec la formule, les cumuls et les complémentaires, et les coûts moyens avec la linéarité de l’espérance.
---
